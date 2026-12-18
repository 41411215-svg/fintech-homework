# 作業 · FinTech 金融科技知識互動教學網站

採用 **Next.js (App Router)** + **MDX 互動教材** + **Supabase** 建置，專為部署至 **Vercel** 設計的金融科技知識學習平台。

## 功能特色
- **2 大 FinTech 主題課程、6 堂繁體中文實務單元**：涵蓋 FinTech ABCD、數位支付清算、Open Banking API、區塊鏈穩定幣/CBDC、AI 反洗錢/智能理財與 RegTech/FIDO 資安。
- **互動式 MDX 教材元件**：
  - `<Quiz />` 隨堂觀念測驗（即時批改與解析）
  - `<CompoundCalculator />` FinTech 複利與管理費侵蝕互動試算器
  - `<Callout />` 重點/警告提示框與程式碼語法高亮（Shiki）
- **雙模式學習進度追蹤**：
  - **免設定試用模式**：未填入 Supabase 環境變數時，自動使用瀏覽器 `localStorage` 保存進度。
  - **雲端同步模式**：填入 Supabase 環境變數並執行 `supabase/schema.sql` 後，即啟用登入註冊與 PostgreSQL 雲端同步。

## 本機開發啟動

```bash
npm install
npm run dev
```

開啟 `http://localhost:3000` 即可瀏覽。

## 啟用 Supabase 雲端同步（可選）

1. 在 Supabase 建立新專案，打開 **SQL Editor**，貼上並執行 [`supabase/schema.sql`](supabase/schema.sql)。
2. 複製 `.env.example` 為 `.env.local`，填入 `NEXT_PUBLIC_SUPABASE_URL` 與 `NEXT_PUBLIC_SUPABASE_ANON_KEY`。
3. 重新啟動 `npm run dev`。

## 部署到 Vercel

1. 將此專案推送至 GitHub / GitLab / Bitbucket。
2. 到 [Vercel](https://vercel.com/new) 匯入該 Repository。
3. 若有使用 Supabase，在 Vercel Project Settings → **Environment Variables** 填入 `NEXT_PUBLIC_SUPABASE_URL` 與 `NEXT_PUBLIC_SUPABASE_ANON_KEY`；並到 Supabase Authentication → URL Configuration 加入你的 Vercel 正式網域與 `https://<your-domain>/auth/callback`。
4. 點擊 **Deploy** 即可上線。
