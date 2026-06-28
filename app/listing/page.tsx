"use client";

import { useMemo, useState } from "react";
import { Save } from "lucide-react";
import { ListingPreview } from "@/components/ListingPreview";
import { PageHeader } from "@/components/PageHeader";
import { ProductForm } from "@/components/ProductForm";
import { analyzeProduct } from "@/lib/analysis";
import { saveHistoryRecord } from "@/lib/history";
import { generateListing } from "@/lib/listing";
import { sampleProduct } from "@/lib/sample";
import type { ProductInput } from "@/lib/types";

export default function ListingPage() {
  const [input, setInput] = useState<ProductInput>(sampleProduct);
  const [saved, setSaved] = useState(false);
  const listing = useMemo(() => generateListing(input), [input]);

  function saveRecord() {
    saveHistoryRecord({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      input,
      analysis: analyzeProduct(input),
      listing
    });
    setSaved(true);
  }

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="Listing Optimization"
        title="Listing 生成"
        description="输入产品名称和卖点，生成适合跨境电商平台的英文 Listing 初稿。"
      />

      <div className="grid gap-5 lg:grid-cols-[430px_1fr]">
        <div className="grid gap-4">
          <ProductForm value={input} onChange={setInput} />
          <button className="button-primary" onClick={saveRecord}>
            <Save size={16} />
            保存 Listing
          </button>
          {saved ? <p className="text-sm font-semibold text-accent">已保存到本地历史记录。</p> : null}
        </div>
        <ListingPreview listing={listing} />
      </div>
    </main>
  );
}
