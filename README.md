# Soulmet Market Intelligence & Strategy Website

3-page interactive market intelligence, brand audit, and 100-brand competitive analysis website for **Soulmet** (`@soulmet.studio`), built in a **Vivid Editorial** design system (indigo ink, violet / pink / amber accents on a warm cream gradient) with responsive Desktop, iPad, and Mobile layouts.

## Live Demo (GitHub Pages)

- **Page 1 — Thailand Market Deep-Dive & 5 Marketing Frameworks:** https://korawitjung.github.io/Soulmet_Dashboard/
- **Page 2 — Brand Soulmet (Real Product Audit + Nano Banana Visuals):** https://korawitjung.github.io/Soulmet_Dashboard/soulmet.html
- **Page 3 — Soulmet vs. Market (100-Brand Explorer & Margin Simulator):** https://korawitjung.github.io/Soulmet_Dashboard/comparison.html

## Highlights

- **100 Brands Sold in Thailand (`assets/brands-db.js`, 6 `Verified` · 94 `Market Estimate`):** 53 Thai, 6 Asia (KR/JP), and 41 Global/Western brands across 5 price tiers (`Mass: 10`, `Entry SME: 7`, `Mid / Modern Trade: 26`, `Niche: 8`, `Luxury: 49`) assigned by the midpoint of each brand's price range (Mass <฿300 · Entry ฿300–449 · Mid ฿450–1,599 · Niche ฿1,600–2,499 · Luxury ≥฿2,500) with explicit `Verified` vs `Market Estimate` provenance tags.
- **8 Interactive Chart.js Visualizations (`assets/charts.js` + `assets/brands-db.js`):** Market Trend Trajectory, All-100-Brands 2D Perceptual & Segment Bubble Map (Log Price × Editorial with filter pills & area-proportional 5-Tier density overlay), Porter's 5 Forces Radar, 4Ps Comparison, Value Chain Waterfall with live channel GP summary, SWOT/TOWS 2×2 Priority Matrix, 100-Brand Tier × Origin Stacked Bar, and 100-Brand Landscape Scatter.
- **Real Soulmet & Benchmark Visuals:** Product photography (brand-owned; see Image Credits) for Copenn, Karmakamet, PAÑPURI, Journal Boutique, and Hanky House, plus real Soulmet product photos enhanced via Nano Banana (`assets/soulmet-good-prayer-nb.jpg`, `assets/soulmet-diffuser-suite-nb.jpg`, `assets/soulmet-giftset.jpg`).
- **Three.js Ambient Motion:** Sunlit Three.js WebGL ambient motion (`assets/three-bg.js`) with `prefers-reduced-motion` support and on/off toggle.

## Run Locally

```bash
node server.mjs
```

Then open `http://127.0.0.1:8787`.

## Rebuild Vendor Assets

`assets/vendor/` (Tailwind CSS, Chart.js, a three.js subset, fonts) is generated and committed. Rebuild it only when you add Tailwind classes that are not yet in the CSS, or upgrade a library:

```bash
npm install
npm run build:vendor
```

Tailwind scans `*.html` and `assets/*.js`, so new classes in those files require a rebuild.

## Update Data

1. Edit only `assets/brands-db.js`, one brand per line. Keep the `{ }` and trailing `,`; escape apostrophes (`L\'arome`).
2. Use `provenance: 'Verified'` only when you saw the price on the brand's own page, and add `source` (URL) and `checkedAt` (`YYYY-MM-DD`).
3. Run `node scripts/check-data.mjs` (Node 18+). Fix any `ERROR` and copy the printed counts into this README.
4. Run `node server.mjs` and check all 3 pages.

## Deploy (GitHub Pages)

Push to `main`, then Settings → Pages → Deploy from branch `main` / root. Wait 1–2 minutes and open the 3 URLs above. The site is fully self-hosted (no CDN, no Google Fonts, no third-party requests), so it works offline and sends no visitor data to third parties.

## Image Credits

Competitor images (Copenn, Karmakamet, PAÑPURI, Journal Boutique, Hanky House) belong to their respective owners and are shown for comparison only. The MIT license covers the code and Soulmet's own content, not those images. Prices tagged `Market Estimate` are the team's estimates, not prices published by the brands.

## License

[MIT](./LICENSE)
