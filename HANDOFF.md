# 交接紀錄（最新的寫在最上面）

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ AI 說明檔只留一份正本（PR 11，`claude/slim-ai-instructions` → main）
<!-- AUTO-RESUME: none -->
- 兩個 `CLAUDE.md` 只剩一行 `@AGENTS.md`，**規則一律改 `AGENTS.md`**。手動讀檔時看到這一行，要接著讀同資料夾的 `AGENTS.md`。
- 根目錄 `AGENTS.md` 第五節合併重複說明；CF 指示補回「新成語圖用成語本身當檔名」與「沒有 `illustration-index` 不等於缺圖」。
- `check-agent-rules`（`CLAUDE.md` 匯入、`src/` 無 `force-cache`）與共用插圖索引檢查併入 `.github/scripts/verify.mjs`，不另開 workflow。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 新增 verify skill 與 PR 自動檢查（PR 13，`ci/pr-checks-verify-skill` → main）
<!-- AUTO-RESUME: none -->
- 完工驗證統一跑 `node .github/scripts/verify.mjs`（可加 `--only=web`、`games`、`import`）；步驟與瀏覽器檢查見 `.claude/skills/verify/SKILL.md`。
- 之後每個 PR 會自動跑同一支腳本（`.github/workflows/verify.yml`），只檢查、不發布。直接推 main 不會觸發。
- **PR 綠燈不代表全部查過**：GitHub 沒有教室密碼、私有字典與 macOS 工具，課文外洩檢查等項目會列為「未驗證」，合併教材改動前要在家中 Mac 跑一次。
- `test_volumes.py` 有一支測試需要 macOS 的 `textutil`，沒有時改為略過。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 更新 115A 過期的證據句雜湊，檢查涵蓋全部欄位（PR 12，`fix/evidence-115a` → main）
<!-- AUTO-RESUME: none -->
- 原因：先前斷句改動（ce39b494）把句末「」」歸回前一句，只更新了情境探索的雜湊；其餘 194 處仍是舊值。句子位置沒變，學生看到的畫面不受影響。
- 改了 22 個 `115AG*` 課次 JSON 的 `sha`，教材文字未動。
- `tools/reading_evidence.mjs`、`scripts/check-all-evidence.mjs` 原本只查選擇題，現在也查問答、討論、段落大意、聽力、解碼等欄位。**之後改斷句，要重跑 `check-all-evidence.mjs`。**
- 驗證：家中 Mac 完整驗證全過，4,204 個雜湊全數對上。沒有開瀏覽器逐課看。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 二下第 12 課補 4 組形似字（`feat/g2b-l12-lookalikes` → main）
<!-- AUTO-RESUME: none -->
- 補第 1～4 組（主王玉、免兔、樂藥、浪狼娘），來源大補帖 04 形音輕鬆學，已對過原頁影像。第 12 課現有 7 組。
- 原因：該表組號用 Word 自動編號，儲存格是空的，抽取器無聲略過。已修 `extractors/vocab_explanations.py` 並加測試；一下、二下 24 課重抽比對，只有這課有差。
- 重產形似字跑酷、敲冰找錯字 `G2B2`，各多 3 題（玉兔、搗藥、姑娘）；復古街機快取參數 `20261224f`。

## 2026-12-23｜家中 Mac｜Claude Code｜狀態：✅ 115B 五冊內容審查完成，CF 2026-12-24 核准，已合併 main
<!-- AUTO-RESUME: none -->
- 57 課逐課審查，對照表與取捨見 `apps/mandarin/docs/review/2026-12-23-115b-content-review.md`。
- 一下、二下「一字多音」補上 20 課：`tools/polyphone_sets.py`（重新匯入課次後要重跑）。同義詞互斥在 `src/utils/synonyms.js`。
- 另含二上第 1～12 課一字多音例詞亂碼修正（獨立 commit）。
- 核准欄位已改為 `CF`／`2026-12-24`。
- 合併後重產復古街機題庫 `G3B2`、`G4B`、`G6B2`（例句改寫連帶更新），快取參數升到 `20261224e`。
- 注意：例句、提問、大意的私有改寫檔（`~/mandarin-work/<冊別>/rewrites/`）未同步；匯入器會保留已核准內容，但從空白重建會拿到舊句。二下第 12 課「姑娘」在來源檔是「姑」，重新匯入要再改。

## 2026-12-23｜雲端｜Claude Code｜狀態：✅ 上學期各冊加入敲冰找錯字、句型搭橋；移除課文偵探密室（→ main）
<!-- AUTO-RESUME: none -->
- CF 2026-12-23 指示。敲冰找錯字加到上學期 9 組（`G1A`～`G6A2`），句型搭橋加到 7 組（一上沒有成對關聯詞；二上 7～12 題目不足 4 題不開）。下學期二下 7～12 因為改從例句找關聯詞，現在也有句型搭橋（4 題）。
- 句型題產生器改進：名稱沒有「……」時從例句找關聯詞、至少兩句一致才採用；兩個空格相鄰不出；「的、在、是」短語不出；讓步（即使）併入轉折家族；只借已學過的冊當干擾項。下學期既有句型題隨之小幅變動。
- **課文偵探密室已刪除**：`detective*.html/js/css`、`detective-core.js`、`detective2*`、`detective3d.js`、`data/detective-*.js`、`tools/build_detective.py`、`tools/qa/play-detective*.js`、4 支 detective 測試、`img/hub/detective.webp`、`DETECTIVE-REDESIGN.md`（共 24 檔）。年級頁 9 筆入口、遊戲大廳卡片移除；`p0-visual` 只留蛇梯與題庫基線兩項、`scene3d` 測試與 QA fixture 去掉密室部分、`p0-baseline.json` 移除密室條目。最後版本在 commit 706d086。
- 驗證：Review-Games 7 支測試全過（大富翁、蛇梯、哆寶、賓果、3D 元件）、`check_data.py` 全 ✅；Retro-Arcade 23 項、`build_data.py --check` 19 組 ✅；validate、build、check-dist 見本次推送紀錄。

## 2026-12-23｜雲端｜Claude Code｜狀態：✅ 復古街機兩款：語音口語化、答錯畫面回饋（→ main）
<!-- AUTO-RESUME: none -->
- CF 回饋：指導語音太死板重複、要更有獎勵；答錯要有對應畫面（敲冰被冰塊砸到、過橋掛在懸崖邊）。
- 台詞改口語、每種情況多句抽籤輪替；說明只在第一題念。答對有彩紙、歡呼姿勢、連對 3／5／8 題特別誇獎。答錯：敲冰掉冰塊砸頭；搭橋裂橋板一踩就斷、掛在懸崖邊再爬回來。細節見 `Chinese/Retro-Arcade/README.md`「語音與回饋」。
- 只改 `Chinese/Retro-Arcade/` 的 js／css／README 與測試，題庫沒變。
- 驗證：`node --test Chinese/Retro-Arcade/tests/` 21 項、`build_data.py --check` 10 組 ✅；jsdom 各組完整玩一局含答錯，無錯誤。推送後正式網站看畫面；iPad 與台灣國語語音實機未測。

## 2026-12-23｜雲端｜Claude Code｜狀態：✅ 115B 復古街機兩款上線：敲冰找錯字（字音字形）、句型搭橋（成對關聯詞）（→ main）
<!-- AUTO-RESUME: none -->
- CF 2026-12-23：參考紅白機經典遊戲的玩法類型，只在玩法真的幫得上該能力時做，不仿造、不為遊戲而遊戲。新資料夾 `Chinese/Retro-Arcade/`（README 有玩法與設計理由）。角色、像素圖、音效都是程式畫的原創，不載入圖片與外部資源。
- 敲冰找錯字：一排冰塊是一個語詞、有一個錯字；先敲掉錯字，再從形似字選回正字。題目沿用形似字跑酷已審的錯字（只收差一個字的），115B 十組都有（`?g=G1B`～`G6B2`）。
- 句型搭橋：句子挖掉成對關聯詞成兩個斷口，選對一組才搭得起橋。來源是課次 `sentence_patterns` 的「句型練習」已核准例句；單一關聯詞句型不出（好幾個詞都讀得通）；干擾項依句子關係分家族排除。只有三下以上六組，一下、二下的課本句型是整句仿寫，不開。
- 文意理解沒有做：動作類玩法只能當外包裝，對讀懂意思沒幫助（理由寫在 README）。
- 兩款都不計時、選項 2／3／4 跟支持程度、錯一次給提示、錯兩次揭曉、錯題隔 3 題再出、只用台灣國語語音、尊重減少動態。入口加在 `course-index.json` 115B 各冊 `reviews`（共 16 筆）。
- **課次資料或形似字跑酷重產後**，要重跑 `python3 Chinese/Retro-Arcade/tools/build_data.py` 並 `--check`。
- 驗證：`build_data.py --check` 10 組 ✅、`node --test Chinese/Retro-Arcade/tests/` 16 項、validate、build、check-dist／check-assets、工作流完整性通過；`test-*.mjs` 123 支中 3 支 situation 測試因雲端沒有教室密碼失敗（與本次無關，先前紀錄相同）。jsdom 自動把兩款各組完整玩完一局，主控台無錯誤。**雲端沒有可用的瀏覽器，畫面在推送後用正式網站看；iPad、投影與語音實機未測。**

## 2026-12-23｜家中 Mac｜Claude Code｜狀態：✅ 翰林三下、六下的寵物餵食、朗讀打怪、形似字跑酷上線（`feat/115b-g3-g6-games` → main）
<!-- AUTO-RESUME: none -->
- 115B 五冊至此都有這三款。代號 `G3B`（1～6 課）、`G3B2`（7～12 課）、`G6B`（1～6 課）、`G6B2`（7～9 課，六下只有 9 課）；入口在年級頁「綜合複習」。
- 跑酷錯字逐題看過，剔除 26 個其實是真詞或通用寫法的選項（溜達、追根究底、年後、巷口等），規則在 `build_shape_run.py` 的 `EXCLUDE_WRONG`。「繫」單念用同音字「記」代念。
- 驗證：兩支產生器 `--check` 19 組全過、朗讀遊戲測試 48 項、validate、build、check-dist；瀏覽器開過 12 個頁面並各玩一局。棋盤四款與偵探密室 115B 仍未做。真實麥克風未測。

## 2026-12-23｜家中 Mac｜Claude Code｜狀態：✅ 115BG6H 共用插圖登記、同詞圖跨冊沿用；上學期五冊確認沒有缺圖（`feat/115b-link-shared-illustrations` → main）
<!-- AUTO-RESUME: none -->
- 六下第 1～9 課：登記共用插圖 171 張（語詞 103、成語 68）。依索引精確對詞與 SHA-256，171 張做成總覽看過。
- 跨冊沿用：別冊已有同詞同義的圖，直接指過去，不複製、不重畫。三下 20 張（語詞 6、成語 14）、六下 3 張（經濟、出版、並駕齊驅）。登記在 `apps/mandarin/tools/dabutie/reused_illustrations.json`，`link_shared_illustrations.py` 會一起處理；成語圖路徑可寫 `/assets/<來源冊>/...`。
- 重建腳本 `rebuild_115b_hanlin.sh` 改為兩冊都會自動登記共用圖（原本只有三下，六下重建會掉成語圖標記）。
- 仍待產圖（等 CF 說可以用 Codex 額度）：三下語詞 117、成語 22、短語 36；六下語詞 39、成語 6、短語 27。清單：`python3 tools/dabutie/mark_pending_images.py --volume <冊> --list`。
- 課文情境圖（`story/`，六下 28 張、三下 15 張）網站目前沒有對應欄位，只供學習單與複習卷使用。
- **上學期五冊沒有缺圖**：語詞 822、成語 346、短語 104 張全部已登記，檔案都在。若有電腦回報 G1、G3、G4、G6 上學期缺圖，先檢查找圖方式：上學期成語檔名帶編號或 `-fit`（例 `01_聞雞起舞.webp`、`01_難能可貴-fit.webp`），用 `<成語>.webp` 猜檔名，346 個只找得到 12 個。**一律讀課次 JSON 的 `idioms[].image`／`words[].image`，不要猜檔名。** 上學期也沒有 `illustration-index`，沒有索引不等於缺圖。
- 守則更正（CF 2026-12-23 同意）：`AGENTS.md`／`CLAUDE.md` 第五節原寫「成語圖檔名就是成語」，改為一律查課次 JSON。
- 驗證：validate、pytest 131、build、check-dist、check-assets、工作流完整性、123 支 `test-*.mjs` 全過；瀏覽器看過六下語詞卡與三下成語關卡。

## 2026-12-23｜Windows｜Claude Code｜狀態：✅ 115BG6H L01 共用插圖整合（圖已放正本，待家中 Mac 登記）
<!-- AUTO-RESUME: none -->
- 將六下第 1 課學習單的 17 張插圖放入 `apps/mandarin/public/assets/115BG6H/lesson01/`：語詞 8、成語 8、情境 1。由學習單成品取出 960×960 原圖轉檔，本機沒有原始檔，生成工具未確認。對照與 SHA-256 見 [115BG6H 插圖索引](apps/mandarin/public/illustration-index/115BG6H.json)。
- 本課仍缺圖：語詞 逛、繫、陌生、恨不得、大剌剌、豔紅、辣椒、相得益彰；成語 惡名昭彰。
- 下一步（家中 Mac）：和 L02～09 一起執行 `python3 tools/dabutie/link_shared_illustrations.py --volume 115BG6H`，再跑 `mark_pending_images.py --volume 115BG6H`。Windows 已用 `--check` 預檢：L01～09 可連結 171 張，問題 0 筆。沒有改課次 JSON。
- 17 張逐張檢視過，無文字、無個資；均為 960×960 WebP、≤300 KiB。
- 驗證：`validate_shared_illustrations.py`（299 張）、`npm run validate`、`build`、`check-dist`／`check-assets` 通過。課文外洩檢查因無密碼略過；這次沒有跑 `test-*.mjs`。

## 2026-12-23｜Windows｜Claude Code｜狀態：✅ 115BG6H L07～09 共用插圖整合（圖已放正本，待家中 Mac 登記）
<!-- AUTO-RESUME: none -->
- 將六下學習單的 67 張 AI 插圖放入 `apps/mandarin/public/assets/115BG6H/lesson07～09/`（L07、L08 各 22 張，L09 23 張）：語詞 36、成語 22、情境 9。其中 61 張由 Codex OAuth 生成，6 張由 Antigravity 生成（L07 鑰匙、崗位；L08 職業；L09 光芒、啾啾、漲潮）。對照與 SHA-256 見 [115BG6H 插圖索引](apps/mandarin/public/illustration-index/115BG6H.json)。
- L07「並駕齊驅」沿用 `115BG3H/lesson06/idioms/`、L08「出版」沿用 `115BG4K/lesson05/vocabulary/l05-02.webp`，沒有重複放入。
- 下一步（家中 Mac）：在 `apps/mandarin/` 執行 `python3 tools/dabutie/link_shared_illustrations.py --volume 115BG6H`，再跑 `mark_pending_images.py --volume 115BG6H`。Windows 已用 `--check` 預檢：L02～09 可連結 155 張，問題 0 筆。沒有改課次 JSON。
- 67 張均為 960×960 WebP、≤300 KiB、無中繼資料；逐張檢視過，無文字、無個資。
- 驗證：`validate_shared_illustrations.py`（282 張）、`npm run validate`、`build`、`check-dist`／`check-assets` 通過。課文外洩檢查因無密碼略過；這次沒有跑 `test-*.mjs`。

## 2026-12-22｜Windows｜Claude Code｜狀態：✅ 115BG6H L02～06 共用插圖整合（圖已放正本，待家中 Mac 登記）
<!-- AUTO-RESUME: none -->
- 將六下學習單的 115 張 Codex OAuth AI 插圖放入 `apps/mandarin/public/assets/115BG6H/lesson02～06/`，每課 23 張：語詞 59、成語 38、情境 18。第 1 課沒有放（該課圖不是本次生成）。對照與 SHA-256 見 [115BG6H 插圖索引](apps/mandarin/public/illustration-index/115BG6H.json)。語詞圖號＝課次 JSON `words[]` 的順序，缺圖的號碼保留。
- 下一步（家中 Mac）：執行 `python3 tools/dabutie/link_shared_illustrations.py --volume 115BG6H`，再跑 `mark_pending_images.py --volume 115BG6H`。Windows 已用 `--check` 預檢：可連結 97 張，問題 0 筆。沒有改課次 JSON。
- 「捏一把冷汗」（L03）、「不為所動」「競走」（L04）不在課次 `words[]`，放語詞區會讓連結工具整批報錯，因此登記在 `story/`（L03 scene-04、L04 scene-04／05），描述有註明。
- 115 張均為 960×960 WebP、≤300 KiB、無中繼資料；縮圖總覽已檢視，無文字、無個資。
- 驗證：`validate_shared_illustrations.py`（215 張）、`npm run validate`、`build`＋`check-dist`／`check-assets` 通過。123 支 `test-*.mjs` 中 116 支通過；7 支失敗（situation 5 支、phrase-builder 2 支）為缺教室密碼或 Windows 路徑問題，移開本次圖檔後同樣失敗。課文外洩檢查因無密碼略過。

## 2026-12-22｜家中 Mac｜Claude Code｜狀態：✅ 115BG3H 三下 12 課、115BG6H 六下 9 課文字題上線（唯一來源 115 課本／教專），圖片待補（`feat/volumes-115b-g3-g6` → main）
<!-- AUTO-RESUME: none -->
- 來源：CF 裁定 114 大補帖不正確，這兩冊完全不讀 114。逐課來源檔在私有區 `~/mandarin-work/<冊>/source-115/`；步驟見 `apps/mandarin/docs/lesson-generation-workflow.md`「翰林三下、六下」。
- 檢查：`tools/dabutie/check_textbook_source.py` 逐條比對 115 PDF；21 課另由未參與製作的審查者逐頁對照教專，問題已修。CF 2026-12-22 決定 15 項並核准兩冊，紀錄：`apps/mandarin/docs/review/2026-12-22-115b-hanlin-decisions.md`。
- 網站共用修正：句型固定說法「條件、假設、目的」原本會把「無論……都……」「就算……也……」「為了……」講錯，已改寫（`src/activities/sentencePractice.js`）；已上線的四下第 4、10 課要等本分支合併才會更正。主旨頁與待審頁顯示合併段落；年級頁分組標題寫實際最後一課。
- 圖片：CF 指示文字題先上線、圖片留位置，**等 CF 說 Codex 額度可以再產圖**。三下第 1～6 課已接 GitHub 共用圖 85 張（語詞 49、成語 36）。待補 441 張：三下語詞 123、成語 36、短語 36；六下語詞 144、成語 75、短語 27。
  - 清單：`python3 tools/dabutie/mark_pending_images.py --volume 115BG3H --list`（六下換 115BG6H）。短語圖的畫面描述在 `phrase_builders[].rounds[].image.alt`／`prompt`。
  - 補圖：成語放 `public/assets/<冊>/lessonNN/idioms/<成語>.webp`、短語放 `public/assets/phrases/<slot>.webp`，再跑同一支腳本就會接回；語詞圖用 `scripts/fill_vocabulary_images.py` 或共用插圖索引，之後同樣重跑一次。
  - 缺圖時：語詞卡、成語卡留圖框；照樣造短語改顯示圖片描述，題目用語不叫學生看圖（`phraseBuilder.js` 的 `withoutPicture`）。
- 驗收：validate、pytest 129、build、check-dist、check-assets、123 支 `test-*.mjs` 全過；聽力稽核、課文重合 0 筆、重建冪等通過。
- 兩冊形似字組已登記到 `docs/lookalike-approved-groups.json`。短語示範自編的標「例子：」、出自課本的標「課本：」，看 `phrase_builders[].source`。`materialize-structure-blocks.mjs --write` 會動到已上線的一下、二下、四下，勿對全站跑。

## 2026-12-22｜Windows｜Codex｜狀態：✅ 115BG3H L01～06 共用插圖整合
<!-- AUTO-RESUME: none -->
- 已將三下學習單的 100 張 Codex OAuth AI 插圖放入 `apps/mandarin/public/assets/115BG3H/lesson01～06/`。49 張語詞、36 張成語、15 張課文情境圖。各課依序 14、18、17、17、17、17 張；含第二課備用語詞「擋」。第 1 課三張出版社原圖留在本機。
- 語詞、成語、情境圖的精確圖檔對照與 SHA-256 記在 [115BG3H 插圖索引](apps/mandarin/public/illustration-index/115BG3H.json)。語詞圖號依官方語詞次序保留缺圖號碼，用索引按詞匹配。課文情境採 `story/scene-NN.webp`。尚未建立本冊課次 JSON，由 Mac 匯入時直接使用索引登記到相應的資料欄位。
- 100 張圖逐張查驗均為 960×960 WebP、≤300 KiB，最大約 215 KiB；縮圖總覽已檢視，無可辨識文字或個資。檔案保留已核准圖像內容，索引連結與雜湊驗證通過。新增跨機共用索引規則及 `scripts/validate_shared_illustrations.py`。
- 網站 `npm run validate`、`build`＋`check-dist`／`check-assets` 通過。123 支 `test-*.mjs` 中 116 支通過，3 支 situation 測試因無教室密碼、4 支因 Windows 路徑或 Vite 模組解析失敗；本次未修改相關前端或測試程式。課文密文交叉檢查也因無密碼略過。

## 2026-12-22｜雲端｜Claude Code｜狀態：✅ 教材插圖共用規則寫進接力守則（`docs/shared-illustrations` → main）
<!-- AUTO-RESUME: none -->
- CF 2026-12-22 選「寫進守則」：根目錄 `AGENTS.md`／`CLAUDE.md` 新增第五節「教材插圖共用」。唯一正本是 `apps/mandarin/public/assets/<冊別代碼>/lesson<NN>/`；做學習單、Wordwall、複習卷前先找再生；新生的 AI 無字圖轉 960 WebP 放回正本並推送；出版社原圖、有字或有個資的圖不進 repo。
- `apps/mandarin/tools/dabutie/IMAGE-HANDOFF.md`：規格改成 960×960、≤300 KiB（舊的 4:3、200KB 停用），開頭指向第五節；第 1 課清單標為已放齊。
- 只改文件，沒有動圖檔、JSON 或程式。
- 驗證：`npm run validate`、`build`＋`check-dist`、工作流完整性通過；`test-*.mjs` 123 支中 3 支（situation alangyi／soup／tasty）因雲端沒有教室密碼失敗，pytest 104 中 1 支因雲端沒有 macOS `textutil` 失敗；未修改的 main 在同一環境結果相同，與本次無關。
- 沒有先推「施工中」一行：CF 要求推送前先確認。
- 配套：sped-os 新增 ADR-0054，worksheet-pipeline、wordwall-publish、kewen-fuxi 三支 skill 與複習卷 WORKFLOW 改為先用本 repo 的共用插圖、新圖放回；CF 2026-12-22 要求兩邊一起推。

## 2026-12-21｜家中 Mac｜Claude Code｜狀態：✅ 115B 三冊內容稽核補漏＋首頁一冊一按鈕（`feat/115b-audit-term-tabs` → main）
<!-- AUTO-RESUME: none -->
- 首頁：一冊一個按鈕（翰林一上、翰林一下…），依學期分兩區，目前學期在上方；`src/utils/termSchedule.js` 設定 2027-01-13 起下學期在上（上學期期末考 2027-01-12 考完隔天）。新路由 `#/grade/<年級>/<冊別代碼>` 只顯示該冊；舊的 `#/grade/<年級>` 仍可用。麵包屑、教師設定頁「回到課本」都回到單一冊別頁。
- 稽核補漏：(1) 形似字匯入器漏抓——表格在內文（不在文字方塊）或多出範本殘留列就整張略過，另有相容備援副本重複抓。修 `extractors/vocab_explanations.py`（任何位置的組號表、取前三列、組號去重、原檔漏打組號時以缺號補）。二下第 3 課 0→9、第 4 課 0→8、第 5 課 4→9、第 6 課 4→8 組；一下第 10 課、二下第 7 課去掉重複組。形似字跑酷 G2B 重建，排除真詞「老大爺」「農大」。(2) 四下第 7～12 課生字造詞在 12-10 改寫草稿步驟被清空，用 `fill_char_examples.py` 重補 88／90 字（再排除勾引、勾結、催眠、箍棒、津貼、壓抑、公署）；艘、蹼、盞由 CF 照建議指定（一艘船、腳蹼、一盞燈）。朗讀遊戲 G4B2 與 G4A（四上「勒」讀音更正未同步）重建。(3) 一下、二下「修辭小偵探」說明改為「本冊大補帖沒有修辭題」（原誤顯示教材審核中）。
- 稽核確認不是缺漏：四下說說看 5 題、多音字 4 字仍 draft 是 12-10 CF 照建議不開放；一字多義三冊皆 0（一下、二下無來源，四下待 CF 決定）；照樣造句不足 3 句（一下 L01、二下 L12、四下 L03）與一下 L02 課文地圖是來源只有 2 筆。

## 2026-12-10｜家中 Mac｜Claude Code｜狀態：✅ 115BG4K 康軒四下第 1～12 課核准上線（`feat/volume-115bg4k` → main）
<!-- AUTO-RESUME: none -->
- 範圍：康軒四下 12 課（大補帖用 114 下，課名一致）。生字 180、語詞 153、成語 72；讀懂課文（開放問答＋答案提示）、課文地圖（四年級顯示角色與段號）、句型、照樣造短語 18 組、修辭、聽聽看 36、說說看、我會應用、延伸連結；一字多義本次不做。施工計畫（私有）`~/mandarin-work/115BG4K/PLAN.md`。
- 工具：新增康軒抽取器 `tools/dabutie/extractors/kangxuan.py`（textutil 直讀 .doc，不需 Word）；重建一鍵 `tools/dabutie/rebuild_115bg4k.sh`（冪等，含圖片重寫回）；`check_source_overlap.py`（公開資料與課文 8 字比對）。
- 圖：語詞 148（虛詞 5 個不畫）、成語 72、短語 43，Codex 產、逐張審；自慚形穢、家徒四壁等改畫法避免取笑與貧困孩童。私有 PNG 在 `~/mandarin-work/115BG4K/`。
- 遊戲：寵物餵食、朗讀打怪、形似字跑酷 `G4B`（1～6 課）／`G4B2`（7～12 課），年級頁入口已加。
- 審查：Claude 以國語教師＋兒童心理角度兩輪嚴格審查修正 147 項（紀錄 `apps/mandarin/docs/review/2026-12-10-115bg4k-L01-06.md`、`-L07-12.md`）。CF 2026-12-10「照建議核准上線」：椎心泣血用颱風毀果園；刪罕用形似字癩、詛、傀、浹；第 2、3 課說說看各留 3 題（其餘 draft）；依樣畫葫蘆取貶義；20 個讀音照現值裁定；多音字遺、勾、藉、養不開放；語詞／成語解釋短版 59 則套用（原文留 meaning_original）。
- 驗收：validate、全部 test-*.mjs、pytest 104、check-workflow-completeness、sync-review-coverage、audit-listening（115BG4K PASS 36）、build＋check-dist（無草稿）、check-assets、遊戲 --check／check_data／測試 48＋133；瀏覽器手機與平板看過年級頁、課首頁、課文地圖、語詞卡。L0：未帶姓名名單；命中皆為既有誤判（HANDOFF「106支 scripts」等、workflow 389 行）或官方語詞解釋原文 meaning_original（四上同樣公開）與審查紀錄自寫長句。
- 後續（不急）：115 下官方大補帖拿到後比對生字表與課文；四下棋盤四款與偵探密室未做；一字多義（09 有來源，每課 30～50 義項）待 CF 決定。
## 2026-12-09（深夜）｜家中 Mac｜Claude Code｜狀態：✅ 一下、二下語詞圖上線（feat/115b-vocab-images → main）
<!-- AUTO-RESUME: none -->
- 語詞卡插圖：一下 142／169、二下 174／194（虛詞等 47 個依判斷不畫）。Codex OAuth 產圖（新工具 `tools/gen_vocab_images.py`），國語教師＋兒童心理角度逐張審，重畫 8 張（拉、一樣、錯字、哭、決定、慢慢、橙色、砍倒），「字」改不畫。
- `fill_vocabulary_images.py` 支援 115B、`--max-kib`、manifest 的 skip 與多份 manifest；圖 960×960、平均 33 KiB。
- 私有原圖 PNG 與 manifest 在 `~/mandarin-work/<冊別>/vocab-images/`，可直接用於 Wordwall／學習單；審核紀錄 `vocab-image-review-2026-12-09.md`。

## 2026-12-09（深夜二）｜家中 Mac｜Claude Code｜狀態：✅ 一下、二下六個模組核准上線（`feat/115b-modules` 已合併 main）
<!-- AUTO-RESUME: none -->
- 範圍：一下、二下第 1～12 課的聽聽看、課文結構、我會應用、照樣造短語、說說看、延伸連結，全部 `draft`；正式站看不到（dist 已驗證零草稿）。
- 數量：聽聽看 84 題（一下每課 3、二下每課 4，明碼自編短句）；結構角色 23 課（一下第 2 課結構表無標籤）；應用 24 課（一下看圖 36 張圖、二下短文）；照樣造短語 26 組／52 張圖（二下第 6、12 課課本沒有短語）；說說看 204 題（含 115A）；筆順延伸連結 24 則。
- 做法與正本位置寫進 `apps/mandarin/docs/lesson-generation-workflow.md`「下學期冊別的六個網站自編模組」。程式改動：說說看核准後原開放題不再出現在讀題（`from_reading_question`）、`filter-build-data` 濾討論題、應用看圖題支援 `image_prompt`（`gen_phrase_images.py` 一起產）、匯入器重跑保留網站自編內容、`test-phrase-builder-flow` 以核准後樣子走草稿並確認正式模式看不到。
- Claude 已先以國語教師＋兒童心理觀點審過並修正（細節在 `apps/mandarin/docs/review/2026-12-09-115b-modules.md` 開頭）；聽聽看在核准前 `modules.listening.status` 維持 `missing`。
- 驗收：123 支 test-*、validate、build、check-dist、check-workflow-completeness、pytest 75 項全過；`audit-listening-content --strict` 失敗的都是 115A 舊題（main 同樣失敗），115B 零筆；草稿與官方課文無連續 8 字相同；變動檔 L0 通過（未帶姓名名單；workflow 文件第 328 行為既有誤判）。
- CF 裁定（2026-12-09）：(1) 一下第 1 課讀題改為「從課文看，這一課裡有哪些人？」（rewrites 同步改）(2) 其餘全部核准：聽聽看與延伸連結經 `apply_review.py --work` 存進 `~/mandarin-work/<冊別>/reviews/`，rewrites 的聽聽看也改 approved；短語、說說看直接改 approved；應用清單 approved 後 `apply-application-tasks.mjs --write`；聽聽看、應用模組改 available。全部閘門綠燈後合併 main。
- 未做（之後再排）：棋盤四款與偵探密室；一字多義（本冊無字義辨正來源）。

## 2026-12-09（深夜）｜家中 Mac｜Claude Code｜狀態：✅ 一下、二下第 2～12 課核准上線（已合併 main）
<!-- AUTO-RESUME: none -->
- 2026-12-09 晚：CF 裁定 8 項（1B 2B 3A 4A 5B 6A 7A 8B）已改進 rewrites；二下第 10 課新增反思題（`reading_questions_extra`，`apply_rewrites.py` 新支援）；blurb 修 2 則（二下第 12 課玉兔→吳剛）。
- 生字造詞：新工具 `fill_char_examples.py` 補齊一下 208／213、二下 232／234 字（常用度≥5、讀音相符、排除清單）。
- 綜合複習遊戲：寵物餵食、朗讀打怪、形似字跑酷 `G1B`／`G1B2`／`G2B`／`G2B2` 上架（年級頁 reviews）；跑酷錯字逐題看過，剔除 17 個真詞／異體。棋盤四款與偵探密室未做。
- 2026-12-09 深夜：CF「全部核准並合併」→ 821 項改寫＋44 筆誘答核准（審核決定存 `~/mandarin-work/<冊別>/reviews/`），6 個破音字造詞教師指定（著、呢、都、吧、喝、呵）；全部閘門綠燈，`feat/volumes-115b` 合併到 main。
- 未做（之後再排）：一下、二下的聆聽、課文結構表、我會應用、照樣造短語、討論題、延伸連結；棋盤四款與偵探密室。
- 22 課匯入；成語圖 134 張（Codex OAuth，`gen_idiom_images.py`，總覽已給 CF 看）；改寫草稿由兩個子代理寫、Claude 抽查修 3 句並補 12 條成語句；誘答草稿 `~/mandarin-work/main-idea-distractors-115B-L02-12.json`；單元名稱與首頁簡介直接寫入 JSON。
- 讀音：多音字依大補帖語詞解釋對簡編本義項判定；語詞注音因教育百科 HTTP 429 改用簡編本離線詞庫（新工具 `apply_word_zhuyin_concised.py`，覆寫檔 `~/mandarin-work/<冊別>/word-zhuyin-overrides.json`）。CF 已確認全部 86 筆（謝謝＝ㄒㄧㄝˋ ˙ㄒㄧㄝ、一步一步＝ㄧˊ ㄅㄨˋ ㄧˊ ㄅㄨˋ、兒＝ㄦˊ），已改為教師裁定字串。
- 修匯入器：略過 Word 鎖定檔 `~$*`（一下第 9 課抓錯檔）；段落大意課界 regex 只收數字（「下課」被當課界）；低年級成語例句同行與行首「⎢」；Word EQ 專名號欄位碼殘留（二下第 10、11 課語詞解釋）；直書括號「︵︶」→「（）」。`fetch-word-zhuyin.mjs` 加 `--delay`；`test-main-idea.mjs` 課數改讀 course-index。pytest 74 項。
- Word 轉檔卡相容模式（一下第 10 課、二下第 7 課）：手動另存，作法寫進 `docs/lesson-generation-workflow.md`。
- 驗收：只剩 `test-idiom-sentence-contexts`（等 CF 核准）；其餘 test-*、validate、build、check-dist、pytest 全過；變動檔 L0 通過（兩筆既有誤判：test_extractors.py:28、workflow 文件第 324 行）。
- 下一步：CF 審核 `?preview=1#/review/<課次>`（22 課）→ `apply_review.py --work`；語詞例句與誘答另列清單核准 → 全綠才合併。未做：聆聽、課文結構表、應用任務、照樣造短語、討論題、延伸連結。

## 2026-12-09（晚上）｜家中 Mac｜Claude Code｜狀態：✅ 第 1 課補齊且 CF 已審核（分支 `feat/volumes-115b`，可合併）
<!-- AUTO-RESUME: none -->
- CF 指示：(1) 生圖呼叫 Codex (2) 呀＝˙ㄧㄚ、著＝˙ㄓㄜ、哇＝˙ㄨㄚ 已確認，override 改為教師裁定 (3) 補齊第 1 課。
- 成語：低年級 05 PDF 是雙欄，兩條成語的解釋會交錯；改讀 05 WORD 版（`extractors/idioms.py` 支援 .doc、「例：」開頭例句）。11 張成語理解圖用 `tools/dabutie/gen_idiom_images.py`（Codex OAuth，畫面描述在 `idiom_image_prompts.json`，960×960 WebP、square-contain），已逐張目視抽查。
- 匯入器：模組狀態為 missing 時也保留 activity（句型共用入口測試）；新增 polyphones、lookalikes、phrase_builder 大項。`sync-review-coverage.mjs --write` 已跑。`test-main-idea.mjs` 課數 55→57。
- 改寫草稿（status=draft，原文在 `~/mandarin-work/<冊別>/rewrite-queue/`，改寫正本 `~/mandarin-work/<冊別>/rewrites/lesson01.json`）：語詞例句（15＋17）、成語情境句（5＋6）、句型範例、段落大意、主旨、閱讀提問與答案提示；主旨誘答 `~/mandarin-work/main-idea-distractors-115B-L01.json`。單元名稱與首頁簡介（blurb）直接寫在 JSON（不經審核流程），請 CF 一併看。
- 驗收：只剩 `test-idiom-sentence-contexts` 失敗（要求成語情境句 approved，等 CF 審核）；其餘 test-*、validate、build、check-dist、check-workflow-completeness、pytest 70 項全過；變動檔 L0 通過（未帶名單）。
- 未做：聆聽（低年級依統整活動分檔，需人工對應）、課文結構表、應用任務、照樣造短語、討論題、延伸連結、一字多義（本冊無字義辨正來源）。
- 審核（2026-12-09）：CF 核准兩課全部條目；二下「世外桃源」改用 CF 備註句，二下語詞例句第 10（探險）、12（黑）依建議改寫後核准；誘答核准者 CF。審核紀錄累積在 `~/mandarin-work/<冊別>/reviews/lesson01.json`。全套測試、build、check-dist 全過。
- （已完成）原下一步：CF 在待審頁 `#/review/115BG1H01`、`#/review/115BG2H01` 核准 → `apply_review.py` 寫回 → 再跑 `approve-main-idea-distractors.mjs --by CF` → 全套測試綠燈後才可合併。`~/mandarin-work/OWNER.txt` 保留到合併為止。

## 2026-12-09（下午）｜家中 Mac｜Claude Code｜狀態：➡️ 已接續於晚上一則（分支 `feat/volumes-115b`）
<!-- AUTO-RESUME: none -->
- CF 指示：(1) 冊別顯示「翰林一上」「翰林一下」→ 年級頁分段標題改為出版社＋年級＋學期，首頁卡片在兩冊並存時寫「翰林一上、翰林一下」（`register_course_index.py`、`generate_lessons.py` 同規則）。(2) 刪掉 10/01 遺留的 `~/mandarin-work/OWNER.txt`，已改成本次紀錄，**收工要刪**。(3) 先匯入第 1 課。
- 匯入器補低年級格式：生字表（.doc、上下冊並排、一二年級同表）、形音輕鬆學直書表格（兩字語詞跨欄）、閱讀提問（全形題號、標籤不在行尾）、短語句型（.doc、「短句練習」）。三上第 1、7、12 課新舊輸出仍逐位元相同。轉檔器加課名比對：曾發生 Word 卡住把一下的文件存成二下第 1 課，已自動擋下。
- 新增 `build_char_reference.py`：生字注音／部首／筆畫查《國語辭典簡編本》開放資料（`~/mandarin-work/moe-dict`）。多音字依本課語詞消歧（弟、還、暖、行）；「呀、著、哇」本課語詞是單字，依大補帖語詞解釋對簡編本義項定為 ˙ㄧㄚ、˙ㄓㄜ、˙ㄨㄚ，寫在 `char-reference-overrides.json` 並標「待 CF 確認」。
- 兩課資料（`public/data/115BG1H|115BG2H/lesson01.json`、course-index、hanzi 與 char-index）**未 commit**，備份在本機。原因：公開課次的完整性測試要求成語圖、核准的成語情境句、主旨、新版大項設定（形似字、一字多音、照樣造短語、句型共用入口），第 1 課都還沒做，放進來 5 支測試與 check-dist 會失敗。工具部分（不含 115B 資料）全套驗收通過。
- 待補（下一步）：成語圖 11 張、成語情境句、主旨、例句改寫（todo_rewrite）、大項設定對齊網站現況、聆聽（低年級依統整活動分檔，需另行對應）、課文結構表（低年級是原因／經過／結果，沒有段落編號）。

## 2026-12-09｜家中 Mac｜Claude Code｜狀態：✅ 完成（分支 `feat/volumes-115b`，待 CF 確認後合併）
<!-- AUTO-RESUME: none -->
- 目的：新增 115BG1H（翰林一下）、115BG2H（翰林二下）冊別設定。CF 確認 115 下與 114 下教材完全一致，大補帖放在 `~/mandarin-work/115BG1H|115BG2H/raw/大補帖/`。**本次只做設定，還沒有產出任何 115B 課次**，`public/data`、課文加密（`readings.enc.json`、`encrypt_readings.py`）都沒動。
- 匯入器（`tools/dabutie/`）：新增 `volumes.py`，登記每冊的年級、學期、生字檔名與大補帖各項來源的資料夾。一下二下的編號跟三上不同（形音輕鬆學在 04、成語在 05、短語句型在 06…），而且沒有外層「1.備課資料」。字義分析、句型總表、修辭總表這三項本冊沒有，標 `None`，抽取器回 `status: not_in_volume`，不當成缺檔。`import_lesson.py`、`convert_doc.py`、`rebuild_check.sh` 加 `--volume`（預設 115AG3H，舊指令不受影響）。
- 修了 main 上原本就壞掉的匯入器：ee42aab 移除 quiz 時漏刪 `"challenge": module_entry(... len(quiz))`，任何冊別重跑都會 NameError。
- 三上回歸：原版（只修 quiz）與新版匯入器對第 1、7、12 課同輸入重跑，lesson JSON 與 raw 抽取結果逐位元相同。
- 一下、二下第 1 課試跑（輸出在暫存區）：成語、段落大意抽得到；生字（02 只有 .doc）、短語句型（06 只有 .doc，抽取器讀 PDF）、形音輕鬆學語詞（要先 `convert_doc.py --volume` 轉檔）、閱讀提問、結構表、聆聽（依統整活動分檔）還沒抽到。**這些是下一步的匯入器適配**，不是設定問題。
- 網站與腳本：25 處 `/^115A…/` 篩選改成接受 A、B；`reading.js` 年級判斷支援 B；年級頁同年級有兩冊時分「一上／一下」兩段（單冊畫面不變）；版權頁依實際學期組字；`generate_lessons.py` 學期字樣不再寫死，`update_course_index` 同年級上下冊並存，並保留人工維護的 `reviews`（原本重寫會清掉）。新增測試 `test-grade-page-volumes.mjs`、`test-lesson-grade.mjs`、`tools/dabutie/tests/test_volumes.py`。
- 已驗：`npm run validate`、build＋check-dist、全部 `scripts/test-*.mjs`、`check-text-leak`、check-workflow-completeness、dabutie pytest 66 項全過。年級頁雙冊分段只有 fake-dom 測試，等有 115B 課次後要開瀏覽器看（含 375px）。
- 待 CF 決定：同年級有上下兩冊時，首頁卡片／年級頁大標要叫什麼（目前維持「翰林一上」，建議改「翰林一年級」）。`partdle.js` 的試算表欄位沒有 115B，入口暫時隱藏。
- `~/mandarin-work/OWNER.txt` 還留著 2026-10-01 家中 Mac 的紀錄（課文加密那次），看起來是忘了刪，本次沒動。

## 2026-11-15｜家中 Mac｜Claude｜「我會應用」五冊 55 課生活任務（2026-11-15 CF 全部核准，已合併 main 並上線）
<!-- AUTO-RESUME: none -->
- 分支 `feat/application-tasks-all-grades`（未提交）。CF 指定：一年級改成「看圖選一句話」；各年級做完，順序三→一→四→六→二。全部完成。
- 內容正本改放 `apps/mandarin/tools/application-tasks/<冊別>.json`，由 `scripts/apply-application-tasks.mjs` 寫進 `lesson.application`（可重跑；已上線的四上第 2、9、11 課也轉進清單，標 approved）。
- 草稿 52 課：三上 12、一上 7（每課 3 張語詞圖，句子依圖寫）、四上其餘 9、六上 12、二上 12。二上與三上 1、4、7、四上 1、10 沒有「自己寫一句」（沒有合適句型或考量書寫負荷）。
- `application.js` 新增 `variant: 'picture'`（一上）；`test-application.mjs` 涵蓋兩種型態、圖檔存在、短文 30～110 字、語詞出現在短文。
- 已驗：全部 `test-*.mjs`、`npm run validate`、build＋check-dist 通過；成品只含已核准的 3 課。預覽模式實際做完一上第 3 課（3／3），開過二上第 6 課、六上第 11 課；正式模式下三上第 2 課首頁沒有這張卡。
- 審閱文件：`apps/mandarin/docs/review/2026-11-15-application-tasks-all.md`。
- 答錯一次的視覺提示（CF 2026-11-15）：短文卡上把這一題的關鍵字詞畫成暖黃底（`application-passage__key`），用 ChoiceQuiz 既有的分層提示 `hints: [{ text, on }]` 觸發；按「看提示」或揭曉答案時也會畫。關鍵字詞由 `apply-application-tasks.mjs` 自動找（正確答案與短文重疊的那一段，找不到用說明裡引用的原句），寫進每題的 `evidence`；切不好的在清單用 `keys` 手動指定（目前 17 題）。每個詞只畫一處。回應題有 17 題沒有關鍵字詞（靠社交判斷，不在短文裡），仍是文字提示。一上看圖題沒有短文，不畫。
- CF 2026-11-15「全部核准上線」。
- 手機短文卡偏高（分支 `fix/application-passage-mobile`，2026-11-15 已合併 main 並上線）：題目頁的短文卡在 ≤600px 預設收合成一列（「再看一次便條」），按一下打開；答錯一次會自動打開並畫出線索。桌機、平板不變（收合鈕用 CSS 隱藏）。390 寬實測：收合後題目與三個選項都在一個畫面內（選項底 569／畫面高 844）。

## 2026-11-15｜家中 Mac｜Claude｜新大項「我會應用」＋四上 3 課樣張（2026-11-15 CF 核准，已合併 main 並上線）
<!-- AUTO-RESUME: none -->
- 分支 `feat/application-module-g4a-samples`（未提交）。CF 選了方案：每課一則生活情境任務（便條、邀請卡、通知單…），練「遷移」而不是再練一次句中選詞。
- 程式：`src/activities/application.js`（三步：讀一讀 → 看懂與回應 → 自己寫；支持層不寫），登記在 `moduleRegistry.js`、`ModulePage.js`、`LessonDashboard.js`（沒有可玩任務的課不顯示這張卡，做法同照樣造短語）、`icons.js`、`StepJump.js`、`records.js`；學方法 `functional-reading`（找出誰、什麼時候、要做什麼）加在 `strategyLibrary.js`／`strategyCards.js`。
- 資料：`lesson.application`（單一物件）。樣張在四上第 2 課（便條）、第 9 課（邀請卡）、第 11 課（通知單），`status: draft`。審閱文件 `apps/mandarin/docs/review/2026-11-15-application-samples-g4a.md`。
- `scripts/filter-build-data.mjs` 加了規則：未核准的 `application` 整份不帶進成品（一開始漏了，build 後檢查 dist 才發現草稿被帶出去）。
- 測試 `scripts/test-application.mjs`；全部 `test-*.mjs`、`npm run validate`、build＋check-dist 都過。預覽模式實際走完第 11 課三步（答對 3／3、進到寫句子）；桌機 1024 與手機 390 截圖看過。手機上短文卡較高，題目要往下捲才看得到。
- CF 已核准 3 課樣張與方向。下一步：量產其餘課次（草稿→CF 審）；一上是否改成「看圖選一句話」未定，等 CF。

## 2026-11-15｜家中 Mac｜Claude｜過長解釋短版、稱職讀音、新編內容草稿、例句拆積木（2026-11-15 已合併 main 並上線）
<!-- AUTO-RESUME: none -->
- 分支 `fix/long-meanings-short-version`（未提交）。
- 過長解釋短版：CF 核准，14 則已套用（三上 5、六上 4 則語詞；四上 5 則成語）。正本 `tools/word-meaning-overrides/115AG3H.json|115AG6H.json`（`items`）與 `115AG4K.json`（`idioms`）；`apply-word-meaning-overrides.mjs` 已支援成語（原文留 `definition_original`）。
- 稱職：CF 裁定讀 ㄔㄥˋ，四上第 6 課多音字「稱」第二讀音已改（`dabutie_zhuyin` 保留來源原標）。
- 三上第 1 課聽力：3 題依本課段落大意重編；**2026-11-15 CF 核准，已改 `approved`、模組開啟並上線**（分支 `feat/g3a-l01-listening-approved`）。要播放的短文是自編的，放在 `passage`（明碼，不是課文）；一開始漏了這一欄，畫面會顯示「課文還沒備妥」。
- **2026-11-15 更新：CF 核准全部 731 則例句，已改 `approved` 並上線（分支 `feat/word-examples-approved`）。五冊 822 個語詞現在都有核准例句。** 以下為草擬時的紀錄：五冊 731 則全部草擬完，正本 `tools/word-example-drafts/<冊別>.json`，已用 `apply-word-example-drafts.mjs --write` 以 `example_status: draft` 寫入（預覽模式才看得到；`npm run build` 的成品確認不含草稿）。審閱表 `docs/review/2026-11-15-word-examples-draft.md`。CF 核准後把該冊清單 `status` 改 `approved` 再跑一次。
- 已驗：`npm run validate` 0 FAIL、`scripts/test-*.mjs` 全過、build＋check-dist 通過、Review-Games 133 支全過。
- 練習句子第一步改成「例句拆積木」（CF 2026-11-15「照方案改」）：新元件 `src/components/StructureBlocks.js`、對位邏輯 `src/utils/structureBlocks.js`、產生腳本 `scripts/materialize-structure-blocks.mjs`、排除清單 `tools/structure-blocks-review.json`、測試 `scripts/test-structure-blocks.mjs`。126 題、41／55 課有題目；其餘 14 課（一上 1、6、7；二上 6、10、11；三上 5；四上 4、7；六上 1、5、10、11、12）句型多為「詞語造句」或兩格相鄰切不出界線，仍用舊的短語搭配。支持層會先放好第一格當示範（沿用 `prefill`）。對照表 `docs/review/2026-11-15-structure-blocks.md`。桌機 1024 與手機 390 截圖看過，四上第 9 課實際點過一題（答錯提示、放完顯示整句與句型）。
- 接下來：
  1. 「我會應用」——**更正（2026-11-15）：這不是待辦。** 課次資料的 `modules.application` 是早期規格留下的欄位，`src/activities/moduleRegistry.js` 沒有這個大項，網站上從來沒有顯示過（二上標 available 也一樣不會出現）。先前稽核把資料欄位的 `missing` 誤報成「43 課關閉」。要不要新做這個大項，由 CF 決定。
  2. 等 CF：拆積木對照表（抽查）。

## 2026-11-15｜家中 Mac｜Claude｜語詞：多義解釋只留第 ⑴ 義、「一」依語流變調、讀音依簡編本更正（2026-11-15 已合併 main 並上線）
- 分支 `fix/word-meaning-first-sense-yi-sandhi`（未提交）。CF 2026-11-15 裁定兩條通則：
  - 語詞解釋分 ⑴⑵ 多義者一律只留第 ⑴ 義。寫進 `apps/mandarin/scripts/apply-word-meaning-overrides.mjs`（全冊通則，核准清單有列的以清單為準），原文留在 `meaning_original`。這次改四上 6 則：衛生、蓓蕾、開朗、母親、谷底、防潮。
  - 語詞的「一」依語流變調（同 sped-os ADR-0028）：四聲前 ㄧˊ、一二三聲前 ㄧˋ，詞尾／序數／數字序列維持本調。函式 `applyYiSandhi` 在 `src/utils/zhuyin.js`，`node scripts/normalize-yi-sandhi.mjs [--write]` 可重跑，`prepare_g4a.mjs` 匯入時就會套；要維持本調的語詞加進 `tools/word-zhuyin-exceptions.json`。這次改 7 則：一上「一個、一下子」，四上「一掃而空、有朝一日、一瞬間、一轉眼、一溜煙」。
- `validate-data.mjs` 新增兩條檢查（解釋仍有 ⑵、「一」未變調都會 FAIL）。
- 下游：`Review-Games/data/G1A.js|G4A.js|G4A2.js`、`Read-Aloud/data/G1A.js|G4A2.js` 重產，`p0-baseline.json` 已同步。
- 已驗（讀音更正後重跑）：`npm run validate` 0 FAIL、`scripts/test-*.mjs` 全過、build＋check-dist 通過、Review-Games 133 支、Read-Aloud 48 支全過；dev server 回讀資料正確、頁面可載入，沒有逐張看卡片畫面。
- 補缺：二上 20 則、三上 11 則原本留空的語詞注音，依簡編本詞條／子詞與本課生字補齊（同一份 `zhuyin-corrections.json`，from 為 null；「艾粄 ㄞˋ ㄅㄢˇ」CF 2026-11-15 已確認）。一上「一個」改 ㄧˊ ˙ㄍㄜ（量詞「個」輕聲，與生字一致）。五冊語詞現在都有注音。
- 排序：課文樂園年級頁各複習區與複習遊戲大廳，一律「寵物餵食 → 朗讀打怪 → 形似字跑酷 → 其他」（CF 指定）。大廳新增兩張朗讀遊戲卡，縮圖 `Review-Games/img/hub/pet.webp|monster.webp` 用朗讀遊戲既有美術合成。
- 朗讀遊戲補齊：`Read-Aloud/tools/build_data.py` SETS 新增 `G2A、G3A、G3A2、G4A、G6A、G6A2`，九組都有；`course-index.json` 六個複習區補上兩款連結。實開 G6A、G3A2、G4A（手機寬）、G2A 按開始都能出題。
- 開啟兩個已有資料卻關著的模組：四上第 9 課「練習句子」（教師 2026-09-27 提供的 3 組句型已核准，舊註記「不足 3 組」過期）；三上第 1 課補上「一字多音」「形似字」入口（資料 3 題、8 組早就在）。兩處都開頁面確認能出題。
- 草稿待 CF 核准、**未套用**：`apps/mandarin/docs/review/2026-11-15-long-meanings-draft.md`（三上 5、六上 4 則語詞＋四上 5 則成語，解釋超過 40 字）。
- 「防潮」已對課文句（第 9 課「要築堤防潮」），第 ⑴ 義「防止潮水入侵」正確，不用改。
- 還沒做、需要內容或 CF 決定：三上第 1 課聽力 3 題與課文不符待重編；語詞例句 731 則空白；「我會應用」43 課關閉；三上單元名稱是佔位字（畫面上本來就不顯示）；多音字模組「稱職 ㄔㄣˋ」與簡編本 ㄔㄥˋ 不同。
- 讀音更正（CF 2026-11-15「依簡編本全修」）：生字 18 個、語詞 23 個，正本 `apps/mandarin/tools/zhuyin-corrections.json`（每筆記 from／to），`node scripts/apply-zhuyin-corrections.mjs [--write]` 可重跑，重新匯入課次後要重跑。生字：二上 夕識突播、三上 惜息叔、四上 暫熟薄佛堤蹈、六上 儲眶蔭諷樸。語詞含 垃圾、挑戰、擁有、穩重、更迭、暈倒、搖晃、寂寞、從容不迫，以及「不」變調 3 則（念念不忘、絲毫不差 ㄅㄨˊ；不羈 ㄅㄨˋ）。`char-index.json`、Review-Games（G3A2、G4A、G4A2、G6A、G6A2）、Read-Aloud（G2A2 等）已重產。
- 沒改、留給 CF：多音字模組沿用大補帖的讀音（稱職 ㄔㄣˋ，簡編本 ㄔㄥˋ）；「不」的變調目前靠更正清單逐筆記，沒有像「一」寫成通則與驗證。

## 2026-11-14｜家中 Mac｜Claude｜四上語詞：注音補空格、29 則解釋改短版（2026-11-15 已合併 main 並上線）
- 分支 `fix/g4a-word-zhuyin-spacing`（未提交）。康軒四上 183 個語詞注音原本連寫（ㄊㄞˋㄍㄨㄛˊ），已補成一個音節一個空格，只補空格、不改讀音；「東京晴空塔®」注音尾端的 ® 拿掉，「海倫‧凱勒」間隔號保留成獨立一段。
- 可重跑：`node scripts/normalize-word-zhuyin-spacing.mjs [--write]`（共用函式 `spaceWordZhuyin` 在 `src/utils/zhuyin.js`）；`prepare_g4a.mjs` 匯入時就會補空格；`validate-data.mjs` 新增檢查，連寫會 FAIL。
- 下游：`Review-Games/data/G4A.js`、`G4A2.js` 重產（注音題選項現在音節數相同，不再用長短猜答案），`p0-baseline.json` 已同步；朗讀遊戲題庫 `--check` 通過、內容不變。
- 已驗：`npm run validate`、`scripts/test-*.mjs` 全過、Review-Games 133 支、Read-Aloud 48 支全過。沒有開瀏覽器看語詞卡（格式與其他四冊相同）。
- 語詞解釋：CF 2026-11-14 核准「照草稿套用」，29 則過長的解釋改成短版（埃及 161 字 → 25 字）。正本 `apps/mandarin/tools/word-meaning-overrides/115AG4K.json`，`node scripts/apply-word-meaning-overrides.mjs --write` 可重跑（重新匯入四上後要再跑一次）；原文留在 `meaning_original`。對照表在 `docs/review/2026-11-14-g4a-word-meanings-draft.md`。語詞卡第 9 課「埃及」翻面實看正常。
- 當時沒動的 6 則 ⑴⑵ 解釋與「一」變調，已於 2026-11-15 依 CF 裁定處理（見上一筆）。

## 2026-11-14｜家中 Mac｜Claude｜二上、三上、四上第 7～12 課綜合複習遊戲（G2A2、G3A2、G4A2）
- 分支 `feat/review-games-g234a-l07-12`，做法同六上 `G6A2`。題庫：二上 289 題、三上 343 題、四上 375 題；形似字跑酷 `Chinese/Shape-Run-G2A2|G3A2|G4A2/`（35、34、32 個語詞）；偵探密室沿用整冊資料（連回 `g=G2A|G3A|G4A`）。
- 年級頁：二上、四上原本就有「第 7～12 課綜合複習」區塊（朗讀遊戲），複習遊戲加在同一塊最前面；三上新開一塊。
- 形似字逐題看過，剔除清單新增：圓型、收獲、膀子、名種、米醋、陣列、數次、網格、盆子、汁水、秦國、盒飯、超緊、錯用（題庫）；圓型、膀子、名種、候車、漿料、秦國、盆子、超緊、狂逛（跑酷）；商標名「東京晴空塔®」跑酷不出題。四上「謎團／迷團」比照「農曆／農歷」留作錯字。
- `build_data.py` 整份題庫統一把直式引號（﹁﹂）改成橫式、濾掉「®」；既有題庫只有 `G2A.js` 一則解釋的引號跟著改，`p0-baseline.json` 已同步。
- 已驗：`check_data.py` 九組全 ✅、`build_shape_run.py --check` 九組全 ✅、133 支測試全過、`npm run validate` 通過；三個年級 × 五款 × 桌機／減少動態／手機 390 寬共 45 張無頭截圖逐張看過，主控台無錯誤（賓果、哆寶手機是平面版，既有行為）。
- 還沒做：學校電腦與 iPad 實機。四上語詞解釋直接取自辭典，「經濟」「泰國」「旋律」等幾則很長，賓果、哆寶題目會佔好幾行（版面沒破），要不要改寫成短解釋待 CF 決定（改課次資料後重產即可）。

## 2026-11-14｜家中 Mac｜Claude｜朗讀遊戲加四上第 7～12 課（G4A2）：已 commit 在分支，未合併、未推送
- 分支 `feat/read-aloud-g4a-l07-12`。`Chinese/Read-Aloud/data/G4A2.js`（90 個生字、95 個語詞，讀音全部來自課次資料）；四上年級頁「第 7～12 課綜合複習」新增區塊，放寵物餵食、朗讀打怪兩個入口（四上 7～12 課目前沒有其他綜合複習遊戲）。
- `build_data.py`：康軒資料的注音沒有空格，新增音節切分；語詞與讀音裡的符號（「東京晴空塔®」）會濾掉。五個字的語詞縮小字級，手機不換行。一上、二上題庫重產後內容不變。
- 已驗：48 項 node 測試、`build_data.py --check`、`npm run validate`、L0；內建瀏覽器四上兩個模式各跑一局、手機 375 寬。真實麥克風仍未驗。
- 讀音照課次資料、沒有動：「妻子」ㄑㄧ ㄗˇ（盒子、扇子是 ˙ㄗ）、「壽司」ㄕㄡˋ ˙ㄙ；「薄」「佛」沒有可用造詞，只念單字。

## 2026-11-14｜家中 Mac｜Claude｜朗讀遊戲加一上第 1～7 課（G1A）：已 commit 在分支，未合併、未推送
- 分支 `feat/read-aloud-g1a-l01-07`。`Chinese/Read-Aloud/data/G1A.js`（77 個生字、71 個語詞，讀音全部來自課次資料）；一上年級頁「第 1～7 課綜合複習」加了寵物餵食、朗讀打怪兩個入口。
- 題庫改成依網址 `?g=` 動態載入（html 不再寫死 G2A2；代號只收英數，不合法就用預設）。之後加別冊只要在 `build_data.py` 的 `SETS` 加一筆並升 `DATA_VERSION`。
- 一年級生字的造詞只用「每個字都教過」的詞（原本會抽到「欲言又止」「鹿死誰手」），28 個生字因此沒有造詞、只念單字。二上題庫重產後內容不變。
- 已驗：47 項 node 測試、`build_data.py --check`、`npm run validate`；內建瀏覽器一上兩個模式各跑一局、二上回歸、不合法代號退回預設。真實麥克風仍未驗。
- **CF 2026-11-14 裁定讀音**：一上第一課「和」讀ㄏㄢˋ、第六課「誰」讀ㄕㄟˊ。已直接改 `public/data/115AG1H/lesson01.json`「你和我」→ㄋㄧˇ ㄏㄢˋ ㄨㄛˇ、`lesson06.json` 語詞「誰」→ㄕㄟˊ（`zhuyin_source` 註明教師裁定），並重產 `Chinese/Review-Games/data/G1A.js`。**之後若重新匯入一上資料，這兩筆要保留。**
- 朗讀遊戲新增：開始前可選「要示範／不要示範」語音（不示範時第一次沒過關才出現聽一聽）；右上角「注音開／關」遊戲中可切換；示範語音用同音字代念（「和」→「汗」），設定在 `tools/zhuyin-supplement.json` 的 `say`。

## 2026-11-14｜家中 Mac｜Claude｜二上第 7～12 課朗讀遊戲（寵物餵食、朗讀打怪）：已 commit 在分支，未合併、未推送
- 分支 `feat/read-aloud-games-g2a-l07-12`。新增 `Chinese/Read-Aloud/`：`pet.html`（念對 → 餵肉肉 → 能量滿了破蛋）、`monster.html`（聲波打怪＋大魔王考最不熟的 3 題），共用 `read-aloud.js`／`read-aloud.css`，題庫 `data/G2A2.js`（108 個生字、103 個語詞）。二上年級頁「第 7～12 課綜合複習」兩個入口已加進 `course-index.json`。
- 改編自「步步練」spedmixteaching.pages.dev，原作者米克師 spedmix2025（CF 說已取得授權）；玩法參考、程式與美術另寫，頁尾有出處，不要拿掉。原站打怪是 3D 走路版，這裡改成不用走路的 2D 對戰（低年級與平板好操作）。
- 評分同「念讀語詞」：不比聲調、同音字算對；規則與題庫更新方式看 `Chinese/Read-Aloud/README.md`。重產題庫要家中 Mac（注音字型讀音表＋簡編本離線詞庫）。
- 已驗：`build_data.py --check` ✅、`grade.test.cjs` 6 項全過、`npm run validate`／`build`／`check-dist`、118 支 scripts 測試全過、L0 檢查通過（姓名掃描未啟用）；內建瀏覽器用 `__readAloud.judge()` 模擬念讀，兩個模式各玩完一局（含破蛋、大魔王、結算、再玩一次）、375 寬無橫向捲動、年級頁入口，主控台無錯誤。
- 2026-11-14 追加（CF 試玩後）：示範朗讀濾掉 emoji 不念；右上加「動畫開／關」（預設跟系統減少動態，CF 的 Mac 有開，所以第一次試玩沒看到特效）。視覺升級由 Codex 依 `Chinese/Read-Aloud/docs/VISUAL-BRIEF.md` 做：33 張原創插圖（`img/`，共 1.15 MiB；原始 PNG 與總覽在 repo 外 `mandarin-work/read-aloud-art/`）、餵食／破蛋／三連擊聲波／大魔王演出，缺圖退回 emoji。Claude 在 1024×768 與 375 寬實玩兩個模式（動畫開、動畫關、缺圖退回、大魔王、結算），46 項 node 測試全過；另把勇士、肉肉、聲波放大。Codex 的紀錄在 `docs/VISUAL-IMPL-LOG.md`。
- **還沒驗**：真實麥克風與 zh-TW 語音辨識（無頭環境沒有麥克風）、學校電腦與 iPad 實機。單字辨識準確度要實測後才知道要不要調。
- 待 CF 確認的讀音（`tools/zhuyin-supplement.json` 標「待確認」）：「艾粄」用字型第一讀音ㄞˋ ㄅㄢˇ；「認識」照簡編本標ㄕˋ，但第十課生字資料「識」是ㄕˊ。另外課次資料本身「播」ㄅㄛ／「播報、主播」ㄅㄛˋ、「突」ㄊㄨ／「突然」ㄊㄨˊ 不一致，這次沒有動。

## 2026-11-13｜家中 Mac｜Claude｜六上第 7～12 課綜合複習遊戲：已改檔與實玩，尚未 commit
- 分支 `feat/review-games-g6a-l07-12`（未提交、未推送、未部署）。新增代號 `G6A2`：大富翁、蛇梯棋、哆寶、賓果用 `data/G6A2.js`（480 題），形似字跑酷在 `Chinese/Shape-Run-G6A2/`（44 詞、119 個錯字）；偵探密室沿用整冊的 `detective.html?g=G6A`。年級頁「第 7～12 課綜合複習」六個入口已加進 `course-index.json`。
- 另一台電腦注意：跑酷重產需要簡編本離線詞庫（只有家中 Mac 有）。`build_data.py` 新增形似字人工剔除清單，三上「車廂」「棉被」兩題少了會兩個都對的選項（刻意修正），`p0-baseline.json` 已同步。
- 已驗：`check_data.py` 六組全 ✅、`build_shape_run.py --check` 全 ✅、Review-Games 133 支測試全過、`npm run validate` 通過；瀏覽器實玩大富翁 5 回合（買下第 10、11、12 課的地）、蛇梯棋／哆寶／賓果／跑酷各開一局、年級頁入口、六上 1～6 與一上回歸，主控台無錯誤。
- 截圖驗收（2026-11-13）：五款 × 桌機／減少動態／手機 390 寬共 15 張，無頭 Chrome 逐張看過，主控台無錯誤；跑酷另拍手機「停下看語詞」畫面（圖騰／圖勝）。桌機跑酷因 swiftshader 太慢沒拍到停讀畫面。
- 還沒做：學校電腦與 iPad 實機；跑酷錯字「農歷」保留（教曆／歷之分），CF 若認為算異體再加進剔除清單。

## 2026-10-23｜家中 Mac｜Codex｜美味的一堂課：完成改檔，待 Claude 四尺寸實玩／提交
- 依本單只改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；Claude負責分支、瀏覽器與提交。
- 新增115AG4K07四幕19個state子步（5／6／4／4），三醬味道配對、主旨、四組三圖摘要與「首先／接著／最後」分享排序。47正文依14／17／7／9完整依序覆蓋；密文沒有獨立課名故排除清單空，正式密文與指定本機來源／hash核對。speakers只標巧文姐姐引號內介紹／總結，其餘空，不啟用scriptTap。
- 三項適切引導：四種安全食材任選兩種不重複、不問家庭不評價；竹簾學生捲、切段只由姐姐結果動畫演出／提醒一次；原創日常服裝、無旗幟刻板文化。量表「美食之旅」依據句才變；focus含完成格、中途讀文固定imageIndex、操作物放桌面並分步出現。
- 共用只增選用餅皮拍打／拋起動畫，完成才提交、暫停取消不計步。8次成功生成／編輯、0退件重生，逐張自看；7場景＋25sprite＋4張720×300摘要，共36件2,735,456 bytes，PNG／圖集／腳本／紀錄留repo外first-person-samples/4A07。原文／官方題本／密碼未入repo。
- validate、全部117支測試、build、check-dist／assets通過；本課196項四尺寸可見（含678×771）與逐步無重疊、全12種兩料組合／重複點／錯配／實際動畫完成取消皆驗。未作瀏覽器驗收。
- docs/first-person-IMPL-LOG.md「美味的一堂課」含句索引／官方第1–10題對應／素材與Claude八項清單；請實玩甩餅投影／沾咖哩、三麵形／醬配對、兩料／竹簾／成人切段時序、三方式／主旨／摘要／排序、量表／zh-TW／四尺寸與舊課回歸。

## 2026-10-23｜家中 Mac｜Codex｜阿塱壹古道：續做完成改檔，待 Claude 四尺寸實玩／提交
- 承接115AG3H09.js、未完測試與共用程式，保留半成品後補齊；依本單全程未執行任何git、未還原檔案、未開Chrome、未commit／push／合併／部署；分支、瀏覽器驗收及提交由Claude接手。
- 四幕24個state子步（4／6／6／8），四組三圖摘要、第3幕摹寫、第4幕因果／五事件排序。41正文依15／5／6／15唯一覆蓋，真實密文／本機來源與hash核對；密文本身無課名單位，故排除清單為空，未刪正文。speakers只標引號內弟弟與導遊，不啟用scriptTap。
- 三點適切引導：只疊原地七石、一到七浮現；帶回家回原位提示不扣分／不計步，拍照閃光；木階按接受點擊間隔600ms，過快溫和提示，動畫完成才計步，暫停／取消不提交。量表「古道上的發現」依據句／操作才變，所有focus含完成格；穿插讀文固定imageIndex，拍照後才出成果圖且不重複石堆。
- 承接3張PNG並自看，本輪7次成功內建生成／編輯；木棧道人物擋操作，另改中央淨空版本，原版作摘要；補圖髮色不符區塊未採用。7場景＋22件sprite／摘要共29件WebP、2,755,512 bytes，均自看；4摘要720×300含人物臉／重點，石堆完整。原始PNG／總覽／build-assets.py／generation-record.md留repo外first-person-samples/3A09，原文／題本／密碼未入repo。
- 最終validate、全部116支測試（0失敗／無解密略過）、build、check-dist／assets、build:preview通過。本課156項四尺寸可見性（含678×771）及逐步無重疊、策略圖下標記／避臉、連點重點、錯序、保育試選、599／600ms邊界、動畫完成取消皆驗。
- apps/mandarin/docs/first-person-IMPL-LOG.md新增「阿塱壹古道」，有逐檔修改、句索引、官方題號對應、素材重生／裁圖與Claude八項清單。請四尺寸實玩腳印／果實、木階節奏與出海時序、岸上五色卡／浪聲、七石／拍照試選、量表／對白／摘要排序／zh-TW及五舊課回歸；尚未做瀏覽器驗收。repo外make-lesson.mjs為舊草稿，不要重跑覆蓋最終座標。

## 2026-10-23｜家中 Mac｜Codex｜羹湯修正單1：完成改檔，待 Claude 實玩／提交
- 依本單只改檔，全程未執行任何 git，未 commit／push／合併／部署。保留 Claude 的 strategies.js 臉旁起線／無 result 不畫線邏輯，該檔未修改。
- 10張有窗場景局部雪→宜蘭細雨／溼屋瓦；爐臺六張、盛湯前後各共用雨窗。table、完成stove、stove-pour、serve／serve-before及羹碗sprite內容改魚漿裹肉條、筍絲／木耳／白菜、半透明濃羹；淋羹前保留白飯。另同步5張摘要，共17件WebP；整課4,036,972 bytes，低於4MiB。
- 第1幕雨卡靠窗、硬幣在碗右桌面，圖下markerOffset，四尺寸均可見且不碰碗；result移碗後緣，曲線不入湯。第4幕markerOffset=[8.25,0]避臉並刪result；schema接受省略result，有設時仍驗值。更新test-situation-soup.mjs：148項四尺寸可見、卡／標記避碗、整個44px標記避臉與選正解無線。
- 內建編輯8次成功，逐張自看接縫／色調與縮圖；原圖PNG、生成PNG、遮罩、無損合成、兩輪窗格遮罩修正、像素稽核／腳本／總覽留 ~/mandarin-work/first-person-samples/6A11/fix1/。PNG遮罩外差異0；網頁WebP為容量限制有損重編碼，無法保證其餘像素完全相同，限制已記錄。
- 最終validate、全部115支測試、build、check-dist／assets、build:preview全通過。預覽伺服器listen EPERM，內建瀏覽器執行工具不可用；仍待Claude四尺寸實玩雨窗切圖、肉羹／白飯前後、因果小圖與主旨臉旁標記。詳見first-person-IMPL-LOG.md本課「修正單1」。

## 2026-10-23｜家中 Mac｜Codex｜來一碗溫暖的羹湯：待 Claude 四尺寸實玩／提交
- 依本單只改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；分支、提交與瀏覽器驗收交Claude。
- 新增115AG6H11四幕，四組三圖摘要＋第3幕六步製作排序；89單位排除課名0，88正文按14／16／22／36依序唯一覆蓋。正式密文／本機來源與hash核對；母親對白只標1:29–30，其餘speakers空，不啟用scriptTap。
- 20個state子步，連續朗讀≤8；冷鍋攪拌／端鍋、麵食二選一同事件、放涼肉兩次與往返、母親提鍋回家／淋羹。熱鍋只由母親演出，完成後安全提醒一次；不問學生家庭、不評價偷夾肉。共用event別名與adultCook選用動作圖，保留cover／zh-TW／動手無字幕、no-op／取消不計步、排序停用與引導清除。
- 內建14次成功生成／編輯，廚房頭頂貼邊退件並修圖1次；12張2400×1024場景＋19件sprite／雨窗／2.4:1摘要，共31件4,071,492 bytes，均自看。alpha圖集鄰格碎片已重裁。原始PNG／退件／總覽／generation-record.md留repo外first-person-samples/6A11；原文／題本／密碼未入repo。
- 最終validate、全部115支測試（0失敗／0略過）、build、check-dist／assets、build:preview全通過。本課132項四尺寸可見性含678×771、策略上74%／臉旁標記、逐步無重疊、事件兩選項／連點重點／烹飪動畫完成與取消、量表／圖序／focus完成格皆驗。
- docs/first-person-IMPL-LOG.md「來一碗溫暖的羹湯」有逐檔修改、句索引、官方第1–7題對應、素材／重生與Claude八項實玩清單。仍需四尺寸確認cover／提示避臉、麵食選擇、母親烹飪切圖與安全提醒一次、放涼肉／往返、淋羹前後圖、主旨／摘要／排序、zh-TW及五舊課回歸；未宣稱瀏覽器驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜寄居蟹藏沙修正：完成改檔，待 Claude 實玩／提交
- 依本單全程未執行任何 git 指令，未 commit／push／部署；分支、提交與推送由 Claude 接手。
- 新增 mound-hidden.webp（2400×1024，275876 bytes／269.4 KiB）：內建局部編輯1次、0退件／重生，只露藍瓶蓋邊緣，無腳眼觸角。原始PNG／2400成果PNG／生成自檢紀錄留 ~/mandarin-work/first-person-samples/3A08/；PNG遮罩外差異0，WebP有損重新編碼不能保證逐像素相同。
- 第4幕 hide 後、回想後對話及摘要均維持藏身；回想三人仍 day-empty，初次 listen 不提前藏身。寄居蟹隱藏步2–5自動朗讀；共用600ms揚沙7粒子取代持久色塊，舊hideInSand名保留別名，減少動態立即切圖、取消不計數。
- validate、114支測試（0失敗／0略過）、build、check-dist／assets、build:preview通過；本課與script-tap測試已更新。preview:draft啟動遭環境listen EPERM，未完成瀏覽器驗收；Claude請四尺寸檢查藏身／回想返回／朗讀／暫停取消及手機取景。
- 詳細逐檔修改、圖像遮罩與壓縮限制、生成自檢與實玩清單見 docs/first-person-IMPL-LOG.md「寄居蟹找新家」追加修正。


## 2026-10-23｜家中 Mac｜Codex｜寄居蟹互動加強：待 Claude 四尺寸實玩／提交
- 依本單只改檔，未執行任何git、未開Chrome、未commit／push／合併／部署；Claude接手既備分支與提交。
- 本課新增六組原文動作（11個子步）：三處找殼、月光看海、找會動瓶蓋、兩人點頭、點沙堆藏身、回想三人；全課19個state步。107正文／hash／38、30、13、26分配不變；每讀文拍≤8，跨相鄰read拍有聲單位也≤8（不念純標頭／舞臺指示）。
- 新共用scriptTap選用：同說話者連續合併、點角色才逐句朗讀、旁白／不可見自動、下一句及鍵盤替代、對白tap／auto偏好保存、暫停／恢復與過期語音隔離；只有本課啟用。speakerSpots臉旁標記不遮臉，藏好時不要求點不可見角色。
- 新增script-tap測試並擴充crab：四尺寸232項可見性、逐步無重疊、44px／臉部／上74%安全區、動畫完成／取消／重入、連點no-op。validate、114支測試（0失敗／0略過）、build、check-dist／assets通過；最後時序修正重驗結果見IMPL-LOG。
- docs/first-person-IMPL-LOG.md「寄居蟹找新家」追加「互動加強」：列原句段號、逐檔實作、驗證及Claude八項四尺寸步驟。需特別確認點頭局部圖接縫、沙堆遮罩、月光鏡頭、操作轉對白不搶焦、設定切換／語音及五舊課回歸；未宣稱瀏覽器驗收。

## 2026-10-23｜家中 Mac｜Codex｜寄居蟹找新家：待 Claude 四尺寸實玩／提交
- 依本單只改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；分支、瀏覽器與提交由Claude接手。
- 新增115AG3H08四幕、四組二圖摘要＋末幕五事件排序。128單位排除三組幕名／時間／地點／角色21單位，107正文按38／30／13／26依序唯一覆蓋，正式密文hash與本機來源核對。六角色speakers、小字斜體舞臺指示不念，收幕標記也不念。
- 適切引導：紙杯慢拖、快拖回原位提示；只撿寶特瓶／紙杯／空瓶蓋，貝殼誤放回沙灘且不扣分；不抓動物。共用選用minDragMs／returnOnDrop／hideWhenCompleted及角色情境標頭，保留cover／zh-TW／state完成／no-op／排序停用與引導清除。量表到證據才變，動手中途讀文固定imageIndex。
- 10次成功內建生成／編輯，成人帽頂裁切、還殼成果過低各修正；7場景＋10sprite／細節圖共17件2,099,916 bytes，均自看。alpha圖集鄰格碎片重新裁切，PNG／總覽／generation-record.md留repo外first-person-samples/3A08。無原文／題本／密碼入repo。
- validate、全部113支scripts/test-*.mjs（0失敗／0略過）、build、check-dist／assets通過；本課112組四尺寸完整邊界含678×771／策略上74%安全區、逐步物件無重疊、真handler快慢拖／取消／貝殼誤放／連點／重點及focus完成格測試。
- docs/first-person-IMPL-LOG.md「寄居蟹找新家」含逐檔改動、句索引、官方題號對應、素材／重生與Claude八項四尺寸清單。需確認cover與標頭／提示／臉部、杯子前後圖與慢拖、垃圾／貝殼分類、躲沙堆及量表、還殼成果、預測揭曉、zh-TW／劇本／排序與五舊課回歸；未宣稱瀏覽器或教學驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜小鉛筆大學問：待 Claude 三尺寸實玩／提交
- 依本單僅改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；Claude接手分支、實玩及提交。
- 新增115AG3H06四幕說明文型：預測、雙正解因果、三步木板組裝、機器切割上色、種類比較、五步製作排序與每幕二圖摘要。40朗讀單位排除兩小標，38正文按6／7／7／18依序唯一覆蓋；正式密文hash與本機來源核對。沒有課名單位、沒有對白。
- 量表「鉛筆變身進度」主語鉛筆，五階段有原文依據；開場量表延至材料句才顯示，避免預測洩題。共用新增選用機器工作窗動畫／指定區域、逐步錯序提示與量表證據揭曉；其他課未啟用。保留cover、zh-TW、動手無字幕、state完成／no-op、排序停用與引導清理。
- 11次成功內建生成／編輯；刻槽台偏左、混合槽桌面過低各退件重生，另一次補充圖集再試未採用。4張2400×1024場景＋20透明sprite，均自看、合計1,321,248 bytes；原始PNG／總覽／alpha檢查與generation-record.md留repo外first-person-samples/3A06。沒有原文／題本／密碼入repo。
- validate、全部112支scripts/test-*.mjs（0失敗／0略過）、build、check-dist／assets全通過；最後防洩題補強後已重跑全輪。本課104組四尺寸可見性含678×771、正誤標記／物件完整邊界與策略上74%安全區，另驗full cover、實際連點／錯序／機器取消及量表隱藏。
- docs/first-person-IMPL-LOG.md「小鉛筆大學問」含逐檔修改、句索引、官方題號對應、素材與重生紀錄、Claude八項實玩步驟。仍需四尺寸確認預測／量表揭曉、開書包、加工中途讀文不提前出結果、組裝錯序提示、封閉機器／橡皮擦前後狀態、因果雙選、比較／排序／zh-TW與五舊課回歸；不宣稱瀏覽器驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜為什麼大家不理我：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；Claude負責分支、瀏覽器驗收及提交。
- 新增115AG6H02五幕、五組三圖摘要與末幕五事件排序；134朗讀單位排除課名0／署名133，132正文依32／33／31／16／20順序唯一覆蓋，正式密文hash與本機來源核對。每幕至第一次操作≤8單位，讀文拍明訂imageIndex；說話者含我／許達三／陳文虎／櫻櫻，內心聲音另標。
- 六項適切引導全處理：爸爸童年書信框架、只演主角找人說話、側背影溫和結果、母親開刀擔憂正確歸因、排序完成後支持卡一次、內心念頭緊接原文否定且不作選項。第2幕兩張無文字比喻圖卡→害怕；共用新增選用picture線索與末幕afterOrderSupport，舊課不啟用。
- 保留滿版cover、zh-TW、state完成／no-op、排序填後停用與各格不同名稱；164組四尺寸可見性包含678×771及策略上74%安全區，正誤標記／圖卡／操作物皆驗完整邊界；人臉設保護區，標記在臉旁光圈。
- 內建生圖13次成功，1張偏框退件重生、另做底圖去重複書包修正；7場景＋1局部表情＋11sprite／摘要小圖，19件共2,307,242 bytes，逐張自看。原始PNG、退件、generation-record.md／總覽留repo外first-person-samples/6A02；未存原文／題本／密碼。
- validate、全部111支scripts/test-*.mjs（0失敗／0略過）、build、check-dist／assets通過；末次底圖及開場時序修正後已重跑全輪通過，最終結果見docs/first-person-IMPL-LOG.md「為什麼大家不理我」。
- 實作紀錄列逐檔變更、句索引、官方第1–8題對應、素材重生及Claude八項實玩步驟。需1366×900／820×1180／375×812及678×771實玩框架／cover、兩次叫人與中途讀文、比喻圖卡、內心否定連讀、因果歸因、排序／支持卡只一次、zh-TW／說話者／人臉與舊課回歸；不宣稱瀏覽器／教學驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜一路平安：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；分支、提交與瀏覽器驗收由Claude接手。
- 新增115AG3H11四幕／四組二圖摘要＋末幕四事件排序；49正文按10／13／17／9依序唯一覆蓋。正式密文不含課名，無單位可排除；本機來源／雜湊及五量表詞核對通過。第2幕預測＋因果、第3幕媽媽不好意思＋因果；適切引導三點皆處理。
- 共用選用sourceSpeech在動手拍從記憶體原文朗讀祝福而無字幕；策略focus讓正解／干擾同框。頁面按scene.id記住已顯示安全提醒，回看／重玩不再插入。保留cover、zh-TW、state完成／no-op及排序填後停用；104組四尺寸標記可見性含678×771、y74%策略遮蔽與臉旁光圈。
- 內建10次成功生成、2張品質退件並各重生（車尾疑似品牌／偏框、爸媽誤畫同桌吃飯）。7場景＋1透明局部表情＋4sprite共2,151,876 bytes，均自看；原始PNG、退件、總覽與generation-record.md留repo外first-person-samples/3A11。
- validate、全部110支scripts/test-*.mjs（0失敗／0解密略過）、build、check-dist／assets通過；共用提醒重入修正後重跑全輪，本課另驗實際祝福朗讀兩次及重點no-op。原文／題本／密碼未入repo。
- docs/first-person-IMPL-LOG.md「一路平安」列逐檔改動、句索引、官方第1–7題對應、素材／重生與Claude八項實玩步驟。仍待三尺寸逐拍檢查cover／對焦／人臉、zh-TW／說話者／祝福無字幕、提醒時序、媽媽局部接縫、鍵盤／觸控／連點／排序及五舊課回歸；不宣稱瀏覽器或教學驗收完成。

## 2026-10-23｜家中 Mac｜Codex｜彩色的天空：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行git、未開Chrome、未commit／push／合併／部署；分支、提交與瀏覽器驗收由Claude接手。
- 新增115AG2H02四幕／四組二圖摘要＋末幕四事件排序，23單位排除課名，22正文按5／6／7／4依序唯一覆蓋；正式密文hash、本機來源與四個原文量表詞核對。第3幕以同學自然交談演出＋點筆一動作處理設計單落差；第4幕協助老師掛卡。
- 共用選用sourceCaption只從解鎖後記憶體原文疊字，原文／題本／密碼不入repo；保留cover、zh-TW、state完成、no-op、已填目標／排序停用與showOnStrategy掛卡保留。
- 7次成功內建生成，1次掛卡前景重複修正；5張2400×1024場景＋6張透明sprite皆自看，PNG／提示規格／退件／總覽留repo外first-person-samples/2A02。sprite邊界混入金邊已重新裁切留邊。
- validate、全部109支scripts/test-*.mjs（0失敗／0略過）、build、check-dist／assets皆通過；11件素材共1,184,626 bytes。docs/first-person-IMPL-LOG.md「彩色的天空」含逐檔修改、句索引、官方題號、素材／重生與Claude八項三尺寸清單。不宣稱瀏覽器／教學驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜國王做新衣：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；分支、提交與瀏覽器驗收由Claude接手。
- 新增115AG2H03四幕，29朗讀單位排除課名1個，28正文依8／6／6／8順序唯一覆蓋；正式密文hash、本機來源與五個原文量表詞核對通過。每幕二張摘要圖卡、末幕事件排序；任務提示≤8字、先剪袖再加領、三衣配對送居民，保留cover／state完成及no-op。
- 共用新增選用summaryCardCount:2與排序lockOrderSelections（填後停用、不同格號、可重新排列）；舊課保留原規格。局部表情疊圖按操作結果切換，送出衣服保留，寓意段不加說教。
- 11次成功內建生圖；首張合圖比例退件、改四張獨立場景，另2次局部品質修正。17件WebP約1.94MiB，底圖≤300KiB、透明物件／疊圖≤120KiB；原始PNG、提示集合與預覽留repo外first-person-samples/2A03。
- validate、全部108支scripts/test-*.mjs（0失敗／0略過）、build、check-dist／assets通過；末次表情時序微調重跑本課測試與validate／build／check-dist。docs/first-person-IMPL-LOG.md「國王做新衣」列逐檔改動、句索引、官方題號、素材／重生及八項Claude三尺寸清單；仍待實玩zh-TW、手機環顧／遮擋、拿舊衣、剪袖加領、三衣配對、排序停用／重排與五舊課回歸。

## 2026-10-23｜家中 Mac｜Claude｜便利貼：已實玩驗收、合併 main 部署
- 實玩四幕通過；補修：鬧鐘點一下設 6:30、排序格命名＋填後停用、完成後收引導線、第4幕策略拍保留冰箱便條（showOnStrategy）、獎勵圖示可設定（預設⭐，水滾了💧）、解說不念圖示。
- 已知小瑕疵（未修）：第4幕底圖小真手上仍拿著一張便條，貼上冰箱後畫面同時有兩張。
- 下一課：〈國王做新衣〉115AG2H03（design-2A03）。

## 2026-10-23｜家中 Mac｜Codex｜便利貼：待 Claude 三尺寸實玩／提交
- 本單只改檔，未執行任何git、未開Chrome、未commit／push／合併／部署；Claude接手。
- 新增115AG3H02四幕、四摘要＋末幕事件排序；33正文按9／8／4／12依序唯一覆蓋，正式密文hash及本機來源核對通過。可設定生活量表、圖示排序貼卡、寬鬆撥針、逐件打勾、冰箱貼便條；無自編便條內容。
- 共用新增選用rotateClock手勢／state時間恢復、非collect完成物件吸附；原始PNG留repo外3A02。兩次內建生成，冰箱一格因做飯偏離情節退件並重生；15資產約376KiB。
- validate、全部107支scripts/test-*.mjs（0失敗／0略過）、build、check-dist／assets通過。docs/first-person-IMPL-LOG.md「便利貼」含句索引、官方題號、素材重生及Claude七項實玩清單；不宣稱瀏覽器／教學驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜兔子先生修正單1：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行任何 git、未開 Chrome、未 commit／push／部署。
- 第3幕新增24,304 bytes全尺寸局部哭泣表情透明疊圖，於結果拍套用；底圖未覆寫，遮罩外及三腳桌差異像素0。draw缺key未產圖，內建編輯1次成功／0重生；中間檔在repo外first-person-samples/4A11/fix1。
- 第4幕既有配對程式通過新增實際點選／pointer拖曳測試：雙向錯配、區外彈回／提示／不計數、取消、正配、拖曳後click、已完成卡no-op且不搶選取；無須修改共用程式或其他課。
- validate、全部106支scripts/test-*.mjs（0失敗／0略過）、build、check-dist／assets全通過。實作紀錄「兔子先生修正單1」列逐檔修改與Claude五項三尺寸實玩步驟；瀏覽器／觸控／教學驗收仍待Claude。

## 2026-10-23｜家中 Mac｜Codex｜兔子先生：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行任何 git、未開 Chrome、未 commit／push／合併／部署；分支與提交由 Claude 接手。
- 新增115AG4K11五幕、五摘要＋劇本括號題＋五事件排序。130朗讀單位排除10，120正文按40／16／15／40／9依序唯一覆蓋，正式密文hash與本機來源核對通過。
- 學生只檢查標示及配對兩種結果／辦法；角色自行吃喝後各一次安全提醒。共用支援小字斜體舞臺指示／跨句括號不念、角色對焦、結果演出圖、轉瓶／跳躍視角／搖扇、卡片喇叭與策略已命中no-op；保留cover與完成state判定。
- 內建14次成功生成，3張品質退件未採用；draw缺key未產圖。9張2400×1024場景＋10張sprite共約2.78MiB，原始PNG／縮圖總覽／產圖紀錄留repo外first-person-samples/4A11。
- validate、全部106支scripts/test-*.mjs（零略過）、build、check-dist／assets通過；2625組cover數值驗證。本課另驗跨句舞臺指示／讀音覆寫、安全次數、錯配／連點／重點no-op／暫停取消及三尺寸結果臉部取景。
- apps/mandarin/docs/first-person-IMPL-LOG.md「兔子先生」含逐檔改動、句索引、官方題號對應、素材退件／重生及Claude八項實玩步驟；仍待三尺寸確認zh-TW、角色演出與安全提醒時序、手機環顧／臉部與標記、拖放／鍵盤／觸控、切鏡連貫及五舊課回歸，不宣稱瀏覽器或教學驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜梨花：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行任何 git、未開 Chrome、未 commit／push／合併／部署；分支與提交由 Claude 接手。
- 新增115AG3H05四幕／四摘要，44正文單位按14／8／7／15分配且依序唯一覆蓋，正式密文hash及本機來源核對通過。第2幕三步組裝與錯序提示、第3幕兩樹比較、第4幕一點夾一朵／三朵與末段拉遠；全程保留滿版cover。
- 共用支援量表標題／主語／教師短標籤與來源詞分開驗證、完成物件換sprite、因果策略透明證據圖、選用cover放大。梨花量表不放人物情緒；煩心只在第1幕策略使用。短標籤與原文非連續用字差異已照實寫入實作紀錄。
- 7次成功內建生成、0次品質退件重生；draw因本機缺key未產圖。15個WebP約1.80MiB，四場景／局部表情／九sprite皆自看，PNG與預覽留repo外first-person-samples/3A05。
- validate、全部105支scripts/test-*.mjs（無解密略過）、build、check-dist／assets通過；cover共2100組數值檢查。apps/mandarin/docs/first-person-IMPL-LOG.md「梨花」列逐檔修改、句索引、官方題號對應、完整素材紀錄與Claude八項實玩步驟。
- 尚待1366×900／820×1180／375×812實玩zh-TW、量表長標籤、花朵狀態、組裝手感／錯序、手機兩樹平移、夾傘對照／拉遠及四舊課；不宣稱瀏覽器或教學驗收完成。

## 2026-10-23｜家中 Mac｜Codex｜籃球夢修正單1：待 Claude 三尺寸實玩／提交
- 依本單只改檔，未執行任何 git、未開 Chrome、未 commit／push／部署；Claude 接手實玩及提交。
- 共用操作已完成項目 no-op、順序／任意收集分別判定，鏡頭完成／取消／暫停釋放 busy；水滾了相容操作同步防護，老鞋匠／存根既有 handler 回歸通過。
- 籃球夢 v2：提示列依籃框／操作物／人物臉避讓，視窗與平移自動重算；第3幕獨立去手底圖＋透明水彩捧球雙手，球可離手；第4幕高對比呼吸文字／待機脈動、觸控／空白鍵三秒，長按選字與選單防護。倒敘開場不顯示成就感，末次進球後才出現。
- 兩次生成（背景／透明手各一次，零重生），第2幕原圖未改；cover、原文／密文／注音不變。validate、全部104支 scripts/test-*.mjs、build、check-dist／assets 通過；末次 observer 後另重跑運動 handler／layout 與建置。
- apps/mandarin/docs/first-person-IMPL-LOG.md「籃球夢修正單1」列逐檔改動、測試與 Claude 六項實玩清單；需三尺寸確認連點不鎖死、提示避籃框／臉、捧球視覺、觸控及鍵盤呼吸、量表時序與三舊課回歸，不宣稱瀏覽器驗收完成。

## 2026-10-23｜家中 Mac｜Codex｜籃球夢：待 Claude 三尺寸實玩／提交
- 依本單只改檔，全程未執行任何git、未開Chrome、未commit／push／合併／部署；分支與提交由Claude接手。
- 新增115AG4K03四幕／四摘要題，第一人稱只畫雙手；55朗讀單位排除課名作者2個，53正文依序唯一覆蓋，正式密文hash／本機來源及七量表原文詞已核對。倒敘開頭先讀，末幕只演進球，不重念。
- 共用新增rhythmTap／aimShot／holdBreath：前四次亂彈、第五次起穩定成功並需3次；練習進2球、最後必進；三秒呼吸／鍵盤長按與既有環境音淡出。完成用state，連點／重入／取消／暫停保護；補倒敘結果提醒與觀察鏡頭。
- 五次生成、零次重生；四張2400×1024場景均≤300KiB、透明球與兩張UI形狀sprite，逐張檢視。原始PNG／提示集合在repo外first-person-samples/4A03。
- validate、全部103支scripts/test-*.mjs（零略過）、build、check-dist／assets通過；全課次1680組cover數值檢查通過，末次籃框對位另重跑本課／schema／cover與建置。
- apps/mandarin/docs/first-person-IMPL-LOG.md「籃球夢」列逐檔修改、無原文句索引、官方題號對應、素材紀錄與Claude八項實玩步驟；仍待1366×900／820×1180／375×812確認裁切、zh-TW、運球節奏、弧線／籃框、呼吸音效與舊三課回歸，不宣稱瀏覽器或教學驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜回補策略：待 Claude 三尺寸實玩
- 依本單只改檔，未執行任何 git、未開 Chrome、未 commit／push／部署；分支與實玩由 Claude 接手。
- 水滾了 v10、老鞋匠 v3各四幕摘要／四計分題，回補情緒線索、因果、揭曉前預測；老鞋匠長開場拆拍。保留45／93正文單位依序唯一覆蓋與既有操作、素材及滿版cover；水滾了量表改核對過的原文詞。
- 共用策略防連點重複轉拍、跨幕預測揭曉提醒、指定既有回想圖；102支scripts/test-*.mjs全過、0略過，validate／build／check-dist及assets通過。新增兩課正式解密hash、原文詞、策略schema／開場／連點測試，cover共1260組數值檢查。
- apps/mandarin/docs/first-person-IMPL-LOG.md「回補策略」載逐檔修改、官方題號對應（含水滾了第1題「澆水」誤植）、索引與Claude八項步驟。需三尺寸實玩臉旁光圈／窗後夫婦、破衣光腳、舀水回看、跨幕與動手前預測／小卡、每幕摘要、全部原操作與存根回歸；不宣稱瀏覽器或教學驗收完成。



## 2026-10-23｜家中 Mac｜Codex｜存根修正單3：待 Claude 三尺寸實玩
- 本單只改檔，未執行任何git、未開Chrome、未commit／push／部署。
- 移除第4幕portraitFrame縮圖／模糊補邊／中央鎖鏡，恢復各拍滿版cover與平移對焦；揭曉卡改量表下方216×56px小卡。
- 共用操作commit先保存／檢查state完成與轉拍，再render；增加重入／暫停／完成／雙pointer保護並取消示範動畫。新增全課全拍三尺寸cover、遮擋及各共用型別200ms連點測試。
- validate、全部101支scripts/test-*.mjs、build、check-dist（含資產檢查）全部通過。驗證結果及Claude逐步清單見apps/mandarin/docs/first-person-IMPL-LOG.md「存根修正單3」；未改原文／密文／注音／素材。Claude需三尺寸逐拍檢查cover、平移配對、小卡遮擋、第3幕連點立即3／3與結果，以及兩舊課回歸。

## 2026-10-23｜家中 Mac｜Codex｜存根修正單2：待 Claude 三尺寸實玩
- 依本單全程未執行任何 git、未開 Chrome、未 commit／push／部署；只改檔，Claude 接手實玩及提交。
- 僅調存根美術呈現：五次表情編輯／七張局部疊圖，前3幕遮罩外像素差異0；清晨索引37、市場72／85依讀句切換。臉旁44px標記＋透明中心光圈／命中短亮，規則已寫模板。
- 幕4背包移鞋旁石板地、卸下肩包、袋口CSS開啟不露蒂；南瓜2.1倍／接觸陰影，結果手拿蒂接合＋眾人驚奇。直向單課選用同框主畫面＋模糊cover背景；配對消耗目標停用退暈，預測提醒避字幕。四幕／策略／配對規則及兩舊課設定素材未改。
- 全輪9次生成（5表情、1證據、1姿態修正、2地面），素材約3.398MiB；PNG／遮罩腳本與對照在repo外first-person-samples/6A12。新增／更新相關測試，validate、全部99支測試、build、check-dist／assets、build:preview通過；末次標記偏移另重跑驗證，詳見實作紀錄。
- apps/mandarin/docs/first-person-IMPL-LOG.md「存根修正單2」列逐檔修改、次數與Claude七項清單。需在1366×900／820×1180／375×812實玩表情切換、光圈與臉、背包地面／開口、三組配對與鍵盤、人物同框／字幕／提醒、接合手指與群眾反應及兩舊課回歸；不宣稱Chrome或教學驗收完成。


## 2026-10-23｜家中 Mac｜Codex｜存根修正單1：待 Claude 三尺寸實玩
- 依本單全程未執行任何 git、未開 Chrome、未 commit／push／部署；只改檔，Claude接手實玩及提交。
- 四種共用策略＋timeline插入拍只在存根version 2啟用；四幕四題改摘要卡，4a先開包／看弗大叔、4b預測後才接蒂。各段開場≤8，141正文依序唯一覆蓋、原句hash及量表原文詞驗證。
- 官方doc以textutil讀取，未改來源／未存轉出文字，題號對應與句索引／Claude七項實玩清單見apps/mandarin/docs/first-person-IMPL-LOG.md「存根修正單1」。原文／密碼不入repo，素材與密文不變，保留cover；兩舊課不啟用策略。
- validate、全部98支測試、build、check-dist／assets與build:preview通過；正式密文／逐句量表詞及策略handler通過，詳見實作紀錄。本輪不宣稱已完成Chrome、三尺寸視覺、觸控、臺灣國語或實機教學驗收。

## 2026-10-23｜家中 Mac｜Codex｜存根：待 Claude 三尺寸實玩／提交
- 依本單全程未執行git、未開Chrome、未提交／推送／合併／部署；Claude接手瀏覽器與提交。
- 新增115AG6H12四幕與四題，Vite自動顯示課次入口。正式密碼已確認可解現有密文且與本機來源一致；142單位排除課名0，正文1–141依序唯一覆蓋、hash全核對。第4幕intro89–114涵蓋正文15–20段，動手後才read115–141。
- 共用dragToTarget用逐物件region配對、錯放彈回且不計數，沒有正解箭頭；幕2分組清點與收蒂各0／3，不揭用途。新增讀句量表事件、布大爺主語、狀態表情與讀句鏡頭；保留水滾了／老鞋匠相容行為。
- 8張2400×1024場景≤400KiB、2張全尺寸局部表情透明圖≤120KiB、7張透明sprite≤120KiB；12次內建生成含3次數量／時序／蒂口品質修正。原始PNG與未選稿、預覽、腳本在repo外first-person-samples/6A12。
- 本課正式解密、schema、全文hash與10個量表詞、513次三尺寸數值遮擋／同框、實際handler流程已通過；最終validate／全部97支測試／build／check-dist／assets全通過，另build:preview通過；17張資產共3.15MiB，詳見實作紀錄末段。
- docs/first-person-IMPL-LOG.md「存根」列逐檔修改、句索引、全部素材／重生紀錄及Claude實玩步驟。需確認141句zh-TW自動朗讀、說話者、空藤→收蒂分組、三組正／錯配與鍵盤、表情／結果鏡頭、手機cover遮擋及兩舊課回歸；不宣稱瀏覽器／美術／實機教學驗收完成。

## 2026-10-22｜家中 Mac｜Codex｜老鞋匠修正單1：待 Claude 三尺寸實玩／提交
- 依本單全程未執行任何 git、未開 Chrome、未提交／推送／部署；只改檔，Claude 接手實玩。
- 老鞋匠 version 2，排除課前0–6單位，故事7–99共93單位依序唯一覆蓋；新增逐句說話者，字幕顯示人物名、朗讀不念人名。仍驗解密100單位結構、故事hash與原文六詞，原文／密碼不入repo，密文未改。
- 第1、2幕關閉本課讀文放大上移，第1幕保留剪後皮革並調整臉／皮革同框，第2幕調交鞋焦點。第4幕禮物1.6倍、亮桌面、64px最小熱區與上層點擊，放好後保留至離開鏡頭。
- night／night-unlit各1次表情編輯（共2次、追加重生0次），新增兩張2400×1024透明無損局部圖層，各<100KiB；原底圖不重壓。PNG、預覽與遮罩程式在repo外first-person-samples/4A12；預覽遮罩外像素差異0。第4幕不套悲傷圖層。
- 最終 validate、全部96支scripts/test-*.mjs（0失敗）、build、check-dist／assets、build:preview全部通過。未改水滾了設定／素材，原師傅字幕與舊閱讀幾何回歸通過；不宣稱已完成瀏覽器視覺／實機驗收。
- apps/mandarin/docs/first-person-IMPL-LOG.md「老鞋匠修正單1」列逐檔修改、生成計數與Claude1366×900／820×1180／375×812的字幕、朗讀、疊圖、剪裁、同框、禮物點擊／拖曳／鍵盤及水滾了回歸步驟。

## 2026-10-22｜家中 Mac｜Codex｜老鞋匠：待 Claude 瀏覽器驗收／提交
- 依本單全程未執行任何git、未開Chrome、未commit／push／合併／部署；Claude接手瀏覽器與提交。
- 新增115AG4K12四幕情境探索、四題與六個老鞋匠量表詞；正式教室密碼可解現有密文且與本機來源一致。實際密文1段18行100朗讀單位，含課前導讀，依序唯一覆蓋且雜湊全通過；沒有改密文、原文或密碼。
- 共用操作新增沿線剪裁、同幕分步手勢／顯隱／目標／對焦、狀態圖與延遲結果鏡頭；保留滿版cover、原有字幕／zh-TW自動朗讀與題卡。入口由Vite模板自動發現，不另改路由／Dashboard。
- 新增10張2400×1024場景WebP（實際皆≤300KiB）及10張透明sprite（≤120KiB）；19次成功生成／8次品質重生，原始PNG與未選版本留repo外first-person-samples/4A12。
- validate、全部94支scripts/test-*.mjs、build、check-dist／assets、build:preview通過；本課含正式解密100句／量表詞、153次三尺寸物件／介面交集及各步同框、實際handler流程。末次小幅皮革定位後另做針對驗證與最終建置，見實作紀錄。
- apps/mandarin/docs/first-person-IMPL-LOG.md「老鞋匠」已列句索引、逐檔改動、完整素材／重生清單與Claude三尺寸逐幕實玩步驟。需實玩剪裁／熄燭拉簾／兩次交易／禮物到離開鏡頭、全句朗讀、排序與錯因提示、進度與舊課回歸；沒有聲稱瀏覽器／美術／實機教學驗收完成。

## 2026-10-22｜家中 Mac｜Codex｜情境探索模板化：待 Claude 瀏覽器驗收／提交
- 依本單只改檔，全程未執行git、未開Chrome、未提交／推送／合併／部署；Claude接手，合併需CF同意。
- 新增situationLessons課次設定／自動發現／schema、六種共用操作；素材、四拍45句與hash、量表事件、題卡、結尾及橫直向對焦改讀設定。新課只加設定與素材，不需改路由／Dashboard。
- 為保留〈水滾了〉v9玩家行為，舊操作時序與部分幾何仍用cooking相容配置；既有量表強度標籤保留，新課才強制解鎖後查原文用字。完整相容界線見docs/situation-explore-template.md，未宣稱所有單課特殊程式已消除。
- validate、93支scripts/test-*.mjs（含既有10支first-person與新增3支）、build、check-dist／assets、build:preview全通過；未增加原句、官方檔、密碼或素材。
- 新課步驟與無原文範例：apps/mandarin/docs/situation-explore-new-lesson.md。逐檔改動及Claude三尺寸／逐幕／四拍回歸清單：apps/mandarin/docs/first-person-IMPL-LOG.md「模板化」。手機第4幕康康等既有待辦未宣稱修復。

## 2026-10-22｜Mac｜Claude Code｜狀態：已發布 main（CF 明確同意「合併 推上去」）
- 課文情境探索〈水滾了〉（原第一人稱探索試作）與斷句後引號修正已合併 main（29682e8）並部署 GitHub Pages 成功。
- 先前「只備份試作分支、不合併 main」的限制已由 CF 解除；後續修改照一般 main 流程。
- 已知待辦：鈴聲音質待 CF 實聽；手機直向第4幕康康不入鏡；第3、4幕未在平板／手機逐拍重玩。

## 2026-10-22｜家中 Mac｜Codex｜四拍節奏 v9：待 Claude 實玩確認
- 依本單只改檔，未執行任何 git、未開 Chrome、未提交／推送／部署。
- 每幕資料驅動 intro→act→result→read→題卡；45句按順序唯一分配、字幕自動／手動／略過／重聽、操作鎖定、上方任務及第3幕物件對話框、結果鏡頭與已讀回顧。保留題目、cover、極簡結構、量表及既有風鈴／木柴／舀水／火鉗動作。內容version 9。
- validate、10支first-person測試、全站scripts/test-*.mjs、build、check-dist／assets、build:preview通過；最終程式另重跑first-person與完整建置，保留成功dist。
- 索引表、逐檔改動及Claude三尺寸清單見 apps/mandarin/docs/first-person-IMPL-LOG.md「四拍節奏」；需確認字幕／鏡頭遮擋、開場與示範時序、四拍轉移、自動／手動／略過、計數量表與手勢回歸。未宣稱瀏覽器驗收完成。


## 2026-10-22｜家中 Mac｜Codex｜火鉗：待 Claude 實玩確認
- 依本單只改檔，未執行任何git、未開Chrome、未提交／推送／部署。內容version 8不變。
- 第4幕獨立火鉗流程：拿鉗→夾柴→拉到爐外放手；點擊／鍵盤同流程，64px錯開熱區、虛線發亮地面、復位提示、逐根計數／既有heat與mood、地上柴與小火星、一次手勢／提示重播／8秒提醒。保留cover、極簡介面、第1–3幕、量表／字幕機制與結局小火。
- validate、9支first-person測試、全站89支測試、build、check-dist／assets、build:preview通過。
- 詳見 apps/mandarin/docs/first-person-IMPL-LOG.md「火鉗」；Claude需三尺寸確認鉗尖錨點、地面位置、拖曳／點擊／鍵盤、放錯與取消、動畫三選一及其他幕回歸。未宣稱瀏覽器視覺驗收完成。

## 2026-10-22｜家中 Mac｜Codex｜木柴引導：待 Claude 實玩確認
- 遵照本單只改檔，未執行任何 git 指令、未開 Chrome、未提交／推送／部署；不發布 main。
- 第一幕新增只自動播一次／提示重播的 SVG 手勢、直向灶旁地面木柴與同框視角、虛線空柴堆、拖曳箭頭與接近光暈、具體任務／逐根計數、8秒及12秒閒置提醒（最多三次）。減少動態使用依序亮起／靜態線索。
- 設定新增動畫跟隨系統／開／關並本機保存；開可覆蓋系統減少動態。保留 cover、極簡結構、風鈴效果參數及其他幕內容／位置，version 8 不變。
- validate、全站 scripts/test-*.mjs、最終8支first-person測試、build、check-dist／assets、build:preview通過；未做瀏覽器驗收。
- 詳見 apps/mandarin/docs/first-person-IMPL-LOG.md「木柴引導」。Claude需三尺寸確認同框／人物遮擋、手勢／重載／提示、拖曳與鍵盤、計數、閒置上限、系統減少動態下三種動畫選項及其他幕回歸。

## 2026-10-22｜家中 Mac｜Codex｜風鈴：待 Claude 實玩確認
- 遵照本單只改檔，未執行任何 git 指令、未開Chrome、未提交／推送／部署。
- 第一幕底圖局部移除陶瓷風鈴並補天空／遠山（290.7KiB），原畫透明裁切chime.webp（29.2KiB）原位置疊回；原圖備份與PNG存repo外first-person-samples/final。舊竹管bell.webp不再使用。
- 點風鈴觸發2.5秒左向右風痕、局部葉片輕動、吊繩頂端阻尼擺動與鈴舌延遲；WebAudio三敲陶瓷鈴及輕風聲，遵守音效開關／首次手勢resume；減少動態用短光暈，aria-live提示。保留cover、極簡介面、其他幕位置／行為與內容version 8。
- validate、8支first-person測試、全站88支測試（0失敗）、build、check-dist／assets、build:preview通過。
- 詳見apps/mandarin/docs/first-person-IMPL-LOG.md「風鈴」。Claude仍須三尺寸確認擺動自然度、鈴聲、風痕、靜止位置與邊緣吻合、減少動態／靜音／鍵盤及其他幕回歸；沒有宣稱瀏覽器視覺或音色驗收通過。不發布main。

## 2026-10-22｜家中 Mac｜Codex｜修正單2 v8：待 Claude 實玩確認
- 本單覆蓋git流程：只改檔，全程未執行git、未開Chrome、未提交／推送／部署。
- 只改apps/mandarin第一人稱探索、相關測試／文件與本交接。修正地面柴堆／單風鈴／勺子避臉、爐內三柴角度大小與爐外保留、逐根降量表及用心記住狀態、排序編號取消重排、完整回饋、不預告解說、快速拖曳端點／路徑判定、小火底圖與最低火焰。內容version 8。
- 保留滿版cover、極簡介面、字幕流程、量表結構、密文及正常密碼門。原始PNG在repo外first-person-samples/final/act4-small-fire-fix2.png。
- validate、87支測試0失敗、build、check-dist／assets、build:preview通過；最後視角引導改動後另跑7支本課測試與建置。詳細結果與Claude三尺寸清單見apps/mandarin/docs/first-person-IMPL-LOG.md「修正單2」。
- 待確認：Chrome／觸控／鍵盤／火勢／遮擋。直向cover無法讓相距甚遠的康康、師傅與爐口同時入鏡，本輪先看康康、示範後轉爐口；未宣稱全尺寸同框達成。仍待CF確認，不發布main。

## 2026-10-22｜家中 Mac｜Codex｜方向A v7：待 CF 試玩確認
- 依本單只改檔，沒有執行任何 git、開 Chrome、提交／推送／部署；Claude接手實玩。
- 本課插畫恢復滿版cover、垂直置中與左右環顧；常駐介面縮為返回／幕次、心情量表／齒輪、一行任務。工具收進設定，45句解密原文改每次操作後的逐句電影字幕；每幕1題底部選項卡，幕2表情卡、幕4拖曳排序。
- 保留修正單1連續舀水、拖柴出爐、小火末態、柴堆累加、竹管風鈴、細柴。沒有改其他課、密文或密碼流程，沒有原文／密碼入repo，沒有外連。
- 第一輪validate、87支測試、build、check-dist／assets、build:preview全部通過。最終補強字幕矩形後，360次三尺寸版面交集與量表／45句字幕測試通過；最後指令結果見實作紀錄「方向A」。數值模型不代表瀏覽器實際矩形已驗收。
- Claude請依 apps/mandarin/docs/first-person-IMPL-LOG.md「方向A」逐幕驗證1366×900、820×1180、375×812：滿版／遮擋、字幕朗讀與暫停、連續舀水與量表、抽柴小火末態、觸控／鍵盤排序、設定／回顧／進度／降級；CF驗實機與教學成效。

## 2026-10-22｜家中 Mac｜Codex｜互動改版 v5：待 CF 試玩確認
- 依本單未執行任何 git 指令；僅改檔，commit／push 由 Claude 處理，未部署。
- 本課改為四幕各一題：風鈴／撿柴、三輪舀水與表情卡、偵探觀察與推論、師傅示範後抽柴／排序／解密成語卡。保留45句全文覆蓋、密碼流程及v5進度保存。
- 新增9張透明WebP圖層及2張乾淨／平靜底圖；PNG在repo外first-person-samples/final。只動本課資料／互動／頁面／樣式／測試與文件。
- 驗證與Claude逐幕實玩清單見 apps/mandarin/docs/first-person-IMPL-LOG.md「互動改版」。手機、iPad、鍵盤、拖曳／點擊、物件遮擋、音效與淡入尚待瀏覽器驗收；沒有宣稱視覺或教學驗收通過。

## 2026-10-22｜家中 Mac｜Codex｜插畫版：待 CF 試玩確認
- 依本單未執行任何git，未提交／推送／部署；Claude接手試作分支commit／push與瀏覽器實玩。
- 第一人稱畫面改為本地七張2400×1024 WebP（每張≤300KiB），新firstPersonIllustrated controller；舊3D與motion測試保留，頁面不再載入Three.js。八站、題目、提示、進度、導引、關卡一覽、密碼流程保留；未加入原句、密碼、官方檔案、測試解鎖入口或外部素材。
- 原始PNG在repo外 ~/mandarin-work/first-person-samples/final/；詳見apps/mandarin/docs/first-person-IMPL-LOG.md「插畫版」的改動、指令與Claude網址／驗收步驟。
- 待確認：幕2同構圖仍有衣褶等細微差異，嚴格背景一致尚未驗收；瀏覽器畫面帶／熱點遮擋、淡入雙影、觸控、降級與完整八站實玩皆由Claude補驗。未宣稱全部美術要求合格。
- 最終validate、單課／motion／插畫測試、build、check-dist／assets、build:preview通過；全套83支0失敗。初次check-assets的300KiB超限已壓縮修正。狀態維持待CF試玩確認，不發布main。

## 2026-10-22｜家中 Mac｜Codex｜狀態：待 CF 試玩確認（只改檔，Claude 接手提交）
- 依本單覆蓋規則，未執行任何 git 指令，未提交／推送／部署；只改 apps/mandarin 第一人稱探索與本交接，不發布 main。
- 四幕八站（每段全文劇情站＋兩題關卡），全文45句均有站點引用；新增排序、配對、看圖、場景動作作答、PIRLS與逐題原句依據。選擇類正解位置各兩題；提示累計換1–3水滴，結尾四項回顧。
- 增加關卡一覽、正常classroomKey教師解鎖跳關、重玩、10秒閒置提示、畫面外箭頭、側面定點與包柄指節。原文／密碼未入repo；沒有測試解鎖入口，沒有改密文。
- 驗證：validate（含正式密碼外洩檢查）、單課測試（含45句完整覆蓋及所有引用雜湊）、1601姿勢測試、82支測試、build、check-dist／assets、build:preview通過。git diff --check依禁令未執行，Claude提交前補跑。
- Claude必讀 apps/mandarin/docs/first-person-IMPL-LOG.md：逐檔依據、指令結果、桌機／手機／平板完整流程、正面／側面舀水截圖與主控台／網路／溢出檢查。瀏覽器驗收未執行，不可宣稱視覺合格。
- 待CF：實機iPad／教室電腦、臺灣國語朗讀與音量、美感與學生成效；仍為「待 CF 試玩確認」。

## 2026-10-22｜Windows 本機｜Codex｜狀態：獨立試作分支備份，暫不部署
- 接手者先讀 `apps/mandarin/docs/first-person-exploration.md` 的「使用者的目標與尚未確認的品質」與接手清單：已完整補記第一人稱沉浸、透過遊玩理解主角經歷與情緒、文字不可遮住動作、鍋／人比例與手臂穿湯問題，以及合理性／流暢性／美感要求。**使用者尚未確認滿意；已有修正與測試不等於視覺或教學驗收完成。**
- 最新授權僅備份試作分支。未經使用者另行明確同意，不合併／推送 main、不手動部署、不改工作流發布分支；其他文件的一般 main 流程不能覆蓋此限制。後續可能由 Claude Code 接續，尚未委派或傳訊給其他協作者。
- 新增單課第一人稱探索：三上第4課〈水滾了〉，路由 `#/lesson/115AG3H04/explore`，入口在課文點讀下方。只改本課入口及新增資料／引擎／介面，未改其他教材、題庫或遊戲規則。
- 教師提供官方原文 Word、官方理解題及策略教學；43筆線索雜湊與原文一致。公開檔只存段句索引；沿用正常教室密碼及 AES-GCM，未存原文或教室密碼、未改密文。
- 依 CF 回饋改成全畫面近距離第一人稱、可拖曳環顧、小圓點標記、按需展開原文。加入康康慌張造型、冒泡／蒸氣、舀水回倒與抽出部分柴火；四場閱讀任務涵蓋分工、心情、因果、比較統整，另有不計分的同理討論。動畫與環境音可關，減少動態保留靜態線索。
- 驗證：validate、build、build:preview、preview:draft、check-dist／assets、單課測試、語法與 diff --check。81支測試中77正常通過，2支缺正式教室密碼略過；另2支既有Windows file URL路徑錯誤，以暫存shim重跑通過，未改測試。check-text-leak因無密碼略過；本課另驗329個連續18字視窗未有原句外洩。
- Chrome桌機、手機、平板模擬四場全流程，正常情況無JS／資源錯誤或外部請求、無水平溢出；最終水面動畫與減少動畫靜態截圖驗證；3D載入失敗及context lost仍可讀文作答，離頁釋放音訊與沉浸式頁面狀態。
- 最新畫面修正：降低鍋灶至人物腰部、改中空鍋壁與勺碗、手掌固定勺柄、兩節手臂連動；舀起／抬高／傾倒／回位循環連續。1601個幾何姿勢與桌機／手機逐段截圖檢查通過；重複地板與氣泡改合併繪製。
- 待教師：實機iPad／教室電腦效能、環境音量與臺灣國語朗讀；情緒造型、題目難度及實際教學成效。沒有宣稱模擬驗收等同實機或學習成效。
- 維護說明：`apps/mandarin/docs/first-person-exploration.md`。截圖與完整報告在本次Codex工作階段outputs，未放入repo。依使用者最新指示提交並推送到 `codex/first-person-reading-prototype-20261022`；不合併、不推送main、不手動部署。本機預覽埠4175。

## 2026-10-17（三）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 形似字跑酷（改母版 Shape-Run-G6A，工具同步五個年級）：看字時間加 1 秒、2 秒選項；題目出現時可直接點上方語詞格換跑道（可一次跨兩道，鍵盤 Enter 亦可），點選只換道不代替「看好了」；玩法說明第 3 步同步改字。
- 注意：判讀倒數依畫面幀計算（每幀上限 0.05 秒），低幀率裝置會比設定秒數長（只會多給時間）。
- 驗證：build_shape_run --check 全 ✅；瀏覽器實測點選換道、Enter 換道、選單選項。

## 2026-10-17（二）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- CF 指示依官方大補帖修改主旨：各課 `main_idea.theme` 改為依官方主旨改寫的 ≤20 字短句（一上 7、二上第 5–12 課、三上第 1、7–12 課、四上 12、六上 12，共 46 課）；`theme_source` 註明來源。官方原文不進 repo（對照表在 `~/mandarin-work/main-idea-theme-draft.md`）。
- 4 課 `gist` 與段落大意不一致，依官方課文大意改寫：三上〈一路平安〉〈不一樣的團圓〉、四上〈請到我的家鄉來〉〈老鞋匠和小精靈〉；原句保留在 `gist_previous`。四上〈假如給我三天光明〉經比對與官方大意一致，未改。
- 網站只用 gist（主旨練習）；theme 目前供密室推理句。重產密室資料；綜合複習題庫（第 1～6 課範圍）無變動。
- 驗證：validate、check_data、build_shape_run --check、58 項測試全過。

## 2026-10-17｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 課文偵探密室 2.0 完整遊戲腳本：`Chinese/Review-Games/DETECTIVE-REDESIGN.md`（三幕 CER 推理、逐場腳本 S0–S18、書蟲探長台詞庫、四種案件類型、判定總表、資料品質盤點、五課範例、給 Codex 的分鏡需求）。**視覺由 CF 另派 Codex 設計**。
- 三幕邏輯原型：`detective2.html`（暫用畫面，試玩版，尚未掛到年級頁）、`detective2-core.js`、`tests/detective2.test.cjs`；`build_detective.py` 產生 `acts`。一課兩篇（四上第1課、六上第5課）時間線分兩條；五個年級全部課次可玩。
- 資料待 CF 決定是否補：37 課主旨短句（theme 是佔位字）、四上／六上段落對應 text_spots、一上／四上／六上聆聽題沒有錄音敘述。詳見腳本第 9 章。
- 驗證：58 項測試、check_data 全過；〈水滾了〉、〈水陸小高手〉瀏覽器實玩。

## 2026-10-16｜Windows 本機｜Codex｜狀態：✅ 本機驗收，依使用者指示推送
- 大富翁相機改為正上方俯瞰與正交投影，依畫布長寬自動取景，讓四邊課次尺寸一致，手機直向完整顯示；入場動畫以短暫縮放呈現。其他三款棋盤遊戲未改。
- 延續本次購地視覺調整：隊伍色土地、無字立體小屋、中央粗體白字；保留購地狀態的無障礙文字。遊戲規則、題庫和操作流程未改。
- 桌機 1266 × 700、手機 390 × 844 截圖在 `deliverables/monopoly-3d-golden-20261016/`；截圖使用相同購地局面，前圖斜角、後圖俯瞰（相機角度為本次修改項目）。
- 驗證：Review-Games 48 項測試、`check_data.py`、JavaScript 語法與 `git diff --check` 通過；無頭 Chrome 桌機／手機皆 `active3d=true`、無 JS 錯誤、`overflowX=false`。本機靜態頁沒有獨立 bundle build。
- 沿用 Three.js 和程序幾何／紋理，沒有新增依賴或外部素材；本機提交後依要求推送 `origin/main`，未手動執行部署流程。

## 2026-10-16｜Windows 本機｜Codex｜狀態：✅ 本機驗收，尚未推送（依指示）
- 只微調大富翁標籤與方向提示：課次標籤透明灰字、中央「課文探險」白字透明底、移除 0–19 格號、起點加向右箭頭；移動足跡逐格顯示隊伍色 1、2、3，落在課次地時突出完整黑色粗體課名。更新大富翁專屬資源快取碼；其他遊戲流程與資料未改。
- 同角度桌面與 390 × 844 手機截圖在 `deliverables/monopoly-3d-golden-20261016/`；手機版整盤、擲骰與輪次可見，`overflowX=false`。瀏覽器實玩兩隊移動、連續步數、課次落地、答題買地與下一隊。
- 驗證：Review-Games 48 項測試、`check_data.py`、`node --check scene3d.js` 通過；本機 HTML 無獨立 bundle build。遠端同步檢查因 `github.com` DNS 解析失敗，未 pull、push 或部署。

## 2026-10-16｜Windows 本機｜Codex｜狀態：✅ 本機驗收，尚未推送（依指示）
- 只改 `Chinese/Review-Games/monopoly.html`、大富翁限定的 `common.css`／`scene3d.js` 分支、生命週期測試與 QA 截圖工具；題庫、規則和其他遊戲未改。
- 加入木框／布面／毛氈層次、中央閱讀角、閱讀小屋、分層棋子、柔化接觸陰影與落地彈跳。格名依投影後的格距縮放並使用短標籤，完整名稱保留於可讀標籤。
- 前後桌面與 390 × 844 手機截圖：`deliverables/monopoly-3d-golden-20261016/`。390 × 844 可同時看見整盤、擲骰與輪次；375 × 812 無水平溢出或格名重疊。瀏覽器實際走完擲骰、2D 題目、答對買地與下一隊。
- Review-Games 48 項測試、`check_data.py`、國語網站 `validate`／`build`／`check-dist` 通過；80 支應用測試中 78 支原生通過，另 2 支用暫存 Windows URL 路徑相容 shim 通過。`npm ci` audit 回報 1 moderate、2 high，沒有改依賴。
- 本機 commit 後保留未推送，不部署；獨立日期 clone：`Teaching-Materials-latest-20261016`。

## 2026-10-17｜家中 Mac｜Claude Code＋Codex｜狀態：✅ 已推送
- CF 要求四款棋盤與密室達跑酷級 3D：Codex（gpt-6-astra）嚴格審查 → `Chinese/Review-Games/codex/VISUAL-REVIEW.md`；Codex（gpt-6.1-sol）分四批實作，Claude 每批看 diff、跑測試、無頭 Chrome 截圖驗收後推送。
- 第1批 P0：格名改可見 DOM、蛇圖形與實際落點一致、賓果全盤可見、哆寶詞義版面、密室降級收斂與完整清單。第2批：材質光影、品質分級、骰子同步、格面標籤、蛇梯路徑、哆寶薄卡、賓果四方向連線。第3批：密室保留機關狀態、開場／紙卡／開門光、家具與六主題道具（Claude 修取景退步）。第4批：棋盤工作室背景、入場與完成痕跡、哆寶實體卡、畫面設定收合（Claude 修畫布溢出）。
- 驗證：47 項測試、check_data 全過；每批截圖在 /tmp/rg-shots。待 CF：iPad／教室電腦實機看流暢度（審查第 9 節幀時間門檻未量測）；密室手機寬度少數標記改小圓點靠清單操作。

## 2026-10-16（八）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 遊戲名稱改為「課文偵探密室」（移除 3D）。
- 視覺與動態優化：棋盤取景放大置中、足跡步數不蓋課名、大富翁中央擺設、買地／賓果彩紙；密室名牌、光束、線索紙卡飛起、解謎與逃出彩紙、完成物件綠圈。腳本與樣式加 `?v=` 版本避免快取。
- 驗證：無頭 Chrome 截圖大富翁、蛇梯、哆寶、賓果對抗、密室；31 項自動測試全過。Codex 未使用（本次改動範圍小，Claude 直接完成）。待 CF：iPad 實機看動畫流暢度。

## 2026-10-16（七）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 語詞賓果分隊時可選「合作／對抗」。對抗：答對格塗隊伍色＋隊號、只算自己顏色的線（可阻擋對手），看答案的格子灰色誰都不能用；2D、3D 都有。
- 驗證：瀏覽器 2D 兩隊各佔一格＋一格灰色；無頭 Chrome 3D 截圖；scene3d 測試 12 項全過（新增隊伍色）。待 CF：投影實際分隊玩一局。

## 2026-10-16（六）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 新增第六款複習遊戲「課文偵探密室」（`Chinese/Review-Games/detective*`），五個年級年級頁與遊戲選單都已列入。可玩：一上 7/7、二上 12/12、三上 12/12、四上 11/12、六上 11/12 課（四上第1課、六上第5課段落大意編號重複，待 CF 釐清）。
- 八種機關：線索搜尋、事件排序、國字保險箱、語詞鑰匙、詞塊打字機、證詞比對、原因推理、最終推理（含選證據、可疑紙條不能當證據）；偵探筆記本、三級提示、單課／跨課、成果頁區分首次完成與用提示。
- 驗證：`tests/detective.test.cjs` 19 項全過（每課×三級×5 局自動解題、不可跳關）；瀏覽器 2D 完整走一局、手機寬度、無頭 Chrome 3D 截圖。validate 通過。待 CF：iPad 實機觸控拖曳、3D 流暢度。

## 2026-10-16（五）｜家中 Mac｜Claude Code＋Codex｜狀態：✅ 已推送
- 四款棋盤遊戲 Three.js 3D（Codex 兩輪＋Claude 修正與截圖驗收）：木紋桌面、立體棋盤、3D 骰子、課次色地產與房子、蛇梯模型、賓果翻面橘／藍、哆寶立體雙卡與金色連線；減少動態／窄螢幕／WebGL 失敗自動回 2D。
- 大富翁、蛇梯棋逐格跳＋隊伍色足跡與步數朗讀、梯子／蛇先說明再移動（CF 要求，特教理解規則）。
- 隨機出題：干擾項候選擴到 7 個，每次開啟隨機抽選項；check_data 加隨機性門檻。大富翁「地」念成ㄉㄧˋ。
- 驗收：五年級×四款 2D 自動試玩、3D 以 tools/qa/cdp.mjs 截圖檢查；scene3d 測試、check_data 全過。待 CF：iPad 實機看 3D 流暢度（家用 Mac 開系統減少動態只會看到 2D）。

## 2026-10-16（四）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 語詞哆寶加雙人對戰（並排／iPad 平放面對面）：先點對相同語詞、再選對意思者得分；點錯停 2 秒、意思選錯該回合出局。
- 四款棋盤遊戲 3D 化（CSS 3D）：大富翁、蛇梯棋傾斜立體棋盤＋3D 骰子＋棋子跳格；賓果格子翻面、連線浮起；哆寶卡片翻轉發牌；題目視窗立體彈出。減少動態時全部關閉。
- 驗證：五個年級選單＋四款遊戲＋雙人對戰兩種版面自動試玩無錯誤；check_data 全過。待 CF：iPad 實機看 3D 效果與雙人同時觸控。

## 2026-10-16（四）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 形似字跑酷擴到一上（1–7 課）、二上（1–6 課），五個年級齊；完成 Codex 審查 P1、P2：背景降噪、精簡 HUD＋暫停、趣味模式（大便）改選項預設關、閃開錯字的肯定、高級只出同詞三選一、玩法說明（4 步）、複習模式（不計時、先提示再揭曉）、記住設定＋還原預設、低干擾過關。
- 新增 `Chinese/Review-Games/tools/build_shape_run.py`：G6A 是母版，其他年級由工具產生；`--check` 確認五份和母版＋課次資料一致。
- 年級頁「綜合複習」改為五款遊戲平行直接列出（大富翁、蛇梯棋、哆寶、賓果、形似字跑酷），schema url 允許 `.html?g=`；遊戲選單 RUN_GRADES 加入 G1A、G2A。
- 工作流：`optimization-workflow.md`「綜合複習遊戲」一節、`Chinese/Review-Games/README.md`。
- 待 CF：一上、二上形似字錯字抽查（一上語詞短，錯字組合較少）；iPad 實機與朗讀讀音驗聽。

## 2026-10-16（三）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 綜合複習遊戲擴到一上（1–7 課）、二上（1–6 課）；GradePage 一年級不分組時也顯示綜合複習。
- Codex 審查 P1、P2 全做：選單改自繪縮圖＋年級切換＋教師資訊收合；設定收合成一行摘要、三步玩法圖卡、「先試玩一題（不計分）」；隊伍棋子改顏色＋形狀＋編號；每 6 題休息站；蛇梯可設回合上限、哆寶 3 回短局；裝置沒有中文語音時提示。
- 新增 `tools/check_data.py`，抓到並修好兩類題庫錯誤：形似字組超過 4 字時答案被截掉（六上 14 題、三上 1 題）、語詞意思題干擾項不足；干擾項另排除意思相同的詞。
- 工作流：`apps/mandarin/docs/optimization-workflow.md` 第 8 節與新段落「綜合複習遊戲」；`Chinese/Review-Games/README.md`。
- 驗證：五個年級 × 選單＋四款遊戲自動試玩無錯誤；validate、build、check-dist 通過。待 CF：投影與 iPad 實機試玩。

## 2026-10-16（二）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 綜合複習遊戲依 Codex 審查（`Chinese/Review-Games/REVIEW-codex.md`）13 條 P0 全改：答錯給線索再試、錯題隔 3 題再出、學習紀錄分「自己答對／看線索後答對／一起學過」、計時預設關且按「我準備好了」才開始、投影模式、減少動態開關、色彩加深與隊伍棋子編號。
- 大富翁：沒勾選的課改為「綜合複習」格，課次地只出該課題；命運改中性事件；錢不夠仍答題得學習章。蛇梯棋：每回合先答題再擲骰，蛇預設最多退 3 格。哆寶：固定詞槽、找到後加詞義確認。賓果：答對停留、逐題提示、分隊模式。
- 遊戲選單加入形似字跑酷，共五款。
- 待 CF：投影與 iPad 實機試玩；P1／P2 尚未做。

## 2026-10-16｜家中 Mac｜Claude Code｜狀態：⏳ 已 commit，尚未推送
- 新增 `Chinese/Review-Games/`：三上、四上、六上第1～6課「綜合複習遊戲」（課文大富翁、語文蛇梯棋、語詞哆寶、語詞賓果），網址 `?g=G3A|G4A|G6A`。
- 題庫由 `Chinese/Review-Games/tools/build_data.py` 從課文樂園課次資料產生（只取 ready／approved；不含課文全文）；形似字題用簡編本離線詞庫剔除「換字仍成詞」的選項。課次資料更新後要重跑。
- course-index 三個年級的「第1～6課綜合複習」各加一筆；schema 的 url 規則放寬為可帶 `?g=` 查詢字串。
- 共用支持程度：支持（3 選項、可再試、自動朗讀）／標準（預設）／挑戰（20 秒）。
- 待 CF：實機（投影、iPad）試玩；形似字題抽查題目是否唯一正解。

## 2026-10-04（夜 7）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 形似字三組依 CF 更正（一上 L03 火大烤、心芯；三上 L06 分份粉）；四上匯入程式根因已修（prepare_g4a.mjs 取例詞共有字）＋資料健檢測試。
- sped-os check_l0.py 誤報修正（學期「115上」、辭典釋義欄位），sped-os 已推。
- 一上、二上：78 題開放題改為選擇題（draft，待 CF 審）；看圖、開放思考題移到「說說看」題組。
- 學方法推到全部關卡：strategyLibrary.js 12 個＋找線索、找部首；每個學生代碼第一次進關卡自動出現。
- 待 CF：審核 78 題選擇題（npm run review）；二上 L09 官方參考答案與課文不合的那題已依課文改寫。

## 2026-10-04（夜 6）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 開始按鈕一律同樣式（「下一步」只靠角標）；抓重點、生字變成語補題組跳轉列（共 9 個關卡有）。
- 「學找線索」擴及一上、二上開放題（54/55 課有；六上 L12 沒有提取訊息題）；「學找部首」55/55 課，直接進網址時字形資料晚到也會補上步驟。
- 移除未使用的 engine.js `buildChallengeActivity`；教師手冊補 10/4 新功能。
- 尚未完成／待 CF：見最新回報（念讀字詞實機測語音辨識、4 碼密碼、4 組形似字待確認、四上匯入器根因、學方法推到其他關卡、IEP 目標代碼、一二上開放題全量語意複核）。

## 2026-10-04（夜 5）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 新關卡「念讀字詞」（加練區）：本課生字＋語詞逐一念，語音辨識自動判斷（不比聲調）或教師判讀；記入技能紀錄「念讀字詞」。語音辨識要在實機（iPad Safari／Chrome）試，瀏覽器窗格擋麥克風。
- 題組跳轉列（6 個多步驟關卡＋念讀字詞），課堂控制可關。
- 程度名稱改回支持／標準／挑戰；教室密碼已換（仍只有 4 碼）；四上 L05 第 1 題答案改寫。

## 2026-10-04（夜 4）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- 能力分組（低／中／高）依學生代碼記，教師頁列 7 項細項可單獨調；造句預填開頭已做。
- 技能標籤＋遷移紀錄（教師頁「技能紀錄」）；試做「學方法」：讀懂課文找線索、認識生字找部首。
- 閱讀題抽查：自動全量＋抽樣 36 題，報告在 `~/mandarin-work/閱讀題抽查-20261004.md`。補 2 題證據；六上 L09 課文亂碼「¬¬─¬─」改「──」（`reading-tool-lessons/115HG6A09.json`，已重算注音位置、重新加密，備份在 `115AG6H/`）。
- 待 CF：四上 L05 第 1 題答案措辭；念讀字詞測驗是否要做。

## 2026-10-04（夜 3）｜家中 Mac｜Claude Code｜狀態：✅ 已推送（第二版審查 v3 處理）
- P0 已修：一、二上開放題完成頁改「已看完 X 題」（原誤顯示答對 X/X）；讀音提示第 3 層不再念含目標字的語詞、形似字第 3 層不再念語詞；支持層每次答錯只往下一層。
- 升降級建議只算目前學生代碼＋目前程度（紀錄新增 `level` 欄）；附「非 IEP 證據」說明。
- 字感閃現限時改教師開關（預設不限時）；挑戰層不再把語詞配對換成翻牌記憶。
- 讀懂課文第 3 層未解鎖時給課本段號（段落大意換算）。
- 新文件 `apps/mandarin/docs/scaffold-matrix.md`：各程度實際生效的設定、常駐支持、各關卡提示形式、尚未做的項目。
- 指引與教師手冊補：代碼是可連結的教育紀錄、試算表「任何人」寫入的風險、星星／答對率不是 IEP 證據。
- 未做（需 CF 決定）：逐項支持開關、IEP 目標與技能標籤欄位、worked example／遷移題、全題庫人工語意複核。

## 2026-10-04（夜 2）｜家中 Mac｜Claude Code｜狀態：✅ 已推送
- **四上形似字資料修正 61＋3 筆**：康軒匯入把 char 誤取成「第一個例詞的第一個字」（應為秀／誘，存成秀／引）。`tools/fix_lookalike_chars.py` 已修並保留 `char_original`。**日後重新匯入四上後要重跑這支**（根源在匯入器，尚未修）。三上 L08 垃→圾 同步更新 docs/lookalike-approved-groups.json。
- 4 組字形不像（一上 L03 火活、心星×2；三上 L06 分部）標 `not_shape_similar`，形似字與字感訓練不出題，待 CF 確認原始資料。
- 形似字、字感訓練選項只用官方同組形似字（撤回自行補字）；遮蔽字仍依部件遮共同的那半。
- 大項圖示依主題色重新上色（`tools/recolor_icons.py`，原圖在 `~/mandarin-work/_vendor/icons-original/`）；字感訓練改用自己的放大鏡圖示。
- 部件拼字連結移到字感訓練頁最上方（課次首頁不再有卡片）。

## 2026-10-04（深夜）｜家中 Mac｜Claude Code｜狀態：✅ 已推送；教室密碼已於 2026-10-04 更換
- 教室密碼原本寫死在 4 個公開檔案（自 65a2391 起），已改從 `CLASSROOM_PASSWORD` 或 `~/mandarin-work/.classroom-password` 讀取。舊密碼雖仍在 git 歷史，但**已換新密碼並重新加密（舊密碼解不開）**。加密器不帶 --password 時讀本機密碼檔（`python3 tools/encrypt_readings.py --password <新密碼>`，再更新 .classroom-password）。另一台電腦要跑解密工具，需自行建立該檔。
- 讀懂課文第 3 層：當下建立面板、段落整段（≤8 句）、關鍵詞螢光筆（只畫和答案相同、題目沒有的詞）。
- 字感訓練：干擾項全為形似字（hanzi/<冊>.json 的 similar）；遮蔽字依部件遮共同的那半（mask_side）。
- 部件拼字移到字感訓練下、無圖示；練習句子圖示重繪（tools/draw_sentence_icon.py）。

## 2026-10-04（夜）｜家中 Mac｜Claude Code｜狀態：✅ 筆順動畫已上線（CF 2026-10-04 核對 808 字 OK，開關已改 true）
- 生字卡新增「看筆順」（站內動畫：播放／下一筆／重來；reduced-motion 時不描繪、一筆一筆出現）。
- 資料：hanzi/<冊>.json 加 medians（`m`）。**筆畫數和課本不同的字自動不給**（艹、辶、阝等兩岸寫法不同），共排除 61 字，這些字只保留外部筆順連結。
- 上線閘門：`src/components/CharacterCard.js` 的 `STROKE_ANIMATION_APPROVED = false`，目前只在 `?preview=1` 出現。CF 核對 `~/mandarin-work/生字筆順-待確認.html`（808 字）後：有誤的字加進 `tools/build_hanzi_parts.py` 的 STROKE_EXCLUDE 重跑，再把開關改 true。

## 2026-10-04（晚）｜家中 Mac｜Claude Code｜狀態：✅ 生字／形似字部件鷹架上線
- 資料：Make Me a Hanzi（`~/mandarin-work/_vendor/makemeahanzi/`，不進 repo），`tools/build_hanzi_parts.py` 產生 `public/data/_index/hanzi/<冊>.json`（筆畫路徑、形似字差異筆畫、生字部首筆畫），授權全文在同目錄 LICENSES/。
- 形似字：第 2 層提示同組字並排、不同部件上色；CF 已確認三上 74 組標色。標錯的組加進 build 腳本的 EXCLUDE。
- 生字找部首：第 2 層把字畫出來、部首筆畫上色（各冊 57–192 字可標，約九成）；第 3 層說明部首變形（手→扌）。部首本身成字（口、牛）或資料拆不出的字只有文字提示。
- DragToSlot 支援 layer.on，挑戰層也有看提示。
- 換資料或新增課次後要重跑：`python3 tools/build_hanzi_parts.py`。

## 2026-10-04｜家中 Mac｜Claude Code＋Codex｜狀態：✅ 版面視覺第一輪已合併
- Codex（gpt-5.5，sandbox 內不能寫 .git，所以只改檔、由 Claude 驗收後 commit）改了 tokens.css／base.css／components.css：狀態色改 token、窄螢幕卡片格線可縮、提示面板加左側色條、句子詞塊 ≥44px、iPad 寬模組兩欄。報告：`apps/mandarin/docs/codex-visual-report-20261004.md`。
- Claude 補：手機頁首原本直排三列（187px）改成一列（72px）。
- 驗收：全部測試、build、check-dist 通過；375px 與 1024px 無橫向捲動，最小字 18px、可點元素皆 ≥44px。
- 之後派 Codex：`~/.codex/config.toml` 的 model 仍是 gpt-5.4（ChatGPT 帳號不能用），要在 Codex 裡 /model 換 gpt-5.5；在 worktree 裡不要叫它跑 git。

## 2026-10-04｜家中 Mac｜Claude Code｜狀態：✅ 已推送（優化清單大致完成）
- 學生代碼（CF 決定：先只記代碼）：教師頁設定，英數 8 碼內；紀錄、匯出、試算表同步都帶代碼。教師手冊 Apps Script 多兩欄，已部署的需重新部署新版本。
- 讀懂課文鷹架：三上／四上／六上選擇題都有證據＋三層提示＋錯因；四上干擾項重寫。一上／二上開放題 82 題有證據（打開段落→畫線索→參考答案），看圖題 35、開放思考題 31 維持文字提示。
- 注音高手分部回饋、聽聽看分句重播、排序錯時「聽我排的句子」。
- 形似字「差異部件」標示**沒做**：需要每個字的部件拆分資料（例如 IDS），目前資料沒有，硬做會標錯。
- 版面視覺：已建 worktree `~/Teaching-Materials-codex-visual`（分支 `codex/visual-polish-20261003`），派工說明在 Mac 的 scratchpad；Codex 自動啟動被權限擋下，待 CF 手動啟動。

## 2026-10-03（夜）｜家中 Mac｜Claude Code｜狀態：🔄 優化逐步進行中
- 已完成：形似字／一字多音／修辭／一字多義改三層提示（修辭舊提示會直接說出修辭名稱，已修）；作答紀錄分「獨立／提示後／揭曉」三欄（教師頁＋匯出）；三上 48 題補錯因回饋 `why`；證據第 3 層依題型措辭。
- 下一步（依序）：六上、四上閱讀題補 `why`；注音高手分聲母／韻母／聲調回饋；聽聽看「分句重播」；句型練習排序錯時標出第一個不合的相鄰組合；形似字差異部件標示（需部件資料）。
- 仍待 CF 決定：學生作答紀錄是否加學生代碼、IEP 目標對應、雲端保存的欄位／權限／期限——未動手。

## 2026-10-03（晚）｜家中 Mac｜Claude Code｜狀態：✅ 已推送——**其他電腦拉下來後先讀這段**
- **密文已是 55 課**（含三上 12 課、四上 L07 正本）。之後重產 `readings.enc.json` **不要再加 `--skip 115KG4A07`**；也只能在有 `~/mandarin-work/reading-tool-lessons/` 的家中 Mac 產，學校 Win 不要重產。
- **草稿全數核准**（CF 2026-10-03）：二上／三上／四上／六上的段落大意、三上與六上新編閱讀題、文體活動共 323 筆改 approved（`approved_by: CF`）。目前全站沒有 draft。
- 一上 L01 第 5 題、L02 第 4 題已刪（CF 裁定）。三上 L07–L12 聽力 18 題選項重寫。四上 L07 第 3 題答案原為「印度甩餅」是錯的，已改「日本壽司」，全課大意也重寫。
- 新閘門：`scripts/test-answer-in-options.mjs`（選擇題答案必須逐字等於選項）、`npm run check-evidence`（逐課驗證據句雜湊，需本機有密文密碼）。
- 鷹架行為改了：支持層 wrongLimit=2、「看提示」各層都有、選項數依鷹架層裁切（`trimOptions`，`fixedOptions` 不裁）。
- 私人資料位置：三上交接包 `~/mandarin-work/115AG3H/_private-reading-g3-20261003/`；四上 L07 產生檔 `~/mandarin-work/115AG4K/_private-reading-L07-20261003/`（含抓錯冊別的舊檔備份）。
- 四上 L07 注音是用與三上相同的引擎（pronunciation-rules＋pinyin-pro 3.27.0）產生，多音字已逐一對上下文核過；**仍請 CF 在 Reading-Tool 抽聽一次**。
- 還沒做：14 關逐關的畫面流程重設計（進行中，見下一筆）、學生作答紀錄／IEP 欄位（需 CF 先決定欄位、權限、保存期限，未動手）。

## 2026-10-03｜家中 Mac｜Claude Code｜狀態：✅ 三上課文加密已完成並推送（學校 Win 的同項工作可停）
- 三上 12 課（教師已覆核讀音，來源 docx SHA-256 c215c6a5… 與 manifest 相符）併入 54 課密文，`--skip 115KG4A07` 照舊；密碼沿用現行教室密碼，驗證 42 課舊課可解。明碼留在 `~/mandarin-work/reading-tool-lessons/`，交接包存 `~/mandarin-work/115AG3H/_private-reading-g3-20261003/`。
- 接續：三上 48 題閱讀題補 evidence、44 則大意補 text_spots；L07–L12 聽力 18 題 answer∉options 已修，並加前後端閘門。
- 依審查建議：支持層 wrongLimit 改 2、看提示各層可用、選項數依鷹架層裁切、語詞第 2 層提示不再洩答、`npm run check-evidence` 逐課驗雜湊。
- **學校 Win 請勿再重產 readings.enc.json**，否則會覆蓋本次結果；如需重產，先 pull。

## 2026-10-03｜學校 Win｜Codex｜狀態：🚧 施工中
- 範圍：依 CF 確認，採用本機既有 42 課來源，與已完成讀音人工覆核的三上 12 課合併，重新產生 54 課密文及字音索引。只提交密文與交接紀錄，不提交明文課文、來源擷取檔或覆核資料。
- 安全與驗證：密碼由 CF 在本機隱藏提示輸入；生成後驗證密文課數／代號、G3 注音完整性、網站驗證與測試，再推送 `origin/main`。
- 先前同步與中斷紀錄提交 `a24e008` 基礎上的 `5f83a30`、`1c00a48` 均已推送；本次續作先確認本機 42 課來源為 CF 指定的重建來源。

## 2026-09-30｜學校 Win｜Codex｜狀態：✅ 交接補記已推送；教材內容待家中 Mac 核校
- 問題與目前進度：國語「生字測驗」原本把字義、部首題混在看字選音中，且多題正解不在選項；「課文地圖」有把課文副標題／段落小標放在題目上方、與結構題不相干的情況。已盤點 55 課：436 筆選擇題僅 22 題符合看字選音與注音選項檢核，其餘 414 題目前由前端安全閘門隱藏；55 課有 254 筆結構角色需重新核實，目前只有一上 7 課、三上第 1 課仍提供地圖題，其餘顯示審核中。這是防止錯題出現在學生端的暫時措施，不代表教材內容已修正。
- 本次沒有改公開課次 JSON，也沒有推送課文全文或出版社原檔。修正教材資料必須在家中 Mac 依 `apps/mandarin/AGENTS.md`，使用私有 `mandarin-work`、官方來源與審核 manifest 重新生成；不要在學校 Windows 手改 `public/data/*.json`。
- 來源待核：二、三、六年級提供的 Word 為 115 學年；一年級 Word 是 114 學年，不能直接核對 115 一上；四年級是 17 份舊式 `.doc`，目前無法抽取文字。回家先確認學年／版本並整理可讀的官方來源，再逐課核對生字、語境讀音、三個有效注音選項與課文結構角色；四上如需參照，先轉檔。核實後更新資料與角色核准清單，回歸測試通過再逐步解除隱藏。
- 教育百科注音抓取注意：先前抽查發現，只讀頁面可見的 `td.show1` 會漏掉 `sr-only` 聲調符號，可能把正確讀音誤判成聲調不符。抽查頁面的注音連結 `Bopomofo/List?bopomofo=...` 帶有完整注音，可用該值或完整讀取輔助文字重新核驗。repo 外既有的快取／抓取結果不是已核准教材來源，請勿直接據此批次改資料；重新核對並重建後仍要記錄來源與人工覆核。
- 開工時 `git pull --rebase origin main` 曾因本機代理無法連到 GitHub 而失敗；當時本機快取的 `origin/main` 與工作分支一致。交接施工標記已推送為 `a51547f`；本次補記完成後另提交並推送。僅更新本交接檔。

## 2026-09-30｜學校 Win｜Codex｜狀態：🟡 顯示安全閘門完成；教材內容待家中 Mac 核校
- 範圍：稽核 115 學年一上、二上、三上、康軒四上、翰林六上，共 55 課的生字測驗與課文地圖；本次只改 `apps/mandarin/` 共用前端、回歸測試與工作流文件，沒有手改公開課次教材 JSON，也沒有把 repo 外課文加入公開 repo。
- 生字測驗發現：436 筆 `quiz` 選擇題中，只有 22 題（三年級）符合「單字看字選音」、題目答案與該字已記錄的教育百科注音一致、3 個互異注音選項且含正答；其餘 414 題混有部首／字義、選項錯誤或未通過以上完整性檢查。資料稽核另確認 332 題的答案不在選項中。前端現在只呈現通過閘門的題目，其餘不再誤進「看字選音」；其他年級暫時沒有這一類測驗題。
- 課文地圖發現：55 課中有 254 筆 `structure_role` 是「第 N 段重點」、課文小標題或未經逐課核實的內容角色，不是可直接作答的通用結構角色。前端目前只呈現核准的結構類別；未達三段者顯示教材審核中，不把小標題放在題目上方或選項裡。現有資料暫時只有一上 7 課、三上第 1 課能提供地圖練習。
- 本機來源界線：二、三、六年級 Word 是 115 學年；一年級 Word 是 114 學年，不能直接當成 115 一上的生字測驗對照；四年級提供的是 17 份舊式 `.doc`，本機目前無法抽取文字。更重要的是，`apps/mandarin/AGENTS.md` 明確要求教材 JSON 必須回到家中 Mac 的 `mandarin-work` 與官方來源／審核 manifest 生成，不能在 Windows 手改。課文全文與工作 manifest 均不得推入公開 repo。
- 後續必做（家中 Mac）：先同步本次 `main`，以私有 115 上翰林／康軒生字與課文結構來源逐課核對；重建各課「看字選音」題目，確保注音按課本詞語語境核准、三個選項均為注音且唯一並包含正解；由官方課文結構來源和教師覆核修正 `paragraph_summary[].structure_role`，不得把副標直接當角色。四上 `.doc` 如仍需作為對照，先轉為可讀格式。完成後再按核准角色擴充 `src/activities/structureMapRoles.js`，確認各課地圖，回歸測試通過後才移除不再需要的隱藏狀態。
- 驗證：`validate` 通過（55 課／1 索引）；`check-workflow` 通過（18 工具／契約、23 回歸測試、20 閘門）；37 個 `scripts/test-*.mjs` 全數通過；`check-assets` 通過（1458 個資產、105.58 MiB）；Vite build、`check-dist` 通過。375px 響應式預覽測得文件寬 360px、無橫向溢位；抽查三年級音題與四年級地圖的畫面行為符合閘門。`git diff --check` 通過。
- 推送：開工標記 `5a5231e` 已先推到 `origin/main`；本次安全閘門與交接一併提交並依 CF 指示推到 `origin/main`。

## 2026-09-27｜家中 Mac｜Claude｜狀態：✅ 完成；全年級分支獨立驗收與 main 合併
- 分支：`codex/mandarin-115-all-grades`，驗收 commit `0a63e99`。本機 `~/Teaching-Materials` 原為 single-branch clone（fetch refspec 只含 main），已改為 `+refs/heads/*:refs/remotes/origin/*` 才能取得此分支。
- 更正前一筆紀錄：前一筆記為「push 被 `SEC_E_NO_CREDENTIALS` 擋下、遠端尚未更新」，實際上遠端已是 `0a63e99`，本機與 origin 同步，推送當時已成功。
- 更正既有失敗標記：多筆紀錄把 `scripts/test-lesson-dashboard-progress.mjs`（G3A L01 dashboard 預期 listening 不存在）列為與該項無關的既有失敗；本次在 Mac 上 35 個 `scripts/test-*.mjs` 全數通過，該測試已不再失敗。
- 驗收結果（全部在 Mac、Node v26.0.0／npm 11.12.1）：`validate` PASS（55 份課次、1 份索引）；`check-workflow` PASS（18 個工具／契約、20 個回歸測試、20 個 npm 閘門）；`audit:listening --strict` PASS（187 PASS／0 FAIL／0 REVIEW／1 LOCKED）；`build` 成功且 dist 不含 `_preview`；`check-dist` PASS；`check-assets` PASS（1458 個資產、105.58 MiB）；35／35 `scripts/test-*.mjs` 通過；`git diff --check` 乾淨。
- 補跑先前無法執行的項目：`tools/dabutie` pytest 在 Mac 上 56 passed（學校 Win 環境當時缺 pytest 才未跑）。

## 2026-09-27｜全年級工作樹整理與分支推送
- 分支：`codex/mandarin-115-all-grades`。整理並提交此前累積的跨年級網站、教材資料、流程檢查與圖片變更，程式／教材提交為 `1b83a0f`；納入範圍限於 `HANDOFF.md` 與 `apps/mandarin/`。
- 巡檢：一、二、三、四、六年級總覽與各年級課次首頁以 375px 視窗檢查，沒有水平溢位；另檢視二上閱讀排序暖身與四上第九課句型頁。
- 驗證：`npm run validate`、`npm run check-workflow`、`npm run audit:listening -- --strict`、全部 35 個 `scripts/test-*.mjs`、正式／預覽建置、`check-dist`、`check-assets` 與 `git diff --check` 通過。`tools/dabutie` 的 pytest 未能執行，當前 Python 環境沒有安裝 `pytest`。
- GitHub 同步：本機 `git fetch --prune origin` 與 `git push -u origin codex/mandarin-115-all-grades` 都被 `SEC_E_NO_CREDENTIALS` 擋下；遠端尚未更新。本機提交保留，認證恢復後執行 `git push -u origin codex/mandarin-115-all-grades`。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；G3A 原缺圖成語補上 32 張理解圖
- 範圍：`apps/mandarin/scripts/materialize-g3a-missing-idiom-images.py`、`apps/mandarin/package.json`、`apps/mandarin/scripts/check-workflow-completeness.mjs`、`apps/mandarin/docs/lesson-generation-workflow.md`、G3A 第 7～12 課成語 JSON 與 WebP 資產。
- 做了什麼：依 32 筆成語辭意生成兒童教材理解圖，涵蓋 G3A 第 7～12 課原本沒有圖片的全部成語；公開資料逐筆接回相對路徑，來源標記為 `generated:imagegen-idiom-meaning`。
- 圖片契約：全部轉為 960×960 WebP，單張不超過 300 KiB，採 `square-contain` 完整容納，不使用長版 `cover` 裁切；生成原始 PNG 留在私有 `worksheet-batches`，未寫入公開 JSON 私有絕對路徑。
- 驗證：成語圖片完整性 PASS（55 課、346 張、0 筆缺圖）；相關 `test-*.mjs`（排除既有且與本項無關的 `test-lesson-dashboard-progress.mjs`）、`npm.cmd run validate`、`npm.cmd run check-workflow`、`npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；G1A 生字變成語候選字重複修正
- 範圍：`apps/mandarin/src/components/IdiomBuilder.js`、`scripts/test-idiom-option-uniqueness.mjs`、`scripts/check-workflow-completeness.mjs`。
- 原因：第一關原本只排除同一個成語 ID，沒有排除相同 `related_char`；因此第 2 課「粗枝大葉／大驚小怪」、第 3 課與第 5 課的部分題目會出現兩個相同候選字，例如「大、大、心」。
- 修正：干擾字改按畫面顯示字去重，並排除與正確字相同的字；第二關成語選項也共用同一個去重函式。
- 驗證：新增 G1A 39 題候選字不重複回歸測試；`npm.cmd run validate`、`npm.cmd run check-workflow`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；全年級成語圖長版裁切稽核與完整容納版面
- 範圍：`apps/mandarin/scripts/normalize-idiom-images.py`、`scripts/materialize-g1a-idiom-images.py`、`scripts/test-idiom-image-completeness.mjs`、`src/styles/components.css`、成語圖片 JSON 與 WebP 資產、工作流文件／完整性檢查。
- 稽核結果：檢查 G1A、G2A、G3A、G4A、G6A 共 55 課、346 筆成語；其中 314 筆已有圖片，原有直式／橫式／非 960 正方形圖片均另存為 `-fit.webp`，以完整容納方式置中到 960×960，原圖不覆寫；另 32 筆仍無圖片，維持原本未補圖狀態。
- G1A 修正：重新製作「聞雞起舞」安全構圖，雞完整留在畫面內；G1A 39 張成語圖均為 960×960 WebP。成語圖片框明確使用 1:1、`contain`、置中與背景，避免容器再度以 `cover` 裁切。
- 容量：所有引用中的成語圖均為 960×960 WebP、單張不超過 300 KiB；`check-assets` 通過，單課 4 MiB 上限通過。
- 驗證：成語圖片完整性 PASS（55 課、314 張）、成語情境句／填句／句型共用入口／星星覆蓋 PASS；`npm.cmd run validate`、`npm.cmd run check-workflow`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過。
- 來源／交付：生成來源 PNG 與接觸表留在私有工作區，公開 repo 只保留衍生 WebP 與相對路徑；本項尚未建立提交、尚未推送，保留工作樹中其他既有教材與網站修改。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；G1A 生字變成語補上辭意理解圖
- 範圍：`apps/mandarin/scripts/materialize-g1a-idiom-images.py`、`apps/mandarin/scripts/materialize-g1a-content.mjs`、`apps/mandarin/scripts/test-idiom-image-completeness.mjs`、G1A `public/assets` 與 `lesson01.json`～`lesson07.json`、工作流文件與完整性檢查。
- 做了什麼：依 39 個成語辭意生成 7 張私有接觸表，再裁切為每成語 1 張公開理解圖；所有圖片為 960×960 WebP，並以 `image_origin=generated:imagegen-contact-sheet-crop` 保留生成來源標記。未將接觸表或私有絕對路徑放入公開 repo。
- 工作流：新增 G1A 成語圖裁切器與成語圖片完整性回歸測試，逐筆檢查圖片存在、格式、960×960 尺寸與單張 300 KiB 上限。
- 驗證：成語圖片 39／39 通過；`npm.cmd run materialize:g1a`、`npm.cmd run validate`、`npm.cmd run check-workflow`、成語情境／填句／星星覆蓋及其餘 `test-*.mjs`（排除既有與本項無關的 `test-lesson-dashboard-progress.mjs`）均通過；正式 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 通過。全套測試唯一既有失敗為 G3A 第 1 課 dashboard 測試仍預期 listening 不存在，但目前資料已有 listening，與本次 G1A 成語圖無關。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改，未廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；套用使用者貼上的 G1A L01～L07 09 閱讀理解提問
- 範圍：`apps/mandarin/scripts/materialize-g1a-content.mjs`、`apps/mandarin/public/data/115AG1H/lesson01.json`～`lesson07.json`。
- 做了什麼：依使用者貼上的第 1～7 課閱讀理解教材，替換原先每課 3 題的精簡題目，保留提取訊息、推論訊息、詮釋整合、比較評估四類標籤與答案提示；七課題數為 6／7／8／9／10／9／10，共 59 題。
- 顯示規則：正式學生畫面只顯示題目，按「看提示」才揭曉答案提示；策略標籤只在教師預覽顯示。
- 驗證：`npm.cmd run materialize:g1a`、`npm.cmd run validate`、`npm.cmd run check-workflow`、讀懂課文順序／星星覆蓋／聽聽看內容稽核、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改，未廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；套用使用者貼上的 G1A L01～L07 06 句型教材
- 範圍：`apps/mandarin/scripts/materialize-g1a-content.mjs`、`apps/mandarin/src/activities/moduleRegistry.js`、`apps/mandarin/public/data/115AG1H/lesson01.json`～`lesson07.json`。
- 做了什麼：依使用者貼上的第 1～7 課「短語／短句／句型」內容，重建公開句型練習資料，保留各課結構、說明與例句；句型數量為 L01～L07：3／4／4／4／3／2／3。第 6 課來源本身只有 2 組，依已核准例句與來源內容新增 G1A L06 的 2 組開放例外，未補造第三組。
- 開放狀態：7 課句型練習均為 available；其他既有 G1A 擴充模組狀態維持不變，L01／L03／L07 一字多音與 L07 一字多義仍因缺乏可核實來源而保留 missing。
- 驗證：`npm.cmd run materialize:g1a`、`npm.cmd run validate`、`npm.cmd run check-workflow`、句型共用入口／形似字／星星覆蓋回歸測試、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改，未廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；套用使用者貼上的 G6A L06／L09 句型教材
- 範圍：`apps/mandarin/scripts/apply-pasted-g6a-sentence-patterns.mjs`、`apps/mandarin/public/data/115AG6H/lesson06.json`、`lesson09.json`、`apps/mandarin/package.json`。
- 做了什麼：依使用者貼上的 06「短語／句型／造句練習」內容，將 G6A 第 6 課與第 9 課各更新為 8 組，保留結構、說明、引導與四個例句；第 6 課「過多多身體」依語意修正為「過多對身體也沒有幫助」。
- 驗證：`npm.cmd run materialize:g6a-pasted`、`npm.cmd run validate`、`node scripts/test-sentence-practice-shared.mjs`、升級權限 `npm.cmd run build` 均通過。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改，未廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；G1A 課文樂園擴充項目物化與開放
- 範圍：`apps/mandarin/scripts/materialize-g1a-content.mjs`、`apps/mandarin/public/data/115AG1H/lesson01.json`～`lesson07.json`、形似字核准基準、G1A 工作流文件與物化 npm script。
- 做了什麼：依私有官方教材 04／05／06／08／09 與已核對課文來源，補入 7 課句型練習、讀懂課文提問、課文地圖、形似字、成語／生活化例句、一字多義；04 來源核實的 L02／L04／L05／L06 多音字也已開放。形似字沿用私有 7 課、每課 10 題題庫，未把官方原檔或私有路徑放入公開資料。
- 開放狀態：句型、讀懂課文、課文地圖、形似字、成語、一字多義均為 7／7 課 available；一字多音為 L02、L04、L05、L06 available，L01、L03、L07 因來源沒有至少兩種可核實不同注音而保留 missing；L07 一字多義因 04 來源不足也保留 missing。
- 工作流：新增 `npm run materialize:g1a`，並修正形似字回歸基準以接受官方題庫中只為正確字提供例詞的干擾選項；不要求臆造干擾字例詞。
- 驗證：`npm.cmd run materialize:g1a`、`npm.cmd run validate`、`npm.cmd run check-workflow`、成語／句型／形似字／星星覆蓋／課文朗讀回歸測試、`npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過。建置第一次受沙箱上層目錄權限阻擋，升級受控權限後成功。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改，未廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；聽聽看待選選項精簡與工作流閘門
- 範圍：`apps/mandarin/scripts/backfill-listening-passages.mjs`、`scripts/audit-listening-content.mjs`、`docs/lesson-generation-workflow.md`、各年級聽聽看 JSON。
- 做了什麼：將 G2A、G4A 等課次中帶有課文全文、頁碼、解析或推論過程的待選選項，依原答案語意縮成可直接作答的短句；同步縮短答案欄位，避免答案與選項不一致。G4A 第 5 課畫面中的冗長選項已改為「期待光明，也珍惜看見的時光」、「小時候生病。失明與失聰」、「她用『假如』想像看見世界」。
- 工作流規則：共用稽核器新增選項存在性與 45 字上限；超過上限即列為 `REVIEW_REQUIRED`，並在工作流文件明訂不得放入頁碼、依據、解析或推論說明。
- 驗證：聽聽看 187 題 PASS、0 FAIL、0 REVIEW_REQUIRED；G3A 第 1 課仍保留 1 課 LOCKED。`npm.cmd run validate`、`npm.cmd run check-workflow`、`npm.cmd run audit:listening -- --strict`、`node scripts/test-listening-single-round.mjs`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過；已重新讀回 G4A 第 5 課聽聽看預覽。
- 提交／推送：本項尚未建立提交、尚未推送；保留工作樹中其他既有教材與網站修改，未廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；全站語音語速與腔調選擇更新
- 範圍：`apps/mandarin/src/utils/speech.js`、`apps/mandarin/scripts/test-speech-voice-selection.mjs`。
- 做了什麼：TTS 預設語速與 normal preset 統一為 `0.9`；臺灣中文仍為必要條件，若裝置同時提供 Microsoft／Google 的臺灣 Natural 語音，優先選自然語音，否則回退臺灣內建語音；不退回中國大陸或香港中文聲音。
- 驗證：語音選擇／讀音替代／語速回歸測試、`npm.cmd run validate`、`npm.cmd run check-workflow`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過；已重新開啟 G6A 第 5 課聽聽看預覽。
- 提交／推送：本項尚未建立提交、尚未推送；工作樹另有既存教材與網站修改，未擅自覆蓋或廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；G1A 第1～7課聽聽看開放
- 範圍：`apps/mandarin/scripts/backfill-listening-passages.mjs`、`apps/mandarin/public/data/115AG1H/lesson01.json`～`lesson07.json`。
- 做了什麼：回到 G1A 翰林官方「09閱讀理解提問」與第一冊課文逐課核對，補入 7 課、共 21 題；每題新增只支撐答案的短版 `passage`，畫面播放「先聽一聽」後再作答。七課 `modules.listening.status` 均改為 `available`。
- 驗證：G1A 聽聽看 21/21 題 PASS；全冊聽聽看 PASS 187、FAIL 0、REVIEW_REQUIRED 0，G3A 第1課仍因題目與官方課文不符維持鎖定。`npm.cmd run validate`、`npm.cmd run check-workflow`、`npm.cmd run audit:listening -- --strict`、`node scripts/test-listening-single-round.mjs` 均通過。
- 提交／推送：本項尚未建立提交、尚未推送；工作樹另有既存教材與網站修改，未擅自覆蓋或廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成；G3A 第1課維持鎖定
- 範圍：`apps/mandarin/scripts/backfill-listening-passages.mjs`、聽聽看資料、工作流文件與完整性閘門。
- 做了什麼：回到 G2A、G3A、G4A、G6A 私有官方課文逐題核對並補入 166 題 `passage`；每題只保留支持答案的一至兩句關鍵語句。另修正 G6A 第1課 3 題與官方詩文不一致的答案／選項。
- 核對結果：可用題目 PASS 166；FAIL 0；REVIEW_REQUIRED 0。G1A 7 課沒有可用聽聽看資料；G3A 第1課現有生活作息題與〈時間是什麼〉不相符，因此標為 `missing` 並保留 `review_required` 題目，不硬塞不相關課文。
- 驗證：`npm.cmd run validate`、`npm.cmd run check-workflow`、`npm.cmd run audit:listening -- --strict`、`node scripts/test-listening-single-round.mjs`、`git diff --check` 通過。
- 提交／推送：本項尚未建立提交、尚未推送；工作樹另有既存教材與網站修改，未擅自覆蓋或廣泛提交。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/scripts/test-sentence-practice-shared.mjs`、`scripts/check-workflow-completeness.mjs`。
- 做了什麼：新增跨版本一致性閘門，掃描 course-index 登錄的 G1A、G2A、G3A、G4A、G6A 共 55 課，確認所有 `sentence_practice` 都導向共用句型練習與 `SentenceOrdering` 互動引擎。
- 驗證：跨版本共用入口測試與工作流完整性檢查通過。
- 提交／推送：本項已建立本地提交；尚未推送遠端。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/SentenceOrdering.js`、句子排序回歸測試、星星覆蓋測試與工作流契約。
- 做了什麼：檢查答案送出前，再點一次已放置詞塊即可單獨退回候選區原本的位置；其他詞塊不受影響，並保留原有檢查後的部分判錯、綠／紅底色與拖拉修正模式。
- 驗證：句子排序回歸測試、SpeakButton coverage、模組星星覆蓋測試均通過；完整資料／工作流／建置檢查於本次修改後重新執行。
- 提交／推送：本項已建立本地提交；尚未推送遠端。

## 2026-09-27｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/SentenceOrdering.js`、`src/styles/components.css`、句子排序回歸測試與教材網站批次產出工作流文件／完整性檢查。
- 目標：將各年級「練習句子」統一採用部分判錯模式；正確詞塊綠底黑字並鎖定，錯誤詞塊紅底黑字退回候選區，保留再次拖拉修正的機會。
- 驗證：`npm.cmd run validate`、`npm.cmd run check-workflow`、全部 `scripts/test-*.mjs`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；已更新各年級共用句子排序工作流契約與回歸測試。
- 提交／推送：本項已建立本地提交；尚未推送遠端。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/styles/components.css`、`apps/mandarin/scripts/test-vocabulary-image-fit.mjs`。
- 做了什麼：修正語詞卡圖片框原本以 4:3 `object-fit: cover` 顯示，造成方形插圖上下被裁掉；語詞卡改用 1:1 圖片框與 `object-fit: contain`，完整保留插圖內容。其他圖片模組維持原本規則。
- 驗證：已在 G4A 第 3 課「指揮」語詞卡預覽確認指揮者頭部與前景樂手完整顯示；新增圖片比例回歸測試；`npm.cmd run validate`、完整 `scripts/test-*.mjs`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 均通過。
- 提交／推送：本項待建立本地提交；尚未推送遠端。工作樹另有既存的 G2A 未追蹤／修改內容，未納入本項。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/activities/sentencePractice.js`、`apps/mandarin/scripts/test-sentence-practice-prompt.mjs`。
- 做了什麼：移除句子重組題幹中對學生不必要的「（句型：……）」資訊；保留上方的「句子重組」與步驟／題數進度提示。
- 驗證：新增題幹回歸測試；`npm.cmd run validate`、完整 `scripts/test-*.mjs`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 均通過。已開啟第五課句型練習本機預覽。
- 提交／推送：本項待建立本地提交；尚未推送遠端。工作樹另有既存的 G2A 未追蹤／修改內容，未納入本項。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：G4A 第 5 課「失聰」語詞卡圖片 `apps/mandarin/public/assets/115AG4K/lesson05/vocabulary/l05-16-v2.webp` 與 `lesson05.json` 圖片引用。
- 做了什麼：修正右側女孩多出的下垂手臂／手，保留耳旁的手與抓背包帶的手；原 `l05-16.webp` 保留，公開資料改接修正版 `l05-16-v2.webp`。
- 資產規格：修正版為 1200×1200 RGB WebP，82,912 bytes；無文字、無浮水印，未改動其他語詞卡。
- 驗證：`npm.cmd run validate`、語詞圖片完整性與配對測試、完整 `scripts/test-*.mjs`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 均通過。已開啟第五課語詞卡本機預覽。
- 提交／推送：本項待建立本地提交；尚未推送遠端。工作樹另有既存的 G2A 未追蹤／修改內容，未納入本項。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/activities/rhetoric.js`、`apps/mandarin/scripts/enrich_g4a_official.py`、`apps/mandarin/scripts/test-rhetoric-highlights.mjs`、G4A 12 課公開修辭資料。
- 做了什麼：修辭小偵探改為每個官方例句逐題作答，不再把 3–5 題合併在同一畫面；康軒來源的 `⑴⑵⑶`、圈號與數字括號例句已拆開，並移除只供教材分析的尾端註記。
- 關鍵詞規則：保留官方 `「」` 等明確標記；G4A 只對可由句型穩定逆推的譬喻、設問、感嘆、明確重複／排比片段加入 `highlight_terms`。摹寫、轉化等無法可靠定位者維持不標色，沒有臆造關鍵詞。
- 驗證：G4A 修辭共 35 題；`npm.cmd run validate`、完整 `scripts/test-*.mjs`、Python `py_compile`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 均通過。已開啟本機 G4A 第 9 課修辭預覽，畫面顯示「第 1 題／共 3 題」且每題內只有 1 題。
- 提交／推送：本項待建立本地提交；尚未推送遠端。工作樹另有既存的 G2A 未追蹤／修改內容，未納入本項。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/activities/structureMap.js`。
- 做了什麼：課文地圖的整課結構樹不再直接顯示目前題目的結構角色；目前段落改顯示「目前段落」，保留其他結構節點作為情境參考，避免上方資訊先揭露下方作答答案。
- 驗證：已在 G4A 第 5 課課文地圖本機預覽確認；`npm.cmd run validate`、`npm.cmd run check-workflow`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、全套 `scripts/test-*.mjs` 均通過。
- 提交／推送：本項已建立本地提交；尚未推送遠端。工作樹另有既存的 G2A 未追蹤／修改內容，未納入本項。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：G4A 康軒 1–12 課生字變成語圖片、G4A 修辭小偵探開放條件與選項、G6A 第 5 課「腳踏實地」修正版圖片。
- 做了什麼：依各課官方成語語義建立 69 張無文字語義插圖；`idioms[].image` 全部接回對應課次，公開資產統一為 960×720 WebP，單張低於 200 KiB；既有可核對成語圖只沿用明確對應者。G6A 保留原圖，新增 `04_腳踏實地-v2.webp` 並回寫 L05 JSON，修正人物多一隻腳。G4A 修辭官方例句拆成可作答題目，官方只有 1–2 題的課次仍以來源題開放，並以全冊修辭名稱補足選項。
- 來源邊界：官方原始教材與 Excel 未加入公開 repo；圖片為無文字衍生視覺素材，原始生成 PNG 留在私有暫存區。未覆蓋 G6A 原問題資產。
- 驗證：`npm.cmd run validate`、`npm.cmd run check-workflow`、`npm.cmd run check-assets`、全套 `scripts/test-*.mjs`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；G4A 69 張成語圖皆存在且為 960×720，最大約 100 KiB。已開啟 G4A 第 1 課「生字變成語」與第 6 課「修辭小偵探」本機預覽。
- 提交／推送：本項主要本地提交為 `14e0a10`；尚未推送遠端。工作樹另有既存的 G2A 未追蹤／修改內容，未納入本項。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG4K/lesson01.json`～`lesson12.json`、`apps/mandarin/scripts/enrich_g4a_official.py`、`apps/mandarin/scripts/generate_lessons.py`。
- 做了什麼：依指定的康軒官方教材匯入生字變成語、練習句子、一字多義、一字多音、聽聽看、修辭小偵探；每課生字頁新增雄筆順連結；生字卡改以康軒工作表排序取最常見造詞，並保留來源不足項目的可核對詞例。
- 來源邊界：官方 `.doc` 原檔與常用度 Excel 均未加入公開 repo；公開 JSON 只保存衍生內容、來源定位與 SHA-256。遨字第三項以教育部辭典核對的「遨嬉」補足；蓓只有「蓓蕾」、嘖只有兩個可靠詞例，沒有臆造第三項。
- 開放狀態：符合既有活動最少題數契約的模組標為 `available`；第 9 課句型、各課修辭，以及第 2／7／12 課無明確官方多音辨析者，依來源數量維持 `missing`，避免把不足資料標成可開始。
- 驗證：`npm.cmd run validate`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、Python `py_compile`、公開 JSON 亂碼／絕對路徑掃描均通過。沙箱第一次 build 因 `Access is denied` 失敗，升級權限後成功。
- 提交／推送：本項本地提交為 `00576e3`；尚未推送遠端。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：G4A 康軒 1–12 課語詞解釋卡圖片補齊、舊圖明確配對盤點、WebP 壓縮與公開資料回寫；同步把 G4A 接回語詞圖片工作流與完整性測試。
- 規則：只有檔名或私有 manifest 能明確對應完整詞名的舊圖才重用；沒有可靠詞圖對照的 `L02_01` 類舊圖不猜配。其餘依官方語詞 meaning 生成一詞一圖，原始生成 PNG 只留私有工作區，公開只放符合單張 300 KiB／單課 4 MiB 閘門的 WebP。
- 完成結果：G4A 12 課、183 個語詞全部回寫圖片；共沿用 35 張能由完整詞名確認的舊圖，其餘使用依官方 meaning 建立的私有生成圖 manifest。公開只保留 183 張 WebP，原始生成 PNG 與 manifest 留在私有暫存區。
- 驗證：`npm.cmd run validate`、`test-vocabulary-image-completeness.mjs`（G3A／G4A／G6A 共 496 個語詞）、`check-workflow-completeness.mjs`、全套 `scripts/test-*.mjs`、升級權限 `npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 均通過；公開資產 708 個、704 張 WebP／AVIF、58.43 MiB，單張與單課容量均通過。
- 注意：本項工作尚未推送遠端；G4A 來源內容依既有官方來源直接公開，圖片是依官方詞義生成的衍生視覺素材。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：G4A 康軒 1–12 課來源準備、`apps/mandarin/scripts/prepare_g4a.mjs`、`apps/mandarin/scripts/generate_lessons.py` 的 G4A 準備資料介面、G4A 工作流與公開課次資料。
- 做了什麼：依康軒 12 課來源資料夾與既有來源 manifest 產出私有準備資料，再匯入 `public/data/115AG4K/lesson01.json`～`lesson12.json`；補上課名對齊、生字注音、Unihan 部首／筆畫、常用度造詞上限三項、形似字群組、段落摘要、課文地圖、挑戰題、筆順連結與課程索引。
- 來源邊界：公開資料不含官方原檔、完整課文、私有路徑或未壓縮圖片。句型、成語、修辭、一字多義、一字多音、聆聽答案與沒有明確配對來源的語詞圖片維持未開放或 `image: null`；沒有以推測內容補齊。缺少直接命中語詞注音的生字，準備階段以固定 pypinyin 衍生並以 `zhuyin_source` 標記，後續仍可按課本複核。
- 驗證：`npm run validate`（43 課）、`node scripts/sync-review-coverage.mjs --check`、`node scripts/check-workflow-completeness.mjs`、`npm run build`、`npm run check-dist`、`npm run check-assets`（525 資產／40.37 MiB）、全套 `scripts/test-*.mjs` 均通過。
- 目前狀態：G4A 12 課可公開瀏覽，已與 `course-index.json` 對齊；圖片容量總量仍在既有 600 MiB 警告線以下。尚未推送遠端，提交前請再次確認 `git status` 與公開 diff。
- 請勿同時修改上述範圍；若要補齊待開放模組，先提供對應的官方來源核對結果，再沿用同一準備資料契約重跑。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/scripts/generate_lessons.py`、`apps/mandarin/scripts/check-workflow-completeness.mjs`、`apps/mandarin/docs/specs/2026-09-25-mandarin-dabutie-importer.md`、`apps/mandarin/docs/lesson-generation-workflow.md`。
- 做了什麼：補上 G6A 的公開準備資料介面（只接受已審核的標準課次 JSON 與 WebP／AVIF 資產，不把官方原始檔放進公開倉庫）；補齊大補帖匯入、來源邊界、圖片容量、回歸驗證與重跑規格；新增 `check-workflow-completeness.mjs` 與 `npm run check-workflow`，檢查 10 個工具／契約、13 個回歸測試與 10 個 npm 閘門。
- G4A 只完成唯讀檔案／資料夾盤點，未開始生成：01–16 官方資料夾均存在，12 課核心課文與課文結構／圖像策略檔案齊全；但多份資料是合併文件，尚未建立內部課次索引，且 G4A 康軒來源 profile 尚未確認各模組權威段落。詞語解釋、字義／字音字形、修辭、聆聽等候選檔案已列出，需先完成內容抽取與來源綁定；目前不能據檔名直接生成。
- 受限事項：Windows Word COM 內容抽取回傳 `CO_E_SERVER_EXEC_FAILURE (0x80080005)`，所以本次 G4A 掃描是檔案結構／檔名層級，沒有把未核實的內容當成官方資料。
- 驗證：工作流完整性檢查、`npm.cmd run validate`、`npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、Python AST 解析、`git diff --check` 均通過；資產檢查為 521 張 WebP／AVIF、40.37 MiB。第一次沙箱建置被目錄存取限制擋住，升級權限重跑後建置通過。
- 提交／推送：已建立本地提交 `e949e6e`；尚未推送。G4A 尚未生成，等待來源確認後再進入生成階段。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/IdiomBuilder.js`、`DragToSlot.js`、成語填句子回歸測試。
- 做了什麼：第二關「成語填句子」改為把候選成語直接填入句子內的 `（　　）`，呈現為 `（成語）`；移除句子外獨立的 `?` 答案框，句中括號仍可點擊清除並重新選擇。第一關維持成語內嵌生字空格，並改用正確的操作說明。
- 驗證：新增 `test-idiom-fill-sentence.mjs`；該測試、`test-drag-to-slot.mjs`、`test-module-star-coverage.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run validate`、`npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets`、`git diff --check` 均通過；本機預覽確認成語拖放操作說明正確。
- 推送：尚未推送；本次修改待建立本地提交。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：全面稽核 G1A／G3A／G6A 的「舊字新詞」跨課索引、公開課次 JSON、批次產出工具與工作流。
- 做了什麼：發現 G1A 7 課、G6A 12 課、G3A 第 7～12 課的 `review_words` 有缺漏；新增 `scripts/sync-review-coverage.mjs`，以各課既有公開生字建立累積索引，並同步 `modules.review` 狀態。`generate_lessons.py` 批次產出後也會自動同步，不再只開放 G3A 前 5 課。
- 查核結果：31 課中 28 課可開始舊字新詞；三個年級各自第 1 課因沒有前課資料維持鎖定，其餘第 2 課起均能產生 3～5 題跨課複習題。
- 驗證：`node scripts/sync-review-coverage.mjs --check`、`node scripts/test-review-coverage.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、Python `py_compile`、`git diff --check` 均通過；本機預覽確認 G3A 第 8 課顯示「舊字新詞／可以開始」。
- 工作流：已加入跨課索引建立、唯讀稽核與實際題目回歸測試指令；資料仍只使用公開衍生課次 JSON，沒有新增或猜測官方教材內容。
- 推送：尚未推送；本次修改待建立本地提交。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：G3A 第 7～12 課的 `polysemy`、`polysemy_senses`、`polyphones`、`listening`、`rhetoric`，以及官方延伸直出工具與工作流。
- 做了什麼：依使用者指定的翰林官方來源補入公開衍生資料：`06字義分析` 建立一字多義題、各課 `05形音輕鬆學(含語詞解釋)` 的「認識多音字」建立一字多音題、`15閱讀理解提問` 建立聽聽看題目、`10修辭輕鬆學` 解析建立修辭題；修辭 `example` 保留官方 `﹁﹂` 關鍵字標記。新增 `scripts/publish-g3a-official-extensions.mjs` 可重跑直出，並把來源規則與「無官方多音字段落不硬湊」寫入工作流。
- 發佈數量：一字多義 55 題、聽聽看 18 題、修辭 18 題；第 8～10 課共 7 個多音字，含經查證的不同注音。第 7、11、12 課官方檔案沒有「認識多音字」段落，維持未開放並在模組備註說明原因。
- 驗證：`npm.cmd run validate`、新增 `test-g3a-official-extensions.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；生產建置 31 份課次資料、525 個資產、521 張 WebP／AVIF、40.37 MiB。以本機 Vite 預覽確認 G3A 第 8 課五個新增延伸模組均顯示「可以開始」。
- 推送：尚未推送；目前只完成本地修改，待建立本地提交。
- 注意：官方原始教材與抽取暫存檔未加入公開 repo；公開 JSON 只保存衍生題目與來源標籤。網站仍維持既有圖片容量規則，本次沒有新增圖片。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：G1A／G3A／G6A 全部公開課次資料與 G3A 直出工具
- 做了什麼：逐課比對公開 JSON 的實際題目陣列、`modules` 狀態與生產 `dist/data` 過濾結果。沒有發現其他年級存在「已有可用題目但仍被阻擋」的新增案例；G3A 第 7～12 課已在前一項工作完成直出，本次另清除其已開放模組殘留的「待審核」備註，避免狀態文字矛盾。
- 查核結果：G1A 未開放延伸模組的陣列均為空；G6A 尚未開放的一字多音課次沒有可直接使用的公開題目；G3A 第 7～12 課剩餘未開放項目同樣沒有題目資料。`application`、`review` 等屬於尚未有資料的預期狀態，沒有硬標成可開始。
- 驗證：重新掃描 public／dist 資料、`git diff --check`；前一項已完成的 `npm.cmd run validate`、完整 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 結果仍適用，修改後將再跑一次。
- 推送：本次修改尚未建立提交，也尚未推送；目前分支仍比遠端同名分支超前。
- 注意：私有來源中仍有 PPTX／PDF 等未標準化教材，不等同可直接公開的網站資料；若要匯入，需先轉成網站 JSON 契約並確認題型欄位。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson07.json`～`lesson12.json`、`apps/mandarin/docs/lookalike-approved-groups.json`、`apps/mandarin/scripts/publish-g3a-extensions.mjs`、`apps/mandarin/docs/lesson-generation-workflow.md`
- 做了什麼：依使用者明確授權「不用審核、直接公開」，將 G3A 第 7～12 課已有來源的句型、成語與具體情境句、聚焦理解提問、形似字資料直接寫入公開課次 JSON；同步開放句型練習、成語練習與形似字模組，並加入可重跑的直出工具與工作流說明。
- 發佈數量：6 課共 33 筆句型、32 個成語、32 筆成語填句子情境句、36 筆閱讀提問、38 組形似字；每筆成語例句均包含成語且保留具體生活語境。
- 圖片：來源成語圖仍為未壓縮 PNG，本次沒有帶入公開 repo；JSON 使用 `image: null`，避免違反單張 WebP／AVIF 300 KiB 與單課 4 MiB 規則，也避免私有絕對路徑外洩。
- 驗證：`npm.cmd run validate`、`test-idiom-sentence-contexts.mjs`、`test-lookalike-shape-groups.mjs`、`npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 均通過；建置後 `public/assets` 為 40.37 MiB、521 張 WebP/AVIF，開發伺服器 HTTP 200 且第 7 課成語模組狀態為 `available`。
- 推送：本次修改尚未建立提交，也尚未推送；本機預覽伺服器仍在工作階段運作。
- 待辦／給下一棒：若發現直出內容錯誤，直接修正對應公開 JSON 後重跑上述測試；若要補成語圖片，先壓成符合容量規則的 WebP／AVIF，再回寫 `image`。
- 注意：這批資料是使用者授權直出，未經人工審核；官方原始教材、私有工作檔與未壓縮圖片未加入公開 repo。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG6H/lesson05.json`、`apps/mandarin/public/assets/115AG6H/lesson05/vocabulary/l05-05-v2.webp`
- 做了什麼：針對 G6A 第 5 課「淘氣」圖片與詞意不符的回報，核對公開資產後確認正確圖像應為孩童頑皮、玩具散落的情境；為避免瀏覽器或舊預覽伺服器快取同名舊樹木圖片，保留原檔並以版本化檔名 `l05-05-v2.webp` 回寫資料。圖片為 WebP，132,542 bytes；原檔未刪除。
- 預覽：重新啟動 Vite 開發伺服器，`http://127.0.0.1:5173/` 可連線；伺服器直接回傳新的 `/assets/115AG6H/lesson05/vocabulary/l05-05-v2.webp`，HTTP 200、`image/webp`。
- 驗證：`node scripts/test-vocabulary-image-completeness.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；建置後 31 份課次資料、521 張 WebP/AVIF、總資產 40.37 MiB。
- 推送：本次修改尚未建立提交，也尚未推送；預覽伺服器目前仍在本機工作階段運作。
- 待辦／給下一棒：開啟 G6A 第 5 課語詞頁時使用 `http://127.0.0.1:5173/?cacheBust=20260926-g6a-l05#/lesson/115AG6H05/module/vocabulary`；若部署到 GitHub Pages，需一併提交新的 JSON 與 WebP 資產。
- 注意：原始 `l05-05.webp` 保留作為回復依據，未修改官方教材與來源檔。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG6H/lesson01.json`～`lesson12.json`、`apps/mandarin/docs/lookalike-approved-groups.json`、`apps/mandarin/scripts/sync-g6a-lookalikes-from-official.mjs`、`apps/mandarin/scripts/test-lookalike-shape-groups.mjs`、`apps/mandarin/scripts/test-g6a-lesson05-lookalikes.mjs`、`apps/mandarin/docs/lesson-generation-workflow.md`
- 做了什麼：檢視 G1A／G3A／G6A 公開形似字題目。G6A 12 課改以官方形似字辨別題庫的 `official_shape_group` 重建答案群組，修正「例詞第一字被誤當答案」造成的非形似字選項，並保留每個選項的有效例詞；G3A 已有課次與 G1A 目前未開放課次一併建立公開核對基準。
- 核對結果：跨 31 課、162 組、524 個選項檢查；每組至少兩個不重複漢字，每個例詞均包含對應字，沒有未核准字形混入。G1A 目前沒有形似字資料，維持未開放，不猜測補題。
- 工作流：新增「形似字選項核對」規則，禁止用例詞第一字推回答案；新增私有官方題庫同步工具與 `docs/lookalike-approved-groups.json` 衍生基準，後續批次產出必須先核對 `official_shape_group`，不確定即標記 `REVIEW_REQUIRED`。
- 驗證：`test-lookalike-shape-groups.mjs`、`test-g6a-lesson05-lookalikes.mjs`、`test-lookalike-splitting.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；建置後 31 份課次資料、520 張 WebP/AVIF、總資產 40.24 MiB。
- 推送：本次修改已建立本地提交，尚未推送。開工前 `git pull --rebase origin main` 因 GitHub Schannel `SEC_E_NO_CREDENTIALS` 失敗，未強行改動遠端。
- 待辦／給下一棒：新增或匯入形似字題目時，先更新私有官方核對資料，再重新產生公開核對基準並執行 `node scripts/test-lookalike-shape-groups.mjs`；不要直接手動加入未核准選項。
- 注意：官方教材、Wordwall 私有題庫與來源檔未加入公開 repo；只提交衍生後的課程 JSON、核對基準與工具。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson01.json`～`lesson06.json`、`apps/mandarin/public/data/115AG6H/lesson02.json`、`lesson04.json`、`lesson11.json`、`apps/mandarin/scripts/test-rhetoric-highlights.mjs`、`apps/mandarin/docs/lesson-generation-workflow.md`
- 做了什麼：全面檢查 G1A／G3A／G6A 所有課次的「修辭小偵探」；G3A 24 筆與 G6A 3 筆原本缺少關鍵字框標，已補上 `﹁關鍵字﹂`，G1A 無修辭資料的課次維持未開放。回歸測試現在會跨三個年級掃描 58 筆可用題目，確認每筆都有成對標記、標記數與 `.rhetoric-highlight` 變色片段一致，且朗讀純文字不含框字。工作流已列入資料標記、畫面變色、朗讀去標記與跨年級檢查規則。
- 驗證：`test-rhetoric-highlights.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；建置後檢查 31 份課次資料與 520 張 WebP/AVIF 資產。
- 推送：尚未推送；本次修改待建立本地提交。開工前 `git pull --rebase origin main` 因 GitHub Schannel `SEC_E_NO_CREDENTIALS` 失敗，未強行改動遠端。
- 待辦／給下一棒：新增或匯入修辭題目時，先在 `example` 標出真正的關鍵字，再執行 `node scripts/test-rhetoric-highlights.mjs`。
- 注意：未修改官方原始教材；G1A 沒有修辭資料的課次不製造空白標記。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/assets/115AG6H/lesson02/vocabulary/l02-13.webp`、`lesson03/vocabulary/l03-03.webp`、`lesson06/vocabulary/l06-17.webp`、`lesson08/vocabulary/l08-06.webp`
- 做了什麼：依語詞正式解釋重做四張圖詞不符的 G6A 語詞卡圖片：「寬」改為明確放鬆情境、「鏗鏘」改為清脆響亮的三角鐵聲音、「窘境」改為孩子在教室紙張散落時的尷尬處境、「不羈」改為在開闊草地自由演奏的情境。四張均由私有生成來源產出後，依既有流程壓縮為 WebP。
- 驗證：四張檔案分別為約 105.2、52.1、99.8、95.8 KiB，均低於單張 300 KiB；`test-vocabulary-image-pairs.mjs`、`test-vocabulary-image-completeness.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；已以本地圖片檢視確認四張新圖內容。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：若再發現 G6A 語詞圖片與詞意不符，先核對課次 JSON 的正式詞意與資產對應，再沿用同一 WebP 壓縮與圖片完整性閘門。
- 注意：原始生成 PNG 留在私有生成資料夾，未放入公開 repo；未修改官方教材與公開資料詞義。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/assets/115AG6H/lesson05/vocabulary/l05-05.webp`
- 做了什麼：更換與「淘氣」詞意不符的風吹樹木圖片，改為頑皮孩童藏玩具、周圍玩具散落的友善情境圖；輸出為 WebP，約 129 KiB，符合單張 300 KiB 與單課 4 MiB 資產規則。
- 驗證：`test-vocabulary-image-pairs.mjs`、`test-vocabulary-image-completeness.mjs`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；瀏覽器確認 G6A 第 5 課語詞卡仍正常載入。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：若再發現語詞圖片與詞意不符，先做詞意檢查，再用相同 WebP 壓縮與圖詞完整性閘門。
- 注意：原始生成 PNG 留在私有生成資料夾，未放入公開 repo。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/PronunciationNotice.js`、`apps/mandarin/src/activities/characters.js`、`apps/mandarin/src/activities/vocabulary.js`、`apps/mandarin/src/styles/components.css`、`apps/mandarin/scripts/test-pronunciation-notice.mjs`
- 做了什麼：在生字卡與語詞解釋卡頁面下方加入多音字提醒，說明不同語境／詞語的注音可能不同，使用者應以課本與課文標示為準；兩個頁面共用同一個提醒元件與樣式。
- 驗證：`test-pronunciation-notice.mjs`、`test-module-star-coverage.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；瀏覽器實際確認 G6A 第 5 課生字卡／語詞卡皆顯示提醒。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：後續新增生字卡或語詞解釋卡頁面時，沿用 `PronunciationNotice`，不要各自重寫提醒文字。
- 注意：提醒是使用者校讀提示，不取代官方課本注音；未修改教材原始資料。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG6H/lesson05.json`、`apps/mandarin/scripts/test-g6a-lesson05-lookalikes.mjs`
- 做了什麼：依私有官方教材「05形音輕鬆學（含語詞解釋）」校正 G6A 第 5 課 7 組形似字，移除「泥／叮／檸」等錯置選項，改為「擰／檸／嚀／濘」、「噪／燥／操／躁」、「庶／蔗／遮」、「賢／資／質／貿／賀」、「陶／淘」、「隱／穩」、「戴／載／截／裁／栽」；每個字補回官方例詞。
- 驗證：`test-g6a-lesson05-lookalikes.mjs`、`test-lookalike-splitting.mjs`、全部 `scripts/test-*.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：其他課次若發現形似字選項疑似錯置，先對照私有官方「字形辨別」資料，再更新公開題庫並補回歸測試。
- 注意：官方原始教材仍只留私有工作區，公開 repo 只保存校正後的字與例詞。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/docs/lesson-generation-workflow.md`、`apps/mandarin/scripts/test-idiom-sentence-contexts.mjs`
- 做了什麼：全面掃描公開 G1A／G3A／G6A 課次；136 筆核准成語填句子全部是具體情境句。G1A 7 課沒有成語資料；G3A 6 課有 34 個成語、另 6 課無成語資料；G6A 12 課有 102 個成語。工作流新增成語情境句閘門，禁止泛用模板，要求每個可用成語都有核准例句；沒有成語資料的課次維持模組未開放。
- 驗證：`node scripts/test-idiom-sentence-contexts.mjs`、`npm.cmd run validate`、全部 `scripts/test-*.mjs`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：後續新增成語資料需沿用此情境句閘門。
- 注意：官方原始教材仍只留私有工作區，未納入公開 repo。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG6H/lesson01.json`～`lesson12.json`、`apps/mandarin/scripts/test-idiom-sentence-contexts.mjs`
- 做了什麼：修正「成語填句子」原本使用「遇到生活中的相關情況時，可以用……來形容」的泛用題幹，G6A 112 筆核准例句全部改為具體生活情境句；學生需把候選成語拖入句中，使語句與語意完整。G3A 原有具體例句保留不動。
- 驗證：`npm.cmd run validate`、全部 `scripts/test-*.mjs`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；新增測試確認 136 筆核准成語例句皆不含泛用題幹且包含足夠語境。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：後續新增成語填句子資料，需提供完整情境句，不可使用泛用模板。
- 注意：未修改官方原始教材，只整理公開教材資料中的教師自撰例句。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/assets/115AG6H/lesson05/idioms/01_心浮氣躁.webp`
- 做了什麼：更換與「心浮氣躁」詞意不符的冥想圖片，改為課桌前皺眉、敲筆、翻動作業紙的焦躁情境圖；輸出為 512×512 WebP，約 46 KiB。
- 驗證：`test-vocabulary-image-pairs.mjs`、`test-vocabulary-image-completeness.mjs`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；已用瀏覽器確認成語卡載入新圖。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：若再發現成語圖詞不符，沿用詞意檢視、WebP 壓縮、圖詞配對測試流程。
- 注意：生成來源與原始 PNG 留在私有工作區，不放入公開 repo。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/activities/rhetoric.js`、`apps/mandarin/src/components/ChoiceQuiz.js`、`apps/mandarin/src/styles/components.css`、`apps/mandarin/public/data/115AG6H/lesson01.json`～`lesson12.json`、`apps/mandarin/scripts/test-rhetoric-highlights.mjs`
- 做了什麼：修辭資料支援官方解析使用的 `﹁﹂`，並相容既有 `「」`／`『』` 標記；題幹只將標記內關鍵字套用修辭模組色彩，畫面與朗讀／全部朗讀共用純文字，不會讀出標記。G6A 第一至十二課例句依官方解析補上關鍵字標記。
- 驗證：`npm.cmd run validate`、全部 `scripts/test-*.mjs`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist`、`git diff --check` 均通過；瀏覽器實際確認第六課「化解／營造」變色。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：後續匯入官方修辭解析時，沿用 `﹁關鍵字﹂` 標記即可自動變色。
- 注意：官方原始文件仍只留私有工作區，公開 repo 僅保存已整理的例句與標記。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG6H/lesson02.json`
- 做了什麼：修正第二課修辭「頂真」例句，完整顯示「他沒有理我。我走到他身邊，又說了一遍。」避免題幹截斷前後句的語意。
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；確認答案仍為「頂真」，解釋與其他課次未改動。
- 推送：尚未推送；本次修改已建立本地提交（以 `git log -1` 為準）。
- 待辦／給下一棒：若再調整修辭例句，回到官方來源／教師確認資料核對完整語境。
- 注意：只修改 G6A 第二課第一題例句，未修改圖片、其他題目或其他課次資料。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/scripts/fill_vocabulary_images.py`、`apps/mandarin/scripts/test-vocabulary-image-completeness.mjs`、`apps/mandarin/docs/lesson-generation-workflow.md`、`apps/mandarin/public/data/115AG3H/`、`apps/mandarin/public/data/115AG6H/`、`apps/mandarin/public/assets/115AG3H/`、`apps/mandarin/public/assets/115AG6H/`
- 做了什麼：全面盤點 G3A／G6A 語詞解釋卡缺圖；156 個缺圖位置中，58 張沿用私有教材中詞名完全對應的舊圖，98 張依詞意生成兒童友善插圖；全部壓縮為 WebP 並回寫公開資料。補圖工具只接受完整詞名元件，不會把多詞合成預覽圖誤配給單一語詞；新增 G3A／G6A 語詞圖片完整性回歸測試與工作流說明。
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；共 313 個 G3A／G6A 語詞，全部有有效圖片；公開資產 520 張 WebP／AVIF、約 39.94 MiB，單張 ≤300 KiB、單課 ≤4 MiB。
- 推送：尚未推送；本次修改已建立本地提交 `223e7f5`。
- 待辦／給下一棒：若後續新增語詞圖片，使用 `fill_vocabulary_images.py` 搭配私有 manifest，完成後再跑圖片完整性測試與容量閘門。
- 注意：生成來源、原始 PNG、官方教材與私有 manifest 不放入公開 repo；本次開工前 `git pull --rebase origin main` 因 GitHub Schannel 憑證錯誤 `SEC_E_NO_CREDENTIALS` 未成功，未強行改動遠端。

每次開工先寫一行「🚧 施工中」；完工時把那一行改成完整紀錄，格式如下：

```
## YYYY-MM-DD｜機器（家裡 Mac／學校 Win…）｜AI（Claude Code／Codex…）｜狀態：✅ 完成／🚧 施工中／⚠️ 中斷
- 範圍：動了哪些資料夾
- 做了什麼：
- 驗證：跑了哪些指令、結果如何
- 推送：已推送（commit hash）／尚未推送
- 待辦／給下一棒：
- 注意：不要動的東西、已知問題
```

---

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/course-index.json`、`apps/mandarin/scripts/generate_lessons.py`
- 做了什麼：首頁課本名稱由「翰林一年級上」簡化為「翰林一上」；課本索引依年級由小到大排列為一、三、六年級；批次產生器同步固定 G1A 顯示名稱與後續索引排序。
- 驗證：`npm.cmd run validate`、年級排序／名稱檢查、`npm.cmd run build`、`npm.cmd run check-dist` 均通過。
- 推送：尚未推送；本次修改待建立本地提交。
- 待辦／給下一棒：新增年級時沿用 `update_course_index()` 的數字排序。
- 注意：未修改課程內容、圖片或既有課次資料。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/scripts/generate_lessons.py`、`apps/mandarin/docs/lesson-generation-workflow.md`、`apps/mandarin/public/data/115AG3H/`、`apps/mandarin/public/assets/115AG3H/`、`apps/mandarin/public/data/115AG1H/`、`apps/mandarin/public/assets/115AG1H/`、`apps/mandarin/public/data/course-index.json`
- 做了什麼：建立可重跑的教材網站工作流與 Python 批次產生器；完成 G3A 第 7～12 課，G3A 語詞優先採用已審核的 low-g3-v2 語詞／圖片 manifest，避免圖詞錯配；修正課程索引的增量合併，不會因批次只產生部分課次而刪除既有課次；完成 G1A 第 1～7 課，生字造詞依私有 Excel 常用度取前三項，語詞圖片轉為 WebP；加入外部進度檔與 `--resume` 接續規則、筆順連結與段落 fallback。
- 驗證：`python -m py_compile apps/mandarin/scripts/generate_lessons.py`、G3A／G1A dry-run 與實際批次產出、`npm.cmd run validate`、全部 `scripts/test-*.mjs`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；公開資料共 31 課，資產 25.14 MiB，單張 WebP／AVIF 均未超過 300 KiB。
- 推送：尚未推送；本次修改已建立本地提交 `5e93d58`、`b4e15cc`。
- 待辦／給下一棒：G6A 目前維持已審核的 1～12 課公開基準；若日後重建，先在私有工作區完成官方來源台帳／manifest，再接入相同的標準化 JSON、圖片容量與驗證閘門。額度中斷時使用私有進度檔加 `--resume`。
- 注意：不把官方原始教材、第三方 Excel、完整課文或進度檔放入公開 repo；語詞圖片只使用明確核對的圖詞 manifest，不以相似檔名猜圖。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/`、`apps/mandarin/public/data/115AG6H/`、`apps/mandarin/public/assets/115AG6H/`、`apps/mandarin/scripts/test-module-star-coverage.mjs`、`apps/mandarin/scripts/test-star-scoring.mjs`
- 做了什麼：依教師回饋完成 G6A 第 1～12 課修正；生字卡造詞改取 Excel 常見度前三項，補回可核對的官方語詞圖並轉 WebP；一字多義題幹改為不揭示答案；修正完成狀態覆蓋星星的累計問題；段落資料支援 `paragraph_no` 並在無有效段號時只顯示文本摘要；依官方「10修辭輕鬆學」逐課整理 3 題修辭；依「15閱讀理解提問」官方答案鍵補入每課 4 題聆聽答案，並修正選項解析；配對改用配對資料辨識，支援同名句型的不同解釋。
- 驗證：G6A 第 1～12 課星星覆蓋測試、`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；共 269 張 WebP/AVIF、`public/assets` 約 18.69 MiB；G6A 圖片約 7.76 MiB，單課最高約 1.40 MiB，均低於單張 300 KiB／單課 4 MiB 閘門；星星回歸測試確認完成模組後仍保留既有星數，內容抽查確認造詞最多 3 個、修辭每課 3 題、聆聽答案均已就緒且無答案揭示／undefined 段落字串。
- 推送：已建立本地提交；尚未推送。
- 待辦／給下一棒：若後續更換修辭例句，仍應回到官方 PDF 逐頁核對；語詞圖只可使用明確詞名對應的素材，不以相似檔名猜圖。
- 注意：不把第三方 Excel 或官方原始教材放入公開 repo；網站只保留壓縮後 WebP/AVIF，維持單張約 150～300 KB、單課 4 MB 內規範。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG6H/`、`apps/mandarin/public/assets/115AG6H/`、`apps/mandarin/public/data/course-index.json`
- 做了什麼：依翰林六上官方教材資料完成 G6A 第 1～12 課網站資料；包含生字、語詞、成語、句型、段落摘要、閱讀提問、字義分析、形似字、多音字與各課雄筆順連結。可對應的官方語詞／成語圖已轉為 WebP，未將原始教材或第三方試算表放入公開 repo。
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；G6A 圖片共 121 張、約 6.60 MiB，單課均低於 4 MiB；瀏覽器已實際開啟 G6A 第 1 課與第 12 課，確認語詞圖片、生字頁與課次路由。
- 推送：尚未推送；施工標記 `fc7e0db` 已推送，教材完成內容待確認後再推送。
- 待辦／給下一棒：修辭、應用任務、聆聽答案與跨課複習仍依官方資料整理狀態保留為待補；若補齊，沿用本批資料結構與 WebP 容量規範。
- 注意：網站資料使用 `115AG6H`（翰林六上）代碼；保留 `115HG6A` 作為 Reading-Tool 內部來源 ID，不要混用。

## 2026-09-26｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson06.json`、`apps/mandarin/public/assets/115AG3H/lesson06/`、`apps/mandarin/public/data/course-index.json`
- 做了什麼：依官方教材生成翰林三上第 6 課「小鉛筆大學問」完整教材資料，加入 14 個生字、12 個語詞、6 個成語、句型、課文地圖、閱讀理解、聆聽、修辭、形似字與一字多音；補齊語詞／成語 WebP 圖片及雄筆順連結。官方形似字圖卡中的「削」已正確歸入一字多音，不重複放入形似字題。
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；第六課 18 張圖片合計約 1.03 MiB，單張均低於 300 KB；瀏覽器已檢查首頁、生字、語詞、成語、句型、形似字與一字多音頁面。
- 推送：尚未推送；本次結果已建立本地提交
- 待辦／給下一棒：若要公開到 GitHub，推送本次提交；後續課次沿用同一資料結構、WebP 壓縮與語詞圖卡規格。
- 注意：沿用既有第五課規格；不直接改寫共用元件，不把官方原始教材或第三方試算表放入公開 repo；本課未加入官方課文全文。

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/VocabularyCard.js`、`apps/mandarin/scripts/test-speak-button-coverage.mjs`
- 做了什麼：移除語詞解釋卡中與芫荽注音體重複的下方注音列；語詞本身保留芫荽注音體，切換成解釋時維持一般介面字型
- 驗證：`node scripts/test-speak-button-coverage.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器確認下方注音列數量為 0、語詞字型載入成功，切換解釋後恢復一般字型，console 無錯誤
- 推送：完成 commit 後推送至 `origin/codex/mandarin-115g3a-lessons`；`origin/main` 尚未更新
- 待辦／給下一棒：後續新增卡片變體時，保持注音只由芫荽注音體呈現，避免重複列出
- 注意：不修改語詞資料、圖片、卡片點選切換與朗讀功能

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/activities/characters.js`、`apps/mandarin/scripts/test-character-examples-limit.mjs`
- 做了什麼：生字卡造詞依教材資料現有的常用順序取前 3 個顯示；完整造詞資料保留不刪除、不改順序
- 驗證：`node scripts/test-character-examples-limit.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器確認第五課每字最多 3 個造詞且無水平溢出
- 推送：完成 commit 後推送至 `origin/codex/mandarin-115g3a-lessons`；`origin/main` 尚未更新
- 待辦／給下一棒：後續若要重新排序常用度，應先更新教材資料的 examples 順序，再由顯示層取前 3 個
- 注意：不改寫官方造詞資料順序與內容，只限制生字卡顯示數量

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/CharacterCard.js`、`apps/mandarin/src/styles/components.css`、`apps/mandarin/scripts/test-speak-button-coverage.mjs`
- 做了什麼：移除已由芫荽注音體大字呈現的重複注音列；造詞改用芫荽注音體並放大至 32px；筆順與解釋按鈕縮小文字與內距，但保留 44px 觸控高度
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器確認注音列數量為 0、造詞 computed font-family 為 `Bpmf Iansui`、字體 32px、按鈕文字 18px、無水平溢出，字型載入成功，console 無錯誤
- 推送：完成 commit 後推送至 `origin/codex/mandarin-115g3a-lessons`；`origin/main` 尚未更新
- 待辦／給下一棒：後續若調整芫荽注音體大小，需同步檢查多字造詞在小螢幕是否換行合理
- 注意：一般說明文字與點開後的解釋維持原字型；不修改字型檔與授權文件

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/fonts/`、`apps/mandarin/src/styles/tokens.css`、`apps/mandarin/src/styles/components.css`
- 做了什麼：加入使用者提供且附有 OFL／Apache 授權文件的 `BpmfIansui-Regular.ttf`；生字卡大字與語詞卡的字詞套用芫荽注音體，翻成解釋時恢復一般介面字型；字型移至 `public/fonts`，不納入圖片資產的單課 4 MiB 計算
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器確認 `document.fonts.check('96px "Bpmf Iansui"')` 為 true，生字卡 computed font-family 正確，語詞卡顯示解釋時恢復一般字型，console 無錯誤；字型檔約 6.25 MiB，圖片資產總量約 9.89 MiB
- 推送：完成 commit 後推送至 `origin/codex/mandarin-115g3a-lessons`；`origin/main` 尚未更新
- 待辦／給下一棒：若未來要降低首屏下載量，可再做字型子集化或轉成 WOFF2，但須重新確認注音與教材生字覆蓋率
- 注意：一般說明文字維持原字型；網站散布原始字型與授權文件，不修改字型檔

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson05.json`、`apps/mandarin/scripts/test-vocabulary-image-pairs.mjs`
- 做了什麼：修正第五課「夾子」與「遮雨」圖片路徑對調；新增回歸測試，固定確認夾子使用夾子圖、遮雨使用雨傘圖
- 驗證：`node scripts/test-vocabulary-image-pairs.mjs`、`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器逐組確認兩張卡片實際載入正確圖片，console 無錯誤
- 推送：完成 commit 後推送至 `origin/codex/mandarin-115g3a-lessons`；`origin/main` 尚未更新
- 待辦／給下一棒：後續新增語詞圖片時，需同時檢查資料中的 image 路徑與畫面上的語詞文字
- 注意：只修正資料引用，不更動圖片內容與卡片互動規格

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/assets/115AG3H/lesson05/vocabulary/l05-05.webp`
- 做了什麼：檢查第五課 14 張語詞圖，確認只有「綿」錯配；將跳繩圖替換為梨花山路上綿綿不斷的雨景，對應「連續不斷」的詞義。原始生成圖保留於 Codex 生成資產目錄，網站只放壓縮後 WebP
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器確認第五課語詞頁載入 `l05-05.webp`，圖片 naturalWidth=1254，console 無錯誤；新圖約 256 KiB，總資產約 9.89 MiB
- 推送：完成 commit 後推送至 `origin/codex/mandarin-115g3a-lessons`；`origin/main` 尚未更新
- 待辦／給下一棒：後續新增語詞圖片時，先逐張以詞義與例句檢查語意，不要只依檔名或生成提示判斷
- 注意：不修改語詞內容與既有資料結構；不把 PNG 原圖放入公開網站

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/activities/sentencePractice.js`、`apps/mandarin/scripts/test-sentence-chunking.mjs`
- 做了什麼：句型練習改用固定詞組保護、瀏覽器中文斷詞、助詞／介詞合併與標點歸併；不再以每兩字硬切，並支援教材以 `sentence_patterns[].example_parts` 提供人工確認詞塊。同步檢查第 1～4 課 55 個例句，修正「寫作業」「暖暖的」「進門的客人」「今天沒有遲到」等詞組
- 驗證：新增 `node scripts/test-sentence-chunking.mjs`；第 1～4 課 55 個例句重新串接全部成功，最大 7 個詞塊且無孤立助詞；全部 `scripts/test-*.mjs`、第 5 課星星覆蓋測試、`npm.cmd run validate`、`npm.cmd run check-assets`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器確認詞組完整呈現，console 無錯誤
- 推送：完成 commit 後推送至 `origin/codex/mandarin-115g3a-lessons`；`origin/main` 尚未更新
- 待辦／給下一棒：新增特殊句型時，可在該句型的 `example_parts` 放入人工確認且可重新串回原句的詞塊
- 注意：保留原句內容與亂數呈現，只調整學生作答時的詞塊邊界

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson05.json`、`apps/mandarin/public/assets/115AG3H/lesson05/`、`apps/mandarin/public/data/course-index.json`
- 做了什麼：新增翰林三上第 5 課「為梨花撐傘」完整課次資料，包含 15 個生字、14 個目標語詞、5 個成語與插圖、句型、修辭、段落大意、閱讀理解、一字多義、一字多音、形似字、聆聽題、跨課複習與挑戰題；加入每課筆順直連，並把 14 張語詞圖與 5 張成語圖壓縮為 WebP
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、第 5 課 `MANDARIN_TEST_LESSON=../public/data/115AG3H/lesson05.json node scripts/test-module-star-coverage.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；瀏覽器確認課次首頁、語詞圖片與點選解釋、成語拖拉、形似字拆題、生字造詞與筆順連結，無水平溢出與 console 錯誤
- 推送：已推送至 `origin/codex/mandarin-115g3a-lessons`（完成 commit 後更新）；`origin/main` 尚未更新
- 待辦／給下一棒：後續可接續 G3A 第 6 課；本課圖片 19 張、約 2.05 MiB，維持單張 300 KiB 與單課 4 MiB 容量閘門
- 注意：不修改課文全文，不把官方原始教材、出版社補充原檔或第三方 xlsx 放入公開 repo；網站資產只保留壓縮 WebP

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson04.json`、`public/assets/115AG3H/lesson04/`、`course-index.json`
- 做了什麼：新增翰林三上第 4 課「水滾了」課次資料，包含 18 個生字、10 個目標語詞、5 個成語、句型、段落大意、修辭、形似字、一字多義、一字多音、聆聽題與挑戰題；加入 10 張語詞 WebP、5 張成語 WebP，並加入雄筆順直接連結
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；本機瀏覽器確認課次首頁、生字頁、語詞圖片與點選解釋、成語拖放題可開啟，頁面錯誤紀錄為空
- 推送：尚未推送；開工前 `git pull --rebase origin main` 因 GitHub 憑證錯誤 `SEC_E_NO_CREDENTIALS` 受阻，本次不強行覆蓋或推送
- 待辦／給下一棒：提交本次變更後，確認 GitHub 憑證可用再推送；後續課次沿用本課資料結構與壓縮資產規範
- 注意：本次不修改課文全文，不把官方原始教材、出版社補充原檔或 xlsx 放入公開 repo；課 4 圖片只保留壓縮 WebP，總計約 1.37 MiB

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson01.json`、`lesson02.json` 與兩課語詞圖片資產
- 做了什麼：第一課 13 張、第二課 15 張語詞補上兒童友善教學插圖；資料引用同步指向 WebP；沿用第三課圖片固定、點卡片切換詞義、朗讀同步的語詞卡規格
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；第一、二課 28 張圖片瀏覽器實際載入；第三課互動回歸確認通過；總資產 6.30 MiB，第一課 2.52 MiB、第二課 1.93 MiB、第三課 1.84 MiB
- 推送：尚未推送
- 待辦／給下一棒：後續課次補圖沿用 `l課次-序號.webp` 命名與圖片容量閘門；每張維持 300 KiB 內、每課約 4 MiB 內
- 注意：原始 PNG 僅留在 Codex 生成目錄，網站與 repo 只保留 WebP；圖片為教學輔助，不在圖內加入文字

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` 語詞認識步驟與語詞卡片
- 做了什麼：依使用者確認改為可點選語詞卡；圖片固定不變，點選後文字替換為對應解釋，再點一次可回到語詞；注音、朗讀內容與操作說明同步切換
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；第三課瀏覽器確認圖片不變、詞義可切換、朗讀內容同步、無水平溢出且無警告
- 推送：尚未推送
- 待辦／給下一棒：後續課次沿用此語詞卡互動與圖片資產容量閘門；若補圖，維持單張 150～300 KB、每課約 4 MB 內
- 注意：點選喇叭只朗讀，不會觸發卡片切換；語詞解釋與例句仍保留在後續配對與選詞活動

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` 語詞認識步驟與語詞卡片
- 做了什麼：依使用者確認取消卡片翻面，改為固定顯示圖片、語詞、注音與朗讀按鈕；同步更新操作說明
- 驗證：`npm.cmd run validate`、`npm.cmd run check-assets`、全部 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 均通過；第三課瀏覽器確認 5 張卡片都有圖片、每張 1 個朗讀鈕、無翻面互動、無水平溢出且無警告
- 推送：尚未推送
- 待辦／給下一棒：後續課次沿用固定式語詞卡與圖片資產容量閘門；若補圖，維持單張 150～300 KB、每課約 4 MB 內
- 注意：語詞解釋保留在後續配對與選詞活動；圖片容量閘門維持有效

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` 圖片資產與建置容量檢查
- 做了什麼：新增 WebP 壓縮腳本與 `check-assets` 容量閘門；第三課 20 張 PNG 轉成 WebP，資料路徑同步更新，原圖備份到 repo 外的 `_archive/mandarin-image-sources/115AG3H/lesson03/`
- 驗證：第三課圖片由 35.79 MiB 降至 1.84 MiB，全站 `public/assets` 約 3.01 MiB；`npm.cmd run validate`、全套 `scripts/test-*.mjs`、`npm.cmd run build`、`npm.cmd run check-dist`、`npm.cmd run check-assets` 通過；瀏覽器確認第三課語詞與成語 WebP 正常載入
- 推送：尚未推送
- 待辦／給下一棒：後續新增圖片先執行 `npm run check-assets`；若需發布，再由使用者確認後推送目前本地 commit
- 注意：閘門為單張 300 KiB、單課 4 MiB、全站 600 MiB 警告／700 MiB 失敗；本次 `git pull --rebase origin main` 因 GitHub 憑證 `SEC_E_NO_CREDENTIALS` 失敗，當時本地追蹤資訊顯示分支 ahead 15、沒有落後

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/TaskBanner.js` 所有組別進度文字
- 做了什麼：依使用者回饋移除所有「第 X 組／共 Y 組」，不論單組或多組；保留步驟進度
- 驗證：`npm.cmd run validate`、`node scripts/test-extension-links.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 通過；瀏覽器確認多組語詞頁僅保留「第 1 步／共 3 步」，修辭頁不顯示組別資訊，console 無錯誤或警告
- 推送：尚未推送
- 待辦／給下一棒：如需發布，再由使用者確認後推送目前本地 commit
- 注意：不影響題目本身的「第 X／共 Y 題」進度

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/src/components/TaskBanner.js` 單組進度文字
- 做了什麼：移除只有一組時的「第 1 組／共 1 組」，保留多組練習的組別進度
- 驗證：`npm.cmd run validate`、`node scripts/test-extension-links.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 通過；瀏覽器修辭頁確認單組提示已隱藏，語詞頁確認多組提示仍保留，頁面無橫向溢出，console 無錯誤或警告
- 推送：尚未推送
- 待辦／給下一棒：如需發布，再由使用者確認後推送目前本地 commit
- 注意：不刪除真正有多組時的進度資訊

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/public/data/115AG3H/lesson03.json` 第三課詞彙圖片
- 做了什麼：修正「喊」與「文具」兩筆詞彙圖片對調問題
- 驗證：`npm.cmd run validate`、`node scripts/test-extension-links.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 通過；瀏覽器第三課語詞頁確認「喊」使用呼喊孩子圖片、「文具」使用文具桌面圖片，console 無錯誤
- 推送：尚未推送
- 待辦／給下一棒：如需發布，再由使用者確認後推送目前本地 commit
- 注意：只調整圖片欄位，不重製或刪除既有圖片資產

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` 生字卡片視覺標籤
- 做了什麼：依使用者回饋移除「習寫字」、「認讀字（只要會認）」等卡片上方標籤，保留資料分類供功能使用
- 驗證：`npm.cmd run validate`、`node scripts/test-extension-links.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 通過；瀏覽器第三課確認 17 張生字卡片均無分類標籤，版面無橫向溢出，console 無錯誤或警告
- 推送：尚未推送
- 待辦／給下一棒：如需發布，再由使用者確認後推送目前本地 commit
- 注意：不修改教材 JSON 的 `type` 分類，也不影響其他模組的待審或策略標籤

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` 筆順直連卡片文字
- 做了什麼：依使用者回饋簡化筆順直連顯示，主標題統一為「筆順練習(雄筆順)」，隱藏重複的提供者、版本與課次說明
- 驗證：`npm.cmd run validate`、`node scripts/test-extension-links.mjs`、`npm.cmd run build`、`npm.cmd run check-dist` 通過；瀏覽器第三課頁面確認主標、版面無橫向溢出，console 無錯誤或警告
- 推送：尚未推送
- 待辦／給下一棒：如需發布，再由使用者確認後推送目前本地 commit
- 注意：其他延伸資源仍保留提供者與說明文字

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` G3A 翰林第 1～3 課筆順外連
- 做了什麼：依固定網址規律 `html5_stroke_parts.html?by=gsyan&words=`，將三課生字依課本順序串接並 URL 編碼；三課「本課筆順教材」均改為直接開啟該課生字，備註改為顯示已帶入的生字數量
- 驗證：`npm run validate`、`node scripts/test-extension-links.mjs`、`npm run build`、`npm run check-dist` 通過；瀏覽器實際開啟第 1～3 課直連，確認頁面標題為「雄-筆順練習」且輸入區帶入各課生字；本地第三課 href 已更新
- 推送：尚未推送
- 待辦／給下一棒：後續課次可沿用相同規律，由該課 `characters[].char` 依序串成 `words` 參數
- 注意：未修改官方原始教材與既有造詞資料；保留 `Chinese/` 舊站與內部官方原始檔

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` G3A 翰林第 1～3 課生字造詞資料與「認識生字」筆順教材入口
- 做了什麼：依使用者提供的《115上114下學期生字表_大腦與語言實驗室_20260723.xlsx》翰林／115上／三年級第 1～3 課資料，補充每個生字最多 5 個造詞並保留 `examples_source`；新增每課筆順練習外連，放在「認識生字」第一步任務提示下方，以折疊卡顯示版本、年級與課別選取方式；延伸連結卡新增 `note` 顯示
- 驗證：`npm run validate`、全部 `scripts/test-*.mjs`、`npm run build`、`npm run check-dist` 通過；瀏覽器確認第三課造詞與筆順入口、無橫向溢位、無 console error／warning
- 推送：尚未推送
- 待辦／給下一棒：後續課次可沿用 `characters[].examples` 與 `examples_source`；各課筆順入口沿用同一選單，依課次更新 note
- 注意：未修改原始 Excel；保留 `Chinese/` 舊站與內部官方原始檔

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` G3A 第三課「提早五分鐘」資料、圖片資產、課程索引與模組覆蓋測試
- 做了什麼：依官方生字表／教育百科字庫建立 15 個習寫字與 2 個認讀字；接入 14 個語詞及 AI 圖片、6 個生字衍生成語及圖片、句型、修辭、段落重述、閱讀理解、一字多義、一字多音、形似字、聆聽與跨課複習。形似字沿用逐例詞拆題規則，避免同組例詞露出答案。
- 驗證：`npm run validate`、`npm run build`、`npm run check-dist`、全部 `scripts/test-*.mjs` 通過；另以 `MANDARIN_TEST_LESSON=../public/data/115AG3H/lesson03.json node scripts/test-module-star-coverage.mjs` 驗證第三課 11 個可開始模組；瀏覽器確認課次首頁、成語拖拉、語詞圖片、形似字、舊字新詞，無 console error／warning，當前視窗無橫向溢位
- 推送：尚未推送
- 待辦／給下一棒：若要公開到 GitHub Pages，請另行確認後再推送；應用任務仍是既有待補項目
- 注意：官方生字表採 `統票角板業本況該喊文具理此備易匆餘`；未把九份補充資料中的另一組生字混入本課。未動 `Chinese/` 舊站與內部官方原始檔

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` 成語內嵌答案空格的語音按鈕
- 做了什麼：移除填入答案後出現在成語中間的額外朗讀按鈕；保留題目朗讀與下方候選字朗讀，並補上內嵌空格的答錯揭曉防呆
- 驗證：`npm run validate`、`npm run build`、`npm run check-dist`、全部 `scripts/test-*.mjs` 通過；瀏覽器確認「原封不動」填入「原」後成語中間沒有多餘喇叭，無 console/page error
- 推送：尚未推送（等待明確推送指示）
- 待辦／給下一棒：後續若新增內嵌答案空格，不要在 `inlineSlotWrap` 放置 slot 專用朗讀鈕
- 注意：不改官方教材內容；只調整內嵌答案空格的 UI 呈現

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/`「生字變成語」拖拉作答互動
- 做了什麼：
  - `DragToSlot` 新增直接用滑鼠／觸控拖曳候選答案到空格的 Pointer Events 互動
  - 第 2 課「生字變成語」第一關把答案空格嵌在成語本身（如「得過＿過」），不再在下方另放獨立答案框；兩關都開啟拖拉模式，空格拖曳經過時會高亮
  - 保留點選、鍵盤與觸控替代操作，新增 `test-drag-to-slot.mjs`
- 驗證：`npm run validate`、`npm run build`、`npm run check-dist`、全部 `scripts/test-*.mjs` 通過；瀏覽器實際將「且」拖入「得過＿過」並確認答對，無 console/page error
- 推送：尚未推送（等待明確推送指示）
- 待辦／給下一棒：後續需要拖拉作答的模組可傳入 `dragEnabled: true`；現有其他模組維持原本點選流程
- 注意：不改官方教材內容；只修改作答互動與樣式

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/` 形似字題目生成與第 2 課資料
- 做了什麼：
  - 形似字 activity 將每個 `example` 的逗號分隔語詞拆成獨立題目；「天使、使命」會分成「天＿」與「＿命」，不再把完整答案露在同一題
  - 使用共用 `shuffle()`，選項維持亂數排列
  - 新增 `test-lookalike-splitting.mjs` 回歸測試
- 驗證：`npm run validate`、`npm run build`、`npm run check-dist`、全部 `scripts/test-*.mjs` 通過；瀏覽器第 2 課形似字路由確認「天＿」與「＿命」兩題，無 console/page error
- 推送：尚未推送（等待明確推送指示）
- 待辦／給下一棒：後續課次沿用「一個語詞一題、只挖一個目標字」規則；既有歷史成品需重新生成才會套用
- 注意：不改官方教材內容；canonical `example` 保留官方例詞，前端只改學生題面拆題

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/`；教材網頁各類選項題的共用洗牌規則
- 做了什麼：
  - 新增共用 Fisher–Yates `shuffle()`，ChoiceQuiz、拖曳候選詞、成語題與配對題都改用亂數排列；若結果恰好等於原順序，會再交換前兩項
  - `ReadAllButton` 改讀畫面實際順序，視覺選項與朗讀選項一致
  - 新增 `test-option-shuffle.mjs`，確認不改題庫、保留全部選項、題面不固定順序
- 驗證：`npm run validate`、`npm run build`、`npm run check-dist`、全部 `scripts/test-*.mjs` 通過；瀏覽器實際確認第 2 課「認識生字」選項不再固定正解第一
- 推送：尚未推送（等待明確推送指示）
- 待辦／給下一棒：學習單端的產生器規則另記於 sped-os repo 的 ADR-0035；後續新題目一律遵守選項亂數排列
- 注意：不改官方教材內容、不改 `Chinese/` 既有靜態頁面；題庫 canonical 順序保留，僅改學生題面呈現順序

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/`、`HANDOFF.md`；115G3A／翰林三上第 2 課〈妙用便利貼〉完整教材資料與成語素材
- 做了什麼：
  - 依官方教師確認字表建立 17 個生字；依官方 05／06／10 來源補齊 15 個語詞、34 題一字多義、便的兩音、8 組形似字與 3 題修辭，並把段落重述改用官方 v2.1 的「困擾／嘗試／改變」結構
  - 沿用既有學習單 6 張無文字成語插圖，轉成 WebP 放入 `public/assets/115AG3H/lesson02/idioms/`，`idioms[].image` 明確指定
  - 手機版任務提示與 ChoiceQuiz 題幹／整題朗讀鈕重新排版，窄螢幕不再把題幹擠成一字一行
  - 官方第 2 課只有一組多音字「便」，調整模組門檻為兩個讀音即可開放；其餘模組均依資料量正常分組
- 驗證：`npm run validate`、`npm run build`、`npm run check-dist`、全部 `scripts/test-*.mjs`；Chromium 1440px／375px 實際渲染 9 條路由，無橫向捲動、無 console/page error，成語圖 natural size 正常
- 推送：尚未推送（等待明確推送指示）
- 待辦／給下一棒：後續課次沿用官方字表優先、來源可追溯、先重用既有圖片、缺資料才標待審的流程；推送前檢查本分支與 `origin/main` 差異
- 注意：不重跑 Mac 專用大補帖匯入器，不改 `Chinese/`；本機 `node_modules`、`dist`、暫存 QA 腳本／截圖不納入 commit

## 2026-09-25｜學校 Win｜Codex｜狀態：✅ 完成
- 範圍：`apps/mandarin/`、`HANDOFF.md`；115G3A／翰林三上第 1 課成語插圖與共用頁面視覺
- 做了什麼：
  - 沿用舊學習單 PPTX 內嵌的 6 張無文字成語插圖，轉成 WebP 放入 `public/assets/115AG3H/lesson01/idioms/`；未重新生成圖片，未改課次 JSON 內容
  - 成語插圖改為正方形、完整顯示、不裁切，桌機置中，手機自適應，缺圖仍不會讓版面塌陷
  - 麵包屑分隔符改為跟隨下一個項目，窄螢幕另起一行時不會出現行尾孤立斜線
  - 保留既有大字、朗讀鈕、觸控目標與 reduced-motion 設計，供後續各課共用
- 驗證：`npm run validate`、`npm run build`、`npm run check-dist`、全部 `scripts/test-*.mjs` 通過；6 張 WebP 均存在且成功打包；Chromium 1440px 與 375px 實際渲染通過，無橫向捲動，圖片 natural size 正常
- 推送：已在 origin/main（6e560f0）；家裡 Mac 已拉下並驗收（validate／build／check-dist／node 測試／pytest 全過，抽看插圖無文字）
- 待辦／給下一棒：後續各課沿用 `idioms[].image` 明確路徑與同一視覺規則；確認後將目前分支 commit 同步到 `origin/main`，本分支可用 `git push origin HEAD:main`
- 注意：不重跑 Mac 專用大補帖匯入器，不改 `Chinese/` 既有靜態頁面；本機 `node_modules`、`dist` 與暫存截圖不納入 commit

## 2026-09-25｜家裡 Mac｜Claude Code｜狀態：✅ 完成
- 範圍：`apps/mandarin/`、`.github/workflows/pages.yml`、本檔與 `AGENTS.md`
- 做了什麼：
  - 國語課文樂園第一階段：翰林三上第 1 課，12 大項、朗讀、星星、延伸練習
  - 大補帖匯入器；PR #10 已合併
  - 成語插圖改成由 `idioms[].image` 明確指定路徑
- 驗證：validate／build／check-dist、pytest 56、node 測試 13 支全數通過
- 推送：已推送到 origin/main
- 待辦／給下一棒：
  1. **家裡 Windows 的 Codex**：它的學習單專案裡已經有各課成語圖，**優先沿用，不要重新生成**。
     - 照 `apps/mandarin/tools/dabutie/IMAGE-HANDOFF.md` 的規格轉成 .webp，並依清單改名，放到 `public/assets/115AG3H/lesson01/idioms/`。
     - 學習單用的圖若有成語字樣、注音或題目文字，必須換成無字版本或重新裁切。
     - 驗證通過後 push。
  2. **CF**：Codex 推完後，到 Settings → Pages 把 Source 改成「GitHub Actions」，新網站才會上線。
  3. 上線後確認 `/mandarin/` 和既有頁面（`Timer/`、`Chinese/Lesson-Park/`）都正常。
- 決策原因：見 sped-os `90-meta/decisions/ADR-0034-mandarin-site-2026-09-25-decisions.md`（私人 repo）
- 注意：
  - `~/mandarin-work/`（大補帖抽取資料、改寫紀錄、審核決定）只在家裡 Mac，不在 repo 裡。重新匯入教材、改寫、審核都必須在家裡 Mac 上做。
  - 其他電腦只做前端、圖片、文件。

## 2026-10-04（晚）
- 一上、二上 78 題轉換選擇題：CF 已審核，改 approved。
- 語音補齊：學方法選項／步驟／示範句、課程首頁入口卡、小考與錯題入口、成語意思、念讀說明。
- 成語卡說明字放大到內文字級；四上修辭 8 題補 highlight_terms；「」不再當標色記號。
- 念讀字詞：念對有稱讚＋動畫＋連對數，組末鼓勵語，稱讚後有「下一個」鈕（2.5 秒自動前進）。
- 未做：CardWalkthrough 進度字（「看過 n／N」）沒有加喇叭，屬進度資訊。

## 2026-10-04（第二版審查落地）
- 完成 A1–A6、B1、B2（讀懂課文圈關鍵詞試做）、C3、課文地圖年級用語。細節見 `apps/mandarin/docs/optimization-workflow.md` 最後一節。
- 待 CF：C2 低年級學習重點改寫草稿（`apps/mandarin/docs/review/2026-10-04-C2-low-grade-blurbs-draft.md`）。
- B2 尚未做：選段落、點證據句兩步（需每題標準關鍵詞／證據句資料）；主旨、句型、聆聽的筆記互動未動。
- 確定沒有五年級（CF 2026-10-04）。

## 2026-10-04（UX／無障礙優化）
- 完成：建議學習順序、繼續學習、上課投影模式、答對線索、axe 10 頁 0 違規。報告：`apps/mandarin/docs/review/2026-10-04-ux-a11y-audit.md`；規則已列入 `apps/mandarin/docs/optimization-workflow.md`。
- 待辦：Lighthouse、VoiceOver 實機、200% 縮放細查；教師／學生雙模式觀察兩週後再決定；形似字深化（P2）未動。

## 2026-10-05（基本練習／照樣造短語／點讀字級）
- 新增基本練習區（念讀字詞＋照樣造短語）；照樣造短語完成二上 L09 一課（draft，待 CF 確認：`apps/mandarin/docs/review/2026-10-05-phrase-builder-115AG2H09-confirm.md`）。
- 課文點讀字級改三級、基準放大。
- 待辦：L09 確認後再逐課擴充（34 課有官方短語、21 課沒有）；短語圖片素材。

## 2026-10-05（照樣造短語全冊上線）
- 52 個句型全部 CF 核准上線（一上～六上，依官方短語）；109 張 Codex 插圖在 `apps/mandarin/public/assets/phrases/`（`tools/gen_phrase_images.py` 只補缺圖）。
- 規則：`apps/mandarin/docs/specs/2026-10-05-phrase-builder-authoring.md`（四輪修訂：生活化、逐格字數相同、語境合理就給過、動作疊字、四字詞整塊、不跳過官方教材、格數依官方結構）。
- 確認清單：`apps/mandarin/docs/review/2026-10-05-phrase-builder-115AG*-confirm.md`。
