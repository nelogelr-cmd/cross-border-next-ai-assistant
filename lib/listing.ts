import type { ListingResult, ProductInput } from "./types";

export function generateListing(input: ProductInput): ListingResult {
  const productName = input.productName.trim() || "Selected Product";
  const points = input.sellingPoints
    .split(",")
    .map((point) => point.trim())
    .filter(Boolean);
  const primaryPoints = points.length
    ? points
    : ["practical design", "reliable quality", "easy daily use"];
  const titlePoints = primaryPoints.slice(0, 3).join(", ");

  return {
    title: `${productName} for Daily Use, ${titlePoints}, Gift-Ready Essential for Home, Travel and Work`,
    bullets: [
      `Practical upgrade: ${primaryPoints[0]} helps customers solve everyday needs with less effort.`,
      `Built for repeat use: ${primaryPoints[1] || primaryPoints[0]} supports a dependable experience at home or on the go.`,
      "Easy to carry and store: compact form factor fits travel bags, desks and small living spaces.",
      "Clear value for shoppers: combines useful features with an accessible price point for first-time buyers.",
      "Ideal gift choice: suitable for birthdays, holidays, office use and personal care routines."
    ],
    description: `${productName} is designed for shoppers who want a practical, easy-to-use product without unnecessary complexity. It focuses on ${primaryPoints.join(", ")}, making it a strong fit for everyday use, travel scenarios and gifting occasions. The listing highlights clear benefits, simple usage and value-driven positioning to improve buyer confidence.`,
    keywords: [
      productName.toLowerCase(),
      "amazon finds",
      "travel essentials",
      "practical gift",
      "daily use accessory",
      ...primaryPoints.map((point) => point.toLowerCase())
    ].join(", "),
    adCopy: `Make every day easier with ${productName}. Practical, portable and ready for your next routine.`
  };
}
