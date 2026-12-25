// 學生自己拼出來的課文地圖。答對才出現場景圖和重點；沒答對以前是空白畫框，圖片也不放進頁面，不會先洩漏答案。
import { h, clear } from '../utils/dom.js';
import { resolveImageSrc } from './ImageFrame.js';

const svg = (d) => `<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const STORY_ICONS = {
  sparkle: svg('<path d="M24 7v9M24 32v9M7 24h9M32 24h9M13 13l5 5M30 30l5 5M35 13l-5 5M18 30l-5 5"/>'),
  flower: svg('<circle cx="24" cy="15" r="4"/><path d="M24 11c-1-7 8-6 5 1 7-2 7 7 0 6 2 7-7 7-6 0-6 4-10-4-3-6-6-4 0-10 4-1zM24 20v22M24 33c-7 1-10-3-10-7 6 0 9 2 10 7z"/>'),
  vase: svg('<path d="M19 20h10M20 20c0 5-5 7-5 13 0 5 4 8 9 8s9-3 9-8c0-6-5-8-5-13M24 20V9M24 12l-5-5M24 14l5-6"/>'),
  house: svg('<path d="M7 23L24 9l17 14M12 20v20h24V20M20 40V29h8v11"/>'),
  table: svg('<path d="M6 19h36M11 19v21M37 19v21M11 27h26M19 19v-7h10v7"/>'),
  yard: svg('<path d="M6 40h36M14 40c0-9-3-13-7-16M14 40c0-11 2-17 6-22M26 40c0-9 3-15 8-19M26 40c0-7-1-11-3-14M37 40c0-6 2-9 5-11"/>'),
  people: svg('<circle cx="16" cy="15" r="6"/><circle cx="33" cy="15" r="6"/><path d="M5 40c0-9 4-13 11-13 4 0 7 2 8 5 2-3 5-5 9-5 7 0 10 4 10 13"/>'),
  book: svg('<path d="M24 13c-5-4-11-4-17-3v27c6-1 12-1 17 3 5-4 11-4 17-3V10c-6-1-12-1-17 3zM24 13v27"/>'),
  bubble: svg('<path d="M7 10h34v23H23l-9 7v-7H7zM15 19h18M15 25h11"/>'),
  road: svg('<path d="M6 41c6-10 28-8 24-17-2-5-14-2-12-8 1-3 6-4 12-5M22 41c8-4 20-6 16-16M36 12V4l8 3-8 3"/>'),
  scroll: svg('<path d="M12 9h24v30H12zM8 9h32M8 39h32M18 18h12M18 25h12M18 32h7"/>'),
  notice: svg('<path d="M10 8h28v32H10zM24 5v6M17 18h14M17 25h14M17 32h8"/>'),
  paw: svg('<ellipse cx="24" cy="32" rx="9" ry="7"/><circle cx="11" cy="22" r="4"/><circle cx="19" cy="13" r="4"/><circle cx="29" cy="13" r="4"/><circle cx="37" cy="22" r="4"/>'),
  bowl: svg('<path d="M6 24h36c0 10-7 16-18 16S6 34 6 24zM17 17c-3-4 3-5 0-9M25 17c-3-4 3-5 0-9M33 17c-3-4 3-5 0-9"/>'),
  lantern: svg('<path d="M24 5v6M17 11h14M17 35h14M17 11c-11 6-11 18 0 24M31 11c11 6 11 18 0 24M24 11v24M24 35v8"/>'),
  heart: svg('<path d="M24 41C10 31 5 25 5 17a9.5 9.5 0 0 1 19-3 9.5 9.5 0 0 1 19 3c0 8-5 14-19 24z"/>'),
  drop: svg('<path d="M24 6c8 11 13 17 13 24a13 13 0 0 1-26 0c0-7 5-13 13-24zM17 31a7 7 0 0 0 6 6"/>'),
  dress: svg('<path d="M17 6l2 6h10l2-6M19 12l2 10L9 41h30L27 22l2-10M21 22h6"/>'),
  window: svg('<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="7"/><path d="M24 6v11M24 31v11M6 24h11M31 24h11"/>'),
  maze: svg('<path d="M10 42V30h20V20H10V6M20 42v-3h20V11H20V6"/>'),
  well: svg('<path d="M10 28h28v14H10zM12 28V12M36 28V12M7 13L24 5l17 8zM24 11v9M20 20h8v5h-8z"/>'),
  plane: svg('<path d="M24 5c3 0 4 4 4 8v6l14 9v4l-14-4v8l5 4v3l-9-2-9 2v-3l5-4v-8L6 32v-4l14-9v-6c0-4 1-8 4-8z"/>'),
  gift: svg('<path d="M7 17h34v8H7zM10 25h28v17H10zM24 17v25M24 17c-10 0-12-10-6-10 4 0 6 5 6 10zM24 17c10 0 12-10 6-10-4 0-6 5-6 10z"/>'),
  globe: svg('<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c-11 11-11 25 0 36M24 6c11 11 11 25 0 36"/>'),
  moon: svg('<path d="M31 6a18 18 0 1 0 11 27A16 16 0 0 1 31 6z"/>'),
  bed: svg('<path d="M5 12v28M5 33h38v7M43 33v-5c0-4-3-6-7-6H18v11M8 22h7v6H8z"/>'),
  cloud: svg('<path d="M13 36a8 8 0 0 1 0-16 11 11 0 0 1 21-3 9.5 9.5 0 0 1 1 19z"/>'),
  mountain: svg('<path d="M4 40L19 12l9 16 5-8 11 20zM14 22l5 4 5-4"/>'),
  palm: svg('<path d="M14 26V13a3 3 0 0 1 6 0v10V9a3 3 0 0 1 6 0v14V11a3 3 0 0 1 6 0v13-7a3 3 0 0 1 6 0v14c0 8-6 12-12 12-7 0-10-4-16-14 2-3 4-3 6 0"/>'),
  brush: svg('<path d="M41 7L25 23M29 27L45 11M22 24l6 6c-2 7-8 11-19 11 4-4 4-8 5-11 1-4 4-6 8-6z"/>'),
  note: svg('<path d="M18 36V11l21-4v25"/><circle cx="13" cy="36" r="5"/><circle cx="34" cy="32" r="5"/>'),
  leaf: svg('<path d="M8 40C8 18 20 8 41 8c0 21-10 31-28 28M8 40c5-10 12-17 22-22"/>'),
  mirror: svg('<ellipse cx="24" cy="20" rx="12" ry="15"/><path d="M24 35v7M16 42h16M19 24c2 3 8 3 10 0M20 16v1M28 16v1"/>'),
};

/**
 * @param {Array<{id:string, label:string, icon:string, image?:string, text?:string}>} cards 照課文順序
 * @returns {{el:HTMLElement, fill:(id:string, text:string, animate?:boolean)=>void, current:(id:string|null)=>void, timeOrder:(on:boolean)=>void}}
 */
export function StoryMap(cards, rich = (t) => t) {
  const list = h('ol', { class: `story-map__list story-map__list--${cards.length}` });
  const el = h('nav', { class: 'story-map', 'aria-label': '我的課文地圖' }, [list]);
  const cells = new Map();
  const pictured = new Set(); // 已經放上場景圖的格子
  for (const card of cards) {
    const text = h('span', { class: 'story-map__text' }, '？');
    const pic = h('span', { class: 'story-map__pic' }, [
      h('span', { class: 'story-map__icon', html: STORY_ICONS[card.icon] || STORY_ICONS.sparkle }),
    ]);
    const cell = h('li', { class: 'story-map__cell' }, [
      pic,
      h('span', { class: 'story-map__label' }, rich(card.label)),
      text,
    ]);
    cells.set(card.id, { cell, text, pic, image: card.image });
    // 先下載好，答對時圖才會馬上出現
    if (card.image && typeof Image !== 'undefined') new Image().src = resolveImageSrc(card.image);
    list.appendChild(cell);
  }

  function fill(id, value, animate = false) {
    const { cell, text, pic, image } = cells.get(id);
    clear(text);
    text.appendChild(h('span', {}, rich(value)));
    if (image && !pictured.has(id)) {
      pictured.add(id);
      // 旁邊就有重點文字，圖片不必再念一次；載入失敗就留下原本的圖示
      const img = h('img', { class: 'story-map__img', src: resolveImageSrc(image), alt: '' });
      img.addEventListener('error', () => img.remove());
      pic.appendChild(img);
    }
    cell.classList.add('story-map__cell--filled');
    if (animate) cell.classList.add('story-map__cell--new');
  }
  function current(id) {
    for (const [key, { cell }] of cells) {
      cell.classList.toggle('story-map__cell--current', key === id);
      if (key === id) cell.setAttribute('aria-current', 'step');
      else cell.removeAttribute('aria-current');
    }
  }
  /** 第 1 張卡移到最後（事情發生的順序），或移回最前（課文的順序）。 */
  function timeOrder(on) {
    const order = on ? [...cards.slice(1), cards[0]] : cards;
    clear(list);
    order.forEach((card) => list.appendChild(cells.get(card.id).cell));
    cells.get(cards[0].id).cell.classList.toggle('story-map__cell--moved', on);
  }

  for (const card of cards) if (card.text) fill(card.id, card.text);
  return { el, fill, current, timeOrder };
}
