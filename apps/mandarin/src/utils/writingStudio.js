// 「寫出改變」的資料判斷、組句與存檔。不碰畫面，方便單獨測試。
//
// 個資界線和 madeSentences.js 相同：學生自由寫的字可能寫到人名，所以存在自己的
// localStorage key，不寫進 records、不同步、不離開這台載具。
import { filterByStatus } from './preview.js';
import { getStudentCode } from './deviceSettings.js';

/** 已核准（或預覽模式下的草稿）才回傳，否則回 null。 */
export function activeWritingStudio(lesson) {
  return filterByStatus(lesson?.writing_studio ? [lesson.writing_studio] : [])[0] || null;
}

export const fill = (text, gift) => String(text).replaceAll('{gift}', gift?.name || '').replaceAll('{phrase}', gift?.phrase || '');

// ── 鷹架怎麼撤 ───────────────────────────────────
// cards：點字卡組句。frame：句框留空，自己填，點子收起來。free：自己寫一整句。
export const MODES = ['cards', 'frame', 'free'];
const PLAN = { support: { from: 0, max: 1 }, standard: { from: 0, max: 2 }, challenge: { from: 1, max: 2 } };
const planOf = (levelKey) => PLAN[levelKey] || PLAN.standard;
export const startMode = (levelKey) => planOf(levelKey).from;

/** 寫完一句後，下一句給多少幫忙。剛才打開兩格以上的點子，就先停在同一層，不急著撤。 */
export function nextMode(mode, ideasOpened, levelKey) {
  if (mode > 0 && ideasOpened >= 2) return mode;
  return Math.min(mode + 1, planOf(levelKey).max);
}

// ── 組句 ──────────────────────────────────────
export const trimEnds = (text) => String(text || '').replace(/^[，。！？、；,.!?;\s]+|[，。！？、；,.!?;\s]+$/gu, '');
/** 句尾補標點：漏句號不算錯，幫他補上。 */
export const endSentence = (text) => {
  const t = String(text || '').trim().replace(/[，、；,;\s]+$/u, '').replace(/[.!?]+$/u, (m) => ({ '.': '。', '!': '！', '?': '？' }[m[0]]));
  return !t || /[。！？」]$/u.test(t) ? t : `${t}。`;
};
export const hanCount = (text) => (String(text || '').match(/[\u3400-\u9fff]/gu) || []).length;

/** 學生可能把句框的字也打進格子（「我看到書很亂」），不要變成「我看到我看到」。 */
const LEADS = { see: /^(我)?(看到|看見)/u, feel: /^(我)?覺得/u, act: /^(於是|因此)?(我(?!們))?/u };
export const cleanSlot = (part, text) => trimEnds(trimEnds(text).replace(LEADS[part], ''));

/** 學生把句子開頭也打進去時（「圖書角本來很亂」），去掉重複的部分，不要變成「圖書角本來圖書角本來」。 */
export function stripLead(lead, text) {
  const flat = lead.replace(/[，。\s]/gu, '');
  const tails = Array.from({ length: Math.max(0, flat.length - 1) }, (_, i) => flat.slice(i)); // 兩個字以上的結尾
  const repeats = [...new Set([...tails, ...lead.split(/[，。\s]+/u)])].filter((t) => t.length >= 2).sort((a, b) => b.length - a.length);
  const front = (t) => t.replace(/^[，。！？、；,.!?;\s]+/u, '');
  let rest = front(String(text || '').replace(/[，。、；,.;\s]+$/u, '')); // 學生自己打的「！」「？」要留著
  for (let hit = true; hit;) {
    const found = repeats.find((t) => rest.startsWith(t));
    hit = Boolean(found);
    if (hit) rest = front(rest.slice(found.length));
  }
  return rest;
}

export function buildSentence({ see, feel, act, link = '於是' }) {
  return `我看到${cleanSlot('see', see)}，覺得${cleanSlot('feel', feel)}，${link}${cleanSlot('act', act)}。`;
}

/** 自己寫一整句時的提醒：少了哪一件事。只是提醒，不擋。 */
const TRACES = { see: /看|見|發現|注意/u, feel: /覺得|感覺|想|好像|心/u, act: /於是|因此|所以|就|把|動手|一起/u };
export const missingParts = (text) => Object.keys(TRACES).filter((part) => !TRACES[part].test(text));

export const usedLessonWords = (text, words) => words.filter((w) => text.includes(w));

const ORDER_WORD = /^(一開始|首先|接著|然後|後來|最後)/u;
/** 學生自己已經寫了順序詞，就不再疊一個上去。 */
export const withOrder = (word, sentence) => (ORDER_WORD.test(sentence) ? sentence : `${word}，${sentence}`);

/** 兩句以上用同樣的開頭，才值得建議換一個說法。 */
export function repeatedOpening(sentences, opening = '我看到') {
  const hits = sentences.map((s, i) => (s.startsWith(opening) ? i : -1)).filter((i) => i >= 0);
  return hits.length >= 2 ? hits : [];
}
export const changeOpening = (sentence, starter, opening = '我看到') => (sentence.startsWith(opening) ? `${starter}${sentence.slice(opening.length)}` : sentence);

/** 目前寫好的部分排成三段。事件（多了一樣小東西）接在開頭後面；對比的故事是後來才送東西，接在結尾前面。 */
export function compose(place, gift, draft) {
  const middle = draft.spots.map((s, i) => (draft.order[i] ? withOrder(draft.order[i], s.text) : s.text));
  const event = gift && fill(place.event, gift);
  return [
    [draft.opening, place.stages ? '' : event],
    middle,
    [place.stages ? event : '', draft.ending, draft.heart],
  ].map((para) => para.filter(Boolean)).filter((para) => para.length);
}

// ── 存檔：依學生代碼與課次分開。draft 是寫到一半的，works 是完成的作品 ──
const KEY = 'mandarin:writing-studio:v1';
const MAX_WORKS = 12;
const slot = (lessonId) => `${getStudentCode() || ''}|${lessonId}`;
const readAll = () => {
  try { return JSON.parse(window.localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; }
};
const writeAll = (all) => {
  try { window.localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch { return false; }
};
const readOne = (lessonId) => {
  const one = readAll()[slot(lessonId)];
  return { draft: one?.draft || null, works: Array.isArray(one?.works) ? one.works : [] };
};
export const newDraft = () => ({ step: 'model', place: null, gift: null, goal: null, mode: null, spots: [], order: [], opening: '', ending: '', heart: '', title: '', pen: '', reader: '' });
export const loadDraft = (lessonId) => readOne(lessonId).draft;
export const listWorks = (lessonId) => readOne(lessonId).works;
export const saveDraft = (lessonId, draft) => writeAll({ ...readAll(), [slot(lessonId)]: { ...readOne(lessonId), draft } });
export function saveWork(lessonId, work, now = Date.now()) {
  const { works } = readOne(lessonId);
  return writeAll({ ...readAll(), [slot(lessonId)]: { draft: null, works: [{ ...work, at: now }, ...works].slice(0, MAX_WORKS) } });
}
export const clearWriting = () => writeAll({});
