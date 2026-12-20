"""Build charts + a self-contained HTML dashboard from data/brands.csv and analysis/fees.json.
Run:  node scripts/export-db.mjs && python3 analysis/build_report.py
"""
import base64, io, json, pathlib, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np, pandas as pd
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import pricing as P

ROOT = pathlib.Path(__file__).parent.parent
OUT = pathlib.Path(__file__).parent / 'out'; OUT.mkdir(exist_ok=True)
INK, VIOLET, PINK, EMER, ROSE, AMBER = '#1e1b4b', '#7c3aed', '#f472b6', '#059669', '#e11d48', '#d97706'
plt.rcParams.update({'font.family': ['Loma', 'DejaVu Sans'], 'font.size': 10, 'axes.edgecolor': '#e9d5ff', 'axes.spines.top': False, 'axes.spines.right': False,
                     'axes.titleweight': 'bold', 'axes.titlecolor': INK, 'figure.facecolor': 'white'})
TIERS = ['Mass', 'Entry SME', 'Mid / Modern Trade', 'Niche', 'Luxury']

df = pd.read_csv(ROOT / 'data/brands.csv')
mkt = df[~df.highlight]  # market = 99 brands, excluding Soulmet's own old product
imgs = {}


def save(name, fig, alt):
    fig.savefig(OUT / f'{name}.png', dpi=150, bbox_inches='tight'); buf = io.BytesIO()
    fig.savefig(buf, format='png', dpi=110, bbox_inches='tight'); plt.close(fig)
    imgs[name] = (base64.b64encode(buf.getvalue()).decode(), alt)

# 1 tier × origin
ct = mkt.pivot_table(index='tier', columns='origin', values='name', aggfunc='count', fill_value=0).reindex(TIERS).fillna(0)
fig, ax = plt.subplots(figsize=(7, 3.6)); bottom = np.zeros(len(ct))
for col, c in zip(ct.columns, [VIOLET, PINK, EMER]):
    ax.barh(ct.index, ct[col], left=bottom, color=c, label=col); bottom += ct[col].values
ax.invert_yaxis(); ax.set_title('จำนวนแบรนด์ตาม Tier (ราคากลาง) และต้นทาง'); ax.legend(frameon=False)
save('tiers', fig, 'จำนวนแบรนด์ตาม tier และ origin')

# 2 price vs editorial
fig, ax = plt.subplots(figsize=(7, 4)); sc = ax.scatter(mkt.priceMid, mkt.editorial, c=mkt.origin.map({'Thai': VIOLET, 'Asia': EMER, 'Global': PINK}), s=45, alpha=.8)
ax.set_xscale('log'); ax.axhline(7.5, color=ROSE, ls='--', lw=1); ax.text(mkt.priceMid.min(), 7.55, 'Editorial ≥ 7.5', color=ROSE, fontsize=8)
ax.axvspan(790, 1790, color=VIOLET, alpha=.07); ax.text(800, mkt.editorial.min(), 'ช่วงราคาที่เสนอ ฿790–1,790', color=VIOLET, fontsize=8)
ax.set_xlabel('ราคากลาง (฿, log)'); ax.set_ylabel('Editorial (ประมาณการ)'); ax.set_title('ราคา × Editorial · แต่ละจุดคือหนึ่งแบรนด์')
save('scatter', fig, 'scatter ราคากลางกับ editorial')

# 3 fee stack typical vs maximum
chs = list(P.FEES); lab = [P.FEES[c]['label'] for c in chs]; ads = .15
fig, ax = plt.subplots(figsize=(7.5, 3.8)); y = np.arange(len(chs))
for off, scen, a in [(-.2, 'typ', .55), (.2, 'max', 1)]:
    parts = {'ค่าคอมมิชชัน': [P.FEES[c]['commission'][scen] for c in chs], 'ชำระเงิน': [P.FEES[c]['payment'] for c in chs],
             'โปรแกรม (PRIME/CGF)': [P.FEES[c]['program'][scen] for c in chs], 'Affiliate': [P.FEES[c]['affiliate'][scen] for c in chs], 'Ads': [ads] * len(chs)}
    left = np.zeros(len(chs))
    for (k, v), c in zip(parts.items(), [VIOLET, PINK, EMER, AMBER, '#94a3b8']):
        ax.barh(y + off, np.array(v) * 100, .38, left=left * 100, color=c, alpha=a, label=k if scen == 'max' else None); left += np.array(v)
    for i, t in enumerate(left): ax.text(t * 100 + .5, y[i] + off, f"{t*100:.1f}%", va='center', fontsize=8, color=INK)
ax.set_yticks(y, lab); ax.invert_yaxis(); ax.set_xlabel('% ของราคาหลังส่วนลด (จาง = typical, เข้ม = maximum)')
ax.set_title('ค่าใช้จ่ายช่องทางขาย: typical vs maximum'); ax.legend(frameon=False, fontsize=8, ncol=5, loc='upper center', bbox_to_anchor=(.5, -.18))
save('fees', fig, 'stacked bar ค่าธรรมเนียมแต่ละช่องทาง')

# 4 required price vs target profit
tp = np.linspace(0, 600, 61); fig, ax = plt.subplots(figsize=(7.5, 4))
for c, col in zip(chs, [VIOLET, '#4c1d95', PINK, ROSE, EMER]):
    ys = [P.solve_price(c, 195, p, scenario='max', discount=.1, vat=.07) for p in tp]
    ax.plot(tp, ys, color=col, lw=2, label=P.FEES[c]['label'])
ax.set_xlabel('กำไรสุทธิที่ต้องการ (฿/ชิ้น)'); ax.set_ylabel('ราคาป้าย (฿)'); ax.set_title('ราคาที่ต้องตั้ง (COGS ฿195, ลด 10%, จด VAT, commission สูงสุด)')
ax.legend(frameon=False, fontsize=8); save('curve', fig, 'เส้นราคาที่ต้องตั้งตามกำไรเป้าหมาย')

# 5 heatmap: required price by COGS x channel at 25% margin
cg = [120, 160, 195, 240, 300, 400]; M = np.array([[P.solve_price(c, g, target_margin=.25, scenario='max', discount=.1, vat=.07) or np.nan for c in chs] for g in cg])
fig, ax = plt.subplots(figsize=(7.5, 3.8)); im = ax.imshow(M, cmap='RdPu', aspect='auto')
ax.set_xticks(range(len(chs)), [P.FEES[c]['label'].replace(' (', '\n(') for c in chs], fontsize=8); ax.set_yticks(range(len(cg)), [f'฿{g}' for g in cg]); ax.set_ylabel('COGS')
for i in range(len(cg)):
    for j in range(len(chs)): ax.text(j, i, 'n/a' if np.isnan(M[i, j]) else f'{M[i,j]:,.0f}', ha='center', va='center', fontsize=8, color='white' if M[i, j] > np.nanmax(M) * .4 else INK)
ax.set_title('ราคาป้ายขั้นต่ำเพื่อกำไรสุทธิ 25% (commission สูงสุด, ลด 10%, จด VAT)'); ax.spines[:].set_visible(False)
save('heat', fig, 'heatmap ราคาขั้นต่ำตาม COGS และช่องทาง')

# table
rows = ''.join(f"<tr><td>{P.FEES[c]['label']}</td><td>{P.rates(c,'typ',.15)*100:.1f}%</td><td>{P.rates(c,'max',.15)*100:.1f}%</td>"
               + ''.join(f"<td>{(lambda p: 'n/a' if p is None else f'{p:,.0f}')(P.solve_price(c,195,t,scenario='max',discount=.1,vat=.07))}</td>" for t in (100, 200, 300)) + '</tr>' for c in chs)
kpi = f"<div class=k><b>{len(mkt)}</b>แบรนด์ในตลาด</div><div class=k><b>{(mkt.provenance=='Verified').sum()}</b>Verified</div><div class=k><b>฿{mkt.priceMid.median():,.0f}</b>ราคากลาง median</div><div class=k><b>{(mkt.editorial>=7.5).sum()}</b>Editorial ≥ 7.5</div>"
html = f"""<!doctype html><html lang=th><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Soulmet — Python analysis</title>
<style>body{{font-family:system-ui,'Noto Sans Thai',sans-serif;background:#fff6ec;color:{INK};max-width:960px;margin:auto;padding:24px}}h1{{margin:0}}.g{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:16px 0}}
.k{{background:#fff;border:1px solid #e9d5ff;border-radius:14px;padding:14px;font-size:13px}}.k b{{display:block;font-size:26px;color:{VIOLET}}}figure{{margin:20px 0;background:#fff;border:1px solid #e9d5ff;border-radius:14px;padding:12px}}img{{max-width:100%}}
table{{border-collapse:collapse;width:100%;background:#fff}}td,th{{border:1px solid #e9d5ff;padding:6px 10px;text-align:right;font-size:13px}}td:first-child,th:first-child{{text-align:left}}th{{background:{VIOLET};color:#fff}}.n{{font-size:12px;color:#6b21a8}}</style>
<h1>Soulmet · Python analysis</h1><p class=n>สร้างจาก data/brands.csv + analysis/fees.json · ค่าธรรมเนียม ณ 2026-12-20 รวบรวมจากสรุปบุคคลที่สาม ยังไม่ได้ยืนยันกับ Seller Center</p><div class=g>{kpi}</div>
{''.join(f'<figure><img alt="{a}" src="data:image/png;base64,{b}"></figure>' for b, a in imgs.values())}
<h2>ราคาป้ายขั้นต่ำ (฿) — COGS 195, ลด 10%, จด VAT, ads 15%, commission สูงสุด</h2>
<div style="overflow-x:auto"><table><tr><th>ช่องทาง</th><th>Σ% typical</th><th>Σ% max</th><th>กำไร ฿100</th><th>฿200</th><th>฿300</th></tr>{rows}</table></div></html>"""
(ROOT / 'analysis/report.html').write_text(html)
# site copy (served by server.mjs): same page + link back to the dashboard
(ROOT / 'analysis.html').write_text(html.replace('<h1>', '<p><a href="./index.html">← กลับหน้าหลัก</a> · <a href="./comparison.html">ตัวจำลองกำไร</a></p><h1>', 1))
print('ok', list(imgs))
