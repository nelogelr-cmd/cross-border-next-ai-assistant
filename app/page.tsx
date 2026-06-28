import Link from "next/link";
import { ArrowRight, BarChart3, ClipboardList, FileDown } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

const features = [
  {
    title: "快速判断产品可行性",
    description: "把成本、佣金、热度和竞品数量转化为利润率、评分和上架建议。",
    icon: BarChart3
  },
  {
    title: "生成英文 Listing 初稿",
    description: "根据产品卖点生成标题、五点描述、详情描述、关键词和广告语。",
    icon: ClipboardList
  },
  {
    title: "沉淀作品集报告",
    description: "保存本地历史记录，并导出适合复盘或作品集展示的文本报告。",
    icon: FileDown
  }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <PageHeader
            eyebrow="Cross-border E-commerce"
            title="面向新手卖家的 AI 选品与 Listing 优化工作台"
            description="这个 Next.js 作品集项目把跨境电商的选品判断、利润测算、Listing 文案生成和报告沉淀整合到一个简洁的业务工具中。"
          />
          <div className="flex flex-wrap gap-3">
            <Link href="/analysis" className="button-primary">
              开始选品分析
              <ArrowRight size={16} />
            </Link>
            <Link href="/listing" className="button-secondary">
              生成 Listing
            </Link>
          </div>
        </div>

        <div className="panel p-6">
          <p className="label">Demo Snapshot</p>
          <div className="mt-5 grid gap-4">
            <div className="rounded-lg bg-surface p-4">
              <p className="text-sm font-semibold text-muted">选品评分</p>
              <p className="mt-2 text-4xl font-bold text-brand">83 / 100</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-line p-4">
                <p className="text-sm text-muted">利润率</p>
                <p className="mt-2 text-2xl font-bold text-accent">41.0%</p>
              </div>
              <div className="rounded-lg border border-line p-4">
                <p className="text-sm text-muted">建议</p>
                <p className="mt-2 text-2xl font-bold text-ink">建议上架</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article key={feature.title} className="panel p-5">
              <Icon className="text-brand" size={24} />
              <h3 className="mt-4 text-lg font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{feature.description}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
