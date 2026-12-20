// Modular Chart.js 4.x Visualizations for Soulmet Market Intelligence
// Palette aligned with Warm Editorial Style #1
(function () {
  if (typeof Chart === 'undefined') {
    document.querySelectorAll('canvas').forEach((cv) => {
      if (cv.id === 'three-bg') return;
      const note = document.createElement('p');
      note.className = 'text-xs text-[var(--muted)] p-4';
      note.textContent = 'โหลดกราฟไม่สำเร็จ (ต้องมีอินเทอร์เน็ตเพื่อโหลด Chart.js) · กรุณารีเฟรชหน้า';
      cv.replaceWith(note);
    });
    return;
  }

  Chart.defaults.font.family = '"Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
  Chart.defaults.font.size = 11;
  Chart.defaults.color = '#4c4670';

  const C = {
    ink: '#1e1b4b',
    muted: '#4c4670',
    accent: '#7c3aed',
    soft: '#f472b6',
    sage: '#059669',
    sageBg: 'rgba(5, 150, 105, 0.16)',
    accentBg: 'rgba(124, 58, 237, 0.18)',
    error: '#e11d48',
    grid: 'rgba(30, 27, 75, 0.08)',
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
            pointBackgroundColor: years.map((_, i) => (i === 0 || i === 7 ? C.sage : '#ffffff')),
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
            { label: 'Thailand (~4.6% implied)', data: compound(0.046), borderColor: C.sage, backgroundColor: C.sageBg, fill: true, tension: 0.3, borderWidth: 2.5 },
            { label: 'Thailand (~7.1% 6Wresearch mid)', data: compound(0.071), borderColor: C.sage, backgroundColor: 'transparent', borderDash: [6, 4], tension: 0.3, borderWidth: 2 },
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
    ctx.strokeStyle = opts.halo || 'rgba(255, 246, 236, 0.94)';
    ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = opts.color || C.ink;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  // 2. STP & Competitive 2D Perceptual & Segment Bubble Map — ALL 100 REAL BRANDS
  // Dynamically plots every brand in window.TH_BRANDS_DB at its true midpoint price (Log X-axis ฿80–฿20,000, zero capping)
  // x Editorial Score (Y-axis 2–10), layered over 5 area-proportional Tier Density Bubbles (Area ∝ N).
  function renderBubbleMap(canvasId, opts = {}) {
    const allDb = window.TH_BRANDS_DB || [];
    const filter = opts.filter || 'all';
    const showDensity = opts.showDensity !== false;
    const isNarrow = typeof window !== 'undefined' && window.innerWidth < 640;
    const rScale = isNarrow ? 3.0 : 4.8;

    const matchesFilter = (b) => {
      if (filter === 'all') return true;
      if (filter === 'home') return b.category === 'Home Fragrance' || b.category === 'Both';
      return b.origin === filter;
    };

    const filteredDb = allDb.filter(matchesFilter);
    const totalShown = filteredDb.length;

    const toBrandPoint = (b, r) => ({
      x: Math.round((b.priceMin + b.priceMax) / 2),
      y: b.editorial,
      r,
      brand: b,
    });

    const tierMeta = [
      { key: 'Mass', short: 'Mass', mobileShort: 'Mass', dySign: 1, dx: 0 },
      { key: 'Entry SME', short: 'Entry SME', mobileShort: 'Entry', dySign: 1, dx: 0 },
      { key: 'Mid / Modern Trade', short: 'Mid / Modern', mobileShort: 'Mid', dySign: 1, dx: 0 },
      { key: 'Niche', short: 'Niche', mobileShort: 'Niche', dySign: 1, dx: 18 },
      { key: 'Luxury', short: 'Luxury', mobileShort: 'Luxury', dySign: -1, dx: 0 },
    ];

    const tierBubbles = tierMeta
      .map((tm) => {
        const list = filteredDb.filter((b) => b.tier === tm.key);
        const count = list.length;
        if (!count) return null;
        const mids = list.map((b) => (b.priceMin + b.priceMax) / 2);
        const medPrice = Math.round(calcMedian(mids));
        const avgPrice = Math.round(mids.reduce((a, b) => a + b, 0) / count);
        const avgEd = Number((list.reduce((a, b) => a + b.editorial, 0) / count).toFixed(1));
        const minP = Math.min(...list.map((b) => b.priceMin));
        const maxP = Math.max(...list.map((b) => b.priceMax));
        return {
          x: medPrice,
          y: avgEd,
          r: Number((rScale * Math.sqrt(count)).toFixed(1)),
          count,
          avgPrice,
          minP,
          maxP,
          short: tm.short,
          mobileShort: tm.mobileShort,
          dySign: tm.dySign,
          dx: tm.dx || 0,
          isTierBubble: true,
          name: `${tm.key} (${count} แบรนด์ · ${Math.round((count / Math.max(1, totalShown)) * 100)}%)`,
        };
      })
      .filter(Boolean);

    const benchLayout = {
      'Hanky House': { short: 'Hanky House', dx: 0, dy: 14, align: 'center' },
      Karmakamet: { short: 'Karmakamet', dx: 6, dy: -13, align: 'left' },
      'Journal Boutique': { short: 'Journal', dx: -10, dy: 13, align: 'right' },
      Copenn: { short: 'Copenn', dx: -10, dy: -11, align: 'right' },
      'PAÑPURI': { short: 'PAÑPURI', dx: 0, dy: -13, align: 'center' },
    };

    const soulmetRecord = allDb.find((b) => b.highlight) || { name: 'Soulmet', origin: 'Thai', tier: 'Entry SME', priceMin: 290, priceMax: 390, category: 'Home Fragrance', editorial: 6.8, channels: 'IG (@soulmet.studio), Line OA', provenance: 'Verified' };
    const soulmetDots = [
      {
        x: Math.round((soulmetRecord.priceMin + soulmetRecord.priceMax) / 2),
        y: soulmetRecord.editorial,
        r: isNarrow ? 6 : 8,
        short: isNarrow ? 'Now' : 'Soulmet ตอนนี้ (฿340)',
        dx: 0,
        dy: isNarrow ? -12 : -14,
        align: 'center',
        brand: soulmetRecord,
        isSoulmet: true,
      },
      {
        x: 690, // core price of the Gift Box inside the ฿590–890 target range
        y: 8.2, // team-set target Editorial score, not a measured value
        r: isNarrow ? 6.5 : 8.5,
        short: isNarrow ? 'Target ฿690' : 'Soulmet เป้าหมาย (แกน ฿690)',
        dx: 0,
        dy: isNarrow ? -13 : -15,
        align: 'center',
        isTarget: true,
        brand: {
          name: 'Soulmet (Target White Space)',
          origin: 'Thai',
          tier: 'Target Mid-SME',
          priceMin: 590,
          priceMax: 890,
          category: 'Home Fragrance',
          editorial: 8.2,
          channels: 'IG, Line OA, Shopee, TikTok Shop',
          signature: 'Good Prayer Gift Box + Diffuser 100ml + Refill · Editorial 8.2 = เป้าหมายที่ทีมตั้งเอง',
          provenance: 'Target Plan',
        },
      },
    ];

    const benchmarkDots = filteredDb
      .filter((b) => b.provenance === 'Verified' && !b.highlight)
      .map((b) => ({
        ...toBrandPoint(b, isNarrow ? 5 : 6.8),
        ...(benchLayout[b.name] || { short: b.name, dx: 0, dy: -12, align: 'center' }),
      }));

    const dotR = isNarrow ? 3.2 : 4.5;
    const thaiOtherDots = filteredDb
      .filter((b) => b.origin === 'Thai' && b.provenance !== 'Verified')
      .map((b) => toBrandPoint(b, dotR));
    const asiaDots = filteredDb
      .filter((b) => b.origin === 'Asia')
      .map((b) => toBrandPoint(b, dotR + 0.3));
    const globalDots = filteredDb
      .filter((b) => b.origin === 'Global')
      .map((b) => toBrandPoint(b, dotR));

    const datasets = [
      {
        label: isNarrow ? 'Soulmet (Now → Target)' : 'Soulmet (แบรนด์จริง ฿340 → เป้าหมาย ฿690)',
        data: soulmetDots,
        backgroundColor: 'rgba(5, 150, 105, 0.96)',
        borderColor: '#ffffff',
        borderWidth: 2.2,
        order: 1,
        _role: 'soulmet',
      },
    ];
    if (benchmarkDots.length) {
      datasets.push({
        label: isNarrow ? `5 แบรนด์เทียบ (${benchmarkDots.length})` : `5 แบรนด์เทียบหลัก Verified (${benchmarkDots.length})`,
        data: benchmarkDots,
        backgroundColor: 'rgba(30, 27, 75, 0.9)',
        borderColor: '#ffffff',
        borderWidth: 1.8,
        order: 2,
        _role: 'benchmarks',
      });
    }
    if (thaiOtherDots.length) {
      datasets.push({
        label: `Thai อื่นๆ (${thaiOtherDots.length})`,
        data: thaiOtherDots,
        backgroundColor: 'rgba(14, 165, 233, 0.62)',
        borderColor: 'rgba(3, 105, 161, 0.9)',
        borderWidth: 1,
        order: 3,
        _role: 'brands',
      });
    }
    if (asiaDots.length) {
      datasets.push({
        label: `Asia KR/JP (${asiaDots.length})`,
        data: asiaDots,
        backgroundColor: 'rgba(249, 115, 22, 0.72)',
        borderColor: 'rgba(194, 65, 12, 0.92)',
        borderWidth: 1,
        order: 3,
        _role: 'brands',
      });
    }
    if (globalDots.length) {
      datasets.push({
        label: `Global / Western (${globalDots.length})`,
        data: globalDots,
        backgroundColor: 'rgba(139, 92, 246, 0.6)',
        borderColor: 'rgba(91, 33, 182, 0.85)',
        borderWidth: 1,
        order: 3,
        _role: 'brands',
      });
    }

    if (showDensity) {
      datasets.push({
        label: isNarrow ? 'ฟอง 5 Tier (Area ∝ N)' : `ฟองความหนาแน่น 5 Tier (พื้นที่ ∝ จำนวนแบรนด์ใน ${totalShown} ราย)`,
        data: tierBubbles,
        backgroundColor: 'rgba(244, 114, 182, 0.16)',
        borderColor: 'rgba(124, 58, 237, 0.45)',
        borderWidth: 1.4,
        order: 10,
        _role: 'density',
      });
    }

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
        ctx.fillStyle = 'rgba(5, 150, 105, 0.08)';
        ctx.strokeStyle = 'rgba(5, 150, 105, 0.48)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 4]);
        ctx.fillRect(x1, yTop, x2 - x1, yBot - yTop);
        ctx.strokeRect(x1, yTop, x2 - x1, yBot - yTop);
        ctx.setLineDash([]);
        if (!small) {
          ctx.font = '600 9.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
          ctx.fillStyle = '#065f46';
          ctx.textAlign = 'center';
          ctx.fillText('White Space (฿590–890)', (x1 + x2) / 2, yTop - 8);
        }
        ctx.restore();
      },
      afterDatasetsDraw(chart) {
        const { ctx, chartArea } = chart;
        const small = chartArea.width < 460;
        const lblFont = small
          ? '600 8.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif'
          : '600 10px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';

        // Dashed upgrade arrow from Soulmet Now -> Soulmet Target
        const sMeta = chart.getDatasetMeta(0);
        if (sMeta && !sMeta.hidden && sMeta.data && sMeta.data.length === 2) {
          const p0 = sMeta.data[0].getProps(['x', 'y'], true);
          const p1 = sMeta.data[1].getProps(['x', 'y'], true);
          const angle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
          const padEnd = small ? 9 : 11;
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

        // Labels for Tier Density Bubbles (when enabled and visible)
        const dIdx = datasets.findIndex((ds) => ds._role === 'density');
        if (dIdx >= 0) {
          const tMeta = chart.getDatasetMeta(dIdx);
          if (tMeta && !tMeta.hidden) {
            tMeta.data.forEach((pt, idx) => {
              const d = tierBubbles[idx];
              const pos = pt.getProps(['x', 'y'], true);
              const txt = small ? `${d.mobileShort}(${d.count})` : `${d.short} (${d.count})`;
              const xOff = small ? 0 : (d.dx || 0);
              const yOff = d.dySign === -1 ? -(d.r + 10) : d.r + 10;
              drawLabel(ctx, txt, pos.x + xOff, pos.y + yOff, {
                font: small ? '600 8px "Plus Jakarta Sans", sans-serif' : '600 9.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif',
                color: '#7c3aed',
              });
            });
          }
        }

        // Labels for 5 Verified Benchmarks (desktop/tablet)
        const bIdx = datasets.findIndex((ds) => ds._role === 'benchmarks');
        if (!small && bIdx >= 0) {
          const bMeta = chart.getDatasetMeta(bIdx);
          if (bMeta && !bMeta.hidden) {
            bMeta.data.forEach((pt, idx) => {
              const d = benchmarkDots[idx];
              const pos = pt.getProps(['x', 'y'], true);
              drawLabel(ctx, d.short, pos.x + d.dx, pos.y + d.dy, { font: lblFont, align: d.align, color: C.ink });
            });
          }
        }

        // Labels for Soulmet Now & Target
        if (sMeta && !sMeta.hidden) {
          sMeta.data.forEach((pt, idx) => {
            const d = soulmetDots[idx];
            const pos = pt.getProps(['x', 'y'], true);
            drawLabel(ctx, d.short, pos.x + d.dx, pos.y + d.dy, {
              font: small ? '700 9px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif' : '700 10.5px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif',
              align: d.align,
              color: C.sage,
            });
          });
        }
      },
    };

    makeChart(canvasId, {
      type: 'bubble',
      plugins: [bubbleAnnotationPlugin],
      data: { datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'point', intersect: true },
        layout: { padding: { top: 18, right: isNarrow ? 8 : 16, left: 4, bottom: 4 } },
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, padding: isNarrow ? 7 : 10, font: { size: isNarrow ? 9.5 : 10.5 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const raw = ctx.raw;
                if (raw.isTierBubble) {
                  return [
                    `กลุ่ม ${raw.name}`,
                    `ราคากลาง (Median): ฿${raw.x.toLocaleString()} · เฉลี่ย: ฿${raw.avgPrice.toLocaleString()} (ช่วง ฿${raw.minP.toLocaleString()}–฿${raw.maxP.toLocaleString()})`,
                    `Editorial เฉลี่ย: ${raw.y}/10`,
                  ];
                }
                const b = raw.brand;
                if (!b) return '';
                return [
                  `${b.name} (${b.origin} · ${b.tier} · ${b.category})`,
                  `ราคา ฿${b.priceMin.toLocaleString()}–฿${b.priceMax.toLocaleString()} (กึ่งกลาง ฿${raw.x.toLocaleString()}) · Editorial ${b.editorial}/10 · ${b.provenance}`,
                  `ช่องทาง: ${b.channels}`,
                ];
              },
            },
          },
        },
        scales: {
          x: {
            type: 'logarithmic',
            min: 80,
            max: 20000,
            afterBuildTicks: (axis) => {
              const vals = isNarrow ? [100, 300, 1000, 3000, 15000] : [100, 250, 500, 1000, 2500, 6000, 15000];
              axis.ticks = vals.map((v) => ({ value: v }));
            },
            title: {
              display: true,
              text: isNarrow
                ? 'ราคาเฉลี่ยต่อแบรนด์ (THB · Log Scale · ไม่ตัดเพดาน)'
                : 'ราคาเฉลี่ยจริงต่อแบรนด์ (THB · สเกลลอการิทึม ฿80–฿20,000 แสดงครบทั้ง 100 แบรนด์โดยไม่ตัดเพดาน)',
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

  // Bind interactive filter pills + density toggle for any Bubble Map card
  function bindBubbleControls(rootEl, canvasId) {
    if (!rootEl) return;
    let activeFilter = 'all';
    let showDensity = true;
    const filterBtns = Array.from(rootEl.querySelectorAll('.bubble-filter-btn'));
    const densityBtn = rootEl.querySelector('.bubble-density-btn');
    const statusEl = rootEl.querySelector('.bubble-status-text');

    function redraw() {
      renderBubbleMap(canvasId, { filter: activeFilter, showDensity });
      if (statusEl) {
        const db = window.TH_BRANDS_DB || [];
        const cnt = db.filter((b) => {
          if (activeFilter === 'all') return true;
          if (activeFilter === 'home') return b.category === 'Home Fragrance' || b.category === 'Both';
          return b.origin === activeFilter;
        }).length;
        statusEl.textContent = `กำลังแสดง ${cnt} แบรนด์จริงบนกราฟ (+ เป้าหมาย Soulmet ฿690) · ชี้หรือแตะที่จุดใดก็ได้เพื่อดูชื่อและราคา`;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.bfilter || 'all';
        filterBtns.forEach((x) => {
          x.className = x === btn
            ? 'bubble-filter-btn px-2.5 py-1 rounded-full bg-[#1e1b4b] text-[#fff6ec] font-medium'
            : 'bubble-filter-btn px-2.5 py-1 rounded-full border border-[var(--border)] bg-[#ffffff] text-[var(--muted)] hover:text-[#1e1b4b]';
        });
        redraw();
      });
    });

    if (densityBtn) {
      densityBtn.addEventListener('click', () => {
        showDensity = !showDensity;
        densityBtn.textContent = showDensity ? 'ฟอง 5 Tier: ON' : 'ฟอง 5 Tier: OFF';
        densityBtn.className = showDensity
          ? 'bubble-density-btn px-2.5 py-1 rounded-full bg-[#f5ecff] text-[#7c3aed] border border-[#7c3aed]/30 font-medium'
          : 'bubble-density-btn px-2.5 py-1 rounded-full border border-[var(--border)] bg-[#ffffff] text-[var(--muted)]';
        redraw();
      });
    }

    redraw();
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
          backgroundColor: 'rgba(225, 29, 72, 0.16)',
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
          { label: 'Entry SME (฿300–449)', data: [5, 4, 8, 6], backgroundColor: C.soft, borderRadius: 6 },
          { label: 'Target Mid-SME (฿590–890)', data: [8, 7.5, 8, 9], backgroundColor: C.sage, borderRadius: 6 },
          { label: 'Niche / Luxury (฿1,600+)', data: [9.5, 9, 6, 9.5], backgroundColor: C.ink, borderRadius: 6 },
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
    const A = window.SOULMET_ASSUMPTIONS || { gatePct: 25, fees: { direct: [0, 45], th_mkt: [0.18, 35] }, modernTradeGp: 0.42, adsPct: 0.15 };
    const feeOf = (k) => Math.round(retail * A.fees[k][0] + A.fees[k][1]);
    const mkt = Math.round(retail * A.adsPct); // 104
    const gpMap = {
      direct: { label: 'IG / Line Direct (~฿45 Ship)', cost: feeOf('direct') },
      shopee: { label: 'Shopee / TikTok (~18% + ฿35)', cost: feeOf('th_mkt') },
      modern: { label: 'Modern Trade (~42% GP)', cost: Math.round(retail * A.modernTradeGp) },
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
        <div class="p-3 rounded-xl bg-[#ffffff] border border-[var(--border)]"><div class="text-[11px] text-[var(--muted)]">COGS รวม (หัวน้ำหอม+ขวด+OEM)</div><div class="font-bold text-[#1e1b4b]">฿${frag + pack + oem} (${(((frag + pack + oem) / retail) * 100).toFixed(1)}%)</div></div>
        <div class="p-3 rounded-xl bg-[#ffffff] border border-[var(--border)]"><div class="text-[11px] text-[var(--muted)]">Channel GP &amp; ขนส่ง</div><div class="font-bold text-[#7c3aed]">-฿${chan.cost} (${((chan.cost / retail) * 100).toFixed(1)}%)</div></div>
        <div class="p-3 rounded-xl bg-[#ffffff] border border-[var(--border)]"><div class="text-[11px] text-[var(--muted)]">งบ Ads / KOL (15%)</div><div class="font-bold text-[#1e1b4b]">-฿${mkt} (15.0%)</div></div>
        <div class="p-3 rounded-xl ${(net / retail) * 100 >= (A.gatePct || 25) ? 'bg-[#059669]/10 border-[#059669]/30 text-[#065f46]' : 'bg-[#e11d48]/10 border-[#e11d48]/30 text-[#e11d48]'} border"><div class="text-[11px]">Net Contribution Margin</div><div class="font-bold text-sm">฿${net} (${pct}%)</div></div>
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
            '#6b6494',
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
      { num: 8, x: 9.2, y: 2.1, short: '[WT] ชน 49 แบรนด์ Luxury ในห้างใหญ่', name: '[WT] เลี่ยงการชน 49 แบรนด์ Luxury ในห้างใหญ่และสงครามราคา Mass (<฿300)', dx: -10, dy: 2, align: 'right' },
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
        ctx.fillStyle = 'rgba(5, 150, 105, 0.06)';
        ctx.fillRect(left, top, mx - left, my - top);
        ctx.fillStyle = 'rgba(124, 58, 237, 0.06)';
        ctx.fillRect(mx, top, right - mx, my - top);
        ctx.fillStyle = 'rgba(124, 58, 237, 0.05)';
        ctx.fillRect(left, my, mx - left, bottom - my);
        ctx.fillStyle = 'rgba(225, 29, 72, 0.05)';
        ctx.fillRect(mx, my, right - mx, bottom - my);

        // Crisp 2x2 quadrant divider lines at x = 5, y = 5
        ctx.strokeStyle = 'rgba(30, 27, 75, 0.3)';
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
        ctx.fillStyle = 'rgba(6, 95, 70, 0.85)';
        ctx.fillText(small ? 'QUICK WINS (WO)' : 'QUICK WINS · ทำทันที (WO)', left + 6, top + 5);

        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(91, 33, 182, 0.85)';
        ctx.fillText(small ? 'STRATEGIC (SO/ST)' : 'STRATEGIC BETS · เฟส 2–3 (SO / ST)', right - 6, top + 5);

        ctx.textBaseline = 'bottom';
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(76, 70, 112, 0.8)';
        ctx.fillText(small ? 'FILL-INS' : 'FILL-INS · ทำเสริมเมื่อพร้อม', left + 6, bottom - 5);

        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(225, 29, 72, 0.85)';
        ctx.fillText(small ? 'AVOID (WT)' : 'AVOID / DEFER · เลี่ยงหรือชะลอ (WT)', right - 6, bottom - 5);
        ctx.restore();
      },
      afterDatasetsDraw(chart) {
        const { ctx, chartArea } = chart;
        const small = chartArea.width < 460;
        const groups = [
          { items: quickWins, color: '#065f46' },
          { items: strategicBets, color: '#5b21b6' },
          { items: fillIns, color: '#4c4670' },
          { items: avoidDefer, color: '#be123c' },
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
              ctx.fillStyle = '#ffffff';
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
            borderColor: '#ffffff',
            borderWidth: 2,
            pointRadius: dotRadius,
          },
          {
            label: isNarrow ? 'Strategic Bets (SO/ST)' : 'Strategic Bets · SO/ST (Impact > 5, Effort > 5)',
            data: strategicBets,
            backgroundColor: C.accent,
            borderColor: '#ffffff',
            borderWidth: 2,
            pointRadius: dotRadius,
          },
          {
            label: isNarrow ? 'Fill-ins' : 'Fill-ins (Impact < 5, Effort < 5)',
            data: fillIns,
            backgroundColor: '#6b6494',
            borderColor: '#ffffff',
            borderWidth: 2,
            pointRadius: isNarrow ? 8.5 : 6.5,
          },
          {
            label: isNarrow ? 'Avoid / Defer (WT)' : 'Avoid / Defer · WT (Impact < 5, Effort > 5)',
            data: avoidDefer,
            backgroundColor: C.error,
            borderColor: '#ffffff',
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
    bindBubbleControls,
    renderPorterRadar,
    renderFourPs,
    renderValueChainWaterfall,
    renderSwotScatter,
  };

  // Auto-init charts present on initial load
  if (document.getElementById('marketTrendChart')) renderMarketTrend('th_usd');
  const compareCard = document.getElementById('compareBubbleCard');
  if (compareCard && document.getElementById('compareBubbleChart')) {
    bindBubbleControls(compareCard, 'compareBubbleChart');
  } else if (document.getElementById('compareBubbleChart')) {
    renderBubbleMap('compareBubbleChart');
  }
})();
