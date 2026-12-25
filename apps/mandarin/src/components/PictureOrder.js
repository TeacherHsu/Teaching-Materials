// 排一排：把圖照先後放進格子。一次只找「下一張」，放錯馬上知道，不必整排重來。
import { h, clear } from '../utils/dom.js';
import { shuffle } from '../utils/shuffle.js';
import { praiseFor } from '../utils/guidedReading.js';
import { playCorrectSound } from '../utils/celebrate.js';
import { cancelSpeaking, speak } from '../utils/speech.js';
import { resolveImageSrc } from './ImageFrame.js';
import { SpeakButton } from './SpeakButton.js';
import { FeedbackNote } from './FeedbackNote.js';

/**
 * @param {{
 *   stem: string, cards: Array<{label:string, image:string, text:string}>, // 照正確順序；label 是格子的名稱
 *   prefilled?: number, hint: string, praise: string, attempt: object, autoRead?: boolean,
 *   rich?: (text:string) => string|HTMLElement, onResolved: (result:string) => void, onNext: () => void,
 * }} opts
 */
export function PictureOrder({ stem, cards, prefilled = 0, hint, praise, attempt, autoRead = false, rich = (t) => t, onResolved, onNext }) {
  let at = 0;
  let showing = false; // 已標出下一張，等學生自己點
  const picture = (card) => h('img', { class: 'picture-order__img', src: resolveImageSrc(card.image), alt: card.text });
  const slots = cards.map((card) => {
    const box = h('span', { class: 'picture-order__box' }, '？');
    return { box, el: h('li', { class: 'picture-order__slot' }, [box, h('span', { class: 'picture-order__label' }, rich(card.label))]) };
  });
  const feedback = h('div', { class: 'guided-choice__feedback' });
  const note = (tone, text) => {
    clear(feedback);
    feedback.appendChild(FeedbackNote({ tone, text, rich }));
    cancelSpeaking();
    if (autoRead) speak(text);
  };
  const place = (i) => {
    clear(slots[i].box);
    slots[i].box.appendChild(picture(cards[i]));
    slots[i].el.classList.add('picture-order__slot--filled');
    at = i + 1;
    slots.forEach((s, n) => s.el.classList.toggle('picture-order__slot--next', n === at));
  };
  const buttons = shuffle(cards.map((card, i) => i).slice(prefilled)).map((i) => {
    const el = h('button', { class: 'picture-order__card', type: 'button' }, [picture(cards[i])]);
    el.addEventListener('click', (e) => { if (!(e?.detail > 1)) choose(i); }); // 連點的第二下不算，免得誤點到下一張
    return { i, el };
  });
  const hintButton = h('button', { class: 'btn btn--ghost guided-choice__hint', type: 'button' }, rich('看提示'));
  hintButton.addEventListener('click', () => { attempt.help(); hintButton.hidden = true; note('hint', hint); });
  const tray = h('div', { class: 'picture-order__tray', role: 'group', 'aria-label': '還沒放的圖' }, buttons.map((b) => b.el));

  function reveal(text) {
    showing = true;
    hintButton.hidden = true;
    buttons.find((b) => b.i === at).el.classList.add('picture-order__card--show');
    note('shown', text);
  }
  function choose(i) {
    const hit = buttons.find((b) => b.i === i).el;
    if (i !== at) {
      if (showing) return;
      hit.classList.add('picture-order__card--miss');
      if (attempt.miss() === 'reveal') reveal('下一張是亮起來的這一張。點一下它，我們繼續。');
      else note('retry', '這張是後來的事。先找更早的那一張。');
      return;
    }
    showing = false;
    hit.disabled = true; // 留著空位，其他圖才不會移動
    hit.classList.add('picture-order__card--placed');
    buttons.forEach((b) => b.el.classList.remove('picture-order__card--miss', 'picture-order__card--show'));
    place(i);
    if (at < cards.length) { note('found', '放對了，再找下一張。'); return; }
    hintButton.hidden = true;
    tray.hidden = true;
    const result = attempt.result();
    if (result !== 'revealed') playCorrectSound();
    onResolved(result);
    note(result === 'revealed' ? 'shown' : 'found', praiseFor(result, praise, attempt.helped()));
    const next = h('button', { class: 'btn btn--primary guided-choice__next', type: 'button' }, rich('繼續'));
    next.addEventListener('click', () => { cancelSpeaking(); onNext(); });
    feedback.appendChild(next);
    next.focus?.({ preventScroll: true });
  }

  for (let i = 0; i < prefilled; i += 1) place(i);
  if (!prefilled) slots[0].el.classList.add('picture-order__slot--next');
  if (autoRead) { cancelSpeaking(); speak(stem); }
  return h('div', { class: 'guided-choice picture-order' }, [
    h('div', { class: 'guided-ask' }, [h('p', { class: 'guided-ask__text' }, rich(stem)), SpeakButton({ text: stem, variant: 'speak-button--option' })]),
    feedback,
    h('ol', { class: 'picture-order__slots' }, slots.map((s) => s.el)),
    tray, hintButton,
  ]);
}
