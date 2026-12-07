# HakkaGo｜客語微通勤

為都會上班族打造的 Mobile-First 客語練習 PWA。每天三分鐘練一句、聽一則生活內容，再用聊天室模擬和長輩的日常對話。

## 功能

- **通勤微任務**：腔調切換、五組生活情境句、語音播放、按住錄音互動與溫和評測卡。
- **都會客語流**：四則生活主題卡、語音模擬播放、一鍵收藏新詞。
- **長輩實戰**：三種情境、每日話題、卡詞急救包及長輩客語回覆與提示。
- **AI API**：`/api/ai/evaluate`、`/api/ai/roleplay`。設定 OpenAI Key 後呼叫模型；沒有 Key 或服務失敗時切換 Mock Mode。
- **PWA**：Manifest、主畫面圖示與手機安全區支援。

## 本機啟動

需求：Node.js 20+ 與 npm。

```bash
npm install
npm run dev
```

開啟 <http://localhost:3000>。正式建置與啟動：

```bash
npm run build
npm start
```

可選擇建立 `.env.local` 設定：

```env
OPENAI_API_KEY=your_openai_api_key
DATABASE_URL=
```

`DATABASE_URL` 為日後 PostgreSQL 整合預留；目前 MVP 的收藏、打卡狀態留在前端狀態，尚未連接資料庫。

## 推送到 GitHub

先在 GitHub 建立空白 repository，再於專案根目錄執行：

```bash
git init
git add .
git commit -m "Build HakkaGo MVP"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<repository>.git
git push -u origin main
```

## Render 自動部署

1. 登入 [Render](https://render.com/)，選 **New + → Blueprint**。
2. 連結 GitHub，選取剛推送的 repository。
3. Render 讀取根目錄 `render.yaml`，確認建立 `hakkago` Web Service。
4. 按 **Apply**。建置指令是 `npm install && npm run build`，啟動指令是 `npm start`。
5. 部署完成後，從 Render Service 頁開啟 `onrender.com` 網址。之後推送至連結分支會自動重新部署。
6. 如要啟用 AI，在 Render **Environment** 新增 `OPENAI_API_KEY` 並重新部署；不設定仍可用模擬模式展示。

`DATABASE_URL` 已在 Blueprint 留為未同步的環境變數，接上 PostgreSQL 時再填入。Render 免費服務閒置後首次載入可能需要等待喚醒。

## 專案結構

```text
app/
  api/ai/evaluate/route.ts   # 口說回饋 API
  api/ai/roleplay/route.ts   # 長輩角色扮演 API
  globals.css                # Tailwind 與全域樣式
  layout.tsx                 # Metadata、PWA 設定
  page.tsx                   # 三分頁 App
lib/data.ts                  # 客語題庫、都會流與急救回覆
public/manifest.json         # PWA Manifest
public/icon.svg              # App 圖示
render.yaml                  # Render Blueprint
```

## 語音備註

語音播放使用瀏覽器 `SpeechSynthesis`，聲音由裝置提供，不保證每個平台都有客語音色。目前按住錄音提供 MVP 互動展示，尚未透過 `MediaRecorder` 上傳音訊或進行語音辨識；模擬評測不會宣稱分析實際錄音內容。
