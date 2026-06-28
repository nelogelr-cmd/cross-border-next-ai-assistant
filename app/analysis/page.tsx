"use client";

import { useMemo, useState } from "react";
import { Save } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { PageHeader } from "@/components/PageHeader";
import { ProductForm } from "@/components/ProductForm";
import { analyzeProduct } from "@/lib/analysis";
import { saveHistoryRecord } from "@/lib/history";
import { generateListing } from "@/lib/listing";
import { sampleProduct } from "@/lib/sample";
import type { ProductInput } from "@/lib/types";

export default function AnalysisPage() {
  const [input, setInput] = useState<ProductInput>(sampleProduct);
  const [saved, setSaved] = useState(false);
  const analysis = useMemo(() => analyzeProduct(input), [input]);

  function saveRecord() {
    saveHistoryRecord({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      input,
      analysis,
      listing: generateListing(input)
    });
    setSaved(true);
  }

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="Product Analysis"
        title="选品分析"
        description="输入产品成本、售价和市场指标，系统自动计算利润率、评分和上架建议。"
      />

      <div className="grid gap-5 lg:grid-cols-[430px_1fr]">
        <ProductForm value={input} onChange={setInput} />

        <section className="grid gap-5">
          <div className="grid gap-4 md:grid-cols-3">
            <MetricCard
              label="预计利润"
              value={`$${analysis.profit.toFixed(2)}`}
              detail="售价 - 采购 - 物流 - 佣金"
              tone={analysis.profit >= 0 ? "green" : "red"}
            />
            <MetricCard
              label="利润率"
              value={`${analysis.profitMargin.toFixed(1)}%`}
              detail="判断商业模型是否健康"
            />
            <MetricCard
              label="选品评分"
              value={`${analysis.score}/100`}
              detail="利润评分 40% + 热度评分 30% + 竞争评分 30%"
            />
          </div>

          <section className="panel p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="label">上架建议</p>
                <h3 className="mt-2 text-2xl font-bold text-ink">
                  {analysis.recommendation}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                  {analysis.reason}
                </p>
              </div>
              <button className="button-primary" onClick={saveRecord}>
                <Save size={16} />
                保存记录
              </button>
            </div>
            {saved ? (
              <p className="mt-4 text-sm font-semibold text-accent">已保存到本地历史记录。</p>
            ) : null}
          </section>

          <section className="panel p-6">
            <p className="label">评分拆解</p>
            <p className="mt-2 text-sm leading-7 text-muted">
              综合评分 = 利润评分 × 40% + 热度评分 × 30% + 竞争评分 × 30%。利润率 =
              (售价 - 采购成本 - 物流成本 - 平台佣金) / 售价。
            </p>
            <div className="mt-4 grid gap-4">
              <ScoreBar label="利润评分" value={analysis.marginScore} />
              <ScoreBar label="热度评分" value={analysis.heatScore} />
              <ScoreBar label="竞争评分" value={analysis.competitionScore} />
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <span className="text-sm font-semibold text-muted">{label}</span>
        <span className="text-sm font-bold text-ink">{value.toFixed(1)} / 100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface">
        <div className="h-full rounded-full bg-brand" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
