// 星星計分用的「本次大項作答」暫存區。
// 設計：mandarin-lesson-site 是單人、單分頁、單一 JS 執行環境的靜態網站，
// 沒有伺服器與多分頁並發問題，所以用 module-level 單例累加即可，不需要
// 透過 props 一路傳遞給每個活動檔案（characters.js／vocabulary.js…）。
// ModulePage 在建立一個大項活動之前呼叫 startScoreSession()，活動內任何一輪
// ChoiceQuiz／DragToSlot／MatchingGame 在「每一題（或每個配對回合）被判定」
// 時呼叫 recordOutcome()；活動全部完成、使用者按下「回課程首頁」時，
// ModulePage 呼叫 endScoreSession() 取得整個大項的彙總數據來換算星星。

import { recordSkill } from './records.js';

let session = null;
let defaultSkill = null;
let transferMode = false;

/** 學完方法之後的作答都算遷移題（換新材料用剛學的方法）。 */
export function setTransferMode(on) {
  transferMode = Boolean(on);
}

/** @param {string} [skill] 這個大項題目預設的技能標籤（題目自己有 skill 時以題目為準） */
export function startScoreSession(skill = null) {
  defaultSkill = skill;
  transferMode = false;
  session = { total: 0, firstTryCount: 0, hintedCount: 0, revealedCount: 0 };
}

/**
 * @param {{firstTry: boolean, revealed: boolean}} outcome
 *   firstTry：這一題／這一回合第一次作答就答對，未看提示、未被揭曉正解。
 *   revealed：這一題／這一回合用盡重試次數，最後是被系統揭曉正解（不是自己答對）。
 */
export function recordOutcome({ firstTry, revealed, skill = null, transfer = false }) {
  // 技能紀錄：依技能（而不是依關卡）累積，遷移題（換新材料）另外計
  const tag = skill || defaultSkill;
  if (tag) recordSkill(tag, { firstTry, revealed, transfer: transfer || transferMode });
  if (!session) return; // 沒有 startScoreSession 時（例如舊測試直接建元件）安靜忽略，不影響操作
  session.total += 1;
  if (firstTry) session.firstTryCount += 1;
  if (revealed) session.revealedCount += 1;
  // 有幫助才答對（看過提示或答錯後重選）：和「獨立答對」「揭曉答案」分開記，
  // 教師才看得出學生是靠鷹架完成，還是被直接告知（2026-10-03 審查建議）。
  if (!firstTry && !revealed) session.hintedCount += 1;
}

/**
 * 接著上次的進度做：把上次的結果加回本次彙總，星星才會算到整關。
 * 技能紀錄上次已經寫過，這裡不可以再寫一次。
 */
export function restoreOutcomes(outcomes) {
  if (!session) return;
  for (const { firstTry, revealed } of outcomes) {
    session.total += 1;
    if (firstTry) session.firstTryCount += 1;
    if (revealed) session.revealedCount += 1;
    if (!firstTry && !revealed) session.hintedCount += 1;
  }
}

/** 結束本次作答並回傳彙總，之後 session 歸零，避免下一個大項誤繼承。 */
export function endScoreSession() {
  const result = session || { total: 0, firstTryCount: 0, hintedCount: 0, revealedCount: 0 };
  session = null;
  return result;
}
