// 會往前走的故事場景：同一個地方的五張圖。第 0 張是願望，第 1～3 張各配一句，第 4 張是結局。沒有小東西的課（四下 3）不寫 stand 和 gifts。
// 先看到這一段的圖再寫；寫好一句，翻到下一張。介面和 ChangeScene 相同，流程不必分開寫。
import { h } from '../utils/dom.js';
import { resolveImageSrc } from './ImageFrame.js';

/** @param {{ place: object, gift?: object|null, done?: string[], finished?: boolean, stage?: number }} opts */
export function StageScene({ place, gift = null, done = [], finished = false, stage = null }) {
  const { stages, alts, spots, stand } = place;
  const last = stages.length - 1;
  const base = h('img', { class: 'change-scene__base', src: resolveImageSrc(stages[0]), alt: alts[0], draggable: 'false' });
  const layers = stages.slice(1).map((src) => h('div', { class: 'change-scene__patch', style: `background-image:url("${resolveImageSrc(src)}")`, 'aria-hidden': 'true' }));
  const giftImg = h('img', { class: 'change-scene__gift', alt: '', draggable: 'false', style: stand ? `left:${stand.x}%;top:${stand.y}%;width:${stand.w}%` : '' });
  const el = h('div', { class: 'change-scene' }, [base, ...layers, giftImg]);

  const indexOf = (id) => spots.findIndex((s) => s.id === id);
  function go(n) {
    // 下面的圖留著，換圖時才不會先閃一下底色
    layers.forEach((layer, i) => layer.classList.toggle('change-scene__patch--on', i < n));
    base.setAttribute('alt', alts[n]);
    el.setAttribute('data-stage', String(n));
  }
  const api = {
    el,
    setGift(next) {
      giftImg.hidden = !next;
      if (!next) return;
      giftImg.setAttribute('src', resolveImageSrc(next.image));
      giftImg.setAttribute('alt', next.name);
    },
    reveal: (id) => go(Math.min(indexOf(id) + 2, spots.length)),
    finish: () => go(last),
    pickable(ids, current = null) { if (current) go(indexOf(current) + 1); },
  };
  api.setGift(gift);
  if (stage !== null) go(stage);
  else if (finished) go(last);
  else go(done.length ? Math.min(done.length + 1, spots.length) : 0);
  return api;
}
