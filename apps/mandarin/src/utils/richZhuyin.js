// 題目、選項和回饋的字旁注音（一年級短課文版）。注音由 tools/guided_zhuyin.mjs 查簡編本產生，這裡只負責查表。
import { h } from './dom.js';
import { ZhuyinText } from '../components/ZhuyinText.js';

/** 用標點切成小片段當查表的鍵；數字換成 #，「還有 2 小段」和「還有 1 小段」共用一筆。 */
export const PIECE = /[^，。？！：；、…／「」『』（）＿\s]+(?:\s[^，。？！：；、…／「」『』（）＿\s]+)*/gu;
export const pieceKey = (piece) => piece.replace(/\d+/gu, '#');
const isHan = (ch) => /\p{Script=Han}/u.test(ch);

/**
 * @param {Record<string,string>|null} table 片段 → 每個國字的注音（空白分隔）
 * @returns {(text:string) => string|HTMLElement} 沒有注音表時原樣回傳文字
 */
export function richZhuyin(table) {
  if (!table) return (text) => text;
  return (text) => {
    const out = [];
    let at = 0;
    for (const { 0: piece, index } of text.matchAll(PIECE)) {
      if (index > at) out.push(text.slice(at, index));
      at = index + piece.length;
      const zs = (table[pieceKey(piece)] || '').split(' ');
      let n = 0;
      for (const ch of piece) out.push(isHan(ch) ? ZhuyinText(ch, zs[n++] || '') : ch);
    }
    if (at < text.length) out.push(text.slice(at));
    return h('span', { class: 'rich-zhuyin' }, out);
  };
}
