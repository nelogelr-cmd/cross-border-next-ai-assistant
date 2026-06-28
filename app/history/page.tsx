"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { clearHistory, getHistory } from "@/lib/history";
import type { HistoryRecord } from "@/lib/types";

export default function HistoryPage() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);

  useEffect(() => {
    setRecords(getHistory());
  }, []);

  function clearRecords() {
    clearHistory();
    setRecords([]);
  }

  return (
    <main className="page-shell">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <PageHeader
          eyebrow="Local Records"
          title="历史记录"
          description="记录保存在浏览器 localStorage 中，适合本地演示和作品集复盘。"
        />
        <button className="button-secondary" onClick={clearRecords}>
          <Trash2 size={16} />
          清空记录
        </button>
      </div>

      {records.length === 0 ? (
        <section className="panel p-8 text-center">
          <p className="text-sm font-semibold text-muted">暂无历史记录，请先在选品分析或 Listing 页面保存。</p>
        </section>
      ) : (
        <section className="grid gap-4">
          {records.map((record) => (
            <article key={record.id} className="panel p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="label">
                    {new Date(record.createdAt).toLocaleString("zh-CN")}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-ink">
                    {record.input.productName}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {record.listing.title}
                  </p>
                </div>
                <div className="grid min-w-48 grid-cols-3 gap-3 text-center">
                  <Summary label="利润率" value={`${record.analysis.profitMargin.toFixed(1)}%`} />
                  <Summary label="评分" value={`${record.analysis.score}`} />
                  <Summary label="建议" value={record.analysis.recommendation} />
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-surface p-3">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p className="mt-1 text-sm font-bold text-ink">{value}</p>
    </div>
  );
}
