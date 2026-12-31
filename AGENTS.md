# Teaching-Materials：多機、跨 AI 接力合作守則

本檔同時給 Claude Code、Codex 等 AI 與 CF 本人閱讀；`CLAUDE.md` 只有一行 `@AGENTS.md`，規則只改本檔。
這個 repo 是**公開 repo**，main 分支會發布到 GitHub Pages（https://teacherhsu.github.io/Teaching-Materials/）。
回覆一律用繁體中文；程式碼、指令、檔名維持英文。

## 一、開工前（必做，不可跳過）

1. **拉最新版**：`git pull --rebase origin main`。拉不下來或有衝突時，先停下來回報，不要自行 force。
2. **讀交接紀錄**：讀 `HANDOFF.md` 最上面三筆，確認：
   - 上一棒做到哪裡
   - 哪些工作「進行中、請勿同時修改」
   - 有哪些待辦
3. **讀你要動的子專案的說明**：
   - 國語網站 `apps/mandarin/` → 先讀 `apps/mandarin/AGENTS.md`
   - 其他資料夾（`Chinese/`、`Math/`、`Timer/`…）是既有靜態頁面，除非任務明確指定，否則不要動。
4. **在 `HANDOFF.md` 最上方先寫一行「施工中」**，標明機器、AI、動哪些資料夾，commit 並 push 出去，讓其他人知道現在不要碰這些檔案。

## 二、施工中

- **同一時間只讓一個人（或一個 AI）改同一個子專案。** 看到別人標「施工中」的範圍，就不要動。
- **紅線**：
  - 公開 repo 只放 L1 無個資內容：不放學生姓名、代號、照片或 IEP。
  - 教科書課文全文、出版社大補帖原檔、第三方生字表 xlsx，都**不可以**放進 repo。
  - 注音與字音只能依教育部辭典／教育百科查證後填入，不可憑記憶。
- 不要改 repo 設定、不要改 GitHub Pages 設定、不要 force push、不要刪除別人的分支。這些事都交給 CF 決定。
- **答案一律亂序（CF 2026-12-31 確認）**：所有學習單與互動頁的選擇、選填、圈選題，正解不可固定在同一個位置；詞庫不可與題目同順序；排序題一開始不可等於正解。既有靜態頁面修改時也要一併檢查。
- **試玩與測試副本不要吃光磁碟（CF 2026-12-27 確認）**：
  - 在 repo 外做試玩版時，不要整份複製 `dist/` 或 `public/`（每份約 340 MB）。圖片資料夾用連結指到 `apps/mandarin/public/assets/`，只複製程式與資料（約 25 MB）；不要在試玩資料夾裡改圖或刪圖檔，會動到 repo 原檔。
  - 收工就刪掉自己建立的試玩副本、測試用瀏覽器資料夾與截圖；CF 還在試玩時先不刪，別人正在用的不要碰。
  - 刪除前，先把還沒進 repo 的插圖原檔、JSON 與腳本搬到 repo 外的固定資料夾（家裡 Mac 是 `~/mandarin-work/`）。暫存區重開機就可能清空，不能當存放處。

## 三、完工時（必做）

1. **驗證**：跑該子專案說明文件列出的驗證指令，全部通過才算完成；沒通過就照實寫下。
2. **commit**：訊息寫清楚改了什麼、為什麼改。
3. **寫交接**：在 `HANDOFF.md` 最上方，把自己那一行「施工中」改成完整紀錄（格式見 `HANDOFF.md` 開頭的範本）。
4. **提醒 CF 推送**：最後回覆 CF 時，**一定要附上這段提醒**：
   > 📌 本次修改已 commit：［已推送／尚未推送］到 origin/main。
   > 若尚未推送，請確認後執行 `git push origin main`，否則另一台電腦或其他 AI 會拿不到最新進度。
   > 交接紀錄已寫在 HANDOFF.md。

   CF 已經明確說「推」的話，就直接 push，並回報 push 結果（例：`abc123..def456 main -> main`）。

## 四、發生衝突時

- `git pull` 出現衝突：不要選「全部用我的版本」直接覆蓋。逐檔看過，無法判斷時停下來問 CF。
- 發現別人剛 push 的內容壞掉（build 或測試失敗）：不要直接改掉，在 `HANDOFF.md` 記錄並回報 CF。

## 五、教材插圖共用（CF 2026-12-22 確認）

各課插圖只生成一次，國語網站、學習單、Wordwall、複習卷都從同一份圖取用。

1. **唯一正本**：`apps/mandarin/public/assets/<冊別代碼>/lesson<NN>/`
   - `vocabulary/`（語詞圖，`l<NN>-<序號>.webp`）、`idioms/`（成語圖，新圖用成語本身當檔名，例 `三思而行.webp`）、`application/`（看圖題）、`story/`（課文情境圖，`scene-NN.webp`，情境描述在共用插圖索引）。
   - 跨課共用：`phrases/`（`<課次ID>-<英文>.webp`）、`picture-sentences/`、`situation/<課次ID>/`。
   - 冊別代碼＝學年＋學期（`A` 上、`B` 下）＋`G` 年級＋出版社（`H` 翰林、`K` 康軒），例：`115BG4K`＝115 學年康軒四下。
2. **哪張圖對哪個詞，只看資料，不從檔名猜**：語詞看 `apps/mandarin/public/data/<冊別代碼>/lesson<NN>.json` 的 `words[].image`，成語看同檔 `idioms[].image`（上學期檔名多半帶編號或 `-fit`）；路徑以 `/assets/` 開頭表示沿用別冊的圖。JSON 有登記就是有圖；沒有 `illustration-index` 不等於缺圖。課次 JSON 尚未建立或未登記時，查 `apps/mandarin/public/illustration-index/<冊別代碼>.json`（課次、類別、詞／情境、路徑、SHA-256）。
3. **先找，找不到才生**：已有的圖直接用；需要 PNG 時在自己電腦轉檔，轉出的檔案不放回 repo。線上網址：`https://teacherhsu.github.io/Teaching-Materials/mandarin/assets/<冊別代碼>/lesson<NN>/...`（中文檔名要網址編碼）。
4. **新生的圖放回正本**：AI 生成、畫面無字、無學生照片或個資的課文插圖，照 `apps/mandarin/AGENTS.md`「產圖規格」轉檔後放進第 1 點的資料夾，commit 並推送。
   - JSON 已寫好檔名就用完全相同的檔名。JSON 還沒有欄位時，沒有 `~/mandarin-work/` 的電腦**不要**改 JSON，改寫進共用插圖索引（既有路徑優先、不重編舊圖號），並在 `HANDOFF.md` 連結索引，交給家裡 Mac 按詞精確登記。
   - 同一個語詞或成語已經有圖就不再生；要換圖時覆蓋同名檔案、更新索引 SHA-256，並在 `HANDOFF.md` 寫明原因。
   - 更新索引後執行 `python apps/mandarin/scripts/validate_shared_illustrations.py`（需 Pillow）；完工驗證 `verify.mjs` 與 PR 檢查也會跑。
5. **不放進 repo**：出版社大補帖或課本原圖、畫面有文字的圖、有學生照片或個資的圖，留在各台電腦本機。學習單用的原始 PNG 可留原處，同一張圖已轉成 WebP 放進正本即算共用完成。
