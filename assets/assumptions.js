// Single source of truth for channel-fee and gate assumptions (used by the margin simulator and the value-chain waterfall).
// ASSUMPTION, not a published rate card: review against the current Shopee / TikTok Shop seller fee schedule before relying on it.
// fees[channel] = [share of price, fixed ฿ per unit]. Excludes VAT, discounts, payment fees, returns and fixed costs.
window.SOULMET_ASSUMPTIONS = {
  asOf: '2026-12-20',
  gatePct: 25,
  fees: { direct: [0, 45], th_mkt: [0.18, 35], cbec: [0.25, 140] },
  modernTradeGp: 0.42,
  adsPct: 0.15,
};
