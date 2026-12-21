// 首頁哪個學期的課本排在上方（CF 2026-12-21）：上學期期末考（2027-01-12）考完後，
// 隔天起下學期的按鈕統一移到上方。之後換學年只要在這裡加一筆，不必改頁面。
// from 是當地日期（台灣），當天 00:00 起生效。
export const TERM_SWITCHES = [
  { from: '2027-01-13', first: '下' },
];
export const DEFAULT_FIRST_TERM = '上';

export function firstTerm(now = new Date()) {
  let first = DEFAULT_FIRST_TERM;
  for (const s of TERM_SWITCHES) {
    const [y, m, d] = s.from.split('-').map(Number);
    if (now >= new Date(y, m - 1, d)) first = s.first;
  }
  return first;
}
