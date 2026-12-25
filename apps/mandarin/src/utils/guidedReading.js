// 四小站的資料判斷與進度。不碰畫面，方便單獨測試。
import { filterByStatus } from './preview.js';
import { getStudentCode } from './deviceSettings.js';
import { splitSentences } from './readingUnits.js';

/** 已核准（或預覽模式下的草稿）才回傳，否則回 null，讓課次走原本的流程。 */
export function activeGuidedReading(lesson) {
  return filterByStatus(lesson?.guided_reading ? [lesson.guided_reading] : [])[0] || null;
}

/** 解密後的課文 → Map<課本段號, 句子[]>。段號從 1 起，和 tools/reading_evidence.mjs 一致。 */
export function sentencesByPara(reading) {
  const out = new Map();
  for (const s of splitSentences(reading?.paras)) {
    const no = s.paraIndex + 1;
    if (!out.has(no)) out.set(no, []);
    out.get(no).push(s);
  }
  return out;
}

/** 這個支持程度可以點哪幾組句子。挑戰層整小段都能點。 */
export function clueCandidates(clue, groupCount, levelKey) {
  if (levelKey === 'support') return [...clue.support];
  if (levelKey === 'standard') return [...clue.standard];
  return Array.from({ length: groupCount }, (_, i) => i);
}

/** 選項照資料順序保留：正解（第一個）一定在，干擾項由最有教學意義的先留。 */
export function levelOptions(options, count) {
  return options.slice(0, Math.max(2, Math.min(count, options.length)));
}

/**
 * 一題的作答狀態：第一次錯給提示，第二次錯揭曉。
 * saved 是上次離開時的狀態，onChange 在答錯或用提示時立刻通知：
 * 不當場存下來的話，學生離開再回來，答錯的題目會變成「獨立答對」。
 */
export function createAttempt(limit = 2, saved = null, onChange = () => {}) {
  let wrong = saved?.wrong || 0;
  let helped = Boolean(saved?.helped);
  let revealed = wrong >= limit;
  return {
    help() { helped = true; onChange({ wrong, helped }); },
    helped() { return helped; },
    miss() {
      wrong += 1;
      if (wrong >= limit) revealed = true;
      onChange({ wrong, helped });
      return revealed ? 'reveal' : 'hint';
    },
    result() {
      if (revealed) return 'revealed';
      return wrong || helped ? 'hinted' : 'independent';
    },
  };
}

/** 結果 → recordOutcome 的欄位。 */
export function toOutcome(result) {
  return { firstTry: result === 'independent', revealed: result === 'revealed' };
}

/** 答對後的話：先說做了什麼有用的事，再說找到了什麼。不稱讚聰明，也不比較。 */
export function praiseFor(result, praise, usedHint = false) {
  if (result === 'independent') return praise;
  if (result === 'revealed') return '這題我們一起看過線索了。下一題再試試看。';
  return usedHint ? `你看了提示，再想一次。${praise}` : `你沒有放棄，又想了一次。${praise}`;
}

/** 一站做完的整理：只說事實，看答案的題目也說成「一起看」。 */
export function stationSummary(results) {
  const n = (kind) => results.filter((r) => r === kind).length;
  const parts = [];
  if (n('independent')) parts.push(`自己找到 ${n('independent')} 個`);
  if (n('hinted')) parts.push(`再想一次找到 ${n('hinted')} 個`);
  if (n('revealed')) parts.push(`一起看了 ${n('revealed')} 個`);
  return parts.length ? `${parts.join('，')}。` : '這一站完成了。';
}

// ── 進度：依學生代碼與課次分開，只存題號與結果，不存課文 ──
const KEY = 'mandarin:guided-reading';
const slot = (lessonId) => `${getStudentCode() || ''}|${lessonId}`;
const readAll = () => {
  try { return JSON.parse(window.localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; }
};
const writeAll = (all) => {
  try { window.localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch { return false; }
};

export function newProgress() {
  return { v: 1, station: 0, segment: 0, predict: null, outcomes: [], pending: {} };
}
export function loadGuidedProgress(lessonId) {
  const p = readAll()[slot(lessonId)];
  return p && p.v === 1 && Array.isArray(p.outcomes) ? p : null;
}
export function saveGuidedProgress(lessonId, progress) {
  return writeAll({ ...readAll(), [slot(lessonId)]: progress });
}
export function clearGuidedProgress(lessonId) {
  const all = readAll();
  delete all[slot(lessonId)];
  return writeAll(all);
}
