# notion-blog-claude

以 Notion 為後台的個人部落格，使用 Next.js 14 App Router 建置，部署於 Vercel。

## 技術棧

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **@notionhq/client** — Notion API 串接
- **Vercel** — 部署與 ISR

## 功能

- 左側 Topic 側邊欄，點選分類篩選文章
- 首頁列出所有 Published 文章（標題、日期、摘要、tags）
- 列表上方 Tag 篩選器 + 標題搜尋框，支援三層過濾（Topic → Tag → 搜尋）
- 文章內頁渲染 Notion block 內容
- ISR：每 60 秒重新驗證，發文後自動更新無需重新部署

## Notion Database 欄位

| 欄位 | 類型 | 用途 |
|------|------|------|
| `title` | Title | 文章標題，顯示於列表與內頁 |
| `slug` | Text | 文章網址，對應 `/posts/[slug]`，請使用英文小寫加連字號 |
| `date` | Date | 發布日期，用於排序（由新到舊） |
| `tags` | Multi-select | 細粒度標籤，顯示於文章卡片 |
| `topic` | Select | 主分類，對應左側側邊欄的導覽項目 |
| `summary` | Text | 文章摘要，顯示於列表與內頁標題下方 |
| `status` | Select | `Published` 才會顯示於網站，`Draft` 不會出現 |


## 支援的 Notion Block

| Block 類型 | 說明 |
|-----------|------|
| `paragraph` | 一般段落 |
| `heading_1` / `heading_2` / `heading_3` | 三層標題 |
| `bulleted_list_item` | 無序清單 |
| `numbered_list_item` | 有序清單 |
| `code` | 程式碼區塊（灰底等寬字體） |
| `quote` | 引用塊 |
| `divider` | 分隔線 |
| `image` | 圖片（含 caption，高度上限 512px） |

**行內樣式支援：** 粗體、斜體、刪除線、底線、inline code、超連結

> 其他 block 類型（如 `toggle`、`callout`、`table`）不會報錯，只是會被略過不顯示。

> **注意：** `slug` 欄位不可留空，否則該文章會在 build 時被略過。

## 本地開發

**0. 建立 Notion Database**

1. 在 Notion 新增一個 Database（建議設為 Private）
2. 依照上方「Notion Database 欄位」表格建立所有欄位
3. 複製 Database 的分享連結，從 URL 取得 32 碼的 `NOTION_DATABASE_ID`

**1. 安裝依賴**

```bash
npm install
```

**2. 設定環境變數**

```bash
cp .env.local.example .env.local
```

填入 `.env.local`：

```
NOTION_API_KEY=ntn_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

- `NOTION_API_KEY`：前往 [notion.so/my-integrations](https://www.notion.so/my-integrations) 建立 integration 取得
- `NOTION_DATABASE_ID`：Notion database URL 中 `notion.so/` 後的 32 碼

**3. 給 database 授權**

在 Notion database 頁面右上角 `...` → Connections → 選擇你的 integration

**4. 啟動**

```bash
npm run dev
```

打開 [http://localhost:3000](http://localhost:3000)

## 排除問題檢查清單

### 🔴 啟動時報錯

**`API token is invalid`**
- [ ] `.env.local` 檔案是否存在（不是只有 `.env.local.example`）
- [ ] `NOTION_API_KEY` 是否填入完整（`ntn_` 開頭）
- [ ] Notion integration 是否已連接到該 database（database 頁面 `...` → Connections）

**`Could not find sort property`**
- [ ] Notion 欄位名稱是否與程式碼一致（本專案欄位全為**小寫**：`title`, `slug`, `date`, `tags`, `topic`, `summary`, `status`）

**`Configuring Next.js via 'next.config.ts' is not supported`**
- [ ] 設定檔應為 `next.config.mjs`，Next.js 14 不支援 `.ts` 格式

---

### 🟡 文章沒有出現在網站上

- [ ] Notion 文章的 `status` 欄位是否設為 `Published`（大小寫須完全一致）
- [ ] `slug` 欄位是否已填寫（空白 slug 的文章會被略過）
- [ ] 本地端：是否有強制重新整理瀏覽器（`Cmd + Shift + R`）
- [ ] 部署後：ISR 快取最多 60 秒，稍等後再確認

---

### 🟡 文章內頁顯示 404

- [ ] `slug` 欄位是否有填寫
- [ ] 網址是否與 `slug` 欄位內容完全一致（區分大小寫）
- [ ] 部署環境：是否有重新部署（slug 在 build 時靜態生成，新文章需要重新 build 才會產生路由）

---

### 🟡 側邊欄的 Topic 沒有出現

- [ ] Notion 文章的 `topic` 欄位是否已填寫
- [ ] `topic` 欄位類型是否為 **Select**（單選），而非 Multi-select

---

### 🔴 Vercel 部署失敗（prerender error）

**`export path '/posts' doesn't match '/posts/[slug]'`**
- [ ] 有文章的 `slug` 欄位為空，請補填所有 Published 文章的 slug

**環境變數相關錯誤**
- [ ] Vercel 專案設定中是否已新增 `NOTION_API_KEY` 與 `NOTION_DATABASE_ID`
- [ ] 新增環境變數後是否有重新部署

---

### 🟡 Notion 內容樣式跑掉或區塊不顯示

目前支援的 block 類型：`paragraph`、`heading_1/2/3`、`bulleted_list_item`、`numbered_list_item`、`code`、`quote`、`divider`、`image`

- [ ] 使用了不支援的 block 類型（如 `toggle`、`callout`、`table`）— 這些區塊目前會被略過，不會報錯

---

## 部署到 Vercel

1. Push 到 GitHub（建議建立 **Private** repo；雖然 `.gitignore` 已排除 `.env.local`，private repo 可多一層保護，避免 git history 或其他設定檔意外暴露）
2. 在 Vercel 匯入 repo
3. 設定 Environment Variables：
   - `NOTION_API_KEY`
   - `NOTION_DATABASE_ID`
4. Deploy
