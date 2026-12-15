# Soulmet Market Intelligence & Strategy Website

3-page interactive market intelligence, brand audit, and 100-brand competitive analysis website for **Soulmet** (`@soulmet.studio`), built in a **Warm Editorial (Linen & Travertine)** design system with responsive Desktop, iPad, and Mobile layouts.

## Live Demo (GitHub Pages)

- **Page 1 — Thailand Market Deep-Dive & 5 Marketing Frameworks:** https://korawitjung.github.io/Soulmet_Dashboard/
- **Page 2 — Brand Soulmet (Real Product Audit + Nano Banana Visuals):** https://korawitjung.github.io/Soulmet_Dashboard/soulmet.html
- **Page 3 — Soulmet vs. Market (100-Brand Explorer, Satellite Map & Margin Simulator):** https://korawitjung.github.io/Soulmet_Dashboard/comparison.html

## Highlights

- **100 Real Brands Sold in Thailand (`assets/brands-db.js`):** 53 Thai, 6 Asia (KR/JP), and 41 Global/Western brands across 5 price tiers (`Mass: 8`, `Entry SME: 9`, `Mid / Modern Trade: 24`, `Niche: 13`, `Luxury: 46`) with explicit `Verified` vs `Market Estimate` provenance tags.
- **8 Interactive Chart.js Visualizations (`assets/charts.js` + `assets/brands-db.js`):** Market Trend Trajectory, STP 2D Bubble Map, Porter's 5 Forces Radar, 4Ps Comparison, Value Chain Waterfall with live channel GP summary, SWOT Impact-Effort Matrix, 100-Brand Tier × Origin Stacked Bar, and 100-Brand Landscape Scatter.
- **Real Soulmet & Benchmark Visuals:** Official product photography for Copenn, Karmakamet, PAÑPURI, Journal Boutique, and Hanky House, plus real Soulmet product photos enhanced via Nano Banana (`assets/soulmet-good-prayer-nb.jpg`, `assets/soulmet-diffuser-suite-nb.jpg`, `assets/soulmet-giftset.jpg`).
- **Interactive Satellite Strategy Map & Three.js Motion:** Leaflet + Esri World Imagery expansion map (Bangkok HQ → SEA & China CBEC) and sunlit Three.js WebGL ambient motion (`assets/three-bg.js`).

## Run Locally

```bash
node server.mjs
```

Then open `http://127.0.0.1:8787`.

## License

[MIT](./LICENSE)
