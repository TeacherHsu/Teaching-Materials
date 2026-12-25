// 會跟著句子改變的場景：底圖是整理前，寫好一句，那一塊就換成整理後。
// 兩張圖構圖相同，只用遮罩露出一塊；全部寫完才露出整張。
import { h } from '../utils/dom.js';
import { resolveImageSrc } from './ImageFrame.js';

/**
 * @param {{ place: object, gift?: object|null, done?: string[], finished?: boolean, onPick?: (id:string)=>void }} opts
 * @returns {{ el: HTMLElement, setGift: (gift:object)=>void, reveal: (id:string)=>void, finish: ()=>void, pickable: (ids:string[], current?:string|null)=>void }}
 */
export function ChangeScene({ place, gift = null, done = [], finished = false, onPick = () => {} }) {
  const after = `background-image:url("${resolveImageSrc(place.after)}")`;
  const shown = new Set(done);
  const patches = new Map(place.spots.map(({ id, at }) => {
    const mask = `radial-gradient(ellipse ${at.rx}% ${at.ry}% at ${at.x}% ${at.y}%, #000 72%, transparent 100%)`;
    return [id, h('div', { class: 'change-scene__patch', style: `${after};-webkit-mask-image:${mask};mask-image:${mask}`, 'aria-hidden': 'true' })];
  }));
  const whole = h('div', { class: 'change-scene__patch', style: after, 'aria-hidden': 'true' });
  const giftImg = h('img', {
    class: 'change-scene__gift', alt: '', draggable: 'false',
    style: `left:${place.stand.x}%;top:${place.stand.y}%;width:${place.stand.w}%`,
  });
  const pins = new Map(place.spots.map(({ id, name, at }) => {
    const pin = h('button', { class: 'change-scene__pin', type: 'button', style: `left:${at.x}%;top:${at.y}%` }, name);
    pin.addEventListener('click', () => onPick(id));
    pin.hidden = true;
    return [id, pin];
  }));
  const base = h('img', { class: 'change-scene__base', src: resolveImageSrc(place.before), alt: place.alt_before, draggable: 'false' });
  const el = h('div', { class: 'change-scene' }, [base, ...patches.values(), whole, giftImg, ...pins.values()]);

  const api = {
    el,
    setGift(next) {
      giftImg.hidden = !next;
      if (!next) return;
      giftImg.setAttribute('src', resolveImageSrc(next.image));
      giftImg.setAttribute('alt', next.name);
    },
    reveal(id) {
      shown.add(id);
      patches.get(id)?.classList.add('change-scene__patch--on');
      pins.get(id).hidden = true;
    },
    finish() {
      whole.classList.add('change-scene__patch--on');
      base.setAttribute('alt', place.alt_after);
    },
    pickable(ids, current = null) {
      pins.forEach((pin, id) => {
        pin.hidden = !ids.includes(id);
        pin.classList.toggle('change-scene__pin--now', id === current);
        pin.disabled = Boolean(current);
      });
    },
  };
  api.setGift(gift);
  done.forEach(api.reveal);
  if (finished) api.finish();
  return api;
}
