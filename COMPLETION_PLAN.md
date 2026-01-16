# TanStack DB 翻譯完成計畫

## 現況分析

### 已完成的文件（20 個）
- ✅ 首頁 (index.mdx)
- ✅ Getting Started (3 個檔案)
- ✅ Guides (5 個檔案)
- ✅ Query Collection
- ✅ Frameworks (5 個檔案：React, Vue, Angular, Solid, Svelte)
- ✅ Collection API 參考
- ✅ Core API 參考

### 需要完成的骨架文件（13 個）

#### Collections 分類（6 個）
| 檔案 | 目前狀態 | 預估行數 |
|------|---------|----------|
| collections/electric-collection.mdx | 16 行，只有基本描述 | 80-120 |
| collections/localonly-collection.mdx | 10 行，只有一句話 | 60-100 |
| collections/localstorage-collection.mdx | 10 行，只有一句話 | 60-100 |
| collections/powersync-collection.mdx | 10 行，只有一句話 | 80-120 |
| collections/rxdb-collection.mdx | 10 行，只有一句話 | 80-120 |
| collections/trailbase-collection.mdx | 10 行，只有一句話 | 80-120 |

#### API Reference 分類（7 個）
| 檔案 | 目前狀態 | 預估行數 |
|------|---------|----------|
| reference/create-collection.mdx | 10 行，只有「準備中」訊息 | 150-200 |
| reference/create-live-query-collection.mdx | 10 行，只有「準備中」訊息 | 150-200 |
| reference/create-optimistic-action.mdx | 10 行，只有「準備中」訊息 | 120-180 |
| reference/create-transaction.mdx | 10 行，只有「準備中」訊息 | 100-150 |
| reference/live-query-collection-options.mdx | 10 行，只有「準備中」訊息 | 200-300 |
| reference/react-hooks.mdx | 10 行，只有「準備中」訊息 | 200-300 |

## 完成計畫

### 階段一：Collections 文件（優先級：高）

#### 1. Electric Collection
**來源**：需要從 TanStack DB ElectricSQL 整合文件翻譯
**內容結構**：
- 簡介：ElectricSQL 與 TanStack DB 整合說明
- 安裝指令
- 設定步驟
- 程式碼範例
- 與 Postgres 同步說明
- 限制與注意事項

#### 2. LocalOnly Collection
**來源**：本地記憶體集合使用說明
**內容結構**：
- 簡介：什麼是 LocalOnly Collection
- 使用場景（UI 狀態、臨時資料）
- 建立範例
- 注意事項（無持久化、跨分頁不共享）

#### 3. LocalStorage Collection
**來源**：瀏覽器本地儲存整合
**內容結構**：
- 簡介：使用 LocalStorage 持久化
- 安裝指令
- 設定範例
- 注意事項（容量限制、同步機制）

#### 4. PowerSync Collection
**來源**：PowerSync SQLite 整合
**內容結構**：
- 簡介：PowerSync 是什麼
- 離線優先架構說明
- 安裝與設定
- 程式碼範例

#### 5. RxDB Collection
**來源**：RxDB 整合文件
**內容結構**：
- 簡介：RxDB 與 TanStack DB 整合
- 離線優先持久化
- 複製同步功能
- 安裝與範例

#### 6. TrailBase Collection
**來源**：TrailBase 後台整合
**內容結構**：
- 簡介：TrailBase 自託管方案
- 即時同步功能
- 安裝與設定
- 使用範例

### 階段二：API Reference 文件（優先級：中）

#### 1. createCollection
**內容結構**：
- 函式簽章（TypeScript）
- 參數說明
- 回傳值說明
- 使用範例
- 注意事項

#### 2. createLiveQueryCollection
**內容結構**：
- 函式簽章
- 參數說明（collection, initialData 等）
- 回傳的 LiveQueryCollection 物件
- 使用範例

#### 3. createOptimisticAction
**內容結構**：
- 函式簽章
- 參數說明
- 樂觀更新機制說明
- 使用範例
- 錯誤處理

#### 4. createTransaction
**內容結構**：
- 函式簽章
- 交易機制說明
- 參數說明
- 使用範例
- 回滾機制

#### 5. liveQueryCollectionOptions
**內容結構**：
- 選項物件介面定義
- 每個選項的詳細說明
- 預設值
- 使用範例

#### 6. React Hooks
**內容結構**：
- useLiveQuery Hook
- 參數說明
- 回傳值說明（data, isLoading, error）
- 使用範例

## 台灣用語要求

所有新增內容必須遵守台灣用語規範：

| 原詞 | 台灣用語 |
|------|----------|
| 数据 | 資料 |
| 存储 | 儲存 |
| 服务器 | 伺服器 |
| 后端 | 後台 |
| 性能 | 效能 |
| 组件 | 元件 |
| 配置 | 設定 |
| 应用 | 應用程式 |
| 网络 | 網路 |
| 本地 | 本機 |
| 远程 | 遠端 |
| 默认 | 預設 |
| 自定义 | 自訂 |
| 构建 | 建構 |
| 文档 | 文件 |
| 文件 | 檔案 |

## 執行策略

### 方法一：從原始碼推導
1. 檢查 TanStack DB GitHub 原始碼
2. 閱讀 TypeScript 類型定義
3. 從程式碼註解和測試推導 API 用法

### 方法二：從現有類似文件擴展
1. 參考已完成的 Query Collection 文件
2. 比對各 Collection 的差異
3. 套用類似結構

### 方法三：社群資源
1. 檢查 TanStack DB 範例專案
2. 參考社群討論和 Issue
3. 使用 AI 輔助生成初步內容

## 下一步行動

1. **決定執行方法**：選擇上述方法之一或組合
2. **設定優先順序**：決定先完成哪些檔案
3. **開始執行**：逐個檔案完成翻譯
4. **驗證測試**：確保所有連結正常、程式碼可執行

## 預估工作量

| 檔案類型 | 數量 | 預估時間 |
|----------|------|----------|
| Collections 文件 | 6 | 2-3 小時 |
| API Reference 文件 | 6 | 3-4 小時 |
| 驗證與測試 | - | 1 小時 |
| **總計** | **12** | **6-8 小時** |

## 注意事項

1. **保持一致性**：所有新增內容必須使用台灣用語
2. **程式碼正確性**：所有範例程式碼必須可執行
3. **格式統一**：使用與現有檔案相同的 MDX 格式
4. **連結檢查**：確保所有內部連結正確
