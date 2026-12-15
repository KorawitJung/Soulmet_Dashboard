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

  // Helper for median calculation
  function calcMedian(arr) {
    if (!arr.length) return 0;
    const s = [...arr].sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  // Draw text with crisp linen halo so on-canvas labels never clash with grid lines or bubbles
  function drawLabel(ctx, text, x, y, opts = {}) {
    ctx.save();
    ctx.font = opts.font || '600 10.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
    ctx.textAlign = opts.align || 'center';
    ctx.textBaseline = opts.baseline || 'middle';
    ctx.lineWidth = opts.haloWidth || 3.2;
    ctx.strokeStyle = opts.halo || 'rgba(247, 244, 238, 0.94)';
    ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = opts.color || C.ink;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  // 2. STP & Competitive 2D Bubble Positioning Map
  // 100% computed from window.TH_BRANDS_DB:
  // - X = actual median brand price per tier (log scale so ฿100 to ฿8,000+ stays legible without clipping)
  // - Y = actual mean Editorial Score per tier
  // - Bubble Area ∝ brand count (r = k * sqrt(count), zero distortion)
  function renderBubbleMap(canvasId) {
    const db = window.TH_BRANDS_DB || [];
    const totalBrands = db.length || 100;
    const isNarrow = typeof window !== 'undefined' && window.innerWidth < 640;
    const rScale = isNarrow ? 3.2 : 4.9;

    const getEd = (name, fallback) => {
      const found = db.find((b) => b.name === name);
      return found ? found.editorial : fallback;
    };

    const tierMeta = [
      { key: 'Mass', short: 'Mass', mobileShort: 'Mass', rangeLabel: '<฿250', dx: 0, dySign: 1 },
      { key: 'Entry SME', short: 'Entry SME', mobileShort: 'Entry', rangeLabel: '฿250–390', dx: 0, dySign: 1 },
      { key: 'Mid / Modern Trade', short: 'Mid / Modern', mobileShort: 'Mid', rangeLabel: '฿400–1,290', dx: 20, dySign: 1 },
      { key: 'Niche', short: 'Niche', mobileShort: 'Niche', rangeLabel: '฿1,400–2,000', dx: 18, dySign: 1 },
      { key: 'Luxury', short: 'Luxury', mobileShort: 'Luxury', rangeLabel: '฿2,100+', inside: true },
    ];

    const tierBubbles = tierMeta.map((tm) => {
      const list = db.filter((b) => b.tier === tm.key);
      const count = list.length;
      const mids = list.map((b) => (b.priceMin + b.priceMax) / 2);
      const medPrice = Math.round(calcMedian(mids));
      const avgPrice = count ? Math.round(mids.reduce((a, b) => a + b, 0) / count) : 0;
      const avgEd = count ? Number((list.reduce((a, b) => a + b.editorial, 0) / count).toFixed(1)) : 5;
      const minP = count ? Math.min(...list.map((b) => b.priceMin)) : 0;
      const maxP = count ? Math.max(...list.map((b) => b.priceMax)) : 0;
      return {
        x: medPrice || 150,
        y: avgEd,
        r: Number((rScale * Math.sqrt(Math.max(1, count))).toFixed(1)),
        count,
        avgPrice,
        minP,
        maxP,
        short: tm.short,
        mobileShort: tm.mobileShort,
        inside: !!tm.inside,
        dx: tm.dx || 0,
        dySign: tm.dySign || 1,
        name: `${tm.key} (${count} แบรนด์ · ${Math.round((count / totalBrands) * 100)}%)`,
      };
    });

    const benchmarkDots = [
      { x: 690, y: getEd('Hanky House', 5.6), r: isNarrow ? 5 : 7, short: 'Hanky House', dx: -8, dy: 15, align: 'center', name: 'Hanky House (Verified โปร 150ml ฿690 · ไลน์เต็ม ฿249–1,290)' },
      { x: 1490, y: getEd('Journal Boutique', 7.8), r: isNarrow ? 5 : 7, short: 'Journal', dx: -11, dy: 2, align: 'right', name: 'Journal Boutique (Verified Diffuser ฿1,490)' },
      { x: 1600, y: getEd('Copenn', 9.2), r: isNarrow ? 5 : 7, short: 'Copenn', dx: -4, dy: -13, align: 'center', name: 'Copenn (Verified Diffuser 200ml ฿1,600)' },
      { x: 1700, y: getEd('Karmakamet', 8.4), r: isNarrow ? 5 : 7, short: 'Karmakamet', dx: 11, dy: -2, align: 'left', name: 'Karmakamet (Verified Diffuser ฿1,450–1,950)' },
      { x: 2690, y: getEd('PAÑPURI', 9.6), r: isNarrow ? 5.5 : 7.5, short: 'PAÑPURI', dx: 0, dy: -13, align: 'center', name: 'PAÑPURI (Verified Diffuser 100ml ฿2,690)' },
    ];

    const soulmetDots = [
      { x: 340, y: getEd('Soulmet', 6.8), r: isNarrow ? 6 : 8, short: isNarrow ? 'Now' : 'Soulmet ตอนนี้ (฿340)', dx: 0, dy: isNarrow ? -12 : -14, align: 'center', name: 'Soulmet ปัจจุบัน (Verified ฿290–390 · เฉลี่ย ฿340)' },
      { x: 690, y: 8.2, r: isNarrow ? 7 : 9, short: isNarrow ? 'Target ฿690' : 'Soulmet เป้าหมาย (฿690)', dx: 0, dy: isNarrow ? -13 : -15, align: 'center', name: 'Soulmet Target White Space (฿590–890 · Good Prayer Gift Box / 100ml)' },
    ];

    const bubbleAnnotationPlugin = {
      id: 'bubbleAnnotationPlugin',
      beforeDatasetsDraw(chart) {
        const { ctx, chartArea, scales: { x, y } } = chart;
        if (!x || !y) return;
        const small = chartArea.width < 460;
        const x1 = x.getPixelForValue(590);
        const x2 = x.getPixelForValue(890);
        const yTop = y.getPixelForValue(9.0);
        const yBot = y.getPixelForValue(7.5);
        ctx.save();
        ctx.fillStyle = 'rgba(38, 83, 62, 0.08)';
        ctx.strokeStyle = 'rgba(38, 83, 62, 0.45)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 4]);
        ctx.fillRect(x1, yTop, x2 - x1, yBot - yTop);
        ctx.strokeRect(x1, yTop, x2 - x1, yBot - yTop);
        ctx.setLineDash([]);
        if (!small) {
          ctx.font = '600 9.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
          ctx.fillStyle = '#1b3a2b';
          ctx.textAlign = 'center';
          ctx.fillText('White Space', (x1 + x2) / 2, yTop - 8);
        }
        ctx.restore();
      },
      afterDatasetsDraw(chart) {
        const { ctx, chartArea } = chart;
        const small = chartArea.width < 460;
        const lblFont = small
          ? '600 8.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif'
          : '600 10.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';

        // Dashed upgrade arrow from Soulmet Now -> Soulmet Target
        const sMeta = chart.getDatasetMeta(2);
        if (sMeta && sMeta.data && sMeta.data.length === 2) {
          const p0 = sMeta.data[0].getProps(['x', 'y'], true);
          const p1 = sMeta.data[1].getProps(['x', 'y'], true);
          const angle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
          const padEnd = small ? 9 : 12;
          const ex = p1.x - Math.cos(angle) * padEnd;
          const ey = p1.y - Math.sin(angle) * padEnd;
          ctx.save();
          ctx.strokeStyle = C.sage;
          ctx.lineWidth = small ? 1.6 : 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = C.sage;
          ctx.beginPath();
          ctx.moveTo(ex, ey);
          ctx.lineTo(ex - 7 * Math.cos(angle - 0.45), ey - 7 * Math.sin(angle - 0.45));
          ctx.lineTo(ex - 7 * Math.cos(angle + 0.45), ey - 7 * Math.sin(angle + 0.45));
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Labels for Tier Bubbles
        const tMeta = chart.getDatasetMeta(0);
        if (tMeta && !tMeta.hidden) {
          tMeta.data.forEach((pt, idx) => {
            const d = tierBubbles[idx];
            const pos = pt.getProps(['x', 'y'], true);
            if (d.inside) {
              drawLabel(ctx, small ? d.mobileShort : d.short, pos.x, pos.y - 5, { font: lblFont, color: '#5c4228' });
              drawLabel(ctx, small ? `(${d.count})` : `${d.count} แบรนด์`, pos.x, pos.y + 7, { font: small ? '600 8.5px "Plus Jakarta Sans", sans-serif' : '500 9.5px "IBM Plex Sans Thai", sans-serif', color: '#5c4228' });
            } else {
              const txt = small ? `${d.mobileShort}(${d.count})` : `${d.short} (${d.count})`;
              const xOff = small ? 0 : d.dx;
              const yOff = d.dySign * (d.r + (small ? 9 : 11));
              drawLabel(ctx, txt, pos.x + xOff, pos.y + yOff, { font: lblFont, color: '#5c4228' });
            }
          });
        }

        // Labels for 5 Verified Benchmarks (desktop/tablet directly on canvas; mobile uses tap tooltips to avoid overlap)
        const bMeta = chart.getDatasetMeta(1);
        if (!small && bMeta && !bMeta.hidden) {
          bMeta.data.forEach((pt, idx) => {
            const d = benchmarkDots[idx];
            const pos = pt.getProps(['x', 'y'], true);
            drawLabel(ctx, d.short, pos.x + d.dx, pos.y + d.dy, { font: lblFont, align: d.align, color: C.ink });
          });
        }

        // Labels for Soulmet Now & Target
        if (sMeta && !sMeta.hidden) {
          sMeta.data.forEach((pt, idx) => {
            const d = soulmetDots[idx];
            const pos = pt.getProps(['x', 'y'], true);
            drawLabel(ctx, d.short, pos.x + d.dx, pos.y + d.dy, { font: small ? '700 9px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif' : '700 11px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif', align: d.align, color: C.sage });
          });
        }
      },
    };

    makeChart(canvasId, {
      type: 'bubble',
      plugins: [bubbleAnnotationPlugin],
      data: {
        datasets: [
          {
            label: isNarrow
              ? `${totalBrands} แบรนด์ (พื้นที่ ∝ จำนวน)`
              : `ความหนาแน่น ${totalBrands} แบรนด์ในไทย (พื้นที่ฟอง ∝ จำนวนแบรนด์ · ค่า Median ราคา × ค่าเฉลี่ย Editorial)`,
            data: tierBubbles,
            backgroundColor: 'rgba(181, 156, 130, 0.28)',
            borderColor: 'rgba(110, 82, 54, 0.6)',
            borderWidth: 1.5,
          },
          {
            label: isNarrow ? '5 แบรนด์เทียบ (แตะจุดดูชื่อ)' : '5 แบรนด์เปรียบเทียบหลัก (Verified ราคาหน้าร้าน)',
            data: benchmarkDots,
            backgroundColor: 'rgba(28, 25, 22, 0.85)',
            borderColor: '#fffdf9',
            borderWidth: 2,
          },
          {
            label: isNarrow ? 'Soulmet (Now → Target)' : 'Soulmet (ปัจจุบัน → เป้าหมาย ฿590–890)',
            data: soulmetDots,
            backgroundColor: 'rgba(38, 83, 62, 0.94)',
            borderColor: '#fffdf9',
            borderWidth: 2.5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 16, right: isNarrow ? 10 : 18, left: 4, bottom: 4 } },
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, padding: isNarrow ? 8 : 12, font: { size: isNarrow ? 10 : 11 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const raw = ctx.raw;
                if (ctx.datasetIndex === 0) {
                  return [
                    `${raw.name}`,
                    `ราคากลาง (Median): ฿${raw.x.toLocaleString()} · เฉลี่ย: ฿${raw.avgPrice.toLocaleString()} (ช่วง ฿${raw.minP.toLocaleString()}–฿${raw.maxP.toLocaleString()})`,
                    `Editorial เฉลี่ย: ${raw.y}/10`,
                  ];
                }
                return `${raw.name} | ราคา ฿${raw.x.toLocaleString()} | Editorial ${raw.y}/10`;
              },
            },
          },
        },
        scales: {
          x: {
            type: 'logarithmic',
            min: 100,
            max: isNarrow ? 12000 : 10000,
            afterBuildTicks: (axis) => {
              const vals = isNarrow ? [100, 300, 1000, 3000, 8000] : [100, 250, 500, 1000, 2000, 4000, 8000];
              axis.ticks = vals.map((v) => ({ value: v }));
            },
            title: {
              display: true,
              text: isNarrow
                ? 'ราคาขายปลีก (THB · Log Scale)'
                : 'ราคาขายปลีก (THB · สเกลลอการิทึมเพื่อแสดงครบตั้งแต่ Mass ฿139 ถึง Luxury ฿6,000+)',
            },
            grid: { color: C.grid },
            ticks: { callback: (v) => `฿${Number(v).toLocaleString()}`, font: { size: isNarrow ? 9.5 : 11 } },
          },
          y: {
            title: { display: true, text: isNarrow ? 'Editorial Score (2–10)' : 'Functional (2) → Design / Editorial (10)' },
            min: 2,
            max: 11,
            grid: { color: C.grid },
            ticks: { stepSize: 1, callback: (v) => (v <= 10 ? v : '') },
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

  // 6. SWOT / TOWS True 2x2 Impact vs Effort Priority Matrix (0–10 x 0–10 with quadrant dividers & direct labels)
  function renderSwotScatter() {
    const isNarrow = typeof window !== 'undefined' && window.innerWidth < 640;
    const quickWins = [
      { num: 1, x: 1.5, y: 8.6, short: '[WO] ลิงก์ Line OA + ปักหมุด IG', name: '[WO] ใส่ลิงก์ Line OA ใน Bio + ปักหมุด 3 โพสต์ (Catalog/Scent Guide/Good Prayer)', dx: 10, dy: 2, align: 'left' },
      { num: 2, x: 3.1, y: 7.2, short: '[WO] Reels 7–15 วิ + Scent Guide', name: '[WO] ทำ Reels 7–15 วิ สัปดาห์ละ 3 คลิป + Scent Choosing Guide', dx: 0, dy: -13, align: 'center' },
    ];
    const strategicBets = [
      { num: 3, x: 5.6, y: 9.0, short: '[SO] Good Prayer Gift Box ฿690–890', name: '[SO] เปิดตัว Good Prayer Gift Box (฿690–890) เจาะช่องว่าง Mid-tier 24 แบรนด์', dx: 10, dy: 2, align: 'left' },
      { num: 4, x: 6.2, y: 7.7, short: '[ST] Diffuser 100ml + Refill / Shopee', name: '[ST] ออก Diffuser 100ml + Refill + Shopee/TikTok หนีสงครามราคา 17 แบรนด์', dx: 10, dy: 2, align: 'left' },
      { num: 5, x: 7.6, y: 6.3, short: '[SO] Smoke-Test สิงคโปร์ / จีน CBEC', name: '[SO] Smoke-Test ตลาดสิงคโปร์ (HSA) หรือจีน (CBEC) ในเฟส 3', dx: 0, dy: -13, align: 'center' },
    ];
    const fillIns = [
      { num: 6, x: 2.4, y: 3.4, short: 'ถุงหอม / ชุดเทสเตอร์พกพา', name: '[Fill-in] ถุงหอมหรือชุดทดลองกลิ่นขนาดพกพา (฿150–190) ทำเสริมเมื่อพร้อม', dx: 10, dy: 2, align: 'left' },
    ];
    const avoidDefer = [
      { num: 7, x: 8.2, y: 3.6, short: '[WT] Modern Trade (GP 42% · กำไร 14.6%)', name: '[WT] ยังไม่รีบเข้า Modern Trade (GP 42% ทำให้กำไรสุทธิเหลือเพียง 14.6%)', dx: -10, dy: 2, align: 'right' },
      { num: 8, x: 9.2, y: 2.1, short: '[WT] ชน 46 แบรนด์ Luxury ในห้างใหญ่', name: '[WT] เลี่ยงการชน 46 แบรนด์ Luxury ในห้างใหญ่และสงครามราคา Mass (<฿250)', dx: -10, dy: 2, align: 'right' },
    ];

    const swotMatrixPlugin = {
      id: 'swotMatrixPlugin',
      beforeDatasetsDraw(chart) {
        const { ctx, chartArea, scales: { x, y } } = chart;
        if (!x || !y) return;
        const mx = x.getPixelForValue(5);
        const my = y.getPixelForValue(5);
        const { left, right, top, bottom } = chartArea;
        const small = chartArea.width < 460;

        ctx.save();
        // 4 subtle 2x2 quadrant backgrounds
        ctx.fillStyle = 'rgba(38, 83, 62, 0.06)';
        ctx.fillRect(left, top, mx - left, my - top);
        ctx.fillStyle = 'rgba(110, 82, 54, 0.06)';
        ctx.fillRect(mx, top, right - mx, my - top);
        ctx.fillStyle = 'rgba(138, 128, 115, 0.05)';
        ctx.fillRect(left, my, mx - left, bottom - my);
        ctx.fillStyle = 'rgba(180, 35, 24, 0.05)';
        ctx.fillRect(mx, my, right - mx, bottom - my);

        // Crisp 2x2 quadrant divider lines at x = 5, y = 5
        ctx.strokeStyle = 'rgba(28, 25, 22, 0.3)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(mx, top);
        ctx.lineTo(mx, bottom);
        ctx.moveTo(left, my);
        ctx.lineTo(right, my);
        ctx.stroke();
        ctx.setLineDash([]);

        // Quadrant corner labels
        const qFont = small
          ? '700 8px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif'
          : '700 10px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
        ctx.font = qFont;
        ctx.textBaseline = 'top';
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(27, 58, 43, 0.85)';
        ctx.fillText(small ? 'QUICK WINS (WO)' : 'QUICK WINS · ทำทันที (WO)', left + 6, top + 5);

        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(92, 66, 40, 0.85)';
        ctx.fillText(small ? 'STRATEGIC (SO/ST)' : 'STRATEGIC BETS · เฟส 2–3 (SO / ST)', right - 6, top + 5);

        ctx.textBaseline = 'bottom';
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(87, 80, 71, 0.8)';
        ctx.fillText(small ? 'FILL-INS' : 'FILL-INS · ทำเสริมเมื่อพร้อม', left + 6, bottom - 5);

        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(180, 35, 24, 0.85)';
        ctx.fillText(small ? 'AVOID (WT)' : 'AVOID / DEFER · เลี่ยงหรือชะลอ (WT)', right - 6, bottom - 5);
        ctx.restore();
      },
      afterDatasetsDraw(chart) {
        const { ctx, chartArea } = chart;
        const small = chartArea.width < 460;
        const groups = [
          { items: quickWins, color: '#1b3a2b' },
          { items: strategicBets, color: '#5c4228' },
          { items: fillIns, color: '#575047' },
          { items: avoidDefer, color: '#991b1b' },
        ];
        groups.forEach((g, dsIdx) => {
          const meta = chart.getDatasetMeta(dsIdx);
          if (!meta || meta.hidden) return;
          meta.data.forEach((pt, i) => {
            const d = g.items[i];
            const pos = pt.getProps(['x', 'y'], true);
            if (small) {
              // On mobile, render clean numbered badges inside each dot (key shown below canvas)
              ctx.save();
              ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillStyle = '#fffdf9';
              ctx.fillText(String(d.num), pos.x, pos.y + 0.5);
              ctx.restore();
            } else {
              drawLabel(ctx, d.short, pos.x + d.dx, pos.y + d.dy, {
                font: '600 10px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif',
                align: d.align,
                color: g.color,
              });
            }
          });
        });
      },
    };

    const dotRadius = isNarrow ? 9 : 7.5;
    makeChart('swotScatterChart', {
      type: 'scatter',
      plugins: [swotMatrixPlugin],
      data: {
        datasets: [
          {
            label: isNarrow ? 'Quick Wins (WO)' : 'Quick Wins · WO (Impact > 5, Effort < 5)',
            data: quickWins,
            backgroundColor: C.sage,
            borderColor: '#fffdf9',
            borderWidth: 2,
            pointRadius: dotRadius,
          },
          {
            label: isNarrow ? 'Strategic Bets (SO/ST)' : 'Strategic Bets · SO/ST (Impact > 5, Effort > 5)',
            data: strategicBets,
            backgroundColor: C.accent,
            borderColor: '#fffdf9',
            borderWidth: 2,
            pointRadius: dotRadius,
          },
          {
            label: isNarrow ? 'Fill-ins' : 'Fill-ins (Impact < 5, Effort < 5)',
            data: fillIns,
            backgroundColor: '#8a8073',
            borderColor: '#fffdf9',
            borderWidth: 2,
            pointRadius: isNarrow ? 8.5 : 6.5,
          },
          {
            label: isNarrow ? 'Avoid / Defer (WT)' : 'Avoid / Defer · WT (Impact < 5, Effort > 5)',
            data: avoidDefer,
            backgroundColor: C.error,
            borderColor: '#fffdf9',
            borderWidth: 2,
            pointRadius: dotRadius,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 8, right: isNarrow ? 8 : 12, left: 4, bottom: 4 } },
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, padding: isNarrow ? 8 : 10, font: { size: isNarrow ? 10 : 11 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.raw.num}. ${ctx.raw.name} | Effort ${ctx.raw.x}/10 · Impact ${ctx.raw.y}/10`,
            },
          },
        },
        scales: {
          x: {
            min: 0,
            max: 10,
            grid: { color: C.grid },
            ticks: { stepSize: isNarrow ? 2 : 1 },
            title: {
              display: true,
              text: isNarrow ? 'Effort / Capital (0–10)' : 'Effort / Capital Required (1 = ง่าย → 10 = สูง · เส้นแบ่งที่ 5)',
            },
          },
          y: {
            min: 0,
            max: 10,
            grid: { color: C.grid },
            ticks: { stepSize: 2 },
            title: {
              display: true,
              text: isNarrow ? 'Business Impact (0–10)' : 'Business Impact (1 = ต่ำ → 10 = สูง · เส้นแบ่งที่ 5)',
            },
          },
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
