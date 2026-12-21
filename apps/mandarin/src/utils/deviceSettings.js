// 這台載具的教師設定（存在 localStorage，不隨課次改變）。
//
// 潛能教室的現實：同一節課裡有不同年級、不同能力的學生，教師無法為每個人
// 另做一份教材。這裡採「同一份教材、不同鷹架厚度」——題目本身不變，
// 只調整支持的多寡。這樣同一課仍是同一份教材，好帶。
const KEY = 'mandarin:device-settings:v1';

/**
 * 三段鷹架厚度。題目內容完全相同，差別只在支持的多寡。
 *
 * - optionCount：選擇題的選項數（含正解）
 * - roundSize：每一輪最多幾題
 * - wrongLimit：答錯幾次之後直接揭曉正解。
 *     三層都設 2＝先給提示、再錯才揭曉（apps/mandarin/AGENTS.md 的設計底線）。
 *     支持層原本設 1（答錯一次就揭曉，近似零錯誤學習），但這樣最需要鷹架的
 *     學生一次修正機會都沒有（2026-10-03 審查建議）。改成第一次錯給「最強」
 *     的提示，學生自己再選一次。
 * - autoRead：題目出現時自動念一次。支持層預設開——閱讀困難的學生
 *     要先聽到題目才讀得下去，不該每題都得自己按喇叭。
 * - reciteUnit：朗讀挑戰一次念多少（CF 2026-10-02 指定的三段）：
 *     'clause'    支持層：念到逗號，或滿 20 字就斷——一口氣念得完才有成就感。
 *     'sentence'  標準層：念到句號，也就是完整的一句話。
 *     'paragraph' 挑戰層：一次一整段，練連續語流。
 * - unlockMemory：配對改成翻牌記憶遊戲。只有挑戰層開——工作記憶正是學障
 *     學生的弱項，翻牌直接打在弱點上，所以只給能力較好的學生，而且在
 *     加練區，沒有人被迫玩。
 * - prefill：造句時預先幫他填好句型的前幾個必用字，游標停在最後。
 *     支持層填 1 個。我們的造句是一個輸入框的自由書寫，在句子**中間**
 *     插字對手部控制不佳或不熟輸入法的學生很痛苦；預填開頭等於給一個
 *     「起頭」，他只要往後寫。
 * - reciteModel：朗讀前可不可以先聽範讀。支持與標準層開，挑戰層關
 *     （挑戰層要的是自己讀出來，不是跟著念）。
 */
export const SCAFFOLD_LEVELS = {
  support: {
    key: 'support',
    label: '支持',
    optionCount: 2,
    roundSize: 3,
    wrongLimit: 2,
    autoRead: true,
    reciteUnit: 'clause',
    reciteModel: true,
    unlockMemory: false,
    prefill: 1,
    flashTimed: false,
    autoStrategy: true,
    reciteZhuyin: 'auto',
    note: '選擇題 2 個選項、每輪 3 題；題目自動念出來；第一次進關卡先看「學方法」示範（可跳過）；答錯先給提示、再錯才公布答案；朗讀挑戰一次念到逗號、可先聽範讀。',
  },
  standard: {
    key: 'standard',
    label: '標準',
    optionCount: 3,
    roundSize: 5,
    wrongLimit: 2,
    autoRead: false,
    reciteUnit: 'sentence',
    reciteModel: true,
    unlockMemory: false,
    prefill: 0,
    flashTimed: false,
    autoStrategy: false,
    reciteZhuyin: 'auto',
    note: '選擇題 3 個選項、每輪 5 題；答錯先給提示、再錯才公布答案；朗讀挑戰一次一句、可先聽範讀。',
  },
  challenge: {
    key: 'challenge',
    label: '挑戰',
    optionCount: 4,
    roundSize: 5,
    wrongLimit: 2,
    autoRead: false,
    reciteUnit: 'paragraph',
    reciteModel: false,
    unlockMemory: false, // 2026-10-04：翻牌記憶遊戲會加重工作記憶負荷，不再取代核心配對（第二版審查）
    prefill: 0,
    flashTimed: false,
    autoStrategy: false,
    reciteZhuyin: 'auto',
    note: '選擇題 4 個選項、每輪 5 題；答錯先給提示、再錯才公布答案；朗讀挑戰一次一整段、不先範讀。提示、朗讀、放大等支持在每一層都可以用。',
  },
};

const DEFAULT_LEVEL = 'standard';

/**
 * 「本課先完成」按鈕要不要出現。**預設關**（CF 指定）：
 * 開著的話學生可以在任何一步中途離開，為了快點拿到星星而跳過練習。
 * 教師需要讓學生中途停下來時（下課了、要換活動）再打開。
 * 這是教師設定，不是等級的一部分——和能力無關，是課堂節奏的需要。
 */
/**
 * 最後看的冊別（年級）。教師設定頁沒有課次脈絡，但老師是從某一冊點進去的，
 * 回去時應該回到那一冊，不是整站首頁——不然每次調完設定都要重新點三層。
 */
export function getLastGrade() {
  const grade = read().lastGrade;
  return typeof grade === 'string' && grade ? grade : null;
}

export function setLastGrade(grade) {
  if (!grade) return false;
  return write({ ...read(), lastGrade: String(grade) });
}

// 最後看的冊別代碼（例如 115BG1H）：首頁改成一冊一個按鈕後，教師設定頁要回到那一冊，
// 不是同年級兩個學期混在一起的頁面。
export function getLastVolume() {
  const code = read().lastVolume;
  return typeof code === 'string' && code ? code : null;
}

export function setLastVolume(code) {
  if (!code) return false;
  return write({ ...read(), lastVolume: String(code) });
}

export const EARLY_EXIT_LABEL = '本課先完成';

/**
 * 這個返回按鈕是不是「中途離開」。活動結束時的「回課程首頁」要永遠顯示，
 * 只有中途離開的那顆受設定控制——用標籤區分，呼叫端不必各自傳旗標。
 */
export function shouldShowBackButton(label) {
  return label !== EARLY_EXIT_LABEL || getShowEarlyExit();
}

export function getShowEarlyExit() {
  return read().showEarlyExit === true;
}

export function setShowEarlyExit(on) {
  return write({ ...read(), showEarlyExit: Boolean(on) });
}

/** 關卡上方的「題組」跳轉列。預設顯示（CF 2026-10-04 要用）；教師可關。 */
export function getShowStepJump() {
  return read().showStepJump !== false;
}

export function setShowStepJump(on) {
  return write({ ...read(), showStepJump: Boolean(on) });
}

/** 字感訓練閃現題要不要 5 秒自動蓋起來。預設關（不限時）：速度不該決定字形辨識的成績。 */
export function getFlashTimed() {
  // 舊版是整台的開關；沒填代碼時沿用，有代碼就看個案設定
  return getScaffoldLevel().flashTimed === true || (!getStudentCode() && read().flashTimed === true);
}

export function setFlashTimed(on) {
  return setOverride('flashTimed', Boolean(on));
}

/**
 * 可以個別覆寫的項目。值為 null 代表「跟隨等級」——這個哨兵值是刻意的：
 * 教師手動調過的項目，之後切換等級**不會**被蓋掉；要恢復成跟著等級走，
 * 必須明確按「跟隨等級」。沒有這個區分的話，教師每次換等級都要重調一次。
 */
export const OVERRIDABLE = ['optionCount', 'roundSize', 'autoRead', 'prefill', 'reciteUnit', 'reciteModel', 'flashTimed', 'autoStrategy', 'reciteZhuyin'];

/**
 * 能力分組底下的細項（CF 2026-10-04）：老師只要選一次組別，細項跟著組別走；
 * 全部細項都列出來，個案有需要時才單獨改某一項。
 */
export const DETAIL_SPECS = [
  { name: 'optionCount', label: '選擇題選項數', choices: [[2, '2 個'], [3, '3 個'], [4, '4 個']] },
  { name: 'roundSize', label: '每輪題數', choices: [[3, '3 題'], [5, '5 題'], [8, '8 題']] },
  { name: 'autoRead', label: '題目自動念出來', choices: [[true, '開'], [false, '關']] },
  { name: 'prefill', label: '造句先填好開頭的關聯詞', choices: [[1, '開'], [0, '關']] },
  { name: 'reciteUnit', label: '朗讀挑戰一次念多少', choices: [['clause', '到逗號'], ['sentence', '一句'], ['paragraph', '一段']] },
  { name: 'reciteModel', label: '朗讀前可先聽範讀', choices: [[true, '可以'], [false, '不先範讀']] },
  { name: 'flashTimed', label: '字感閃現限時 5 秒', choices: [[false, '不限時'], [true, '限時']] },
  { name: 'reciteZhuyin', label: '朗讀挑戰顯示注音', choices: [['auto', '依年級（一二年級開；三年級以上支持組開、標準挑戰關）'], [true, '開'], [false, '關']] },
  { name: 'autoStrategy', label: '第一次進關卡自動示範「學方法」', choices: [[true, '開（可跳過）'], [false, '關（自己點）']] },
];

/** 目前這個個案（學生代碼）的設定；沒填代碼回 null。 */
function profileOf(settings) {
  const code = settings.studentCode || '';
  return code ? ((settings.profiles || {})[code] || {}) : null;
}

function writeProfile(settings, patch) {
  const code = settings.studentCode || '';
  const profiles = { ...(settings.profiles || {}) };
  profiles[code] = { ...(profiles[code] || {}), ...patch };
  return write({ ...settings, profiles });
}

function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function write(next) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

/**
 * 目前的鷹架層級 key；讀不到或值不合法時回到標準。
 *
 * 等級依「年級」各自記（CF 2026-10-03：同一台平板會給不同年級用）。
 * 原本整台平板一個等級，六年級調成挑戰層，二年級用同一台也變挑戰層。
 * 年級取自最後進入的課次（main.js 每次載入課次都會更新）。
 * 某個年級沒設定過，就用整台的預設——也就是升級前的舊設定，舊資料不會失效。
 */
export function getScaffoldLevelKey() {
  const settings = read();
  // 有學生代碼：用這個個案的能力分組（CF 2026-10-04：老師為每個個案設定一次）
  const profile = profileOf(settings);
  if (profile && SCAFFOLD_LEVELS[profile.level]) return profile.level;
  const grade = settings.lastGrade;
  const byGrade = grade && settings.gradeLevels ? settings.gradeLevels[grade] : null;
  if (SCAFFOLD_LEVELS[byGrade]) return byGrade;
  return SCAFFOLD_LEVELS[settings.scaffoldLevel] ? settings.scaffoldLevel : DEFAULT_LEVEL;
}

/** 這個年級有沒有自己的等級設定（沒有就是跟著整台預設）。 */
export function hasGradeLevel(grade = read().lastGrade) {
  const levels = read().gradeLevels || {};
  return Boolean(grade && SCAFFOLD_LEVELS[levels[grade]]);
}

/**
 * 目前生效的設定＝等級預設 ⊕ 教師的個別覆寫。
 * @returns {{key:string,label:string,optionCount:number,roundSize:number,
 *            wrongLimit:number,autoRead:boolean,note:string}}
 */
export function getScaffoldLevel() {
  const base = SCAFFOLD_LEVELS[getScaffoldLevelKey()];
  const settings = read();
  const profile = profileOf(settings);
  const overrides = profile ? (profile.overrides || {}) : (settings.overrides || {});
  const merged = { ...base };
  for (const name of OVERRIDABLE) {
    if (overrides[name] !== null && overrides[name] !== undefined) merged[name] = overrides[name];
  }
  return merged;
}

/** @returns {boolean} 是否成功寫入（localStorage 不可用時回 false，但不丟例外）。 */
/**
 * 設定等級。有年級脈絡時只改這個年級；沒有（從首頁直接進設定）就改整台預設。
 * @param {string} levelKey
 * @param {string|null} [grade] 預設為目前年級
 */
export function setScaffoldLevel(levelKey, grade = read().lastGrade) {
  if (!SCAFFOLD_LEVELS[levelKey]) return false;
  const settings = read();
  if (profileOf(settings)) return writeProfile(settings, { level: levelKey });
  if (!grade) return write({ ...settings, scaffoldLevel: levelKey });
  return write({ ...settings, gradeLevels: { ...(settings.gradeLevels || {}), [grade]: levelKey } });
}

/**
 * 這個項目現在是跟著等級，還是教師手調過的。
 * @returns {null|boolean} null＝跟隨等級
 */
export function getOverride(name) {
  if (!OVERRIDABLE.includes(name)) return null;
  const settings = read();
  const profile = profileOf(settings);
  const value = ((profile ? profile.overrides : settings.overrides) || {})[name];
  return value === undefined ? null : value;
}

/**
 * 設定個別覆寫。傳 null 代表恢復「跟隨等級」。
 */
export function setOverride(name, value) {
  if (!OVERRIDABLE.includes(name)) return false;
  // 只收清單裡列出的值（例如選項數只能 2／3／4），其他一律拒絕
  const spec = DETAIL_SPECS.find((d) => d.name === name);
  if (value !== null && spec && !spec.choices.some(([v]) => v === value)) return false;
  const state = read();
  const profile = profileOf(state);
  const overrides = { ...((profile ? profile.overrides : state.overrides) || {}) };
  if (value === null) delete overrides[name];
  else overrides[name] = value;
  return profile ? writeProfile(state, { overrides }) : write({ ...state, overrides });
}

/**
 * 課文點讀／朗讀的字級。學生的視力、閱讀距離、投影與否差很多，
 * 讓現場可以直接調，不必改程式。數值是 --font-size 的倍率。
 */
// 2026-10-05：改成三級「標準｜大字｜特大」，基準字級也一起放大（見 components.css .lesson-text）。
// 原本四級 0.85／1／1.25／1.5，預設「中」在手機只有 26px，相鄰兩級差 15～25%，現場看不太出差別。
// 舊設定對應：small／medium → 標準，large → 大字，xlarge → 特大。
export const READER_FONT_SCALES = [
  { key: 'medium', label: '標準', scale: 1 },
  { key: 'large', label: '大字', scale: 1.25 },
  { key: 'xlarge', label: '特大', scale: 1.5 },
];

export function getReaderFontKey() {
  const key = read().readerFont === 'small' ? 'medium' : read().readerFont;
  return READER_FONT_SCALES.some((f) => f.key === key) ? key : 'medium';
}

export function getReaderFontScale() {
  return (READER_FONT_SCALES.find((f) => f.key === getReaderFontKey()) || READER_FONT_SCALES[0]).scale;
}

export function setReaderFont(key) {
  if (!READER_FONT_SCALES.some((f) => f.key === key)) return false;
  return write({ ...read(), readerFont: key });
}

/**
 * Google 試算表同步網址（Apps Script 網頁應用程式）。
 * 存在這台載具，不進 repo——網址等同於寫入權限，不可以進版本控制。
 */
export function getSheetUrl() {
  return read().sheetUrl || '';
}

export function setSheetUrl(url) {
  const value = String(url || '').trim();
  // 只接受 Apps Script 的網址，避免誤填成別的地方而把成績送錯對象。
  if (value && !/^https:\/\/script\.google(usercontent)?\.com\//.test(value)) return false;
  return write({ ...read(), sheetUrl: value });
}

/** 這台載具的標記（例如「三年級 3 號機」），只作為成績紀錄的標頭，不含學生姓名。 */
export function getDeviceLabel() {
  return read().deviceLabel || '';
}

export function setDeviceLabel(label) {
  return write({ ...read(), deviceLabel: String(label || '').slice(0, 30) });
}

/**
 * 目前使用這台載具的學生代碼（CF 2026-10-03：作答紀錄先記學生代碼即可）。
 * 只收英數與連字號、最多 8 碼（例如 S03、3A-07）——刻意擋掉中文，
 * 避免有人順手填成學生姓名。代碼和姓名的對照表由老師另外保管，不進網站。
 */
export const STUDENT_CODE_PATTERN = /^[A-Za-z0-9-]{1,8}$/;

export function getStudentCode() {
  return read().studentCode || '';
}

export function setStudentCode(code) {
  const value = String(code || '').trim().toUpperCase();
  if (value && !STUDENT_CODE_PATTERN.test(value)) return false;
  return write({ ...read(), studentCode: value });
}

/** 這位學生代碼看過哪些關卡的「學方法」（看過就不再自動出現，可按「再看一次方法」）。 */
export function strategySeen(moduleKey) {
  const s = read();
  return Boolean(((s.strategySeen || {})[s.studentCode || ''] || {})[moduleKey]);
}

export function markStrategySeen(moduleKey) {
  const s = read();
  const all = { ...(s.strategySeen || {}) };
  const who = s.studentCode || '';
  all[who] = { ...(all[who] || {}), [moduleKey]: true };
  return write({ ...s, strategySeen: all });
}

/**
 * 朗讀挑戰要不要顯示注音（CF 2026-10-04）：學生端不能切換，由教師頁細項決定。
 * 預設 auto：一、二年級開；三年級以上支持組開，標準、挑戰組關。
 */
export function reciteZhuyinOn(grade) {
  const level = getScaffoldLevel();
  if (level.reciteZhuyin === true || level.reciteZhuyin === false) return level.reciteZhuyin;
  return Number(grade) <= 2 || getScaffoldLevelKey() === 'support';
}

// 「繼續學習」（2026-10-04 UX 優化 P0）：記最後進入的課，依「年級＋學生代碼」分開。
// 同一台平板給不同年級共用（CF 2026-10-04）：只在該年級的頁面顯示該年級的課，
// 首頁（跨年級）不顯示，避免六年級學生被帶到二年級的課。只存課次代碼與顯示名稱。
const LAST_KEY = 'mandarin.lastLessonByGrade';
const lastSlot = (grade) => `${grade}|${getStudentCode() || ''}`;
export function setLastLesson(lessonId, label, grade) {
  try {
    const all = JSON.parse(localStorage.getItem(LAST_KEY) || '{}');
    all[lastSlot(grade)] = { lessonId, label };
    localStorage.setItem(LAST_KEY, JSON.stringify(all));
  } catch { /* 無痕模式 */ }
}
export function getLastLesson(grade) {
  try { return JSON.parse(localStorage.getItem(LAST_KEY) || '{}')[lastSlot(grade)] || null; } catch { return null; }
}
