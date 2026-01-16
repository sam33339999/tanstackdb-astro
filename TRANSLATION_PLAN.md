# TanStack DB 翻譯規劃

> 將 TanStack DB 文檔翻譯為繁體中文的 MDX 格式

## 專案資訊

- **目標網站**: https://tanstack.com/db/latest
- **目標語言**: 繁體中文 (zh-TW)
- **格式**: MDX (Markdown + JSX)
- **框架**: Astro + Starlight

## 文檔結構

根據 TanStack DB 官方文檔，翻譯內容包括以下主要部分：

```
src/content/docs/
├── index.mdx                    # 首頁
├── getting-started/
│   ├── overview.mdx             # 概觀
│   ├── quick-start.mdx          # 快速開始
│   └── installation.mdx         # 安裝
├── guides/
│   ├── live-queries.mdx         # Live Queries
│   ├── mutations.mdx            # 變更/Mutations
│   ├── schemas.mdx              # Schema 驗證
│   ├── error-handling.mdx       # 錯誤處理
│   └── collection-creators.mdx  # Collection Options Creators
├── collections/
│   ├── query-collection.mdx     # Query Collection
│   ├── electric-collection.mdx  # Electric Collection
│   ├── trailbase-collection.mdx # TrailBase Collection
│   ├── rxdb-collection.mdx      # RxDB Collection
│   ├── powersync-collection.mdx # PowerSync Collection
│   ├── localstorage-collection.mdx # LocalStorage Collection
│   └── localonly-collection.mdx # LocalOnly Collection
├── frameworks/
│   ├── react.mdx                # React 整合
│   ├── vue.mdx                  # Vue 整合
│   ├── angular.mdx              # Angular 整合
│   ├── solid.mdx                # Solid 整合
│   └── svelte.mdx               # Svelte 整合
└── reference/
    ├── core-api.mdx             # 核心 API
    ├── collection.mdx           # Collection API
    ├── create-collection.mdx    # createCollection
    └── react-hooks.mdx          # React Hooks
```

## 翻譯原則

### 1. 術語翻譯對照表

| 英文 | 中文 | 說明 |
|------|------|------|
| Collection | Collection | 保留原文，技術專有名詞 |
| Live Query | Live Query | 保留原文，技術專有名詞 |
| Optimistic Mutation | 樂觀更新/Optimistic Mutation | 首次出現加註英文 |
| Reactive | 響應式 | 標準翻譯 |
| Schema | Schema | 保留原文 |
| Sync Mode | 同步模式 | |
| SSR | SSR (Server-Side Rendering) | 保留縮寫 |
| CRUD | CRUD | 保留縮寫 |

### 2. 程式碼處理

- 所有程式碼區塊保持原文
- 註解可考慮翻譯
- 變數名、函數名保留原文

### 3. 圖片處理

原網站圖片來源：
- 部分圖片為 blob URL（無法直接使用）
- 部分圖片為 https://tanstack.com/assets/

處理方式：
1. 下載原圖並存至 `src/assets/images/`
2. 在 MDX 中使用相對路徑引用
3. 無法下載的圖片需重新製作或使用替代方案

### 4. 前置資訊 (Frontmatter)

每個 MDX 檔案需要包含：

```yaml
---
title: [中文標題]
description: [中文描述]
sidebar:
  order: [順序編號]
---
```

## MDX 語法注意事項

### 程式碼區塊

```mdx
\`\`\`tsx
import { useLiveQuery } from '@tanstack/react-db'

// 程式碼保持英文
const { data } = useLiveQuery((q) => q.from({ user: usersCollection }))
\`\`\`
```

### 組件引用

```mdx
import { Card, CardGrid } from '@astrojs/starlight/components';

<CardGrid>
  <Card title="卡片標題">內容</Card>
</CardGrid>
```

### 警告/提示框

```mdx
import { Note, Tip, Warning, Caution } from '@astrojs/starlight/components';

<Note>這是提示</Note>
<Warning>這是警告</Warning>
```

## 翻譯優先順序

### 第一階段：入門文檔
1. ✅ Overview (概觀)
2. ✅ Quick Start (快速開始)
3. ✅ Installation (安裝)

### 第二階段：核心指南
4. ✅ Live Queries (即時查詢)
5. ✅ Mutations (變更)
6. ✅ Schemas (Schema 驗證)
7. ✅ Error Handling (錯誤處理)

### 第三階段：Collection 類型
8. Query Collection
9. Electric Collection
10. 其他 Collection 類型

### 第四階段：框架整合
11. React
12. Vue
13. Angular
14. Solid
15. Svelte

### 第五階段：API 參考
16. 核心 API
17. 各個 API 詳細文檔

## 已收集的文檔內容摘要

### Overview 頁面要點
- TanStack DB 是什麼：響應式客戶端資料存儲
- 三大核心功能：Collections、Live Queries、Optimistic Mutations
- 與 TanStack Query 的關係
- 使用場景和優勢

### Quick Start 頁面要點
- 安裝指令
- 基本使用範例
- Collection 創建
- Live Query 使用
- Mutation 操作

### Live Queries 頁面要點
- 查詢語法（類 SQL）
- From、Where、Select、Join
- 聚合函數
- 分群排序
- 框架整合

## 下一步行動

1. ✅ 創建翻譯規劃文件
2. ⏳ 設置 MDX 檔案結構
3. ⏳ 開始翻譯第一個文檔（Overview）
4. ⏳ 測試 MDX 渲染
5. ⏳ 配置側邊欄導航

## 工具和資源

- **Astro Starlight 文檔**: https://starlight.astro.build/
- **MDX 語法**: https://mdxjs.com/
- **TanStack DB 官方**: https://tanstack.com/db/latest
