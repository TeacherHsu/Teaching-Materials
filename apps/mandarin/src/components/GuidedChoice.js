// 四小站的選擇題：錯了先說這個選項在說什麼，再給提示；第二次錯就一起看，學生自己點正解後繼續。
import { h, clear } from '../utils/dom.js';
import { shuffle } from '../utils/shuffle.js';
import { createAttempt, praiseFor } from '../utils/guidedReading.js';
import { playCorrectSound } from '../utils/celebrate.js';
import { cancelSpeaking, speak } from '../utils/speech.js';
import { resolveImageSrc } from './ImageFrame.js';
import { SpeakButton } from './SpeakButton.js';
import { FeedbackNote } from './FeedbackNote.js';

/**
 * @param {{
 *   stem: string, options: string[], answer: string, why?: Record<string,string>,
 *   hints?: Array<{text:string, eliminate?:boolean, on?:()=>void, after?:()=>void}>, // after：回饋念完才做（例：重念課文）
 *   attempt?: ReturnType<typeof createAttempt>, stopReading?: () => void,
 *   praise: string, autoRead?: boolean, keepOrder?: boolean,
 *   onResolved: (result:'independent'|'hinted'|'revealed') => void,
 *   onNext: () => void, nextLabel?: string,
 *   pictures?: Record<string,string>, // 選項改用圖：選項文字 → 圖檔，文字變成圖的替代說明
 *   rich?: (text:string) => string|HTMLElement, readOptions?: boolean, brief?: boolean, // 字旁注音；連選項一起念；答錯只說錯因
 * }} opts
 */
export function GuidedChoice({ stem, options, answer, why = {}, hints = [], praise, attempt = createAttempt(), stopReading = () => {}, autoRead = false, keepOrder = false, onResolved, onNext, nextLabel = '繼續', pictures = null, rich = (t) => t, readOptions = false, brief = false }) {
  let level = 0;
  let after = null; // 回饋念完要接著做的事
  let noteId = 0; // 換了回饋，上一則排定的事就不做
  let waitingForAnswer = false; // 已揭曉，等學生自己點正解
  let done = false;

  const slot = h('div', { class: 'guided-choice__feedback' });
  const buttons = (keepOrder ? options : shuffle(options)).map((text) => {
    const el = h('button', { class: 'guided-choice__option', type: 'button' }, pictures
      ? [h('img', { class: 'guided-choice__img', src: resolveImageSrc(pictures[text]), alt: text })] : rich(text));
    el.addEventListener('click', () => choose(text, el));
    const row = h('div', { class: 'guided-choice__row' }, [el, pictures ? null : SpeakButton({ text, variant: 'speak-button--option' })]);
    return { text, el, row };
  });
  const hintButton = h('button', { class: 'btn btn--ghost guided-choice__hint', type: 'button' }, rich('看提示'));
  hintButton.addEventListener('click', () => {
    if (done || waitingForAnswer || level >= hints.length) return;
    attempt.help();
    note('hint', nextHint());
  });
  hintButton.hidden = !hints.length;

  /** 換掉回饋列；支持層先念完回饋，再做 after（重念課文）。 */
  async function note(tone, text) {
    noteId += 1;
    const mine = noteId;
    const then = after;
    after = null;
    clear(slot);
    slot.appendChild(FeedbackNote({ tone, text, rich }));
    stopReading();
    if (autoRead) await speak(text);
    if (mine === noteId && root.isConnected !== false) then?.();
  }

  function nextHint() {
    const hint = hints[level];
    if (!hint) return '';
    level += 1;
    hintButton.hidden = level >= hints.length;
    hint.on?.();
    after = hint.after || null;
    if (hint.eliminate) {
      const wrong = buttons.filter((b) => b.text !== answer && !b.el.disabled);
      if (wrong.length > 1) {
        const last = wrong[wrong.length - 1];
        last.el.disabled = true;
        last.el.classList.add('guided-choice__option--out');
      }
    }
    return hint.text;
  }

  function finish(el) {
    done = true;
    after = null;
    hintButton.hidden = true;
    const result = attempt.result();
    // 只留正解在畫面上，學生不會又去讀錯的選項
    buttons.forEach((b) => { b.el.disabled = true; if (b.el !== el) b.row.hidden = true; });
    el.classList.remove('guided-choice__option--show');
    el.classList.add('guided-choice__option--right');
    if (result !== 'revealed') playCorrectSound();
    onResolved(result);
    const next = h('button', { class: 'btn btn--primary guided-choice__next', type: 'button' }, rich(nextLabel));
    next.addEventListener('click', () => { noteId += 1; cancelSpeaking(); onNext(); });
    note(result === 'revealed' ? 'shown' : 'found', praiseFor(result, praise, attempt.helped()));
    slot.appendChild(next);
    next.focus?.({ preventScroll: true });
  }

  function choose(text, el) {
    if (done || el.disabled) return;
    if (text === answer) { finish(el); return; }
    if (waitingForAnswer) return;
    el.disabled = true;
    el.classList.add('guided-choice__option--miss');
    const step = attempt.miss();
    if (step === 'reveal') {
      waitingForAnswer = true;
      hintButton.hidden = true;
      hints.slice(level).forEach((hint) => hint.on?.());
      buttons.forEach((b) => {
        if (b.text === answer) b.el.classList.add('guided-choice__option--show');
        else b.el.disabled = true;
      });
      note('shown', pictures ? '答案是亮起來的這一張。點一下它，我們繼續。' : `答案是「${answer}」。點一下它，我們繼續。`);
      return;
    }
    // 一年級一次只說一件事：先說這張圖哪裡不同，提示留給「看提示」
    note('retry', (brief && why[text]) || [why[text], nextHint()].filter(Boolean).join('') || '再想一想。');
  }

  if (autoRead) { stopReading(); speak(readOptions && !pictures ? `${stem}${buttons.map((b) => b.text).join('。')}。` : stem); }
  const root = h('div', { class: 'guided-choice' }, [
    h('div', { class: 'guided-ask' }, [h('p', { class: 'guided-ask__text' }, rich(stem)), SpeakButton({ text: stem, variant: 'speak-button--option' })]),
    slot, // 回饋固定在題目正下方，每一題都在同一個位置
    h('div', { class: `guided-choice__options${pictures ? ' guided-choice__options--pictures' : ''}`, role: 'group', 'aria-label': '選項' }, buttons.map((b) => b.row)),
    hintButton,
  ]);
  return root;
}
