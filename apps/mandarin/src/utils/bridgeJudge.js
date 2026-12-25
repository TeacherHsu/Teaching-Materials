// 聲音搭橋隊：過關標準與「要再練的字」。純函式。
import { scoreReading } from './readingScore.js';

const DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

/** 辨識器常把「三」寫成 3；只處理 0～99，其他數字不猜。 */
export function digitsToHan(text) {
  return String(text || '').normalize('NFKC').replace(/\d+/g, (raw) => {
    if (raw.length > 2 || (raw.length === 2 && raw[0] === '0')) return raw;
    const n = Number(raw);
    if (n < 10) return DIGITS[n];
    const tens = Math.floor(n / 10);
    return `${tens === 1 ? '' : DIGITS[tens]}十${n % 10 ? DIGITS[n % 10] : ''}`;
  });
}

/** 最多可以錯或漏幾個字（規格 6.1）。 */
export function allowedMisses(total) {
  if (total <= 2) return 0;
  if (total <= 9) return 1;
  return Math.floor(total * 0.2);
}

/** @returns {{passed:boolean, accuracy:number, hint:number[]}} hint＝最多兩個字的索引 */
export function judgeReading(expected, alternatives) {
  const scores = (alternatives || []).map((t) => scoreReading(expected, digitsToHan(t)));
  if (!expected.length || !scores.length) return { passed: false, accuracy: 0, hint: [] };
  const best = scores.reduce((a, b) => (b.okCount > a.okCount ? b : a));
  const at = (kind) => best.marks.flatMap((m, i) => (m === kind ? [i] : []));
  return {
    passed: best.total - best.okCount <= allowedMisses(best.total),
    accuracy: best.accuracy,
    hint: [...at('missed'), ...at('wrong')].slice(0, 2).sort((a, b) => a - b),
  };
}
