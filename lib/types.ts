export type ProductInput = {
  productName: string;
  purchaseCost: number;
  salePrice: number;
  shippingCost: number;
  platformCommission: number;
  competitorCount: number;
  searchHeat: number;
  sellingPoints: string;
};

export type ProductAnalysis = {
  profit: number;
  profitMargin: number;
  score: number;
  recommendation: "建议上架" | "小批量测试" | "暂不建议上架";
  reason: string;
  marginScore: number;
  heatScore: number;
  competitionScore: number;
};

export type ListingResult = {
  title: string;
  bullets: string[];
  description: string;
  keywords: string;
  adCopy: string;
};

export type HistoryRecord = {
  id: string;
  createdAt: string;
  input: ProductInput;
  analysis: ProductAnalysis;
  listing: ListingResult;
};
