# 交接紀錄（最新的寫在最上面）

> 只留 2026-12-10 以後的紀錄；更早的在 [HANDOFF-ARCHIVE.md](HANDOFF-ARCHIVE.md)。要查舊事時用關鍵字搜尋，不要整份讀。新紀錄寫在這段說明下方，格式範本在檔案最後。

## 2026-12-31｜Mac｜Claude｜⚠️ 等 CF 決定是否上線｜選擇、選填、圈選題答案一律亂序
<!-- AUTO-RESUME: none -->
- **問題**：題庫的正解大多存在第一個選項。語詞小確認（262 題）與五個靜態頁直接照資料順序顯示；策略圖書館 15 題正解都在第三個；二下第 2 課情境探索的排序題一開始就是正解。
- **做了什麼**：上述畫面都改成洗牌後顯示，題目與答案內容沒有修改。靜態頁是四上三角形、四下多位數乘除、四下數量規則、`social-skills/body-boundary`、`social-skills/conflict/impulse-choice-game`。
- **防止再漏**：規則寫進根目錄與 `apps/mandarin/` 的 `AGENTS.md`；新增 `scripts/test-option-order-coverage.mjs`，選項沒洗牌就不通過。
- **驗證**：`verify.mjs` 通過 183、失敗 0、未驗證 0；用瀏覽器看過五個靜態頁。課文樂園各頁只跑測試，教室 iPad 未測。
- **推送**：已推送分支 `fix/option-order-shuffle` 並開 PR，尚未合併到 main；開工時沒有先推「施工中」。
- **下一步**：CF 同意後合併到 main。

## 2026-12-30｜雲端｜Claude｜✅ CF 要求推上線｜年級頁顯示六下第 7～9 課綜合複習
<!-- AUTO-RESUME: none -->
- **問題**：六下第 7～9 課的五款複習遊戲（`G6B2`）早就做好並登記在 `course-index.json`，但年級頁只認「1～6」「7～12」兩種複習範圍，六下只有 9 課，整區沒有顯示。只有這一冊受影響。
- **做了什麼**：`GradePage.js` 改用索引登記的 `from`／`to` 決定標題與放在哪一組，不再比對固定的 12。遊戲與題庫沒有修改。
- **防止再漏**：新增 `scripts/test-grade-page-reviews.mjs`，索引登記的每個綜合複習都要出現在年級頁，少一個就不通過；舊程式跑這支測試會失敗。
- **驗證**：`verify.mjs` 通過 151、失敗 0、未驗證 31（雲端沒有教室密碼、本機字典與 macOS 工具）。正式網站以 1440 與 500 寬度看過年級頁，五個入口都在；寵物餵食、朗讀打怪、敲冰找錯字、句型搭橋各玩一題。形似字跑酷在雲端瀏覽器開不了 3D 畫面（六下第 1～6 課那款也一樣），改在程式環境略過 3D 繪圖，把初、中、高級各玩到過關。
- **未測**：教室 iPad、真人念題的麥克風辨識、台灣國語語音、跑酷的實際 3D 畫面。
- **補充**：句型搭橋只有第 7、8 課的題目，第 9 課課本沒有「句型練習」。
- **推送**：已推送 main（`0c08bd6`）。
- **下一步**：無。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜加註設計概念來源
<!-- AUTO-RESUME: none -->
- **做了什麼**：形似字跑酷 19 頁的選單最下方加註「米克師（spedmix.com）」；課文樂園首頁、各冊頁、各課首頁的頁尾加註「胡志翔老師」並連到原網站。「版權與資料來源」頁的米克師連結改成新網址 `spedmix.com`（舊網址會自動轉過去）。
- **以後自動加註**：規則寫進 `apps/mandarin/AGENTS.md`；新增 `test-design-credits.mjs`，漏標就不通過；跑酷母版少了標註時，`build_shape_run.py` 會停止產生。
- **共用程式**：`SiteFooter` 新增 `designCredit`，只有上面三種頁面會開。跑酷只改母版 G6A，再用 `build_shape_run.py` 同步。
- **驗證**：`verify.mjs` web、games、import 全部通過；用 375 與 1180 寬度看過跑酷頁，用 375 寬度看過課文樂園頁尾。
- **下一步**：無。

## 2026-12-27｜Mac｜Claude｜✅ 完成｜新增試玩副本與磁碟空間規則
<!-- AUTO-RESUME: none -->
- **做了什麼**：`AGENTS.md`「二、施工中」新增一條：試玩版的圖片用連結、不整份複製網站；收工刪副本；刪除前先搬走還沒進 repo 的檔案。
- **原因**：每課試玩各複製一份網站，家裡 Mac 的暫存區累積到 5.6 GB。
- **驗證**：只改說明檔，跑過 `check-agent-rules`；連結式副本抽查 89 個檔案，內容與 `dist/` 相同，未用瀏覽器完整試玩。
- **下一步**：無。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜六下4〈王戎辨苦李〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG6H04` 情境探索，四幕 14 步、24 張圖，學生用王戎的眼睛觀察和推理。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。
- **驗證**：`verify.mjs` web 171、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：六下 2 已合併上線（PR 62），正式站 44 個檔案比對相同。
- **下一步**：115B 選課清單已全部做完，沒有待做的課；等 CF 指定。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜六下2〈到不來梅當個樂師吧〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG6H02` 情境探索，四幕 15 步、39 張圖，學生當旅人，再走進動物們的故事。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。
- **驗證**：`verify.mjs` web 170、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：四下 2 已合併上線（PR 61），正式站 39 個檔案比對相同。
- **下一步**：六下 4〈王戎辨苦李〉製作中。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜四下2〈心動不如行動〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG4K02` 情境探索，四幕 13 步、34 張圖，學生當窮和尚。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。
- **驗證**：`verify.mjs` web 169、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：三下 8 已合併上線（PR 60），正式站 39 個檔案比對相同。
- **下一步**：六下 2〈到不來梅當個樂師吧〉製作中。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜三下8〈行人的守護者〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG3H08` 情境探索，四幕 15 步、34 張圖，學生當燈箱裡的小綠人。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：疊圖可加 `blink`，一秒閃一次；減少動態時固定亮著。只有這一課使用。
- **驗證**：`verify.mjs` web 168、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：三下 1 已合併上線（PR 59），正式站程式、樣式與 33 張圖比對相同。
- **下一步**：四下 2〈心動不如行動〉製作中。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜三下1〈拔不起來的筆〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG3H01` 情境探索，四幕 13 步、33 張圖。第 1 幕是路過的行人，第 2 幕起用王獻之的眼睛和拿筆的手。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。
- **驗證**：`verify.mjs` web 167、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：二下 10 已合併上線（PR 58），正式站程式、樣式與 29 張圖比對相同。
- **下一步**：CF 已核准合併上線。接著做三下 8 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜二下10〈醜小鴨〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG2H10` 情境探索，四幕 14 步、29 張圖，學生當小鴨身邊的旅伴。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：量表新增選用設定 `meterHideAt`（讀到某一句就收起量表），其他課沒有設定，不受影響。
- **驗證**：`verify.mjs` web 166、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：二下 7 已合併上線（PR 57），正式站程式、樣式與 34 張圖比對相同。
- **下一步**：CF 已核准合併上線。接著做三下 1 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜二下7〈色彩變變變〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG2H07` 情境探索，四幕 14 步、34 張圖，學生當妹妹。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。
- **驗證**：`verify.mjs` web 165、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：二下 3 已合併上線（PR 56），正式站程式、樣式與 26 張圖比對相同。
- **下一步**：CF 已核准合併上線。接著做二下 10 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜二下3〈紫斑蝶向北飛〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG2H03` 情境探索，四幕 14 步、24 張圖，學生當小紫斑蝶。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：描線新增選用設定 `drawPath`（虛線畫成曲線，判定不變；`operations.js` 一處），其他課沒有設定，不受影響。
- **驗證**：`verify.mjs` web 164、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **上一課**：一下 12 已合併上線（PR 55），正式站程式、樣式與 27 張圖比對相同。
- **下一步**：CF 已核准合併上線。接著做二下 7 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜一下12〈上臺說故事〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG1H12` 情境探索，四幕 14 步、27 張圖，學生當課文的「我」。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。
- **驗證**：`verify.mjs` web 163、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測，狼叫的「喔」要在 iPad 試聽。
- **上一課**：一下 7＋8 已合併上線（PR 54），正式站程式、樣式與 35 張圖比對相同。
- **下一步**：CF 已核准合併上線。接著做二下 3 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜一下7〈借筆〉＋8〈兩張卡片〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增跨課情境探索（設定檔 `115BG1H08`，第 7、8 課共用入口和進度），四幕 15 步、35 張圖，學生當小可。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。這是第一個使用 `readings` 跨課設定的遊戲。
- **驗證**：`verify.mjs` web 162、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕，另從第 7 課頁面走完一次。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做一下 12 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜四下10〈小青蛙想看海〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG4K10` 情境探索，四幕 19 步、40 張圖，學生當小青蛙。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：沒有修改。
- **驗證**：`verify.mjs` web 161、games 8、import 1 全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做一下 7 和 8 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜二下11〈蜘蛛救蛋〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG2H11` 情境探索，四幕 16 步、28 張圖，學生當小蜘蛛救寶貝蛋。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：量表新增選用設定 `meter.subjects`（每個心情屬於哪個人物，標題跟著換），其他課沒有設定，不受影響。
- **驗證**：`test-situation-spider.mjs` 通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。`verify.mjs` web 160、games 8、import 1 全部通過。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做四下 10 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜二下2〈小水滴愛上探險〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG2H02` 情境探索，四幕 15 步、25 張圖，學生帶著小水滴波波探險。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：新增選用設定 `operation.dropDark`（淺色背景上的放置框和引導線改深色加白邊），其他課沒有設定，不受影響。
- **驗證**：`verify.mjs` 三組與 `test-situation-waterdrop.mjs` 通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做二下 11 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜三下2〈還差一點〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG3H02` 情境探索，四幕 18 步、42 張圖，學生當王獻之練字。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：朗讀段落新增選用設定 `timeline[].focus`（指定那一段朗讀的鏡頭），其他課沒有設定，不受影響。
- **驗證**：`verify.mjs` 三組與 `test-situation-one-dot.mjs` 通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做二下 2 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜三下10〈飛行員和小王子〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG3H10` 情境探索，劇本課，四幕 15 步、34 張圖，點小王子聽台詞。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：新增選用設定 `operation.traceDark`（淺色畫紙上的描線改深色），其他課不受影響。
- **驗證**：`verify.mjs` 三組與 `test-situation-pilot.mjs` 通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做三下 2 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜三下11〈畫龍點睛〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG3H11` 情境探索，四幕 15 步、30 張圖。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **共用程式**：策略題後直接接操作時，鏡頭會移回該步位置（`FirstPersonPage.js`）；`meterRevealAt` 可指向量表的第一個事件句（`schema.js`）。
- **驗證**：`verify.mjs` web 156、games 8、import 1，全部通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做三下 10 的情境探索。

## 2026-12-27｜Mac｜Claude｜✅ CF 核准上線｜二下5〈笑容回來了〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG2H05` 情境探索，四幕 14 步、28 張圖，沒有改共用程式。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **驗證**：`verify.mjs` 三組與 `test-situation-smile.mjs` 通過；1366×900、820×1180、375×812 用真滑鼠走完四幕。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線；PR 46（四下 12 測試修正）一併合併。接著做三下 11 的情境探索。

## 2026-12-27｜Mac 沙盒｜Codex｜✅ CF 核准上線｜四下12〈如來佛的手掌心〉
<!-- AUTO-RESUME: none -->
- **做了什麼**：新增 `115BG4K12` 四幕16步設定與 `test-situation-palm.mjs`。64單位依序恰好覆蓋一次，全部圖片沿用現有素材。共用只新增設定啟用的回憶框、解鎖原句直書疊字與 `tapCue:'below'`，並補schema檢查。細節見 [實作紀錄](apps/mandarin/docs/first-person-IMPL-LOG.md)。
- **驗證**：verify web 154／0／0、games 8／0／0、import 1／0／0。Claude 以三種尺寸用真滑鼠走完四幕，無版面問題。
- **驗收調整**：揮棒起點、直書位置、提示避讓與結尾圖，見實作紀錄。教室 iPad 觸控與語音未測。
- **下一步**：CF 已核准合併上線。接著做二下 5 的情境探索。

## 2026-12-26｜Windows｜Codex｜✅ 三下 1～12 課圖像引導造句共用圖
<!-- AUTO-RESUME: none -->
- 三下 72 個情境沿用 9 張圖庫圖，另納入 6 張核准樣張插圖與 57 張本批 Codex OAuth 插圖。查 [三下共用索引](apps/mandarin/public/illustration-index/115BG3H.json) 的 story 欄與 scene-11～16。保留既有課文圖號，可依情境名稱及雜湊取圖。全是無字 AI 插圖，無需更動匯入資料。
- 圖庫驗證 546 張通過，validate、build、check-dist、check-assets 通過。無教室密碼略過課文檢查。146 支網站測試 137 支通過，4 支缺教室密碼，3 支 Windows 路徑重複磁碟代號，2 支 Vite 無法解析 /index.js。這次僅增加三下圖片和索引。

## 2026-12-26｜家中 Mac｜Claude Code｜狀態：✅ 情境探索四下 1〈一束鮮花〉CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：分支 `feat/situation-4B01-flower`，四幕 19 步、43 張插圖。Claude 產圖，Codex 寫設定與測試，Claude 驗收並修正。細節在 `apps/mandarin/docs/first-person-IMPL-LOG.md`。
- **共用程式**：操作引導線原本會停在上一步的目標，已修，舊課也受惠；窄螢幕動手時，「你猜」與線索提示不再蓋住任務提示。
- **密文不用重做**：線上 `readings.enc.json` 已含這一課，教室裝置不必重新輸入密碼。
- **驗收**：三尺寸用滑鼠拖放走完四幕，無錯誤、無橫捲；完工驗證 web 全過。
- **沒測**：真實語音、教室 iPad、學生試用。
- **讀音**：CF 指定「覺得」的覺同「決」，已在共用的 `src/utils/speech.js` 修正，全站適用。
- **試玩修正**：看窗外、看鏡子、聞花、賞花加上黃框與手指提示（`tapCue`），鏡子點擊處已對準。
- **下一步**：接 115BG4K12。

## 2026-12-26｜雲端｜Claude Code｜狀態：✅ 移除教材總覽首頁（CF 決定）
<!-- AUTO-RESUME: none -->
- **做了什麼**：CF 決定不要 `/Teaching-Materials/` 這個首頁，自己刪除根目錄 `index.html`（`faf73d3`）。這筆只補紀錄，沒有動其他檔案。
- **注意**：根目錄沒有 `index.html` 是刻意的，不是檔案遺失，不要加回來。
- **影響**：其他教材網址不變。數學 16 個單元、身體界線、我們為什麼要學習、身體升級任務、課前準備看板、計時器原本只有首頁連過去，現在要用完整網址開；路徑清單可查 `git show faf73d3^:index.html`。
- **驗證**：掃過公開頁面，沒有連回首頁的連結；GitHub Pages 建置與部署成功。
- **沒測**：雲端環境連不到正式站，沒有實際看到 404 畫面。

## 2026-12-26｜家中 Mac｜Claude Code｜狀態：✅ 寫作教材第 4 課「寫出心意」：115BG4K04 CF 已核准上線（`feat/writing-studio-lesson04` → main）
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 4 課新增 `#/lesson/115BG4K04/write`。學生幫小兔子或小熊的攤子寫介紹單，每一種點心是「樣子，怎麼做，希望吃的人……」，寫好一種，圖上多一位客人；再加開頭、結尾和「我最想請……」。
- **程式**：`src/utils/writingPatterns.js` 新增第四種寫法 `kind: "intro"`。第 1～3 課的行為不變。
- **核准範圍**：CF 2026-12-26 指示完成後上線，`status` 是 `approved`。要做其他課，先寫成草稿給 CF 看。
- **改內容**：正本是 `apps/mandarin/tools/writing-studio/115BG4K04.json`，改完跑 `node tools/apply_writing_studio.mjs 115BG4K04 --approve`；沒加 `--approve` 會變回草稿。
- 原圖與產圖指令在私有區 `~/mandarin-work/115BG4K/writing-studio-art/lesson04/`，檢查腳本是 `checks/walk4.mjs`、`checks/lex4.mjs`。
- **驗收**：獨立驗收高 1、中 4、低 4 項；高、中與 3 項低都已修，句子規則補了回歸測試（最重要的一項：「我的家人」不會再吃掉「我最想請」）。剩下 1 項低不改：第三種點心寫好時圖先不換，寫完結尾才出現全部客人。修正後沒有再請第二輪獨立驗收。375、768、1280 寬三種支持程度走完，無橫向捲動、主控台錯誤；`verify.mjs` 三組都通過。
- **沒做**：書寫學習單（第 1～3 課有，第 4 課沒有）。
- **沒測**：教室 iPad、真實語音、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 13 批（115BG1H01～05）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：一下第 1～5 課短課文版四小站題目與 40 張插圖。CF 2026-12-25 核准，`status` 都是 `approved`；重跑 `apply_guided_reading.mjs` 時要加 `--approve`。一到四年級下學期 48 課至此全部完成。
- **拆段**：第 2、5 課課文只有兩段，第 1 段拆成兩小段讀。`apply_guided_reading.mjs` 改成整課合起來比對句組；漏整段、順序對調都會擋下。
- **順手修**：已上線的第 11 課第 1 小段圖示原為音符，改成書本（隨本批一起核准）。
- **驗收**：獨立驗收高 1 項（「空」的注音）已改寫；其餘處理寫在 sped-os 審查表。375 與 1024 寬五課走完，無橫向捲動、破圖、主控台錯誤。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 12 批（115BG1H10～12）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：一下第 10～12 課短課文版四小站題目與 23 張插圖，做法和第 6～9 課相同。CF 2026-12-25 核准，`status` 都是 `approved`；重跑 `apply_guided_reading.mjs` 時要加 `--approve`。
- **注意**：第 10 課的「我」在最後一段才知道是小樹，前兩段的題目和圖都只說「我」；重畫時不要先畫成樹。
- **驗收**：獨立驗收高 1 項（「發抖」的說法）已改；其餘處理寫在 sped-os 審查表。375 與 1024 寬三課走完，無橫向捲動、破圖、主控台錯誤。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 11 批（115BG2H07～12）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：二下第 7～12 課四小站題目與 24 張插圖，做法和第 10 批相同。CF 2026-12-25 核准，`status` 都是 `approved`；重跑 `apply_guided_reading.mjs` 時要加 `--approve`。
- **測試規則**：`test-guided-reading-data.mjs` 改成小段只有兩句時，標準程度可以只有兩句可選（115BG2H09 最後一段）；三句以上仍要三句。
- **驗收**：獨立驗收高 1 項（「種樹」注音）已改；中、低項的處理寫在 sped-os 審查表。375 與 1024 寬六課走完，無橫向捲動、破圖、主控台錯誤。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 10 批（115BG2H01～06）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：二下第 1～6 課四小站題目與 24 張插圖，CF 2026-12-25 核准，`status` 都是 `approved`；重跑 `apply_guided_reading.mjs` 時要加 `--approve`。
- **二年級做法**：沿用三、四年級流程，加字旁注音（G1、G2 一律產生）、每個語詞都有白話說法 `plain`、選項 12 字以內。
- **共用程式**：`guidedReading.js` 的示範、表格、為什麼題都能顯示注音；`seg.together: true` 讓一行一段的書信結尾一次出現；答完「為什麼」會放出帶注音的線索段落。
- **注音**：產生後逐句看過，斷詞誤判（都會、和風、看得到）補在 `guided_zhuyin.mjs`。
- **驗收**：獨立驗收無高嚴重度，中 4 項全改、低 11 項改 10 項；375 與 1024 寬六課走完，無橫向捲動、破圖、主控台錯誤。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 9 批（115BG1H07～09）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：一下第 7～9 課的短課文版四小站題目與 21 張插圖，CF 2026-12-25 核准，`status` 都是 `approved`；重跑 `apply_guided_reading.mjs` 時要加 `--approve`。
- **共用程式**：`richZhuyin.js` 讓標點跟著前一個字，不會掉到行首；`guided_zhuyin.mjs` 補固定讀音；資料測試允許只有兩句的小段在標準程度二選一。
- **下一步**：一下其餘 8 課照同樣做法分批做，再做二下。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 寫作教材第 3 課「寫出特色」：115BG4K03 CF 已核准上線（`feat/writing-studio-lesson03` → main）
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 3 課新增 `#/lesson/115BG4K03/write`。學生幫小螞蟻或貓頭鷹寫參選的話，每一節是「我……，像……，……。」，三節加開頭結尾成一首小詩。
- **程式**：`src/utils/writingPatterns.js` 新增第三種寫法 `kind: "poem"`。沒有小東西（`gifts`）也沒有事件（`event`）；一小句排一行；「短文／篇」改成「小詩／首」。第 1、2 課的畫面和線上版逐一比對相同。
- **核准範圍**：CF 2026-12-25 核准第 3 課，`status` 是 `approved`。要做其他課，先寫成草稿給 CF 看。
- **課文界線**：示範句是改寫鵝的話，不照抄；兩隻動物課文裡都沒有。
- **改內容**：正本是 `apps/mandarin/tools/writing-studio/115BG4K03.json`，改完跑 `node tools/apply_writing_studio.mjs 115BG4K03 --approve`；沒加 `--approve` 會變回草稿。
- 原圖與產圖指令在私有區 `~/mandarin-work/115BG4K/writing-studio-art/lesson03/`，檢查腳本是 `checks/walk3.mjs`、`checks/lex3.mjs`。
- **驗收**：獨立驗收三輪，必修都已修並加進測試；最後一項（「像眼睛像燈泡」）修好後由四支測試與走查確認，沒有再請第四輪。`verify.mjs --only=web` 通過 151、失敗 0。
- **書寫學習單**：四下 1～3 課各兩個主題、共 6 份 Word（每份 6 頁），題目和圖直接讀 `tools/writing-studio/*.json`。產生器在私有區 `~/mandarin-work/115BG4K/writing-studio-art/worksheet/gen.py`，成品不進 repo。改了 JSON 的題目或站序，學習單要跟著重產；CF 改過的 Word 檔不可重產蓋掉。
- **沒測**：教室 iPad、真實語音、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站短課文版第 1 課（115BG1H06）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：一年級短課文版（資料寫 `form: "short"`）：先聽整課、選重點用圖、第 3 站排圖，題目與回饋有字旁注音。第一課是一下第 6 課，做法與內容 CF 2026-12-25 核准，`status` 是 `approved`。三、四年級的流程不變。
- **注音**：`tools/guided_zhuyin.mjs` 查簡編本產生，遇到沒選定的多音字會停下來。加新的畫面文字要補進它的 `UI` 清單，漏了 `test-guided-reading-all` 會報錯。產生後用 `apply_guided_reading.mjs <課次> --polyphones` 逐句看過。
- **注意**：後面段落的圖若會洩漏答案，不要放進前面的題目（葉子船只在第 3 段出現）。
- **規格**：sped-os `docs/specs/2026-12-25-reading-four-stations-short-design.md`。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 8 批（115BG3H10～12）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：翰林三下第 10～12 課的題目與 14 張插圖，CF 已核准，`status` 都是 `approved`。已獨立驗收並修正。三下 12 課全部完成。
- **劇本（10）**：每個人說的一段話是一個句組；開場說明旁白、名字和（）的用法。
- **注意**：小段名稱一開始就會出現在地圖上，不可洩漏結局或答案（12 不寫「夢」、11 不寫「點上眼珠」「龍飛走了」）。11 的插圖靠眼珠分辨龍，重畫時要保留。10、12 的人物是自己設計的，不仿原著或電影。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 7 批（115BG3H07～09）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：翰林三下第 7～9 課的題目與 14 張插圖，CF 已核准，`status` 都是 `approved`。已獨立驗收並修正。
- **注意**：115BG3H08 只有三小段；閃光燈的說法照《道路交通標誌標線號誌設置規則》第 207 條，還沒走的人不要進入路口，不要改成「看到閃光就加快」。
- **CF 決定**：語詞卡「菌」「腸道」「化學」的釋義維持原樣，不改。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 6 批（115BG3H04～06）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：翰林三下第 4～6 課的題目與 13 張插圖，CF 已核准，`status` 都是 `approved`。已獨立驗收並修正。
- **注意**：115BG3H04、06 只有三小段；04 是詩，各段重點刻意只取河水的顏色。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 寫作教材第 2 課「寫出不同」：115BG4K02 CF 已核准上線（`feat/writing-studio-lesson02` → main）
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 2 課新增 `#/lesson/115BG4K02/write`。兩個朋友願望一樣、做法不一樣，學生用「甲……，乙卻……」寫三句；先看這一段的圖再寫，寫好翻到下一張。兩個故事：種番茄、放風箏。
- **核准範圍**：CF 2026-12-25 核准第 2 課，`status` 是 `approved`。要做其他課，先寫成草稿給 CF 看。
- **程式**：寫法（句框、題目、提醒）抽到 `src/utils/writingPatterns.js`，`kind` 沒寫就是第 1 課那一種；五張圖的場景是 `src/components/StageScene.js`。第 1 課內容檔沒有改，題目與句子和線上版逐一比對相同；只有一處不同：寫到第 4 站離開再回來，上方站名會正確顯示「第 4 站」（線上版停在「上次寫到一半」）。
- **學生亂打字**：格子裡重打時間、角色、「他」、連接詞都會去掉；一格寫完整句會自動分成兩格；「小松鼠的……」改用「可是」。規則和例句在 `scripts/test-writing-studio.mjs`。
- **改內容**：正本是 `apps/mandarin/tools/writing-studio/115BG4K02.json`，改完跑 `node tools/apply_writing_studio.mjs 115BG4K02 --approve`；沒加 `--approve` 會變回草稿。
- 原圖與產圖指令在私有區 `~/mandarin-work/115BG4K/writing-studio-art/lesson02/`。
- **驗收**：獨立驗收三輪，必修都已修（重複字、點子順序、誤刪學生用詞）；簡編本 38,147 詞撞過去字規則。檢查腳本在私有區 `~/mandarin-work/115BG4K/writing-studio-art/checks/`（`lex.mjs`、`snap.mjs`、`walk2.mjs`、`trial.mjs`）。
- **另案**：第 1 課（已上線）自由寫時先點「動手」再點「看到」，句子會倒過來；CF 2026-12-25 決定先不修。
- **沒測**：教室 iPad、真實語音、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 5 批（115BG3H01～03）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：翰林三下第 1～3 課的題目與 14 張插圖，CF 已核准，`status` 都是 `approved`。已獨立驗收並修正。
- **程式**：地圖新增 2 個圖示（brush、note）；115BG3H03 只有三小段。
- **注意**：115BG3H03 是真人故事，插圖畫的是虛構人物，不要換成本人照片或畫像。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 4 批（115BG4K11、12）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 11、12 課的題目與 10 張插圖，CF 已核准，`status` 都是 `approved`。已獨立驗收並修正。四下 12 課全部完成。
- **程式**：地圖新增 5 個圖示（moon、bed、cloud、mountain、palm）；審查表會列出「先說結果」的順序題。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 寫作教材「寫出改變」：115BG4K01 CF 已核准上線（`feat/writing-studio-trial` → main）
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 1 課新增 `#/lesson/115BG4K01/write`。學生用課文的「看到、覺得、動手」寫三句，寫好一句畫面就變一塊，最後連成短文、做成小書，可印兩張 A4。其他課不變。
- **核准範圍**：CF 2026-12-25 只核准四下第 1 課，`status` 是 `approved`。要做其他課，先寫成草稿給 CF 看。
- **改內容**：正本是 `apps/mandarin/tools/writing-studio/115BG4K01.json`，改完跑 `node tools/apply_writing_studio.mjs 115BG4K01 --approve`；沒加 `--approve` 會變回草稿，從正式站消失。
- **個資**：學生寫的字只存在自己的 localStorage key，不進學習紀錄、不同步。
- 規劃、研究依據與限制在 sped-os 的 `docs/specs/2026-12-25-reading-to-writing-design.md`。
- **沒測**：教室 iPad、真實語音、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 3 批（115BG4K08～10）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 8～10 課的題目與 14 張插圖，CF 已核准，`status` 都是 `approved`。已獨立驗收並修正。
- **程式**：地圖格數跟著小段數走（`story-map__list--4`）；115BG4K08 只有三小段。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 2 批（115BG4K05～07）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 5～7 課的題目與 15 張插圖，CF 已核准，`status` 都是 `approved`。已獨立驗收並修正 14 項。
- **程式**：第 4 站的「說這個故事」可用 `retell.what` 換掉；115BG4K04 已改用（說明文），CF 已核准。`test-guided-reading-all.mjs` 的假課文句數改為含證據句。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 四小站第 1 批（115BG4K02～04）CF 已核准上線
<!-- AUTO-RESUME: none -->
- **做了什麼**：四下第 2～4 課的四小站題目與 15 張插圖，CF 已核准，`status` 都是 `approved`；重跑 `apply_guided_reading.mjs` 時要加 `--approve`，否則會變回草稿。CF 指示每一課都比照辦理，順序是 115B 五冊先做，再做 115A。
- **程式**：第 3 站的欄位、說明、要亮起來的地方改由資料決定（`connect.columns`、`rows[].intro`、`highlight`、`compare`），`order` 可省略，`gist_hint` 可換提示。115BG4K01 的內容不變。
- **做下一批**：寫 `tools/guided-reading/<課次>.json` → `node tools/apply_guided_reading.mjs <課次>` → `node tools/guided_reading_review.mjs <課次>…` 產生審查表。`test-guided-reading-all.mjs` 會自動把新課從頭走到尾。CF 核准後才加 `--approve`。
- 各文體做法在 sped-os 的 `docs/specs/2026-12-25-reading-four-stations-design.md` 第 13.1 節。
- **沒測**：真實課文的畫面、語音、教室 iPad、學生試用。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 讀懂課文四小站：115BG4K01 已上線（PR 15）
<!-- AUTO-RESUME: none -->
- **做了什麼**：`115BG4K01` 的「讀懂課文」改成四小站（讀之前、一小段一小段讀、連起來、說出來），含正向回饋與視覺回饋。其他 111 課不變。
- **資料**：正本是 `apps/mandarin/tools/guided-reading/115BG4K01.json`，改完跑 `node tools/apply_guided_reading.mjs 115BG4K01` 寫進課次 JSON。CF 已核准，`status` 是 `approved`；之後改內容重跑時要加 `--approve`，否則會變回草稿。
- 規格與計畫在 sped-os 的 `docs/specs/2026-12-25-reading-four-stations-design.md`、`docs/plans/2026-12-25-reading-four-stations.md`。
- **視覺改版（CF 已定案，不再改畫面）**：故事地圖改用 5 張場景插圖（`public/assets/115BG4K/lesson01/guided/`，Codex 產圖），答對才顯示；四站進度用小芽、花苞、開花表示；題目由刺蝟夥伴問。電腦、平板、手機三種尺寸都用自編課文看過。
- **獨立驗收後修正**：答錯或用提示會當場存下，離開再回來不會記成獨立答對；支持層的題目與回饋都會自動念。
- **沒測**：真實課文的畫面、語音實際聽起來的效果、教室 iPad、學生試用。
- **待 CF**：先用一台教室 iPad 走一遍，再給學生用；試用後再決定下一批課次。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 115B 五冊課文補進密文、聲音搭橋隊開放到全部 112 課（→ main）
<!-- AUTO-RESUME: none -->
- **課文**：密文由 55 課增為 112 課，課次索引裡每一課都有課文；原 55 課解密後內容不變。本次新做 37 課朗讀檔，另 20 課沿用既有檔；明碼只在 `~/mandarin-work/reading-tool-lessons/`。
- **密文重新加密過**：上線後每台載具都要重新輸入一次教室密碼（密碼沒有換）。
- **聲音搭橋隊**：`BRIDGE_LESSONS` 名單已移除，有課文就能玩；入口在課次首頁「加練挑戰」最後一格。教室 iPad 與真實麥克風仍未試玩。
- 來源：三下、六下用 115 課本 PDF，並逐字比對課本印刷注音；一下、二下用 114 課文檔（CF 2026-12-24 確認與 115 相同）；四下用康軒 115 檔案。7 項讀音 CF 說之後再改，清單在 `~/mandarin-work/115B-課文讀音待確認-20261225.md`。
- 超過 12 字的長句還沒標停頓，會整段念；標法見 `scripts/bridge-breaks.mjs`。
- 驗證：外流檢查全站 9.7%（上限 20%）；112 課 × 三種程度都能進到念讀畫面、組橋不漏字；朗讀檔稽核 122 課通過；`verify.mjs --only=web` 通過 140、失敗 0、未驗證 0。用自編句看過 1024 與 375 px，無橫向捲動。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 朗讀挑戰成績卡修正；聲音搭橋隊試玩版上線，待教室試玩（→ main）
<!-- AUTO-RESUME: none -->
- **朗讀挑戰**：念完後程式出錯，成績卡和「下一句」都不出現；已修正，測試 `scripts/test-recite-result.mjs`。
- **聲音搭橋隊**：念小段鋪橋、連整句過橋、重念最不熟的兩座。只開放 `115AG3H02`，課程首頁沒有入口，網址 `#/lesson/115AG3H02/bridge`。規格與計畫在 sped-os 的 `docs/specs/2026-12-25-voice-bridge-game-design.md`、`docs/plans/2026-12-25-voice-bridge-trial.md`。
- 入口頁同日改版：標題放進河岸場景，各站顯示開頭文字，選中的站有 ✓。1024×690 一頁看得到「開始念」。
- 超過 12 字的長句斷點用 `scripts/bridge-breaks.mjs`；清單含課文，只放 `~/mandarin-work/`。本課 2 段待 CF 標停頓，未標就整段念。
- 驗證：`verify.mjs --only=web` 通過 140、失敗 0、未驗證 0；用自編句看過 1024×690 與 375 px，無橫向捲動。**沒測**：真實麥克風、教室 iPad、解鎖後的真實課文畫面。河岸與橋板圖 CF 2026-12-25 定稿。

## 2026-12-25｜家中 Mac｜Claude Code｜狀態：✅ 情境探索支援跨課、補兩條讀音規則（→ main）
<!-- AUTO-RESUME: none -->
- 設定檔加 `readings` 就能一個遊戲讀兩課：兩課頁面都出現同一個入口、段號接續、進度共用。沒有這個欄位的舊課行為不變。寫法見 `apps/mandarin/docs/situation-explore-new-lesson.md` 最後一節，測試 `scripts/test-situation-cross-lesson.mjs`。
- 目前還沒有跨課遊戲上線；第一個會是一下7＋8，等插畫與設定檔完成後入口才會出現。
- Reading Tool 讀音規則 1.10.0（CF 2026-12-25 裁定）：「一模一樣」改 ㄇㄛˊ、「不為所動」的「為」ㄨㄟˊ。「模樣」未裁定，仍是 ㄇㄨˊ（簡編本是 ㄇㄛˊ）。
- 115B 五冊課文還沒收進密文，`check-text-leak.mjs` 只查密文裡的課次，所以**沒有查到 115B**。2026-12-25 另行比對公開資料，沒有整篇課文外流。
- 驗證：`verify.mjs` 三組共 141 項通過、失敗 0、未驗證 0；讀音三支稽核 85 課通過；跨課入口用臨時設定在 375px 看過第 7、8 課，已刪除臨時檔。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 115BG6H 六下補圖 72 張上線，三下、六下圖片全部補齊（→ main）
<!-- AUTO-RESUME: none -->
- 語詞 39、成語 6 張在 `apps/mandarin/public/assets/115BG6H/lesson01～09/` 的 `vocabulary/`、`idioms/`，短語 27 張在 `apps/mandarin/public/assets/phrases/115BG6H<課>-<英文>.webp`。Codex 產圖、逐張檢查，CF 2026-12-24 定稿；語詞與成語已登記 [115BG6H 插圖索引](apps/mandarin/public/illustration-index/115BG6H.json)，三類都已接回課次 JSON。
- 抽象詞多半畫例句情境，要和詞、解釋一起呈現；不適合單獨拿來考看圖猜詞（劉、唯、抑或、嗯、唷、號等）。
- `mark_pending_images.py --volume 115BG6H --list` 已歸零；短語 27 題的選項沒有重複或答案標錯。
- 驗證：`verify.mjs` 三組共 140 項通過、失敗 0、未驗證 0；9 課的圖都載得到，語詞、成語、短語頁 375px 無橫向捲動。沒有逐題做完，iPad 未實測。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 115BG3H 三下語詞圖 67 張上線，本冊語詞、成語、短語圖全部補齊（→ main）
<!-- AUTO-RESUME: none -->
- 新圖在 `apps/mandarin/public/assets/115BG3H/lesson01～12/vocabulary/`，各課 10、5、7、8、4、6、7、4、4、3、5、4 張。Codex 產圖、逐張檢查，CF 2026-12-24 定稿；已登記 [115BG3H 插圖索引](apps/mandarin/public/illustration-index/115BG3H.json) 與課次 JSON。
- 第 1～6 課新圖的檔號接在舊圖之後，**和語詞順序無關**，哪張圖對哪個詞一律查 JSON。
- 抽象詞多半畫例句情境，要和詞、解釋一起呈現；不適合單獨拿來考看圖猜詞（即使、既然、仍然、某些、不管、究竟等）。
- `mark_pending_images.py --volume 115BG3H --list` 已歸零。
- 驗證：`verify.mjs` 三組共 140 項通過、失敗 0、未驗證 0；12 課語詞圖都載得到，「學會語詞」第一頁 375px 無橫向捲動。沒有逐題做完，iPad 未實測。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 115BG3H 三下照樣造短語圖 36 張上線，並修正 4 題選項（→ main）
<!-- AUTO-RESUME: none -->
- 新圖在 `apps/mandarin/public/assets/phrases/115BG3H<課>-<英文>.webp`，第 1～12 課各 3 張。Codex 產圖、逐張檢查，CF 2026-12-24 定稿；已用 `mark_pending_images.py` 接回課次 JSON（短語圖不列入插圖索引）。
- 修正「哪一個比較適合這張圖片？」4 題：第 7 課第 1、2 題、第 8 課第 2 題、第 10 課第 1 題，原本兩個選項相同，其中 3 題正確答案也標錯。CF 同日核准改法。各冊同類題共 262 題都查過，只有這 4 題有錯；目前沒有自動檢查會擋這種錯。
- 本冊語詞 67 張已於同日補齊，見上一筆。
- 驗證：`verify.mjs` 三組共 140 項通過、失敗 0、未驗證 0；預覽 12 課「照樣造短語」第一題，圖都顯示、375px 無橫向捲動。第 2、3 題沒有逐題點過，iPad 未實測。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 115BG3H 三下第 7～12 課成語圖 22 張上線，本冊成語圖已齊（→ main）
<!-- AUTO-RESUME: none -->
- 新圖在 `apps/mandarin/public/assets/115BG3H/lesson07～12/idioms/`，檔名是成語本身；第 7～12 課各 2、4、5、3、3、5 張。Codex 產圖、逐張檢查，CF 2026-12-24 定稿；已登記 [115BG3H 插圖索引](apps/mandarin/public/illustration-index/115BG3H.json) 與課次 JSON。
- 本冊短語 36、語詞 67 張已於同日補齊，見前兩筆。
- 驗證：`verify.mjs` 三組共 140 項通過、失敗 0、未驗證 0；預覽 6 課「生字變成語」，成語圖都載入、375px 無橫向捲動。沒有逐題作答走完，iPad 未實測。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 115BG3H 三下第 7～12 課語詞圖 50 張上線（→ main）
<!-- AUTO-RESUME: none -->
- 新圖在 `apps/mandarin/public/assets/115BG3H/lesson07～12/vocabulary/`，各課 7、8、9、9、8、9 張；Codex 產圖、逐張檢查，CF 2026-12-24 定稿。詞與圖的對照、SHA-256 記在 [115BG3H 插圖索引](apps/mandarin/public/illustration-index/115BG3H.json)，課次 JSON 已用 `link_shared_illustrations.py` 登記。
- 學習單、Wordwall、複習卷直接用這批圖，不要再生。
- 本冊成語 22、短語 36、語詞 67 張已於同日補齊，見前三筆。
- 驗證：`verify.mjs` 三組共 140 項通過、失敗 0、未驗證 0；預覽開 6 課「學會語詞」，圖都載入、375px 無橫向捲動、主控台無錯誤。沒有逐題作答走完，iPad 未實測。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ AI 說明檔只留一份正本（PR 11，`claude/slim-ai-instructions` → main）
<!-- AUTO-RESUME: none -->
- 兩個 `CLAUDE.md` 只剩一行 `@AGENTS.md`，**規則一律改 `AGENTS.md`**。手動讀檔時看到這一行，要接著讀同資料夾的 `AGENTS.md`。
- 根目錄 `AGENTS.md` 第五節合併重複說明；CF 指示補回「新成語圖用成語本身當檔名」與「沒有 `illustration-index` 不等於缺圖」。
- `check-agent-rules`（`CLAUDE.md` 匯入、`src/` 無 `force-cache`）與共用插圖索引檢查併入 `.github/scripts/verify.mjs`，不另開 workflow。

## 2026-12-24｜家中 Mac｜Claude Code｜狀態：✅ 舊交接紀錄移到封存檔（`chore/archive-handoff`）
<!-- AUTO-RESUME: none -->
- 2026-12-09 以前的紀錄逐字移到 `HANDOFF-ARCHIVE.md`，內容與順序未改；格式範本留在本檔最後。目的是減少 AI 每次開工讀取的量。
- 舊紀錄裡仍有「待辦」「待 CF」字樣，部分可能已在後續完成。動工前先搜尋封存檔並核對現況，不要直接照做。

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
- （2026-12-24 已全部補齊，見最上方紀錄）當時仍待產圖（等 CF 說可以用 Codex 額度）：三下語詞 117、成語 22、短語 36；六下語詞 39、成語 6、短語 27。清單：`python3 tools/dabutie/mark_pending_images.py --volume <冊> --list`。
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
- 圖片（2026-12-24 已全部補齊）：CF 指示文字題先上線、圖片留位置，**等 CF 說 Codex 額度可以再產圖**。三下第 1～6 課已接 GitHub 共用圖 85 張（語詞 49、成語 36）。待補 441 張：三下語詞 123、成語 36、短語 36；六下語詞 144、成語 75、短語 27。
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

---

## 格式範本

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
