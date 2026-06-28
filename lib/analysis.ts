import type { ProductAnalysis, ProductInput } from "./types";

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function analyzeProduct(input: ProductInput): ProductAnalysis {
  const profit =
    input.salePrice -
    input.purchaseCost -
    input.shippingCost -
    input.platformCommission;
  const profitMargin = input.salePrice > 0 ? (profit / input.salePrice) * 100 : 0;

  const marginScore = clamp((profitMargin / 35) * 100, 0, 100);
  const heatScore = clamp(input.searchHeat, 0, 100);
  const competitionScore = clamp(100 - input.competitorCount, 0, 100);
  const score = Math.round(marginScore * 0.4 + heatScore * 0.3 + competitionScore * 0.3);

  if (score >= 72 && profitMargin >= 20) {
    return {
      profit,
      profitMargin,
      score,
      recommendation: "建议上架",
      reason: "利润率、搜索热度和竞争压力处于健康区间，适合作为首批测试产品。",
      marginScore,
      heatScore,
      competitionScore
    };
  }

  if (score >= 55 && profitMargin >= 12) {
    return {
      profit,
      profitMargin,
      score,
      recommendation: "小批量测试",
      reason: "基础指标可接受，建议通过低预算广告和少量库存验证转化。",
      marginScore,
      heatScore,
      competitionScore
    };
  }

  return {
    profit,
    profitMargin,
    score,
    recommendation: "暂不建议上架",
    reason: "利润或市场空间不足，建议重新议价、降低物流成本或更换产品。",
    marginScore,
    heatScore,
    competitionScore
  };
}
