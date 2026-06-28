# 跨境电商 AI 选品与 Listing 优化助手

一个适合求职作品集展示的 Next.js 项目，面向跨境电商新手卖家和小型工作室。

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- localStorage 本地历史记录
- 规则模拟 AI 选品评分与 Listing 生成

## 页面

- 首页：介绍项目价值和核心能力
- 选品分析：输入成本、售价、佣金、竞品和搜索热度，计算利润率、评分和上架建议
- Listing 生成：根据产品卖点生成英文标题、五点描述、产品描述、关键词和广告语
- 历史记录：使用 localStorage 保存最近 20 条记录
- 报告导出：基于最近记录生成 TXT 报告

## 选品评分公式

```text
利润率 = (售价 - 采购成本 - 物流成本 - 平台佣金) / 售价
综合评分 = 利润评分 × 40% + 热度评分 × 30% + 竞争评分 × 30%
```

## 运行步骤

```bash
cd cross-border-next-ai-assistant
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

## 说明

当前版本未接入真实 AI API，使用本地规则生成结果，便于离线演示、部署和作品集讲解。
