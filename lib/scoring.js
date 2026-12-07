/**
 * Market Opportunity Score (0-100) & Profit Calculator utilities.
 * Note: Market Score is an analytical estimate based on available indicators,
 * not a guarantee of future sales.
 */

export function calculateMarketScore({
  demandLevel = 'medium',
  competitionLevel = 'medium',
  trendDirection = 'stable',
  trendPercent = 0,
  searchInterest = 50,
  dataType = 'demo',
}) {
  const demandPoints = demandLevel === 'high' ? 34 : demandLevel === 'medium' ? 22 : 10;
  const competitionPoints = competitionLevel === 'low' ? 28 : competitionLevel === 'medium' ? 18 : 8;

  let trendPoints = 10;
  if (trendDirection === 'up') {
    trendPoints = Math.min(24, 14 + Math.round(Math.max(0, trendPercent) * 0.35));
  } else if (trendDirection === 'down') {
    trendPoints = Math.max(2, 10 - Math.round(Math.abs(trendPercent) * 0.3));
  }

  const interestPoints = Math.min(10, Math.round((searchInterest / 100) * 10));
  const dataQualityPoints = dataType === 'verified' ? 4 : dataType === 'estimated' ? 3 : 2;

  const total = Math.max(0, Math.min(100, demandPoints + competitionPoints + trendPoints + interestPoints + dataQualityPoints));

  return {
    score: total,
    breakdown: {
      demandPoints,
      competitionPoints,
      trendPoints,
      interestPoints,
      dataQualityPoints,
    },
    label: total >= 75 ? 'high' : total >= 50 ? 'medium' : 'low',
    isEstimate: true,
  };
}

export function calculateProfitMetrics({
  purchasePrice = 0,
  deliveryCost = 0,
  commissionPercent = 12,
  packagingCost = 0,
  otherExpenses = 0,
  sellingPrice = 0,
}) {
  const purchase = Math.max(0, Number(purchasePrice) || 0);
  const delivery = Math.max(0, Number(deliveryCost) || 0);
  const commissionPct = Math.max(0, Math.min(95, Number(commissionPercent) || 0));
  const packaging = Math.max(0, Number(packagingCost) || 0);
  const other = Math.max(0, Number(otherExpenses) || 0);
  const selling = Math.max(0, Number(sellingPrice) || 0);

  const commissionAmount = Math.round((selling * commissionPct) / 100);
  const fixedCosts = purchase + delivery + packaging + other;
  const totalExpenses = fixedCosts + commissionAmount;
  const grossProfit = selling - purchase;
  const netProfit = selling - totalExpenses;
  const profitMargin = selling > 0 ? Number(((netProfit / selling) * 100).toFixed(1)) : 0;
  const roi = fixedCosts > 0 ? Number(((netProfit / fixedCosts) * 100).toFixed(1)) : 0;

  const denominator = 1 - commissionPct / 100;
  const breakEvenPrice = denominator > 0 ? Math.ceil(fixedCosts / denominator) : 0;

  return {
    commissionAmount,
    fixedCosts,
    totalExpenses,
    grossProfit,
    netProfit,
    profitMargin,
    roi,
    breakEvenPrice,
    isProfitable: netProfit > 0,
  };
}

/**
 * Batch Profit Calculator used by BozorStat AI & Profit Calculator for multi-unit budgets.
 */
export function calculateBatchProfitMetrics({
  purchasePrice = 0,
  quantity = 1,
  deliveryCost = 0,
  customsImportCost = 0,
  commissionPercent = 12,
  packagingCost = 0,
  otherExpenses = 0,
  sellingPrice = 0,
}) {
  const qty = Math.max(1, Math.floor(Number(quantity) || 1));
  const unitFixedOther = (Number(deliveryCost) || 0) + (Number(customsImportCost) || 0);
  const unit = calculateProfitMetrics({
    purchasePrice,
    deliveryCost: unitFixedOther,
    commissionPercent,
    packagingCost,
    otherExpenses,
    sellingPrice,
  });

  return {
    quantity: qty,
    unitNetProfit: unit.netProfit,
    profitMargin: unit.profitMargin,
    roi: unit.roi,
    breakEvenPrice: unit.breakEvenPrice,
    totalPurchaseAmount: (Number(purchasePrice) || 0) * qty,
    totalInitialCapitalNeeded: unit.fixedCosts * qty,
    totalExpenses: unit.totalExpenses * qty,
    totalRevenue: (Number(sellingPrice) || 0) * qty,
    totalNetProfit: unit.netProfit * qty,
  };
}

export function formatUZS(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('ru-RU').format(Math.round(num)) + ' UZS';
}

export function formatCompactNumber(num) {
  const n = Number(num) || 0;
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return String(n);
}
