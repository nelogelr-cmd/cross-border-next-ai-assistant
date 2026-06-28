import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BarChart3, ClipboardList, FileDown, History, Home } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "跨境电商 AI 选品与 Listing 优化助手",
  description: "Next.js portfolio demo for product analysis and listing optimization."
};

const navItems = [
  { href: "/", label: "首页", icon: Home },
  { href: "/analysis", label: "选品分析", icon: BarChart3 },
  { href: "/listing", label: "Listing 生成", icon: ClipboardList },
  { href: "/history", label: "历史记录", icon: History },
  { href: "/export", label: "报告导出", icon: FileDown }
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand text-sm font-bold text-white">
                AI
              </div>
              <div>
                <p className="text-sm font-semibold text-muted">Portfolio Demo</p>
                <h1 className="text-lg font-bold text-ink">跨境电商 AI 助手</h1>
              </div>
            </Link>
            <nav className="flex flex-wrap gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-muted transition hover:bg-surface hover:text-ink"
                  >
                    <Icon size={16} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
