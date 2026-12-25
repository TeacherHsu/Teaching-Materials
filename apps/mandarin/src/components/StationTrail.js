// 四站進度：一站一朵花。還沒到是小芽，正在做是花苞，做完就開花；形狀不同，不只靠顏色分辨。
import { h, clear } from '../utils/dom.js';

const flower = `<svg class="station-trail__flower" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
<path class="stem" d="M24 46V27M24 41c-6 0-9-3-10-7 6-1 9 2 10 7zM24 38c5 0 8-3 9-6-5-1-8 1-9 6z"/>
<path class="bud" d="M24 28c-6-3-7-11 0-18 7 7 6 15 0 18z"/>
<g class="bloom"><circle cx="24" cy="9" r="6.5"/><circle cx="32.5" cy="15" r="6.5"/><circle cx="29.3" cy="25" r="6.5"/><circle cx="18.7" cy="25" r="6.5"/><circle cx="15.5" cy="15" r="6.5"/><circle class="heart" cx="24" cy="18" r="5"/></g></svg>`;

const state = (i, at) => (i < at ? '完成' : i === at ? '正在做' : '還沒開始');

/** @param {string[]} names 各站名稱 @returns {{el:HTMLElement, go:(index:number, extra?:string)=>void, resume:(index:number, text:string)=>void, finish:()=>void}} */
export function StationTrail(names, rich = (t) => t) {
  const title = h('p', { class: 'guided__station', role: 'status', 'aria-live': 'polite' });
  const steps = names.map(() => h('li', { class: 'station-trail__step', html: flower }));
  const el = h('div', { class: 'station-trail' }, [title, h('ol', { class: 'station-trail__list', 'aria-label': '四站進度' }, steps)]);
  const name = (text) => { clear(title); title.appendChild(h('span', {}, rich(text))); };
  const paint = (at) => steps.forEach((step, i) => {
    step.classList.toggle('station-trail__step--done', i < at);
    step.classList.toggle('station-trail__step--now', i === at);
    step.setAttribute('aria-label', `${names[i]}：${state(i, at)}`);
  });
  return {
    el,
    go(index, extra = '') { name(`第 ${index + 1} 站：${names[index]}${extra}`); paint(index); },
    resume(index, text) { name(text); paint(index); },
    finish() { name('四站都走完了'); paint(names.length); },
  };
}
