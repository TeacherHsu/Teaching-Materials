// 學生自己拼出來的課文地圖。答對才填字，沒填以前只有「？」，不會先洩漏重點。
import { h, clear } from '../utils/dom.js';

const svg = (d) => `<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  sparkle: svg('<path d="M24 7v9M24 32v9M7 24h9M32 24h9M13 13l5 5M30 30l5 5M35 13l-5 5M18 30l-5 5"/>'),
  flower: svg('<circle cx="24" cy="15" r="4"/><path d="M24 11c-1-7 8-6 5 1 7-2 7 7 0 6 2 7-7 7-6 0-6 4-10-4-3-6-6-4 0-10 4-1zM24 20v22M24 33c-7 1-10-3-10-7 6 0 9 2 10 7z"/>'),
  vase: svg('<path d="M19 20h10M20 20c0 5-5 7-5 13 0 5 4 8 9 8s9-3 9-8c0-6-5-8-5-13M24 20V9M24 12l-5-5M24 14l5-6"/>'),
  house: svg('<path d="M7 23L24 9l17 14M12 20v20h24V20M20 40V29h8v11"/>'),
  mirror: svg('<ellipse cx="24" cy="20" rx="12" ry="15"/><path d="M24 35v7M16 42h16M19 24c2 3 8 3 10 0M20 16v1M28 16v1"/>'),
};

/**
 * @param {Array<{id:string, label:string, icon:string, text?:string}>} cards 照課文順序
 * @returns {{el:HTMLElement, fill:(id:string, text:string, animate?:boolean)=>void, current:(id:string|null)=>void, timeOrder:(on:boolean)=>void}}
 */
export function StoryMap(cards) {
  const list = h('ol', { class: 'story-map__list' });
  const el = h('nav', { class: 'story-map', 'aria-label': '我的課文地圖' }, [list]);
  const cells = new Map();
  for (const card of cards) {
    const text = h('span', { class: 'story-map__text' }, '？');
    const cell = h('li', { class: 'story-map__cell' }, [
      h('span', { class: 'story-map__icon', html: ICONS[card.icon] || ICONS.sparkle }),
      h('span', { class: 'story-map__label' }, card.label),
      text,
    ]);
    cells.set(card.id, { cell, text });
    list.appendChild(cell);
  }

  function fill(id, value, animate = false) {
    const { cell, text } = cells.get(id);
    text.textContent = value;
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
