"use client";

import type { ProductInput } from "@/lib/types";

type ProductFormProps = {
  value: ProductInput;
  onChange: (value: ProductInput) => void;
};

function NumberField({
  label,
  value,
  suffix,
  onChange
}: {
  label: string;
  value: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-2">
      <span className="label">{label}</span>
      <div className="relative">
        <input
          className="input pr-14"
          type="number"
          min="0"
          step="0.01"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
            {suffix}
          </span>
        ) : null}
      </div>
    </label>
  );
}

export function ProductForm({ value, onChange }: ProductFormProps) {
  function update<K extends keyof ProductInput>(key: K, nextValue: ProductInput[K]) {
    onChange({ ...value, [key]: nextValue });
  }

  return (
    <section className="panel p-5">
      <div className="grid gap-4">
        <label className="grid gap-2">
          <span className="label">商品名称</span>
          <input
            className="input"
            value={value.productName}
            onChange={(event) => update("productName", event.target.value)}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField
            label="采购成本"
            value={value.purchaseCost}
            suffix="$"
            onChange={(nextValue) => update("purchaseCost", nextValue)}
          />
          <NumberField
            label="售价"
            value={value.salePrice}
            suffix="$"
            onChange={(nextValue) => update("salePrice", nextValue)}
          />
          <NumberField
            label="物流成本"
            value={value.shippingCost}
            suffix="$"
            onChange={(nextValue) => update("shippingCost", nextValue)}
          />
          <NumberField
            label="平台佣金"
            value={value.platformCommission}
            suffix="$"
            onChange={(nextValue) => update("platformCommission", nextValue)}
          />
          <NumberField
            label="竞品数量"
            value={value.competitorCount}
            onChange={(nextValue) => update("competitorCount", nextValue)}
          />
          <NumberField
            label="搜索热度"
            value={value.searchHeat}
            suffix="/100"
            onChange={(nextValue) => update("searchHeat", nextValue)}
          />
        </div>

        <label className="grid gap-2">
          <span className="label">产品卖点</span>
          <textarea
            className="input min-h-32 resize-y leading-7"
            value={value.sellingPoints}
            onChange={(event) => update("sellingPoints", event.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
