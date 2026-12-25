// 聲音搭橋隊：把課文小段組成橋板、橋、站。純函式，不碰畫面。
// 規格：sped-os docs/specs/2026-12-25-voice-bridge-game-design.md 第 5 節。
const HAN = /\p{Script=Han}/u;
const SENTENCE_END = /[。？！][」』）]*$/u;
const SHORT_PLANK = 3;
const MERGED_PLANK_MAX = 12;
const PLANKS_PER_BRIDGE = 4;
const LONG_BRIDGE_CAP = 60;
const LONG_BRIDGE_SENTENCES = 3;

export const hanCount = (text) => [...String(text || '')].filter((c) => HAN.test(c)).length;
export const bridgeCap = (grade) => (grade <= 2 ? 14 : grade <= 4 ? 24 : 30);

function join(list) {
  return {
    paraIndex: list[0].paraIndex,
    text: list.map((p) => p.text).join(''),
    say: list.map((p) => p.say).join(''),
    tokens: list.flatMap((p) => p.tokens),
  };
}

const sameParagraph = (a, b) => Boolean(a && b && a.paraIndex === b.paraIndex);

/** 沒有國字的小段併進同一自然段的前一段；前面沒有就併進後一段。 */
function dropEmpty(pieces) {
  const out = [];
  let lead = null;
  for (const piece of pieces) {
    if (!hanCount(piece.text)) {
      if (sameParagraph(out.at(-1), piece)) out[out.length - 1] = join([out.at(-1), piece]);
      else lead = lead ? join([lead, piece]) : piece;
      continue;
    }
    out.push(sameParagraph(lead, piece) ? join([lead, piece]) : piece);
    lead = null;
  }
  return out;
}

/** 在字序 at 切開一個小段；詞、注音、朗讀用字一起切。 */
export function splitPiece(piece, at) {
  const left = [];
  const right = [];
  let pos = 0;
  for (const [text, zhuyin, say] of piece.tokens) {
    const chars = [...text];
    const zs = zhuyin ? zhuyin.split(' ') : [];
    const says = say === null || say === undefined ? null : [...say];
    const cut = Math.max(0, Math.min(chars.length, at - pos));
    const part = (from, to) => [
      chars.slice(from, to).join(''),
      zs.slice(from, to).join(' '),
      says ? says.slice(from, to).join('') : null,
    ];
    if (cut > 0) left.push(part(0, cut));
    if (cut < chars.length) right.push(part(cut, chars.length));
    pos += chars.length;
  }
  const make = (tokens) => ({
    paraIndex: piece.paraIndex,
    text: tokens.map((t) => t[0]).join(''),
    say: tokens.map((t) => t[2] ?? t[0]).join(''),
    tokens,
  });
  return [make(left), make(right)];
}

/**
 * 套用教師確認過的斷點。雜湊不符就保留原句，不猜。
 * @param {Array} pieces splitSentences() 的結果
 * @param {Array<{i:number, sha:string, at:number[]}>} entries
 * @param {(text:string)=>Promise<string>} sha256
 */
export async function applyBreaks(pieces, entries, sha256) {
  const byIndex = new Map((entries || []).map((e) => [e.i, e]));
  const out = [];
  for (let i = 0; i < pieces.length; i += 1) {
    const entry = byIndex.get(i);
    const length = [...pieces[i].text].length;
    const valid = entry
      && Array.isArray(entry.at)
      && entry.at.every((n, k) => Number.isInteger(n) && n > (k ? entry.at[k - 1] : 0) && n < length)
      && (await sha256(pieces[i].text)) === entry.sha;
    if (!valid) { out.push(pieces[i]); continue; }
    let rest = pieces[i];
    let used = 0;
    for (const at of entry.at) {
      const [head, tail] = splitPiece(rest, at - used);
      out.push(head);
      rest = tail;
      used = at;
    }
    out.push(rest);
  }
  return out;
}

function toSentences(pieces) {
  const out = [];
  let open = null;
  for (const piece of pieces) {
    if (!open || !sameParagraph(open[0], piece)) { open = []; out.push(open); }
    open.push(piece);
    if (SENTENCE_END.test(piece.text)) open = null;
  }
  return out;
}

/** 3 字以下的小段併給同句鄰居；先併後面，沒有後面才併前面。 */
function mergeShort(planks) {
  const out = [...planks];
  let i = 0;
  while (i < out.length) {
    if (hanCount(out[i].text) <= SHORT_PLANK && out.length > 1) {
      const j = i + 1 < out.length ? i + 1 : i - 1;
      if (hanCount(out[i].text) + hanCount(out[j].text) <= MERGED_PLANK_MAX) {
        const at = Math.min(i, j);
        out.splice(at, 2, join([out[at], out[at + 1]]));
        i = at;
        continue;
      }
    }
    i += 1;
  }
  return out;
}

/** 依上限把一串小段裝成幾份；單一小段超過上限時自成一份。 */
function pack(list, cap, maxItems) {
  const out = [];
  let current = [];
  for (const item of list) {
    const size = current.reduce((n, p) => n + hanCount(p.text), 0) + hanCount(item.text);
    if (current.length && (size > cap || current.length >= maxItems)) { out.push(current); current = []; }
    current.push(item);
  }
  if (current.length) out.push(current);
  return out;
}

const toBridge = (planks) => ({ ...join(planks), planks });

/** 支持、標準程度：一句一座橋，短句合併。 */
export function buildBridges(pieces, grade) {
  const cap = bridgeCap(grade);
  const raw = toSentences(dropEmpty(pieces)).flatMap((s) => pack(mergeShort(s), cap, PLANKS_PER_BRIDGE));
  const out = [];
  for (const planks of raw) {
    const last = out.at(-1);
    const size = last ? hanCount(join([...last, ...planks]).text) : 0;
    if (last && sameParagraph(last[0], planks[0])
      && (last.length === 1 || planks.length === 1)
      && last.length + planks.length <= 3 && size <= cap) last.push(...planks);
    else out.push([...planks]);
  }
  return out.map(toBridge);
}

/** 挑戰程度：同一段連續 2～3 句，60 字以內，一句一塊板。 */
export function buildLongBridges(pieces) {
  const sentences = toSentences(dropEmpty(pieces))
    .flatMap((s) => pack(s, LONG_BRIDGE_CAP, Infinity).map(join));
  const out = [];
  let group = [];
  const flush = () => { out.push(...pack(group, LONG_BRIDGE_CAP, LONG_BRIDGE_SENTENCES)); group = []; };
  for (const sentence of sentences) {
    if (group.length && !sameParagraph(group[0], sentence)) flush();
    group.push(sentence);
  }
  if (group.length) flush();
  return out.map(toBridge);
}

/** 依課文順序平均分站，每站不超過 max 座。 */
export function buildStations(bridges, max) {
  const count = Math.ceil(bridges.length / max);
  const out = [];
  let from = 0;
  for (let i = 0; i < count; i += 1) {
    const size = Math.ceil((bridges.length - from) / (count - i));
    out.push(bridges.slice(from, from + size));
    from += size;
  }
  return out;
}

/** 成果頁的句數：依句末標點算；沒有標點的詩至少算 1 句。 */
export function countSentences(bridges) {
  const marks = bridges.map((b) => b.text).join('').match(/[。？！]+/gu);
  return bridges.length ? Math.max(1, marks ? marks.length : 0) : 0;
}
