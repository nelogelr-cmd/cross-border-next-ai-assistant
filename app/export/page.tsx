"use client";

import { useEffect, useMemo, useState } from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { getHistory } from "@/lib/history";
import type { HistoryRecord } from "@/lib/types";

export default function ExportPage() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const latest = records[0];
  const report = useMemo(() => (latest ? buildReport(latest) : ""), [latest]);

  useEffect(() => {
    setRecords(getHistory());
  }, []);

  function downloadReport() {
    if (!report) {
      return;
    }

    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cross-border-product-report.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="Export"
        title="报告导出"
        description="基于最近一次保存的分析记录生成文本报告，用于求职作品集展示或选品复盘。"
      />

      {!latest ? (
        <section className="panel p-8 text-center">
          <p className="text-sm font-semibold text-muted">暂无可导出的记录，请先保存一次选品分析或 Listing。</p>
        </section>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <section className="panel p-5">
            <p className="label">Report Preview</p>
            <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-surface p-4 text-sm leading-7 text-ink">
              {report}
            </pre>
          </section>

          <aside className="panel h-fit p-5">
            <p className="label">导出设置</p>
            <h3 className="mt-2 text-xl font-bold text-ink">{latest.input.productName}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              当前版本导出为 TXT，便于复制到简历项目说明、Notion 或作品集页面。
            </p>
            <button className="button-primary mt-5 w-full" onClick={downloadReport}>
              <Download size={16} />
              下载报告
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

function buildReport(record: HistoryRecord) {
  return `跨境电商 AI 选品与 Listing 优化报告

生成时间：${new Date(record.createdAt).toLocaleString("zh-CN")}
商品名称：${record.input.productName}

一、选品分析
- 采购成本：$${record.input.purchaseCost}
- 售价：$${record.input.salePrice}
- 物流成本：$${record.input.shippingCost}
- 平台佣金：$${record.input.platformCommission}
- 竞品数量：${record.input.competitorCount}
- 搜索热度：${record.input.searchHeat}/100
- 预计利润：$${record.analysis.profit.toFixed(2)}
- 利润率：${record.analysis.profitMargin.toFixed(1)}%
- 选品评分：${record.analysis.score}/100
- 评分公式：综合评分 = 利润评分 × 40% + 热度评分 × 30% + 竞争评分 × 30%
- 上架建议：${record.analysis.recommendation}
- 判断理由：${record.analysis.reason}

二、Listing 初稿
Title:
${record.listing.title}

Bullet Points:
${record.listing.bullets.map((bullet, index) => `${index + 1}. ${bullet}`).join("\n")}

Product Description:
${record.listing.description}

Search Keywords:
${record.listing.keywords}

Ad Copy:
${record.listing.adCopy}
`;
}
