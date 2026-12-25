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
  mirror: svg('<ellipse cx="24" cy="20" rx="12" ry="15"/><path d="M24 35v7M16 42h16M19 24c2 3 8 3 10 0M20 16v1M28 16v1"/>'),
};

/**
 * @param {Array<{id:string, label:string, icon:string, image?:string, text?:string}>} cards 照課文順序
 * @returns {{el:HTMLElement, fill:(id:string, text:string, animate?:boolean)=>void, current:(id:string|null)=>void, timeOrder:(on:boolean)=>void}}
 */
export function StoryMap(cards) {
  const list = h('ol', { class: 'story-map__list' });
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
      h('span', { class: 'story-map__label' }, card.label),
      text,
    ]);
    cells.set(card.id, { cell, text, pic, image: card.image });
    // 先下載好，答對時圖才會馬上出現
    if (card.image && typeof Image !== 'undefined') new Image().src = resolveImageSrc(card.image);
    list.appendChild(cell);
  }

  function fill(id, value, animate = false) {
    const { cell, text, pic, image } = cells.get(id);
    text.textContent = value;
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
