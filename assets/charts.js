// Modular Chart.js 4.x Visualizations for Soulmet Market Intelligence
// Palette aligned with Warm Editorial Style #1
(function () {
  if (typeof Chart === 'undefined') return;

  Chart.defaults.font.family = '"Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
  Chart.defaults.font.size = 11;
  Chart.defaults.color = '#575047';

  const C = {
    ink: '#1c1916',
    muted: '#575047',
    accent: '#6e5236',
    soft: '#b59c82',
    sage: '#26533e',
    sageBg: 'rgba(38, 83, 62, 0.16)',
    accentBg: 'rgba(110, 82, 54, 0.18)',
    error: '#b42318',
    grid: 'rgba(28, 25, 22, 0.08)',
  };

  const instances = {};
  function makeChart(id, config) {
    const el = document.getElementById(id);
    if (!el) return null;
    if (instances[id]) instances[id].destroy();
    instances[id] = new Chart(el.getContext('2d'), config);
    return instances[id];
  }

  // 1. Market Trend Trajectory Chart (Thailand $M vs Regional Growth Index)
  function renderMarketTrend(mode = 'th_usd') {
    if (mode === 'th_usd') {
      const years = ['2024*', '2025', '2026', '2027', '2028', '2029', '2030', '2031*'];
      // Interpolated from verified $190.3M (2024) to $260.7M (2031) (~4.6% implied endpoint curve)
      const vals = [190.3, 199.1, 208.2, 217.8, 227.8, 238.3, 249.2, 260.7];
      makeChart('marketTrendChart', {
        type: 'line',
        data: {
          labels: years,
          datasets: [{
            label: 'Thailand Home Fragrance (USD Millions)',
            data: vals,
            borderColor: C.sage,
            backgroundColor: C.sageBg,
            fill: true,
            tension: 0.32,
            borderWidth: 2.5,
            pointRadius: years.map((_, i) => (i === 0 || i === 7 ? 6 : 3.5)),
            pointBackgroundColor: years.map((_, i) => (i === 0 || i === 7 ? C.sage : '#fffdf9')),
            pointBorderColor: C.sage,
            pointBorderWidth: 2,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, padding: 14 } },
            tooltip: {
              callbacks: {
                label: (ctx) => `$${ctx.parsed.y.toFixed(1)}M ${ctx.dataIndex === 0 || ctx.dataIndex === 7 ? '(Verified)' : '(Modeled Trajectory)'}`,
              },
            },
          },
          scales: {
            y: { beginAtZero: false, min: 170, max: 280, grid: { color: C.grid }, ticks: { callback: (v) => `$${v}M` } },
            x: { grid: { display: false } },
          },
        },
      });
    } else {
      const years = ['2024', '2025', '2026', '2027', '2028'];
      const compound = (rate) => years.map((_, i) => Number((100 * Math.pow(1 + rate, i)).toFixed(1)));
      makeChart('marketTrendChart', {
        type: 'line',
        data: {
          labels: years,
          datasets: [
            { label: 'China Fragrance (~14.0% CAGR)', data: compound(0.14), borderColor: C.error, backgroundColor: 'transparent', tension: 0.3, borderWidth: 2.5 },
            { label: 'APAC Home Scent (~9.4% CAGR)', data: compound(0.094), borderColor: C.accent, backgroundColor: 'transparent', tension: 0.3, borderWidth: 2.5 },
            { label: 'Thailand Home Scent (~7.1% mid-CAGR)', data: compound(0.071), borderColor: C.sage, backgroundColor: C.sageBg, fill: true, tension: 0.3, borderWidth: 2.5 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } },
            tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: Index ${ctx.parsed.y}` } },
          },
          scales: {
            y: { min: 95, max: 180, grid: { color: C.grid }, ticks: { callback: (v) => `${v}` } },
            x: { grid: { display: false } },
          },
        },
      });
    }
  }

  // 2. STP & Competitive 2D Bubble Positioning Map (driven by 100-brand tier counts when available)
  function renderBubbleMap(canvasId) {
    const sum = window.getBrandsSummary ? window.getBrandsSummary() : null;
    const t = sum ? sum.byTier : { Mass: 8, 'Entry SME': 9, 'Mid / Modern Trade': 24, Niche: 13, Luxury: 46 };
    makeChart(canvasId, {
      type: 'bubble',
      data: {
        datasets: [
          {
            label: `Market Tier Density (100 Brands in TH)`,
            data: [
              { x: 180, y: 3.0, r: 12 + t.Mass * 0.4, name: `Tier 1: Mass (${t.Mass} แบรนด์ · <฿250)` },
              { x: 340, y: 5.2, r: 12 + t['Entry SME'] * 0.4, name: `Tier 2: Entry SME (${t['Entry SME']} แบรนด์ · ฿250–390)` },
              { x: 760, y: 7.4, r: 14 + t['Mid / Modern Trade'] * 0.45, name: `Tier 3: Mid / Modern Trade (${t['Mid / Modern Trade']} แบรนด์ · Target White Space ฿590–890)` },
              { x: 1650, y: 8.4, r: 12 + t.Niche * 0.45, name: `Tier 4: Niche (${t.Niche} แบรนด์ · ฿1,400–2,000)` },
              { x: 2700, y: 9.4, r: 14 + Math.min(26, t.Luxury * 0.35), name: `Tier 5: Luxury (${t.Luxury} แบรนด์ · ฿2,100+ แออัดสูง)` },
            ],
            backgroundColor: 'rgba(181, 156, 130, 0.28)',
            borderColor: 'rgba(110, 82, 54, 0.5)',
            borderWidth: 1.5,
          },
          {
            label: '5 Benchmark Brands (Verified Prices)',
            data: [
              { x: 690, y: 5.6, r: 9, name: 'Hanky House (฿249–690 · Direct Benchmark)' },
              { x: 1490, y: 7.6, r: 9, name: 'Journal Boutique (฿1,490 · Artisanal Thai)' },
              { x: 1600, y: 9.0, r: 9, name: 'Copenn (฿1,600 · Niche Architectural)' },
              { x: 1700, y: 8.2, r: 9, name: 'Karmakamet (฿1,450–1,950 · Heritage)' },
              { x: 2690, y: 9.6, r: 10, name: 'PAÑPURI (฿2,690+ · Ultra-Luxury)' },
            ],
            backgroundColor: 'rgba(28, 25, 22, 0.78)',
            borderColor: '#fffdf9',
            borderWidth: 2,
          },
          {
            label: 'Soulmet (Now → Target Upgrade)',
            data: [
              { x: 340, y: 6.6, r: 10, name: 'Soulmet ปัจจุบัน (฿290–390 · Editorial สูงกว่าราคา)' },
              { x: 690, y: 8.1, r: 12, name: 'Soulmet Target (฿590–890 · Good Prayer Gift Box / 100ml)' },
            ],
            backgroundColor: 'rgba(38, 83, 62, 0.9)',
            borderColor: '#fffdf9',
            borderWidth: 2.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.raw.name} | ราคา ~฿${ctx.raw.x} | Editorial Score ${ctx.raw.y}/10`,
            },
          },
        },
        scales: {
          x: {
            title: { display: true, text: 'ราคาขายปลีกโดยประมาณ (THB)' },
            min: 0,
            max: 3000,
            grid: { color: C.grid },
            ticks: { callback: (v) => `฿${v}` },
          },
          y: {
            title: { display: true, text: 'Functional (1) → Design / Editorial (10)' },
            min: 1,
            max: 10.5,
            grid: { color: C.grid },
          },
        },
      },
    });
  }

  // 3. Porter's 5 Forces Radar Chart
  function renderPorterRadar() {
    makeChart('porterRadarChart', {
      type: 'radar',
      data: {
        labels: [
          ['Rivalry', '(คู่แข่งเดิม)'],
          ['New Entrants', '(รายใหม่)'],
          ['Buyer Power', '(อำนาจผู้ซื้อ)'],
          ['Substitutes', '(สินค้าทดแทน)'],
          ['Supplier Power', '(ซัพพลายเออร์)'],
        ],
        datasets: [{
          label: 'ระดับแรงกดดันอุตสาหกรรม (1–5)',
          data: [4.5, 4.5, 4.0, 3.5, 2.5],
          backgroundColor: 'rgba(180, 35, 24, 0.16)',
          borderColor: C.error,
          borderWidth: 2,
          pointBackgroundColor: C.error,
          pointRadius: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 18, right: 18, top: 8, bottom: 8 } },
        plugins: { legend: { position: 'bottom' } },
        scales: {
          r: {
            min: 0,
            max: 5,
            ticks: { stepSize: 1, backdropColor: 'transparent' },
            grid: { color: C.grid },
            angleLines: { color: C.grid },
            pointLabels: { font: { size: 11 } },
          },
        },
      },
    });
  }

  // 4. Marketing Mix (4Ps) Grouped Comparison Chart
  function renderFourPs() {
    makeChart('fourPsChart', {
      type: 'bar',
      data: {
        labels: ['Product Craft', 'Margin Headroom', 'Channel Reach', 'Storytelling / Reels'],
        datasets: [
          { label: 'Entry SME (฿250–390)', data: [5, 4, 8, 6], backgroundColor: C.soft, borderRadius: 6 },
          { label: 'Target Mid-SME (฿590–890)', data: [8, 7.5, 8, 9], backgroundColor: C.sage, borderRadius: 6 },
          { label: 'Niche / Luxury (฿1,450+)', data: [9.5, 9, 6, 9.5], backgroundColor: C.ink, borderRadius: 6 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } },
        scales: {
          y: { min: 0, max: 10, grid: { color: C.grid }, title: { display: true, text: 'Analytical Weight (1–10)' } },
          x: { grid: { display: false } },
        },
      },
    });
  }

  // 5. Value Chain True Waterfall Chart (Interactive Channel Switcher)
  function renderValueChainWaterfall(channel = 'shopee') {
    const retail = 690;
    const frag = 95, pack = 70, oem = 30;
    const mkt = Math.round(retail * 0.15); // 104
    const gpMap = {
      direct: { label: 'IG / Line Direct (~฿45 Ship)', cost: 45 },
      shopee: { label: 'Shopee / TikTok (~18% + Ship)', cost: 145 },
      modern: { label: 'Modern Trade (~42% GP)', cost: 290 },
    };
    const chan = gpMap[channel] || gpMap.shopee;
    const s1 = retail - frag;
    const s2 = s1 - pack;
    const s3 = s2 - oem;
    const s4 = s3 - chan.cost;
    const net = s4 - mkt;

    const strip = document.getElementById('vcSummaryStrip');
    if (strip) {
      const pct = ((net / retail) * 100).toFixed(1);
      strip.innerHTML = `
        <div class="p-3 rounded-xl bg-[#fffdf9] border border-[var(--border)]"><div class="text-[11px] text-[var(--muted)]">COGS รวม (หัวน้ำหอม+ขวด+OEM)</div><div class="font-bold text-[#1c1916]">฿${frag + pack + oem} (${(((frag + pack + oem) / retail) * 100).toFixed(1)}%)</div></div>
        <div class="p-3 rounded-xl bg-[#fffdf9] border border-[var(--border)]"><div class="text-[11px] text-[var(--muted)]">Channel GP &amp; ขนส่ง</div><div class="font-bold text-[#6e5236]">-฿${chan.cost} (${((chan.cost / retail) * 100).toFixed(1)}%)</div></div>
        <div class="p-3 rounded-xl bg-[#fffdf9] border border-[var(--border)]"><div class="text-[11px] text-[var(--muted)]">งบ Ads / KOL (15%)</div><div class="font-bold text-[#1c1916]">-฿${mkt} (15.0%)</div></div>
        <div class="p-3 rounded-xl ${net >= 140 ? 'bg-[#26533e]/10 border-[#26533e]/30 text-[#1b3a2b]' : 'bg-[#b42318]/10 border-[#b42318]/30 text-[#b42318]'} border"><div class="text-[11px]">Net Contribution Margin</div><div class="font-bold text-sm">฿${net} (${pct}%)</div></div>
      `;
    }

    makeChart('valueChainChart', {
      type: 'bar',
      data: {
        labels: ['ราคาขายปลีก', 'หัวน้ำหอม', 'บรรจุภัณฑ์', 'OEM/บรรจุ', 'GP/ขนส่ง', 'Ads/KOL (15%)', 'Net Profit'],
        datasets: [{
          label: `฿ ต่อชิ้น (${chan.label})`,
          data: [
            [0, retail],
            [s1, retail],
            [s2, s1],
            [s3, s2],
            [s4, s3],
            [net, s4],
            [0, net],
          ],
          backgroundColor: [
            C.ink,
            C.soft,
            C.soft,
            C.soft,
            C.accent,
            '#8a8073',
            net >= 140 ? C.sage : C.error,
          ],
          borderRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const [a, b] = ctx.raw;
                const diff = b - a;
                if (ctx.dataIndex === 0) return `ราคาขายปลีก: ฿${b}`;
                if (ctx.dataIndex === 6) return `Net Profit: ฿${b} (${((b / retail) * 100).toFixed(1)}%)`;
                return `หักต้นทุน: -฿${diff} (คงเหลือ ฿${a})`;
              },
            },
          },
        },
        scales: {
          y: { min: 0, max: 750, grid: { color: C.grid }, ticks: { callback: (v) => `฿${v}` } },
          x: { grid: { display: false } },
        },
      },
    });
  }

  // 6. SWOT / TOWS 2x2 Impact vs Effort Scatter Chart
  function renderSwotScatter() {
    makeChart('swotScatterChart', {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Quick Wins (ทำทันที — Impact สูง / แรงต่ำ)',
            data: [
              { x: 1.5, y: 8.5, name: 'ใส่ลิงก์ Line OA ใน Bio + ปักหมุด 3 โพสต์' },
              { x: 3.0, y: 8.2, name: 'ทำ Reels 7–15 วิ + Scent Choosing Guide' },
            ],
            backgroundColor: C.sage,
            pointRadius: 8,
          },
          {
            label: 'Strategic Bets (เฟส 2 — Impact สูง / แรงกลาง)',
            data: [
              { x: 5.5, y: 9.2, name: 'เปิดตัว Good Prayer Gift Box (฿690–890)' },
              { x: 6.2, y: 8.6, name: 'ออก Diffuser 100ml + Refill + Shopee/TikTok' },
            ],
            backgroundColor: C.accent,
            pointRadius: 8,
          },
          {
            label: 'Later / High Friction (เฟส 3+ — แรงสูง)',
            data: [
              { x: 7.5, y: 7.5, name: 'Smoke-Test สิงคโปร์ (HSA) / จีน (CBEC)' },
              { x: 9.2, y: 6.2, name: 'เข้า Modern Trade (GP 42%) / อินโดฯ (BPOM+Halal)' },
            ],
            backgroundColor: C.error,
            pointRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, padding: 10 } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.raw.name} (Effort ${ctx.raw.x}/10 · Impact ${ctx.raw.y}/10)`,
            },
          },
        },
        scales: {
          x: { min: 0, max: 10, grid: { color: C.grid }, title: { display: true, text: 'Effort / Capital Required (1 = ง่าย → 10 = สูง)' } },
          y: { min: 4, max: 10, grid: { color: C.grid }, title: { display: true, text: 'Business Impact (1–10)' } },
        },
      },
    });
  }

  // Expose hooks globally for page tabs
  window.SoulmetCharts = {
    renderMarketTrend,
    renderBubbleMap,
    renderPorterRadar,
    renderFourPs,
    renderValueChainWaterfall,
    renderSwotScatter,
  };

  // Auto-init charts present on initial load
  if (document.getElementById('marketTrendChart')) renderMarketTrend('th_usd');
  if (document.getElementById('compareBubbleChart')) renderBubbleMap('compareBubbleChart');
})();
