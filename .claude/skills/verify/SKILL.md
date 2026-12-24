---
name: verify
description: Teaching-Materials 的完工驗證：跑測試、建置與題庫檢查，並實際開啟頁面操作一輪。改完 apps/mandarin、Chinese 底下的遊戲或題庫，在 commit、開 PR、回報完成之前使用；使用者說「驗證」「檢查有沒有壞」「可以上線了嗎」時也使用。
---

# 完工驗證

## 1. 自動檢查

```bash
npm ci --prefix apps/mandarin      # 第一次，或 package-lock.json 有變動時
node .github/scripts/verify.mjs
```

PR 會自動跑同一支腳本。施工途中可用 `--only=web`、`--only=games`、`--only=import` 只跑一組，完工前要跑全部。

- **失敗**：修根本原因後重跑。不可為了通過而刪測試、放寬斷言，或把失敗改列為「未驗證」。
- **未驗證**：這台電腦缺教室密碼或本機字典。照實列給 CF，不可寫成通過。不可向 CF 索取密碼，也不可把密碼寫進任何檔案或 GitHub 設定。
- 題庫與課次不同步：用該遊戲 README 的產生器重產，不要手改 `data/*.js`。

有動到共用插圖或插圖索引，另跑 `python3 apps/mandarin/scripts/validate_shared_illustrations.py`（需 Pillow）。

## 2. 實際操作

自動檢查看不出版面跑掉、按鈕沒反應。只要學生看得到的畫面有變，就開瀏覽器走一輪。

- 國語網站：在 `apps/mandarin` 執行 `npm run build:preview && npm run preview:draft`。
- `Chinese/` 的靜態遊戲：在 repo 根目錄執行 `python3 -m http.server 8000`，開對應的 HTML。遊戲會讀共用檔，不要直接雙擊檔案。

逐項確認：

1. 從入口點進去，走完改動的那一段到結束畫面。
2. 故意答錯：第一次給提示，第二次才揭曉，而且能繼續往下。
3. 寬度 375px 沒有橫向捲動，按鈕點得到，圖片沒有被裁切。
4. 瀏覽器主控台沒有錯誤，也沒有載入失敗的檔案。
5. 改到共用元件或共用資料時，再抽一個沒有直接修改的冊別看一次。

看完關掉自己開的伺服器。沒有瀏覽器可用時，這一節全部列為「未驗證」。iPad 觸控與台灣國語語音只能在實機確認，一律列為「未驗證」，請 CF 測。

## 3. 回報

第一句寫能不能上線，接著列：

- 自動檢查的結尾統計（通過、失敗、未驗證），以及每個失敗與未驗證項目
- 實際操作看了哪些頁面，附截圖
- 需要 CF 在實機確認的項目

驗證通過不等於可以上線。合併到 main 就會發布，要等 CF 說「上線」或「推」。
