/**
 * 短課文版的題目、選項、回饋注音。讀音只取自教育部《國語辭典簡編本》離線詞庫與本課已核准的語詞注音：
 *   1. 最長詞優先比對；2. 只有一個讀音的字直接用；
 *   3. 其他多音字查 READINGS（虛詞）或設計檔的 zhuyin_readings，而且一定要是簡編本列出的讀音；4. 都沒有就報錯，不猜。
 * 「一」「不」依課文樂園慣例標變調。斷詞可能把跨詞的字誤認成一個詞，審查表要列出多音字逐一看過。
 */
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { PIECE, pieceKey } from '../src/utils/richZhuyin.js';
import { splitSyllables } from '../src/utils/zhuyin.js';

const DIR = path.join(homedir(), 'mandarin-work/moe-dict');
const load = (name) => JSON.parse(readFileSync(path.join(DIR, name), 'utf8'));
// 單獨出現的多音虛詞、動詞在這套題目裡的用法；其他用法要寫進設計檔的 zhuyin_readings
const READINGS = { 的: '˙ㄉㄜ', 了: '˙ㄌㄜ', 著: '˙ㄓㄜ', 過: 'ㄍㄨㄛˋ', 還: 'ㄏㄞˊ', 要: 'ㄧㄠˋ', 會: 'ㄏㄨㄟˋ', 看: 'ㄎㄢˋ', 說: 'ㄕㄨㄛ', 把: 'ㄅㄚˇ', 和: 'ㄏㄢˋ', 都: 'ㄉㄡ', 好: 'ㄏㄠˇ', 不: 'ㄅㄨˋ',
  讀: 'ㄉㄨˊ', 排: 'ㄆㄞˊ', 上: 'ㄕㄤˋ', 個: 'ㄍㄜˋ', 有: 'ㄧㄡˇ', 聽: 'ㄊㄧㄥ', 給: 'ㄍㄟˇ', 句: 'ㄐㄩˋ', 哪: 'ㄋㄚˇ', 那: 'ㄋㄚˋ', 放: 'ㄈㄤˋ', 更: 'ㄍㄥˋ', 嗎: '˙ㄇㄚ', 吃: 'ㄔ', 只: 'ㄓˇ', 沒: 'ㄇㄟˊ', 風: 'ㄈㄥ', 請: 'ㄑㄧㄥˇ',
  大: 'ㄉㄚˋ', 可: 'ㄎㄜˇ', 從: 'ㄘㄨㄥˊ', 分: 'ㄈㄣ', 跑: 'ㄆㄠˇ', 家: 'ㄐㄧㄚ', 弄: 'ㄋㄨㄥˋ', 當: 'ㄉㄤ', 比: 'ㄅㄧˇ', 得到: 'ㄉㄜˊ ㄉㄠˋ',
  難: 'ㄋㄢˊ', 種: 'ㄓㄨㄥˇ', 種種子: 'ㄓㄨㄥˇ ㄓㄨㄥˇ ㄗˇ', 車: 'ㄔㄜ', 車子: 'ㄔㄜ ˙ㄗ', 開車子: 'ㄎㄞ ㄔㄜ ˙ㄗ', 都會: 'ㄉㄡ ㄏㄨㄟˋ', 看得到: 'ㄎㄢˋ ˙ㄉㄜ ㄉㄠˋ', 和風: 'ㄏㄢˋ ㄈㄥ', 中: 'ㄓㄨㄥ', 身: 'ㄕㄣ', 得: '˙ㄉㄜ', 滑: 'ㄏㄨㄚˊ', 頭: 'ㄊㄡˊ', 累: 'ㄌㄟˋ', 大家: 'ㄉㄚˋ ㄐㄧㄚ', 遠: 'ㄩㄢˇ', 少: 'ㄕㄠˇ', 落: 'ㄌㄨㄛˋ', 轉: 'ㄓㄨㄢˋ',
  被: 'ㄅㄟˋ', 圈: 'ㄑㄩㄢ', 空: 'ㄎㄨㄥ', 泡泡: 'ㄆㄠˋ ㄆㄠˋ', 呢: '˙ㄋㄜ', 雨: 'ㄩˇ', 睡覺: 'ㄕㄨㄟˋ ㄐㄧㄠˋ', 們: '˙ㄇㄣ', 不好: 'ㄅㄨˋ ㄏㄠˇ', 溜: 'ㄌㄧㄡ', 些: 'ㄒㄧㄝ', 蓋: 'ㄍㄞˋ', 喝: 'ㄏㄜ', 洗: 'ㄒㄧˇ', 幾: 'ㄐㄧˇ', 那裡: 'ㄋㄚˋ ㄌㄧˇ', 作: 'ㄗㄨㄛˋ', 肚子: 'ㄉㄨˋ ˙ㄗ', 好事: 'ㄏㄠˇ ㄕˋ', 語: 'ㄩˇ', 好玩: 'ㄏㄠˇ ㄨㄢˊ', 意思: 'ㄧˋ ˙ㄙ',
  // 下面幾個是斷詞會切錯的地方：手把、和好、了事、背（ㄅㄟ）上
  和好朋友: 'ㄏㄢˋ ㄏㄠˇ ㄆㄥˊ ㄧㄡˇ', 錯了事: 'ㄘㄨㄛˋ ˙ㄌㄜ ㄕˋ', 背上: 'ㄅㄟˋ ㄕㄤˋ',
  東西: 'ㄉㄨㄥ ˙ㄒㄧ', 完了: 'ㄨㄢˊ ˙ㄌㄜ', 看看: 'ㄎㄢˋ ˙ㄎㄢ', 看著: 'ㄎㄢˋ ˙ㄓㄜ' }; // 看著：不寫的話，「看著地圖」會被斷成「著地」

// 畫面固定文字（src/activities/guidedReading.js、元件與 guidedReading 工具函式）。漏列時 test-guided-reading-all 會報錯
const UI = ['猜一猜', '讀一讀', '排一排', '說一說', '第 1 站', '四站都走完了', '上次做到一半', '先認識一個語詞', '下一個語詞', '開始讀', '記下來了', '你有自己的想法了', '帶著它往下讀', '看看課文怎麼說',
  '先把整課聽一遍', '念給我聽', '我聽完了', '我讀完了', '再往下讀', '或是聽一聽', '看語詞', '打開課本', '讀第 1 段', '讀第 1', '1 段', '先把整課讀一遍', '在課本上找出線索', '指給老師或同學看', '我找到了', '線索畫出來了', '點一下它', '看提示', '提示', '找到了', '再看一次', '一起看',
  '在課文裡點出線索', '點一個有虛線框的句子', '這句說的是別的事', '線索在畫起來的這一句', '我們繼續', '選一張圖', '哪一張圖', '說的是這一段', '先劃掉一個', '再讀一次這一段', '看看課文裡畫起來的句子', '放進地圖', '放進地圖了', '還有 1 小段', '放好了', '地圖完成了', '整張地圖都是你拼出來的',
  '線索和重點', '你自己找到 1 個', '自己找到 1 個', '你再想一次找到 1 個', '再想一次找到 1 個', '你一起看了 1 個', '一起看了 1 個', '讀下一小段', '先休息', '下次接著做', '你猜的是', '你原本還不確定', '答案是亮起來的這一張', '答案是', '再想一想', '繼續', '這題我們一起看過線索了', '下一題再試試看', '你看了提示', '再想一次', '你沒有放棄', '又想了一次',
  '下一張是亮起來的這一張', '這張是後來的事', '先找更早的那一張', '放對了', '再找下一張', '先不看地圖', '看著地圖', '用自己的話說這個故事', '打開地圖', '說完了', '點一點你說到的地方', '說說我的想法', '你選', '說說看', '我說完了', '讀完了', '你讀完整課', '還用自己的話說了出來', '完成', '要接著上次的地方做嗎', '接著做', '從頭開始', '這一站完成了'];
// 二年級用的是三、四年級的流程，多出這些固定文字
const UI_LONG = ['讀之前', '一小段一小段讀', '連起來', '說出來', '先讀這一段', '讀第 2 段', '這一段', '你讀懂了嗎', '我懂了', '還不太懂', '好方法', '你發現有地方不清楚', '這很重要', '選一個方法再讀一次', '再聽一次', '看難詞', '一句一句看', '下一句', '從頭再來', '我準備好了',
  '看我怎麼想', '換我找', '下一步', '跳過', '看怎麼找', '選出重點', '哪一句是這一段的重點', '這一段在說誰', '他做了什麼', '把它們連起來', '下一排', '翻開課本', '看第 1 段', '看第 1', '1 段'];
const SKIP = new Set(['id', 'icon', 'image', 'sha', 'skill', 'pictures', 'form', 'review_after', 'zhuyin_readings', 'zhuyin']);

function strings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) { if (!SKIP.has(k)) { if (/\p{Script=Han}/u.test(k)) out.push(k); strings(v, out); } }
  return out;
}
const TONE = (z) => (z.startsWith('˙') ? 0 : { ˊ: 2, ˇ: 3, ˋ: 4 }[z.at(-1)] || 1);
function sandhi(chars, zs) {
  return zs.map((z, i) => {
    const next = zs[i + 1];
    if (chars[i] === '一' && next?.startsWith('˙') && chars[i + 1] === '個') return 'ㄧˊ';
    if (chars[i] === '不' && next && TONE(next) === 4) return 'ㄅㄨˊ';
    if (chars[i] === '一' && next && !'第十'.includes(chars[i - 1] || '　')) return TONE(next) === 4 ? 'ㄧˊ' : 'ㄧˋ';
    return z;
  });
}

/** @returns {{table: Record<string,string>, polyphones: string[]}} polyphones 是要人工看過的多音字與出處 */
export function guidedZhuyin(design, lesson) {
  const { words: lexicon, ambiguous } = load('concised_lexicon_2014_20260929.json');
  const chars = load('concised_chars_2014_20260929.json').chars;
  const known = new Map(lesson.words.filter((w) => w.zhuyin && w.word.length > 1).map((w) => [w.word, splitSyllables(w.zhuyin)]));
  const own = design.zhuyin_readings || {};
  const readings = (ch) => [...new Set((chars[ch] || []).map((r) => r.zhuyin))];
  for (const [text, z] of Object.entries({ ...READINGS, ...own })) {
    if (ambiguous[text]?.includes(z)) continue;
    const zs = z.split(' ');
    [...text].forEach((ch, i) => { if (!readings(ch).includes(zs[i])) throw new Error(`「${text}」的 ${zs[i]} 不是簡編本列出的讀音：${readings(ch)}`); });
  }
  const used = design.words.map((w) => w.word).concat(design.segments.flatMap((s) => s.words));
  const cards = lesson.words.filter((w) => used.includes(w.word)).flatMap((w) => [w.word, design.plain?.[w.word] ? '' : w.meaning]);
  const pieces = new Set([...UI, ...(design.form === 'short' ? [] : UI_LONG), ...(design.retell.what ? [`用自己的話說${design.retell.what}`] : []), ...strings(design), ...cards].flatMap((t) => (t.match(PIECE) || []).map(pieceKey)));
  const table = {};
  const review = new Set();
  const missing = new Set();
  for (const piece of pieces) {
    const text = [...piece].filter((c) => /\p{Script=Han}/u.test(c)).join('');
    if (!text) continue;
    const out = [];
    for (let i = 0; i < text.length;) {
      let hit = null;
      for (let n = Math.min(6, text.length - i); n >= 1 && !hit; n -= 1) {
        const word = text.slice(i, i + n);
        const z = (own[word] || READINGS[word])?.split(' ') || (n > 1 && (known.get(word) || lexicon[word]?.split(/\s+/))) || null;
        if (z && z.length === n) hit = [word, z];
        else if (ambiguous[word]) { missing.add(`${word}（${piece}）${ambiguous[word].join('／')}`); hit = [word, Array(n).fill('？')]; }
      }
      if (!hit) {
        const ch = text[i];
        const all = readings(ch);
        const z = all.length === 1 ? all[0] : READINGS[ch];
        if (!z) missing.add(`${ch}（${piece}）${all.join('／')}`);
        hit = [ch, [z || '？']];
      }
      out.push(...hit[1]);
      i += hit[0].length;
    }
    const final = sandhi([...text], out);
    [...text].forEach((ch, k) => { if ('一不'.includes(ch) || readings(ch).length > 1) review.add(`${ch} ${final[k]}（${piece}）`); });
    table[piece] = final.join(' ');
  }
  if (missing.size) throw new Error(`這些多音字要寫進設計檔的 zhuyin_readings：\n${[...missing].join('\n')}`);
  return { table, polyphones: [...review].sort() };
}
