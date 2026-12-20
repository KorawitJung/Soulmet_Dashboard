// Single source of truth for channel-fee and gate assumptions (used by the margin simulator and the value-chain waterfall).
// ASSUMPTION, not a published rate card: review against the current Shopee / TikTok Shop seller fee schedule before relying on it.
// fees[channel] = [share of price, fixed ฿ per unit]. Excludes VAT, discounts, payment fees, returns and fixed costs.
window.SOULMET_ASSUMPTIONS = {
  asOf: '2026-12-20',
  gatePct: 25,
  fees: { direct: [0, 45], th_mkt: [0.18, 35], cbec: [0.25, 140],
    // สูงสุด (2026, รวม VAT, ยังไม่ได้ยืนยันกับ Seller Center): Shopee Mall 19.26% + ชำระเงิน 3.21% + PRIME 8.56% = 31.03%; ฿35 + ฿1.07/ออเดอร์
    th_max: [0.3103, 36.07],
    // TikTok Mall 13.91% + ชำระเงิน 3.21% + CGF 8.03% + affiliate 20% = 45.15% (ไม่คิดเพดาน CGF ฿199)
    tiktok_max: [0.4515, 36.07] },
  modernTradeGp: 0.42,
  adsPct: 0.15,
};
