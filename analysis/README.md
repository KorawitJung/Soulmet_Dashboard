# Python analysis

```bash
pip install -r analysis/requirements.txt
node scripts/export-db.mjs              # assets/brands-db.js -> data/brands.csv
python3 analysis/build_report.py        # charts (analysis/out/*.png) + analysis/report.html
python3 analysis/pricing.py --cogs 195 --profit 300 --discount 0.1 --vat 0.07
python3 analysis/pricing.py --cogs 195 --margin 0.25
```

`fees.json` holds typical/maximum marketplace fees (2026-12-20). They come from third-party summaries of the
Shopee/TikTok Shop schedules, **not** Seller Center. Verify before pricing. Formula: see the docstring in `pricing.py`.
