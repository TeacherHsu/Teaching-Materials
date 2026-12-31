# apps/mandarin（國語課文樂園）施工說明

先讀 repo 根目錄的 `AGENTS.md`，裡面有開工、完工與交接的通用規則。本檔只寫這個子專案的細節。

## 架構一分鐘

- Vite + Vanilla JS，資料驅動。所有課次共用程式碼，新增一課只要加：
  - `public/data/<冊別>/lessonNN.json`
  - `public/assets/<冊別>/lessonNN/`
  - 在 `public/data/course-index.json` 登記
- **不要**為每一課複製一份程式，也不要把教材文字寫死在元件裡。
- 大項的註冊表在 `src/activities/moduleRegistry.js`（順序、顏色、圖示、開放條件）。
- 正式版只顯示 `status` 為 `ready` 或 `approved` 的內容。`draft` 只在網址加 `?preview=1` 或本機 `npm run dev` 時看得到。

## 這台電腦能做什麼

| 工作 | 需要什麼 | 哪台可以做 |
|---|---|---|
| 前端樣式與元件、修 bug | 只需要 repo | 任何一台 |
| 放插圖（見 `tools/dabutie/IMAGE-HANDOFF.md`） | 只需要 repo | 任何一台 |
| 重新匯入大補帖、改寫句子、套用審核 | `~/mandarin-work/`＋大補帖 zip＋Microsoft Word | **只有家裡 Mac** |
| 新增課次（批次匯入） | 同上 | **只有家裡 Mac** |

> 家裡 Windows 的 Codex 也有大補帖等官方教材，並已做好整套學習單（含各課成語圖）。但匯入器的 .doc 轉檔（`convert_doc.py`）目前用 macOS AppleScript 呼叫 Word，而且 `~/mandarin-work/` 的改寫與審核紀錄沒有同步到 Windows，所以 **Windows 目前仍不跑匯入流程**。Windows 最適合的工作是提供現成的成語插圖與學習單素材。若要讓 Windows 也能匯入，需要先把 `convert_doc.py` 改成 Word COM 版，並決定 `mandarin-work` 的同步方式（它含大補帖原文，**不可以**進公開 repo）。

沒有 `~/mandarin-work/` 的電腦**不要**執行 `tools/dabutie/import_lesson.py`、`rebuild_check.sh`、`apply_*.py`，也不要手動改 `public/data/*.json` 裡的教材內容。這些改動在下次重建時會被蓋掉，或和審核紀錄對不上。

## 驗證指令（完工前全部要通過）

```bash
cd apps/mandarin
npm ci                      # 第一次或 package-lock.json 有變動時
npm run validate
npm run build && npm run check-dist
for f in scripts/test-*.mjs; do node "$f" || exit 1; done
python3 -m pytest tools/dabutie/tests -q   # 有動到 tools/dabutie 時
```

有改畫面的話，另外用 `npm run build:preview && npm run preview:draft` 開起來看一次。手機寬度（375px）下不可以出現橫向捲動。

**已上線課次的優化、校對、維護流程**（鷹架規則、形似字與字形資料、派 Codex、密碼、完工檢查）見 [docs/optimization-workflow.md](docs/optimization-workflow.md)。

## 設計底線（CF 已確認，不要改回去）

- 對象是國小中年級，包含 ADHD、閱讀困難、學障的學生：
  - 正文 ≥22px，次要文字 ≥18px，觸控範圍 ≥44px
  - 一個畫面只放一個任務
  - 答錯先給提示，第二次才揭曉答案
- 所有學生會讀的文字都要有朗讀按鈕：
  - 按鈕只放喇叭圖示，不寫文字
  - 只用台灣國語語音，不可退回中國大陸口音
- 「做完了？再挑戰看看」延伸練習預設收合，避免提前看到答案。
- 動畫要尊重 prefers-reduced-motion。答對可以熱鬧，但不可持續閃爍，也不可擋住操作。
- 圖片是加分項目：缺圖不能壞版，檔名由資料明確指定，不猜檔名。
- 語詞來源：翰林版的目標語詞從大補帖「05 形音輕鬆學」的語詞解釋抽取；06 字義分析的造詞不算目標語詞。
- 一字多義、一字多音、形似字是三個獨立大項。
- 提示三層、每一層都可主動取用，提示不可洩漏答案；選項數跟著鷹架層（2／3／4）。（2026-10-03）
- 形似字與字感訓練的選項只用官方核對過的同組形似字，沒有形似字就不出題。（2026-10-04）
- 大項圖示用該大項主題色、不用黑線。（2026-10-04）
- 教室密碼不得出現在任何 repo 檔案中。（2026-10-04）
- 資料／密文 JSON 一律 `fetch(..., { cache: 'no-cache' })`，不可用 `force-cache`：資料更新後平板會一直用舊檔（2026-10-05 鉛筆筆順鈕消失、新教室密碼解不開都是這個原因）。`npm run check-agent-rules` 會擋下 `src/` 裡的 `force-cache`。
- **產圖規格（CF 2026-10-06，所有新產的教材圖片一律遵守，不必等 CF 提醒）**：960×960 正方形 WebP、單張 ≤300 KiB、主體與線索完整容納在畫面內並留邊（不得靠 `cover` 裁切）；畫面用正方形圖框 `object-fit: contain`；資料標 `layout: square-native`。白底、低彩度、一圖一重點、無文字。生圖用 Codex（`tools/gen_phrase_images.py` 的流程：生 1024 正方形 → 轉 960 WebP → 超過 300 KiB 自動降品質），產完自己做縮圖總覽抽查再交付。
- **答案一律亂序（CF 2026-12-31，所有頁面一律遵守，不必等 CF 提醒）**：選擇、選填、圈選題的正解不可固定在同一個位置，排序題一開始不可等於正解。
  - 題庫的正解大多存在第一個選項，畫面一定要用 `src/utils/shuffle.js` 的 `shuffle()` 或 `seededOrder()` 排過再顯示，不可直接照資料順序。
  - 預測、表達意見等沒有正解的題目不在此限。
  - `scripts/test-option-order-coverage.mjs` 會檢查，漏掉就不通過。
- **設計概念來源必須標註（CF 2026-12-27，新產的頁面一律遵守，不必等 CF 提醒）**：
  - 跑酷類遊戲：選單最下方標「跑酷遊戲設計概念來源：米克師（spedmix.com）」，連到 `https://spedmix.com/`。形似字跑酷由母版 `Chinese/Shape-Run-G6A` 自動帶到各年級；另做新的跑酷遊戲時要自己加上。
  - 課文樂園：首頁、各冊頁、各課首頁的頁尾標「網站設計概念來源：胡志翔老師」，連到 `https://xiulin-mandarin-2026.web.app/`。由 `SiteFooter({ designCredit: true })` 產生，新增課次會自動帶上；另做獨立的課文樂園頁面時要自己加上。
  - `scripts/test-design-credits.mjs` 會檢查，漏標就不通過。
