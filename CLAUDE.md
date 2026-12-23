# Teaching-Materials：多機、跨 AI 接力合作守則

> 本檔與 `AGENTS.md` 內容相同（Claude Code 讀 CLAUDE.md，其他 AI 讀 AGENTS.md）。修改時兩份同步改，以 AGENTS.md 為正本。
本檔同時給 Claude Code、Codex 等 AI 與 CF（Erato Hsu）本人閱讀；`CLAUDE.md` 的內容與本檔相同。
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

各課插圖只生成一次。國語網站、學習單、Wordwall、複習卷都從同一份圖取用，不同電腦、不同 AI 都照這一節做。

1. **唯一正本在這裡**：`apps/mandarin/public/assets/<冊別代碼>/lesson<NN>/`
   - `vocabulary/`：語詞圖，檔名是 `l<NN>-<序號>.webp`（例 `l01-03.webp`）。哪張圖是哪個語詞，查 `apps/mandarin/public/data/<冊別代碼>/lesson<NN>.json` 的 `words[].word` 和 `words[].image`，不要從檔名猜。
   - `idioms/`：成語圖。**一律查同一個 JSON 的 `idioms[].image`，不要猜檔名**：下學期新圖的檔名是成語本身（例 `三思而行.webp`），上學期多半帶編號或 `-fit`（例 `01_聞雞起舞.webp`）。路徑以 `/assets/` 開頭的是沿用別冊的圖。JSON 有登記就是有圖；沒有 `illustration-index` 不等於缺圖。
   - `application/`：我會應用的看圖題圖。
   - `story/`：課文情境插圖，採 `scene-NN.webp`，情境描述由共用插圖索引提供。
   - 跨課共用的圖：`phrases/`（照樣造短語，`<課次ID>-<英文>.webp`）、`picture-sentences/`、`situation/<課次ID>/`。
   - 冊別代碼＝學年＋學期（`A` 上、`B` 下）＋`G` 年級＋出版社（`H` 翰林、`K` 康軒），例：`115BG2H` 是 115 學年翰林二下，`115BG4K` 是 115 學年康軒四下。
2. **要用圖時先找，找不到才生**：做學習單、Wordwall、複習卷之前，先查上面的資料夾和該課 JSON，已經有的圖直接用。
   - 若課次 JSON 尚未建立、詞圖欄位待登記或需要課文情境圖，先查 `apps/mandarin/public/illustration-index/<冊別代碼>.json`（例如 `115BG3H.json`）。索引以課次、類別、詞／情境、實際相對路徑與 SHA-256 對照；既有課次 JSON 的已登記路徑優先，索引須同時更新而不可重編舊圖號。
   - 線上網址：`https://teacherhsu.github.io/Teaching-Materials/mandarin/assets/<冊別代碼>/lesson<NN>/...`（中文檔名要做網址編碼）。
   - Wordwall 或 Word 需要 PNG 時，在自己電腦上從 WebP 轉檔使用；轉出來的檔案不用放回 repo。
3. **新生的圖要放回正本**：任何電腦、任何 AI 生成的課文插圖，符合下列條件就轉成網站規格放進第 1 點的資料夾，commit 並推送，其他電腦才拿得到：
   - 是 AI 生成的圖，畫面沒有文字，沒有學生照片或個資。
   - 規格照 `apps/mandarin/AGENTS.md` 的「產圖規格」：960×960 正方形 WebP、單張 ≤300 KiB、白底、低彩度、一圖一重點。
   - 檔名照第 1 點。JSON 已經寫好檔名的（成語圖看 `idioms[].image`，語詞圖看 `words[].image`），用完全相同的檔名放進去即可。JSON 還沒有這個欄位時，沒有 `~/mandarin-work/` 的電腦**不要**改 JSON（見 `apps/mandarin/AGENTS.md`），把圖、詞與情境對照寫進共用插圖索引，並在 `HANDOFF.md` 連結索引，交給家裡 Mac 登記。Mac 登記時按詞精確匹配現有路徑，避免重畫或把既有檔名重編。
   - 更新插圖索引後執行 `python apps/mandarin/scripts/validate_shared_illustrations.py`（需 Pillow），驗證尺寸、格式、容量、路徑與雜湊。
   - 同一個語詞或成語已經有圖，就不要再生一張。要換圖時覆蓋同名檔案，並更新索引 SHA-256、在 `HANDOFF.md` 寫明原因。
4. **不放進 repo 的圖**：出版社大補帖或課本裡的原圖、畫面有文字的圖、有學生照片或個資的圖。這些留在各台電腦本機（`~/mandarin-work/`、學習單批次資料夾等）。學習單用的原始 PNG 可以留在原處，只要同一張圖已經轉成 WebP 放進正本，就算共用完成。
