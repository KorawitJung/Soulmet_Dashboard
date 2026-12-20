"""Max-commission price solver.

Per-unit profit (sold at list price P, shop discount d, all platform fees on the post-discount price):
    Pd      = P * (1 - d)
    revenue = Pd / (1 + vat)                       # ex-VAT if VAT-registered (vat=0.07), else vat=0
    fees    = Pd * (commission + payment + program + affiliate + ads)
    profit  = revenue - fees - (cogs + packaging + shipping + perOrder + returnRate * returnLoss)

Required price for a target profit π (฿/unit):
    P = (π + fixed) / ((1 - d) * (1/(1+vat) - Σrates))
Required price for a target net margin m (share of ex-VAT revenue):
    P = fixed / ((1 - d) * ((1 - m)/(1+vat) - Σrates))
Infeasible when the denominator <= 0 (fees eat the whole margin).
Conservative simplifications: input-VAT credit on fees ignored; TikTok CGF ฿199/item cap ignored.
"""
import argparse, json, math, pathlib

FEES = json.loads((pathlib.Path(__file__).with_name('fees.json')).read_text())['channels']


def rates(ch, scenario='max', ads=0.0):
    c = FEES[ch]
    pick = 'max' if scenario == 'max' else 'typ'
    return c['commission'][pick] + c['payment'] + c['program'][pick] + c['affiliate'][pick] + ads


def solve_price(ch, cogs, target_profit=None, target_margin=None, scenario='max', ads=0.15,
                discount=0.0, vat=0.0, packaging=15.0, shipping=0.0, return_rate=0.03, return_loss=None):
    fixed = cogs + packaging + shipping + FEES[ch]['perOrder'] + return_rate * (cogs if return_loss is None else return_loss)
    s = rates(ch, scenario, ads)
    if target_profit is not None:
        den = (1 - discount) * (1 / (1 + vat) - s)
        num = target_profit + fixed
    else:
        den = (1 - discount) * ((1 - target_margin) / (1 + vat) - s)
        num = fixed
    return None if den <= 0 else num / den


def profit_at(ch, price, cogs, scenario='max', ads=0.15, discount=0.0, vat=0.0, packaging=15.0,
              shipping=0.0, return_rate=0.03, return_loss=None):
    pd = price * (1 - discount)
    fixed = cogs + packaging + shipping + FEES[ch]['perOrder'] + return_rate * (cogs if return_loss is None else return_loss)
    return pd / (1 + vat) - pd * rates(ch, scenario, ads) - fixed


def nice(p):  # round up to a retail-friendly ฿x90
    return None if p is None else math.ceil((p + 10) / 100) * 100 - 10


if __name__ == '__main__':
    a = argparse.ArgumentParser(description='ตั้งราคาขั้นต่ำให้ได้กำไรเป้าหมาย ภายใต้ค่าคอมมิชชันสูงสุด')
    a.add_argument('--cogs', type=float, required=True, help='ต้นทุนสินค้า ฿/ชิ้น')
    g = a.add_mutually_exclusive_group(required=True)
    g.add_argument('--profit', type=float, help='กำไรสุทธิที่ต้องการ ฿/ชิ้น')
    g.add_argument('--margin', type=float, help='กำไรสุทธิ %% ของรายได้ (เช่น 0.2)')
    a.add_argument('--ads', type=float, default=0.15)
    a.add_argument('--discount', type=float, default=0.0)
    a.add_argument('--vat', type=float, default=0.0, help='0.07 ถ้าจด VAT')
    a.add_argument('--packaging', type=float, default=15)
    a.add_argument('--shipping', type=float, default=0)
    a.add_argument('--return-rate', type=float, default=0.03)
    a.add_argument('--scenario', choices=['max', 'typ'], default='max')
    x = a.parse_args()
    print(f"{'ช่องทาง':30} {'Σค่าใช้จ่าย%':>12} {'ราคาขั้นต่ำ':>12} {'ปัดขาย':>8}")
    for ch, c in FEES.items():
        p = solve_price(ch, x.cogs, x.profit, x.margin, x.scenario, x.ads, x.discount, x.vat, x.packaging, x.shipping, x.return_rate)
        print(f"{c['label']:30} {rates(ch, x.scenario, x.ads)*100:11.2f}% " + ('   ทำไม่ได้ (ค่าธรรมเนียมเกินรายได้)' if p is None else f'{p:12,.0f} {nice(p):8,.0f}'))
