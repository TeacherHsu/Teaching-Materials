# 國語課文樂園：優化與維護工作流

整理自 2026-10-03～04 的優化工作（三上補齊、鷹架、形似字、筆順、密碼外洩處置）。
**新增課次**看 [lesson-generation-workflow.md](lesson-generation-workflow.md)；**已上線課次的優化、校對、維護**看本文件。
決策的來由見 sped-os `90-meta/decisions/ADR-0035`。

---

## 0. 開工前

1. `git pull`，先讀 repo 根目錄 `HANDOFF.md` 最上面幾筆（另一台電腦或 Codex 可能剛動過）。
2. 確認這台電腦有沒有 `~/mandarin-work/`。沒有的話**只能改前端**，不能動課次 JSON、不能加密。
3. 需要解密課文的工具（證據句、外洩檢查）要有本機密碼檔 `~/mandarin-work/.classroom-password`。**密碼不可寫進任何 repo 檔案、commit、交接或對話**。

## 1. 資料流與正本位置

| 東西 | 正本在哪 | 公開 repo 裡是什麼 |
|---|---|---|
| 官方教材（大補帖 docx/doc/pdf） | OneDrive `mandarin-work/<冊>/raw/` | 不放 |
| 課文明碼（Reading-Tool JSON） | `~/mandarin-work/reading-tool-lessons/` | `readings.enc.json`（AES-GCM 密文） |
| 證據句、段落對應 | 課次 JSON 的 `evidence` / `text_spots`（段號＋句序＋雜湊） | 只有索引，沒有句子 |
| 字形／部件／筆順 | `~/mandarin-work/_vendor/makemeahanzi/` | `data/_index/hanzi/<冊>.json`（只抽用得到的字）＋ LICENSES |
| 大項圖示原圖 | `~/mandarin-work/_vendor/icons-original/` | 上色後的 `assets/icons/*.webp` |

`mandarin-work` 在 OneDrive：檔案可能是雲端占位檔，工具會卡在 `read()` 等下載。卡住時用 `lsof -p <pid>` 找是哪個檔，Finder 右鍵「永遠保留在此裝置上」。

## 2. 內容補齊（某冊缺課文／缺題目）

1. **以官方教材為準**：課文、段落大意、閱讀提問都先找大補帖對應檔（docx 用 zipfile、doc 用 `textutil`、pdf 用 `pdftoppm`）。
2. **段落大意**照官方分段，不可為了版面固定切幾份。
3. **閱讀題**依官方「閱讀理解提問」參考答案改寫成四選一：
   - 狀態一律先 `draft`，CF 審核後才 `approved`。
   - 錯誤選項取自課文中會混淆的說法，**長度和正解相近**（正解明顯最長的題目 ≤10%，`test-authored-question-quality` 會擋）。聽聽看與「我會應用」同樣適用：正解不可比其他選項長 4 字以上，錯誤選項寫學生真的會有的反應，不寫一看就知道錯的壞話（2026-12-23）。
   - 官方標「學生自由回答」的不硬改選擇題。
4. **課文唸讀**：
   - Reading-Tool 產生注音後，CF 抽聽／覆核，交接包狀態改 `TEACHER_APPROVED` 才加密。
   - 用 `pronunciation-rules` 引擎自產注音時，必須逐一核對多音字上下文（一、不、的、得、著、了、和、還、長）。
   - 加密：`python3 tools/encrypt_readings.py`（不帶 `--password` 會讀本機密碼檔）。
5. 課文上線後才能標證據：`tools/annotate_evidence.py`（雜湊從 `reading_evidence.mjs list` 現場取，不憑記憶），段落對應跑 `tools/paragraph_spots.py`（官方 docx 對不齊的課寫進 `MANUAL`）。
6. 一上／二上開放題：`tools/match_open_evidence.mjs` 只是**候選**，必須逐題看過才留（看圖題、開放思考題不配證據）。

## 3. 鷹架設計規則（每個關卡都適用）

- **三層提示，一層比一層多幫一點**：策略 → 縮小範圍／找位置 → 示範或直接帶到證據。提示要改變學生「做的事」，不能只是同一句話說得更白。
- **提示不可以洩漏答案——文字、念出來的內容（`speak`）、`on()` 展開的東西都算**：讀音題不念含目標字的語詞、形似字不替學生念語詞（`test-hint-no-leak` 會掃 speak）。修辭提示不得出現修辭名稱、語詞提示不得指出答案用字、多音字對照例詞要排除本題語詞（`test-hint-no-leak`）。
- **答錯先給提示、第二次才揭曉**：三個鷹架層都一樣，**每次答錯只往下一層**（不可跳到最強層）。
- **「看提示」每一層都可以主動按**；用過提示的題目不算獨立答對，紀錄分「獨立／提示後／揭曉」三欄。
- **選項數跟著鷹架層**（支持 2／標準 3／挑戰 4），由 `ChoiceQuiz` 的 `trimOptions` 統一裁；正解一定留，`fixedOptions` 不裁；刪選項的提示至少留一個錯的。
- **讀懂課文第 3 層**：按下當下才建立課文面板（中途解鎖也看得到）；段落 ≤8 句整段給；線索句畫底線，句中**和答案相同、題目沒有的詞**上螢光筆；整段沒有關鍵詞的推論題才整句畫。沒解鎖就明說要請老師輸入密碼。
- **錯因回饋**：選擇題可寫 `why[錯誤選項]`，答錯時先說錯在哪再給提示；`why` 只能掛錯誤選項、不得含正解。
- **不要出現術語當題目**：句型卡用關聯詞框架（「一會兒……一會兒……」）＋白話意思＋課文例句，不出「並列複句」這類術語；短語搭配的術語解釋要換白話，造句指示（「依照句型寫一句」）不當配對。
- **第一步是「例句拆積木」，不是配對**（CF 2026-11-15）：原本的「句型標題 ↔ 說明文字」配對考的是讀說明，不是語句結構。現在把核准例句的語塊放進句型的格子，一次只問一格（「哪一塊是『原因』？」）。題目不在瀏覽器現算：`node scripts/materialize-structure-blocks.mjs --write` 把對位結果寫進 `sentence_patterns[].structure_blocks`，切歪的列在 `tools/structure-blocks-review.json` 排除；新增或重新匯入句型後要重跑，並用 `--table` 逐筆看過。這一課沒有可拆的句型時才退回舊的短語搭配。

- **開放題不計分**：網站沒收到學生答案的題目，完成時只能說「已看完 X 題」，不顯示答對數、不記錄正確率。
- **程度實際改變什麼**以 [scaffold-matrix.md](scaffold-matrix.md) 為準；改程式就同步改矩陣和 `deviceSettings.js` 的 `note`。限時、記憶遊戲這類會加重與國語無關負荷的設定不綁程度。
- **升降級建議**只比「同一學生代碼、同一程度」的作答，並註明不是 IEP 進展證據。
- **讀懂課文第 3 層未解鎖時**給課本段號（由段落大意的 `text_spots` 換算；對應不唯一就不給段號）。

- **支持程度依個案（學生代碼）記**：低／中／高組帶出 7 項細項（`DETAIL_SPECS`），單獨改過的換組別不蓋掉；新增細項要同時加進 `SCAFFOLD_LEVELS`、`DETAIL_SPECS`、`OVERRIDABLE` 與 scaffold-matrix。
- **技能標籤**：題目帶 `skill`（沒帶就用大項預設 `MODULE_SKILL`），紀錄依技能累積；學過方法後的新材料題標 `transfer: true`，另計遷移。
- **「學方法」流程**（`StrategyLesson`）：看示範（放聲思考＋標示）→ 一起做一步（學生點、立即回饋、錯了說原因）→ 本課題目（遷移）。示範材料用原創短文，不用課文，免密碼。讀懂課文「找線索」、認識生字「找部首」用專用版本（strategyLessons.js）；其他 12 個方法（含認識生字「學讀音」）寫在 `strategyLibrary.js`（資料：示範幾步＋一起做一題＋錯因），由 `LibraryStrategy` 畫出；每個學生代碼第一次進關卡自動出現，之後有「再看一次方法」。新增方法要過 `test-strategy-library`（每個錯誤選項都要有原因、一起做的題目和選項要對得上）。
- **開放題轉選擇題**：有課文證據、有單一正解的開放題改寫成四選一（draft，CF 核准才上線）；看圖題、開放思考題放 `discussion_questions`，讀懂課文的「說說看」題組呈現、不計分。

- **題組跳轉列**（`StepJump`）：有多個步驟的關卡上方列出各題組可直接跳；新增多步驟關卡時，在 `STEP_LABELS` 加步驟名稱、列放在 container 外面（各步驟會 clear container）、跳轉時重設 round／item 索引。教師可在課堂控制關掉。
- **學生看得到的畫面不出現能力標籤**：程度名稱用「支持／標準／挑戰」，不用低中高組（CF 2026-10-04）。
- **念讀語詞**（`wordReading.js`）：生字＋語詞，不比聲調、同音字算對、任一辨識候選念對即算；每個字詞兩次機會；沒有語音辨識自動改教師判讀。範讀跟著細項「朗讀前可先聽範讀」。

## 3-1. 閱讀題抽查（每次大批新增或核准後）

1. 全量自動檢查：證據句是否存在、提取訊息題證據與答案有無共同字詞（沒有的逐題人工看）、課文有無異常字元。
2. 分層抽樣（每冊 6～8 題），逐題對課文判定：答案正確、證據完整、干擾項合理。
3. 報告含課文句子，只放 `~/mandarin-work/`，不進 repo；修正後跑 `npm run check-evidence`。

## 4. 形似字與字形資料

- **形似字選項只用官方核對過的同組字**（`docs/lookalike-approved-groups.json` 是基準），不自行補字湊選項；兩字組就兩個選項。
- 匯入後先跑資料健檢：每個字都要出現在自己的例詞裡、例詞共有字要和 `char` 一致。
  - 康軒四上曾整批把 `char` 存成「第一個例詞的第一個字」（秀／引應為秀／誘），用 `tools/fix_lookalike_chars.py` 修；**重新匯入四上後要重跑**。
  - 組內沒有任何共同部件、字形又不像的組（多為同音字誤植）標 `not_shape_similar: true`，不出題，等 CF 確認。
- 字形資料：`python3 tools/build_hanzi_parts.py`（新增課次或修形似字後要重跑）。產出：
  - `lookalike_diff`：形似字不同部件的筆畫（第 2 層提示上色）；`EXCLUDE` 放 CF 標錯的組。
  - `mask_side`：字感訓練遮蔽字要遮「共同的那半」。
  - `radical_strokes`：生字找部首第 2 層上色（康熙部首碼先 NFKC，部首變形見 `RADICAL_FORMS`）。
  - `m`（筆順中線）：**筆畫數和課本不同的字自動不給**（艹辶阝等兩岸寫法不同），`STROKE_EXCLUDE` 放 CF 標錯的字。
- 新的字形相關功能上線前，先產生核對頁（HTML，放 `mandarin-work`）給 CF 看過；筆順動畫用 `STROKE_ANIMATION_APPROVED` 開關，核對前只在 `?preview=1` 出現。

## 5. 視覺

- 大項圖示依模組主題色上色：`python3 tools/recolor_icons.py`（主題色對應 `moduleRegistry.js` 的 `color` 與 `tokens.css`）。換圖時把新原圖放 `_vendor/icons-original/` 再跑。
- 全站顏色一律走 `tokens.css` 的 token，不寫死色碼。
- 每次改畫面都要在 **375px（手機）與 1024px（iPad 橫放）** 實際看：無橫向捲動、最小字 18px、可點元素 ≥44px。
- 同一張卡片裡同樣的字眼不要重複出現：例如生字卡已有外部「筆順與解釋」，站內筆順鈕就只放鉛筆插圖（附 `aria-label`），不再寫「看筆順」。
- 圖示型按鈕一律要有 `aria-label`、觸控範圍 ≥44px、展開狀態用 `aria-expanded`。

## 5-1. 頁底說明頁（教師操作指引、版權與資料來源）

- 頁底固定三行（非出版社官方產品／資料來源／僅供教學），下方連到 `#/guide`「教師操作指引」與 `#/credits`「版權與資料來源」（`src/pages/InfoPages.js`）。
- 兩頁都**不寫學校名稱、不寫教室密碼**；也不寫取得密碼的管道（CF 2026-10-04 刪除「向網站管理老師索取」，維護出版社版權）。目前不放權利人聯絡方式（CF 2026-10-04）。
- 指引裡的關卡清單直接讀 `MODULE_REGISTRY`、鷹架程度讀 `SCAFFOLD_LEVELS`，新增關卡或改設定說明不用改指引。
- **新增任何站內使用的外部資料**（字庫、詞表、圖片、聲音）時，要同時更新版權頁：寫出來源、授權、怎麼使用；授權要求附全文的，全文放進 `public/` 並從版權頁連結。外部連結（另開視窗）只需列在「外部連結」段。
- 教師手冊 `docs/teacher-manual.md` 是詳細版，畫面入口改了（例如齒輪）要同步改。

## 6. 派 Codex 做版面

1. 在 worktree 開分支：`git worktree add ../Teaching-Materials-codex-<名稱> -b codex/<名稱> main`，派工說明放 worktree 根目錄。
2. Codex 的 sandbox **寫不到主 repo 的 `.git`**：派工時明說「不要跑任何 git，只改檔案、跑驗收」。
3. Claude Code 從 Bash 啟動 `codex exec` 會被權限擋，請 CF 在終端機開 `codex` 互動模式貼指令。
4. Codex 說「做完了」**不能信結尾文字**（它固定會印「已 commit」）：自己看 `git status`／diff、跑全部測試、開瀏覽器看兩種寬度，再由 Claude commit 合併、清掉 worktree。

## 7. 安全

- 教室密碼只放 `CLASSROOM_PASSWORD` 或 `~/mandarin-work/.classroom-password`；程式一律用 `scripts/classroom-password.mjs` 取得，沒有就略過。
- 換密碼：CF 在終端機用 `read -rs` 寫入本機檔（密碼不經過對話）→ `python3 tools/encrypt_readings.py` → 驗證新密碼解得開 55 課、舊密碼解不開 → 推送 → CF 通知師生。
- 證據、聽聽看段落只存索引，不存課文明碼；`npm run check-text-leak` 擋外洩比例。

## 8. 完工檢查（每一批都要全過）

```bash
cd apps/mandarin
for f in scripts/test-*.mjs; do node "$f" || exit 1; done
npm run validate          # 含課文外洩檢查
npm run check-evidence    # 逐課驗證據句雜湊（需本機密碼）
npm run build && npm run check-dist
```

**改到課次資料（`public/data/115AG*`）時，綜合複習遊戲要跟著重產並檢查**（見下方「綜合複習遊戲」）：

```bash
python3 Chinese/Review-Games/tools/build_data.py   # 在 repo 根目錄跑
python3 Chinese/Review-Games/tools/check_data.py   # 全部 ✅ 才算過
```

外加：
- 瀏覽器實際走一次改到的關卡（`npm run dev`，或 `npm run review` 看草稿）。
- 新增資料閘門要寫成測試（例：`test-answer-in-options`、`test-hint-no-leak`、`test-evidence-keys`、`test-student-code`）。

## 9. 收尾

1. commit 訊息寫「做了什麼＋為什麼」，結尾附 Co-Authored-By。
2. `HANDOFF.md` 最上面加一筆：範圍、狀態、**另一台電腦要注意的事**、還沒做的事。
3. 推送後若遠端有新提交（另一台電腦或 Codex），先看內容再 rebase，不要蓋掉別人的密文或資料。
4. 需要 CF 做的事（審核、核對頁、換密碼通知、Apps Script 重新部署）在回報裡單獨列出。

## 2026-10-04 補充規則（語音稽核、修辭標色）

- **語音稽核**：學生會讀到的字（學方法的題目、選項、示範句、入口卡、成語意思、念讀說明）都要有喇叭。例外：進度列（TaskBanner）不放朗讀鈕；按鈕、注音鍵是控制項不另加。成語挖空念成「什麼」，不洩漏答案字。
- **修辭標色**：只用 `﹁﹂` 標記或 `highlight_terms`；「」『』是引號，不是標記。四上起每題修辭都要有 `highlight_terms`（`test-rhetoric-highlights.mjs` 會檢查）。
- **念讀語詞回饋**：念對時輪替稱讚語＋動畫＋朗讀，連續 3 個以上顯示連對數；每組結束有鼓勵語。

## 2026-10-04 第二版審查落地規則（A1–A6、B1、B2 試做、C3、課文地圖年級用語）

- **課文地圖用語依年級**：低年級（一、二）不顯示結構術語，段落大意前綴「起：承：轉：合：」拿掉；中年級（三、四）用白話標籤（`reading.js` 的 `PLAIN_LABELS`）＋比較表版面；高年級（六）保留術語。新增術語時先補 `PLAIN_LABELS`。
- **修辭螢光筆**：支持、標準預標；挑戰組第 2 層提示才標。提示語只說「螢光筆」，不說「畫線」。
- **進度分帳**：課程首頁核心學習（4 項）與加練挑戰（選做）分開計算與顯示。
- **首屏**：關卡方法收成「本關小方法」一行；題組列只佔一列（第 n／N 組＋換題組）。
- **念讀語詞**：答錯流程＝自己再念 → 示範跟讀 → 自己再念；紀錄分 first／helped／after-model／modeled／skipped。
- **讀屏**：CardWalkthrough 每格名稱＝索引＋內容＋已看過／還沒看。
- **對比**：C3 量測首頁主要文字皆 ≥4.5:1；看過的卡片透明度最低 0.8。
- **C2 低年級學習重點改寫**：草稿在 `docs/review/2026-10-04-C2-low-grade-blurbs-draft.md`，CF 勾選後才改 `blurb`。
- **學方法不強制（CF 2026-10-04）**：進關卡直接做題；沒看過方法時上方顯示「先看這關的方法」，看過顯示「再看一次方法」。示範畫面標題旁一律有「跳過，直接做題」（含認識生字、讀懂課文流程內的學方法步驟）。跳過不記為遷移。
- **學方法的出現方式（CF 2026-10-04 定案，取代上一條）**：支持組第一次進關卡自動示範（可跳過）；標準、挑戰組直接做題，上方有「先看這關的方法」。教師可個別改細項「第一次進關卡自動示範」。任何組別在同一關連續 2 題第一次就答錯、且沒看過方法 → 提醒一次（`utils/strategyNudge.js`）。
- **朗讀挑戰注音（CF 2026-10-04）**：學生端不能切換；預設一、二年級開，三年級以上支持組開、標準挑戰組關；教師頁細項「朗讀挑戰顯示注音」可個別覆寫（`reciteZhuyinOn`）。
- **朗讀挑戰標示（CF 2026-10-04）**：只用底色——紅底＝念得不一樣、黃底＝漏掉了；同音字算念對、不標示。分數下方有「標示是什麼意思？」圖例（樣本字＋白話＋喇叭）；標示的字可以點來聽。

## 2026-10-04 UX／特教易用性／無障礙規則（詳見 `docs/review/2026-10-04-ux-a11y-audit.md`）

- **建議學習順序**：課程首頁核心 4 項顯示「✓ 做完／現在／還沒」＋●○ 小目標＋「繼續學習」鈕；只是建議，不鎖流程。新增核心大項時順序跟 `MODULE_REGISTRY`。
- **繼續學習**：不放首頁（一台平板多年級共用）；只在各年級頁顯示該年級＋學生代碼的上次課（`setLastLesson`／`getLastLesson`，key `mandarin.lastLessonByGrade`）。
- **上課模式**：只用 `html.present-mode` 切 CSS，不另做頁面；新增全站導覽、次要提示類元件時，要補進上課模式的隱藏清單。Esc／「離開上課模式」退出。
- **答對回饋**：答對時顯示資料既有 `explanation`；不要求補資料，沒有就只說答對了。
- **無障礙底線**（每次改版跑一次 axe：wcag2a、wcag2aa、best-practice，目標 0 違規）：
  - `<main>` 只包頁面內容，header／footer 在外面。
  - 白字底色對比 ≥4.5:1（模組色徽章用 `--module-color-dark`）。
  - 外框不可是 role=button 又包按鈕；卡片裡有按鈕就用 role=group，翻面用真正的 `<button>`。
  - 圖片旁已有同樣文字時 alt 留空。
- **版面驗收尺寸**：375×812、768×1024、1024×768、1280×720、上課模式；不得有橫向捲動。
- **不做**：不加後端／帳號、不加第四級提示或組別、不加無教學目的動畫、不另做第二套圖示。教師／學生雙模式列為下一階段（先觀察兩週）。

## 2026-10-05 基本練習、照樣造短語、課文點讀字級

- **核心學習六項（CF 2026-10-06，取代基本練習區）**：認識生字 → 學會語詞 → 念讀語詞 → 照樣造短語 → 練習句子 → 讀懂課文（`CORE_ORDER`）；沒有照樣造短語資料的課就是五項。課程首頁只有「核心學習」與「加練挑戰」兩區。
- **照樣造短語資料**（`lesson.phrase_builders[]`）：`pattern_ref` 必須指向官方 `sentence_patterns`，`example.chunks` 拼起來必須等於課本短語；`slots`（role＋學生看得懂的 label）、`bank`、`accepted`、`semantic_rejects`（附回饋）、`rounds`（圖片、`image_hint`、`answer`、`check` 小確認題）。結構正確的每一種組合都要有判定（`test-phrase-builder.mjs` 檢查）。
- **編寫內容一律 draft**：詞塊拆分、語意判定、圖片描述是本站編寫；`filter-build-data` 會擋掉 draft，教師確認後改 `approved` 才上線。確認清單放 `docs/review/`。
- **不批次產生**：一課一課做、一課一課給老師確認；沒有官方短語的課不做。
- **課文點讀字級**：三級「標準｜大字｜特大」＝1／1.25／1.5，基準 `clamp(30px, 2vw + 16px, 42px)`；舊設定 small／medium→標準。

## 2026-10-06 語音辨識（CF：學生用 iPad）
- 念讀語詞**只出語詞**，不出單字（辨識器聽單字很不準）。
- 收音共用 `utils/listen.js`：continuous＋即時顯示「電腦聽到：……」；按「念完了」用 stop()（交出結果，不用 abort 丟掉）；安靜 3.5 秒自動結束、最長 60 秒；候選 5 個，朗讀挑戰挑分數最高的候選評分。
- 辨識紀錄 `utils/asrLog.js`：只存文字（要念的／電腦聽到的候選／判定），最多 500 筆，教師頁「語音辨識紀錄」看最常判錯的字詞、複製成表格、清除。**不存聲音**。
- 下一步評估：iPad 上試 Whisper 小模型（聲音不出載具），用紀錄裡的誤判字詞當測試清單。
- **錯題複習範圍＝這一課（CF 2026-10-06）**：課程首頁的錯題數、錯題複習頁都只取本課（`lesson.lesson_id`），不再是整冊；副標「把這一課答錯的題目再做一次」。
- **念讀字詞改名「念讀語詞」**（副標「把本課的語詞念出來」）；照樣造短語有自己的插圖圖示（`assets/icons/phrase_builder.webp`，Codex 依 sentence_practice 圖示風格繪製）。
- **短語圖片規格（CF 2026-10-06）**：一律 960×960 正方形 WebP、單張 ≤300 KiB、完整容納不裁切（`image.layout: square-native`）；圖框正方形 contain。`tools/gen_phrase_images.py` 自動壓到 300 KiB 內，`test-phrase-builder.mjs` 檢查尺寸與容量。

## 2026-10-06 照樣造短語教學設計檢視（學習策略觀點）
- 核心概念以「策略三步驟」外顯：① 不變的字照抄 ② 可以換的格子換上同一類的詞 ③ 念念看通不通。關卡上方有三步驟自我檢核（✓ 自動打勾，③ 要按「念念看」才打勾）。
- 認識積木：放聲思考後，學生先**自己點出不變的字**（找句型骨架），再「換你試試」。
- 一起想：一次只顯示「現在想」的那一個問題（降低工作記憶負荷），不再列出全部問題。
- 位置放錯：除了文字說明，直接在旁邊擺出課本例子的積木列對照。
- 新增第四步「自己造一個」：沒有圖、沒有標準答案，用整組積木造出任何說得通的短語（遷移，不計分，可跳過）。
- 圖片：所有教材圖片統一 960×960（`tools/normalize_square_images.py`，不重畫內容，非正方形補邊不裁切）。

## 2026-10-06 成語填空與部首題
- 成語裡生字出現幾次就留幾格（侃侃而談＝＿＿而談），放進第一格的字自動同步到其他格；朗讀時每格念「什麼」。
- 成語挖空的字必須是本課生字；成語裡沒有本課生字（如二上有始有終、形影不離、千里鵝毛）就不出填空題。
- 部首以教育部《國語辭典簡編本》為準（2026-10-06 全站 831 字比對，修正 初→衣、蒸→艸、視→見）；改部首後要跑 `tools/build_hanzi_parts.py` 讓部首上色跟著改。
- 部首題選項用該字自己的部件（`componentRadicalOptions`，例：初＝衤（衣）／刀），拆不出部件的字才用跨字部首選項。

## 2026-10-06 句型練習（參考站更新後優化）
- 學方法改為「找兩件事 → 問關係 → 接起來念一遍」（`strategyLibrary.js` 的 `sentence-relation`）。
- 「選關聯詞」改為「句子合併」：例句沿關聯詞切成「第一件事／第二件事」卡片；每題先答「問關係」是非題（`RELATION_QUESTIONS`），再選關聯詞，答對後念整句。第 3 層提示不念整句，避免洩漏下一題關聯詞。
- 自己寫一句：先給生活主題（下雨、很累、寫功課……）「先說再寫」，寫完用該關係的判斷問題自我檢核。
- **看圖造句（2026-10-06）**：句型練習在「仿寫」之後加「看圖造句」：情境圖＋兩個提示詞＋句型框（關聯詞固定、空格自己寫，可用 iPad 鍵盤麥克風），檢查只看是否寫完整，之後用關係問題自我檢核、可看例句。資料 `lesson.picture_sentences[]`（28 題，本站編寫、CF 授權上線），圖由 `tools/gen_phrase_images.py` 依產圖規格產生。

## 2026-10-16 綜合複習遊戲（`Chinese/Review-Games/`）

- 範圍：一上 1–7 課、二上／三上／四上／六上 1–6 課；年級頁「綜合複習」卡片由 `course-index.json` 的 `volume.reviews` 決定（一年級不分組，接在課次後面）。網址 `../Chinese/Review-Games/?g=G1A`。
- 遊戲：課文大富翁、語文蛇梯棋、語詞哆寶、語詞賓果、形似字跑酷（`Chinese/Shape-Run-G*`）、課文偵探密室，五個年級都有（共六款）。年級頁「綜合複習」把五款**平行直接列出**（每款一筆 `reviews.items`，網址帶 `?g=`），不再只放一張「綜合複習遊戲」總入口。
- 形似字跑酷：
  - 程式只有一份，`Shape-Run-G6A/index.html` 是母版；其他年級由工具複製母版、只換 DATA 與標題。**改遊戲只改 G6A，再跑工具同步**，不要分別手改五份。
  - 題庫：多字語詞中屬於官方形似字組的字，換成同組其他字當錯字；換字後仍是簡編本詞條的剔除，另有人工剔除清單（異體、真詞、人名）寫在工具的 `EXCLUDE_WRONG`／`EXCLUDE_WORD`。單字詞不出題。高級只出「有兩個以上錯字」的詞，三枚都同一個詞，不補別詞的錯字。
  - 指令（需本機簡編本詞庫，只有家裡 Mac 有）：
    ```bash
    python3 Chinese/Review-Games/tools/build_shape_run.py          # 重產五個年級
    python3 Chinese/Review-Games/tools/build_shape_run.py --check  # 全部 ✅ 才能 commit
    ```
  - 設計規則（依 Codex 審查 `~/Desktop/WORK/教材產出/形似字跑酷/codex-review/REVIEW.md` 的 P0／P1／P2）：每排停下判讀（1／2／3／4／5 秒或看好了再按；2026-10-17 加 1、2 秒），題目出現時可用方向鍵／◀▶，也可以直接點上方那一格語詞換到該跑道（一次換到位，點選只換道、不會代替「看好了」），固定螢幕字卡對應三條跑道；答錯進訂正卡、學生按繼續；錯 6 次本局結束；目標＝min(10, 所選課次語詞數)；三級只差候選數、速度相同；大便是「趣味模式」選項、預設關；有玩法說明（四步、做到才進下一步）與複習模式（一次一詞、不計時、答錯先提示第幾個字）；設定記在本機、可還原預設；只用 zh-TW 語音。
- 題庫正本是課次資料，`data/G*.js` 是產物，**不可手改**；只收 `ready`／`approved` 項目，不含課文全文。形似字題用簡編本離線詞庫剔除「換字仍成詞」的選項（本機沒有詞庫時會警告）。
- 新增年級或課次範圍：改 `tools/build_data.py` 的 `GRADES` 與 `tools/check_data.py` 的 `EXPECT`，再在 `course-index.json` 加 `reviews`。
- 必過檢查：`check_data.py` 全 ✅（答案在選項內、選項不重複、選項數、注音一致、形似字單一空格、每課都有題）；瀏覽器把五個年級的選單與四款遊戲各開一次，看主控台沒有錯誤。
- 設計規則（依 `Chinese/Review-Games/REVIEW-codex.md`）：答錯先給線索再試，不直接公布；錯題隔 3 題再出；學習紀錄分「自己答對／看線索後答對／一起學過」；計時預設關、按「我準備好了」才開始；遊戲勝負（骰運、財富）與學習紀錄分開列；不加排行榜、閃爍、背景音樂。
- 2026-10-16 補：哆寶有雙人對戰（兩人各一組相同的卡，先點對語詞再選對意思者得分；點錯語詞停 2 秒、選錯意思該回合出局；可選 iPad 平放面對面）。四款棋盤遊戲用 CSS 3D（傾斜棋盤、立體骰子、棋子跳格、翻牌）而非 Three.js：文字投影清楚、不需外部函式庫；系統或面板「減少動態」時全部停用、骰子直接顯示點數。驗證時注意瀏覽器窗格會回報 reduced-motion，3D 要在一般瀏覽器看。
- 2026-10-16 補（CF 指定）：
  - **隨機出題**：每台載具每次開啟都要亂數出題，避免學生記答案。題目順序、選項順序、哆寶／賓果的卡面在執行時用 `Math.random` 洗牌；`build_data.py` 為語詞意思、注音、成語題各存最多 7 個干擾項候選（`POOL`），出題時再隨機抽，選項組合每次不同。`check_data.py` 會擋「≥5 個選項候選的題少於 9 成」。不可改成固定種子或固定題序。
  - **逐格移動動畫**（特教理解規則）：大富翁、蛇梯棋擲骰後先顯示「擲出 N 點，往前走 N 格」，棋子依隊伍色逐格跳（約 0.5 秒一格），走過的格子留下隊伍色足跡與步數 1、2、3…並念出；梯子、蛇先說明再沿路徑移動。2D、3D 同步。
  - **Three.js 3D**：`scene3d.js` 為共用視圖層（Codex 實作，報告見 `CODEX-3D-REPORT.md`）；題目與教學文字留在 DOM。系統「減少動態」、面板減少動態、寬度 ≤760px、WebGL 或 CDN 失敗時自動用 2D。CF 的家用 Mac 開著系統減少動態，在那台只會看到 2D。
  - **視覺驗收**：`node Chinese/Review-Games/tools/qa/cdp.mjs <網址> <截圖.png> Chinese/Review-Games/tools/qa/play-<遊戲>.js`（無頭 Chrome、強制關閉減少動態），四款都要截圖看過；`node --test Chinese/Review-Games/tests/scene3d.test.cjs` 要全過。
  - 語音：大富翁的「地」朗讀時換成同音「弟」（`common.js` speak），畫面文字不變。

- 2026-10-16 補（CF 指定）：**賓果分隊玩法**：分 2 隊以上時可選「合作」（共用一張卡、一起連線，原玩法）或「對抗」：答對的格子塗該隊代表色＋隊號，只有同一隊顏色連成的線才算，可擋住對手；看答案／錯後才答對的格子變灰「一起學過・不能用」，不計分。先連到目標條數的隊伍賓果。3D 由 `markCell(i, learned, color)` 帶隊伍色。

- 2026-10-16 補（視覺與動態審查）：3D 取景改為雙向逼近，棋盤約佔畫面九成（原本只會拉遠、四周留大片空桌）；足跡步數移到格子右下角，不蓋課名；大富翁中央加羅盤刻度、書堆、羽毛筆；買地、賓果答對格會噴一次彩紙（約 0.9 秒、不循環，減少動態時不出現）。密室加牆上主題名牌、窗戶光束、找到線索紙卡飛起、機關解開與逃出彩紙、完成的物件改綠色靜態光圈。改 scene3d／common 後把各 HTML 的 `?v=` 加 1（避免快取舊檔）；無頭截圖前刪 `$TMPDIR/rg-cdp-profile`。

- 2026-10-17 補（CF 指定跑酷級視覺）：依 Codex 嚴格審查 `Chinese/Review-Games/codex/VISUAL-REVIEW.md`（18 項任務）分四批重整，實作紀錄 `codex/IMPL-LOG.md`。重點規則：棋盤格號／課名／方向／步數是**可見 DOM**（不只畫在 3D 材質）；蛇的圖形與「最多退 3 格」實際落點一致；閱讀時場景靜止、不可有循環脈動；入場鏡頭 ≤1.2 秒可略過、減少動態直接到位；回饋粒子只在成功物件局部一次。改 3D 時驗收用 `tools/qa/p0-fixture.js`（網址參數見 IMPL-LOG）。Codex 沙盒無法啟動 Chrome，截圖驗收由 Claude 做。

- 2026-11-13 補（CF 指定）：**六上第 7～12 課**另成一組，代號 `G6A2`（題庫 `data/G6A2.js`、跑酷 `Chinese/Shape-Run-G6A2/`、網址 `?g=G6A2`）。
  - 一冊分兩組時代號加 `2`，在 `build_data.py`／`build_shape_run.py` 的 `GRADES` 給課次範圍、`check_data.py` 的 `EXPECT` 給（起、迄）、`common.js` 的 `GRADES` 與 `index.html` 的年級連結各加一筆，再到 `course-index.json` 加一筆 `reviews`（from 7、to 12）。
  - 畫面上的課次範圍一律用 `RG.lessonRange(bank)`，不可寫死「第1～N課」；大富翁 `LAYOUT` 的數字是「第幾塊地」，實際課次用 `lessonNo()` 對回題庫。
  - 偵探密室的資料是整冊一份，第 7～12 課這一組直接連 `detective.html?g=G6A`，不另產。
  - 跑酷的本機紀錄 key 用 `document.title`，所以第二組的標題要帶課次範圍（工具會自動加）。
  - `build_data.py` 新增形似字題人工剔除清單 `EXCLUDE_WRONG`（簡編本沒收、但換字後是真詞／異體／合理短語，例：車箱、錦被、一副、美鈔）。新增課次範圍後要把形似字題逐題看一次再補清單。改到既有題庫時，同步更新 `tools/qa/p0-baseline.json` 的 `dataSHA256` 與 `dataNote`。
- 2026-11-14 補（CF 指定）：**二上、三上、四上第 7～12 課**同樣各成一組，代號 `G2A2`、`G3A2`、`G4A2`，做法同上；偵探密室分別連回 `g=G2A`、`g=G3A`、`g=G4A`。年級頁該冊若已有「第 7～12 課」區塊（朗讀遊戲），把複習遊戲加在同一塊的最前面，不另開一塊。
  - 這次補進剔除清單的例子：圓型、收獲（通用寫法）；膀子、秦國、盆子、陣列、數次、網格、米醋（真詞）；跑酷另剔「候車」「狂逛」，商標名「東京晴空塔®」不出題。
  - `build_data.py` 寫檔前統一整理：直式引號（﹁﹂）改橫式、濾掉「®」。

- 2026-12-09 補（CF 指定）：**一下、二下**先做寵物餵食、朗讀打怪、形似字跑酷三款，代號 `G1B`／`G1B2`／`G2B`／`G2B2`（第 1～6、7～12 課）。下學期代號用 `B`，Read-Aloud `SETS` 的 `taught_before` 讓一下的造詞可用一上學過的字。棋盤類四款與偵探密室尚未做，所以 `common.js`、`check_data.py`、遊戲大廳 `index.html` 都還沒有 B 冊；年級頁入口寫在 `course-index.json` 該冊 `reviews`。
- 2026-12-10 補：**康軒四下**（115BG4K）一樣先做三款，代號 `G4B`（第 1～6 課）、`G4B2`（第 7～12 課），網址 `?g=G4B`、`?g=G4B2`，跑酷 `Chinese/Shape-Run-G4B/`、`Shape-Run-G4B2/`。`build_data.py` 的 `SETS` 與 `build_shape_run.py` 的 `GRADES` 已各加兩筆；入口寫在 `course-index.json` 的 115BG4K `reviews`（兩組各三項，`register_course_index.py` 重跑會保留人工維護的 `reviews`）。課次資料的語詞讀音補齊後，`zhuyin-supplement.json` 不再需要 115BG4K 的補充條目（已移除，`build_data.py` 無缺讀音警告）。跑酷 `EXCLUDE_WORD` 另剔人名、地名等不宜換字出題的詞（江秀真、海倫‧凱勒、四川、三峽、太空總署）；改課次資料後照上面流程重跑兩支 build 並 `--check`。

- 2026-12-23 補（CF 指定）：**翰林三下、六下**同樣做三款，代號 `G3B`／`G3B2`、`G6B`（第 1～6 課）／`G6B2`（第 7～9 課，六下只有 9 課）。至此 115B 五冊都有這三款。跑酷錯字逐題看過，`EXCLUDE_WRONG` 新增通用寫法（溜達、佚聞、追根究底、死心蹋地、唯妙維肖）與真詞（年後、巷口、分層、騎牆、染上等）。
- 2026-12-23 補（CF 指定）：**復古街機兩款**（`Chinese/Retro-Arcade/`，說明見該資料夾 README）：敲冰找錯字（字音字形，115B 十組都有）、句型搭橋（成對關聯詞，三下以上六組）。只參考經典遊戲的玩法類型，不仿造名稱、角色、美術；文意理解不做動作類玩法。題庫由 `Chinese/Retro-Arcade/tools/build_data.py` 從形似字跑酷 DATA 與課次 `sentence_patterns` 產生，**跑酷或課次資料重產後要一起重跑**並 `--check`、`node --test Chinese/Retro-Arcade/tests/`。入口寫在 `course-index.json` 各 115B 冊 `reviews`。
- 2026-12-23 補（CF 指定）：**課文偵探密室移除**（程式、資料、測試、年級頁 9 筆入口、遊戲大廳卡片都刪除；最後版本在 commit 706d086，要找回用 git 歷史）。**115 上學期各冊也加入敲冰找錯字與句型搭橋**（`Chinese/Retro-Arcade/`，上學期代號同綜合複習 `G1A`～`G6A2`）。下方密室一節只是歷史紀錄。

### 課文偵探密室（第六款，2026-10-16 加入；2026-12-23 已移除，以下為歷史紀錄）

- 檔案：`detective.html`（頁面）、`detective.js`（流程與介面）、`detective-core.js`（純邏輯：組局、檢查答案、解鎖、提示、紀錄）、`detective3d.js`（Three.js r128 房間；減少動態／WebGL 失敗改 2D 平面圖）、`detective.css`。網址 `detective.html?g=G1A`。
- 關卡資料 `data/detective-G*.js` 由 `tools/build_detective.py` 從課次資料產生，**不可手改**；每課一間密室，只用 ready／approved 欄位：段落大意（線索卡＋事件排序）、形似字（國字保險箱，簡編本剔除換字仍成詞）、語詞意思（語詞鑰匙）、句型例句／短語積木（詞塊打字機：依句型槽位判斷，合理的另一種排法也接受）、閱讀理解題（證詞比對、原因推理）、主旨＋已核准干擾敘述（最終推理；干擾敘述也當「可疑紙條」）。偵探故事、物件名稱是遊戲包裝，畫面標示「不是課文內容」。
- 資料不足的課不產生空殼：工具輸出待補清單，遊戲設定頁「教師資訊」也列出（目前四上第1課、六上第5課段落大意編號重複，暫不開放）。
- 三級沿用支持／標準／挑戰（引導型／獨立型／推理型偵探）：差在線索數、干擾紙條、機關數、選項數、是否要選證據，**不限時、不縮字**。支持級一次只開一個任務、提示 1 自動出現。
- 防亂點：機關有依賴（搜查 → 排序 → 機關 → 最終推理 → 大門），未解鎖不能作答；選擇題答錯要先按「先看證據」才能再交；錯兩次自動送下一級提示。紀錄分「第一次完成／用提示／試幾次」，存本機 localStorage（不記姓名）。
- 跨課綜合案件：教師勾選已教過的課（至少兩課，不預設全選），機關輪流取自各課，最終推理是「主旨配對課名」。
- 指令：
  ```bash
  python3 Chinese/Review-Games/tools/build_detective.py         # 重產五個年級、列出待補
  node --test Chinese/Review-Games/tests/detective.test.cjs      # 全過才能 commit（每課×三級×5 局自動解題、不可跳關、多解、干擾證據）
  node Chinese/Review-Games/tools/qa/cdp.mjs "http://localhost:5191/Chinese/Review-Games/detective.html?g=G3A" out.png Chinese/Review-Games/tools/qa/play-detective.js   # 3D 截圖
  ```
- 改過 detective*.js／css 後把 `detective.html` 的 `?v=` 加 1，避免瀏覽器快取舊檔。

## 我會應用（生活任務）

- 2026-11-15 新增的大項：每課一則自編的生活文本（便條、通知、邀請卡……），讀懂後回應，再用本課句型寫一句。一年級改成「看圖選一句話」。設計理由與格式見 `src/activities/application.js` 開頭。
- 正本是 `tools/application-tasks/<冊別>.json`，不要直接手改課次 JSON 的 `application`；改完跑 `node scripts/apply-application-tasks.mjs --write`。重新匯入課次後也要重跑。
- 新編內容要 CF 核准才上線：清單或個別任務 `status: approved` 才會進正式站；草稿由 `scripts/filter-build-data.mjs` 濾掉。`scripts/test-application.mjs` 會檢查格式、語詞、字數與圖檔。
- 沒有可玩任務的課，課次首頁不顯示這張卡。
