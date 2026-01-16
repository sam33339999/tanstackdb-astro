# TanStack DB 翻譯專案結構

## 📁 專案根目錄

```
tanstackdb-astro/
├── astro.config.mjs          # Astro 配置（Starlight 主題設置）
├── package.json              # 專案依賴
├── tsconfig.json             # TypeScript 配置
├── README.md                 # 專案說明
├── TRANSLATION_PLAN.md       # 翻譯規劃文件
├── ITERATION_1_SUMMARY.md    # 迭代 1 完成摘要
├── VERIFICATION_REPORT.md    # 驗證報告
├── PROJECT_STRUCTURE.md      # 本文件
├── test-structure.sh         # 結構驗證腳本
│
├── public/                   # 靜態資源（直接訪問）
│
├── src/
│   ├── assets/
│   │   └── logo.svg          # TanStack DB logo
│   │
│   └── content/
│       ├── content.config.ts # Starlight 內容配置
│       │
│       └── docs/             # 文檔內容（MDX 格式）
│           ├── index.mdx     # 🏠 首頁
│           │
│           ├── getting-started/      # 📚 開始使用
│           │   ├── overview.mdx
│           │   ├── quick-start.mdx
│           │   └── installation.mdx
│           │
│           ├── guides/              # 📖 指南
│           │   ├── live-queries.mdx
│           │   ├── mutations.mdx
│           │   ├── schemas.mdx
│           │   ├── error-handling.mdx
│           │   └── collection-creators.mdx
│           │
│           ├── collections/         # 🗄️ Collections
│           │   ├── query-collection.mdx
│           │   ├── electric-collection.mdx
│           │   ├── trailbase-collection.mdx
│           │   ├── rxdb-collection.mdx
│           │   ├── powersync-collection.mdx
│           │   ├── localstorage-collection.mdx
│           │   └── localonly-collection.mdx
│           │
│           ├── frameworks/          # ⚛️ 框架整合
│           │   ├── react.mdx
│           │   ├── vue.mdx
│           │   ├── angular.mdx
│           │   ├── solid.mdx
│           │   └── svelte.mdx
│           │
│           └── reference/           # 📋 API 參考
│               ├── core-api.mdx
│               ├── collection.mdx
│               ├── create-collection.mdx
│               ├── live-query-collection-options.mdx
│               ├── create-live-query-collection.mdx
│               ├── create-optimistic-action.mdx
│               ├── create-transaction.mdx
│               └── react-hooks.mdx
│
└── node_modules/            # 依賴包
```

## 📊 統計信息

| 類別 | 文件數量 | 狀態 |
|------|----------|------|
| 首頁 | 1 | ✅ 完成 |
| 開始使用 | 3 | ✅ 完成 |
| 指南 | 5 | ✅ 完成 |
| Collections | 7 | ⏳ 待完善 |
| 框架整合 | 5 | ⏳ 待完善 |
| API 參考 | 8 | ⏳ 待完善 |
| **總計** | **29** | **基本框架完成** |

## 🎨 MDX 組件使用

### Starlight 內置組件

```tsx
// 卡片網格
import { Card, CardGrid } from '@astrojs/starlight/components';

<CardGrid stagger>
  <Card title="標題" icon="database">內容</Card>
</CardGrid>

// 提示框
import { Note, Tip, Warning, Caution } from '@astrojs/starlight/components';

<Note>提示訊息</Note>
<Warning>警告訊息</Warning>
```

## 🚀 快速命令

```bash
# 開發
npm run dev

# 構建
npm run build

# 預覽構建
npm run preview

# 驗證結構
./test-structure.sh
```

## 📝 MDX 前置資訊格式

```yaml
---
title: 頁面標題
description: 頁面描述
sidebar:
  order: 1  # 側邊欄順序
---
```

## 🔗 URL 路徑對應

| 文件路徑 | URL |
|----------|-----|
| `src/content/docs/index.mdx` | `/` |
| `src/content/docs/getting-started/overview.mdx` | `/getting-started/overview/` |
| `src/content/docs/guides/live-queries.mdx` | `/guides/live-queries/` |
| `src/content/docs/frameworks/react.mdx` | `/frameworks/react/` |
| `src/content/docs/reference/core-api.mdx` | `/reference/core-api/` |

## 🎯 下一步工作

- [ ] 完善各頁面的翻譯內容
- [ ] 添加代碼示例和解說
- [ ] 下載並添加官方圖片
- [ ] 配置搜索功能
- [ ] 設置多語言切換
- [ ] 部署到生產環境

## 📞 相關資源

- **TanStack DB 官方文檔**: https://tanstack.com/db/latest
- **Starlight 文檔**: https://starlight.astro.build/
- **Astro 文檔**: https://docs.astro.build/
