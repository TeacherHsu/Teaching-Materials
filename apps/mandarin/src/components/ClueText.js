// 課文面板：可以逐組聽、跟著看念到哪裡，也可以直接點句子回答問題。
// 課文只在解鎖後由呼叫端傳進來，這裡不存也不記錄。
import { h } from '../utils/dom.js';
import { speak, cancelSpeaking } from '../utils/speech.js';
import { ZhuyinText } from './ZhuyinText.js';

const STATES = ['reading', 'candidate', 'clue', 'miss'];

/**
 * @param {{byPara: Map<number, Array>, paras: number[], groups: Array<{para:number, sentences:number[]}>, showZhuyin?: boolean}} opts
 */
export function ClueText({ byPara, paras, groups, showZhuyin = false }) {
  const el = h('div', { class: `clue-text lesson-text${showZhuyin ? '' : ' lesson-text--no-zhuyin'}`, lang: 'zh-TW' });
  const items = [];
  const paraEls = new Map();
  let pick = null; // { candidates:Set, onPick }
  let run = 0; // 每次開始或停止朗讀就加一，舊的朗讀看到號碼不同就停下來

  for (const no of paras) {
    const line = h('p', { class: 'clue-text__para lesson-text__para' }, [
      h('span', { class: 'clue-text__no', 'aria-label': `第 ${no} 段` }, String(no)),
    ]);
    paraEls.set(no, line);
    groups.forEach((group, index) => {
      if (group.para !== no) return;
      const sentences = group.sentences.map((i) => byPara.get(no)[i]);
      const span = h('span', { class: 'clue-text__group', role: 'button', tabindex: '0' });
      for (const s of sentences) {
        for (const [text, zhuyin] of s.tokens) {
          const zs = zhuyin ? zhuyin.split(' ') : [];
          [...text].forEach((ch, i) => span.appendChild(
            h('span', { class: `lesson-text__ch${zs[i] ? '' : ' lesson-text__ch--punct'}` }, [ZhuyinText(ch, zs[i] || '')]),
          ));
        }
      }
      items[index] = { el: span, para: no, say: sentences.map((s) => s.say).join('') };
      const act = () => {
        if (pick && pick.candidates.has(index)) pick.onPick(index);
        else read([index]);
      };
      span.addEventListener('click', act);
      span.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault?.(); act(); }
      });
      line.appendChild(span);
    });
    el.appendChild(line);
  }

  const setState = (index, state, on) => items[index].el.classList.toggle(`clue-text__group--${state}`, on);

  function stop() {
    run += 1;
    cancelSpeaking();
    items.forEach((_, i) => setState(i, 'reading', false));
  }
  /** 依序念幾組，念到哪一組就標哪一組。 */
  async function read(indexes) {
    stop();
    const mine = run;
    for (const i of indexes) {
      setState(i, 'reading', true);
      // eslint-disable-next-line no-await-in-loop
      await speak(items[i].say);
      if (mine !== run) return;
      setState(i, 'reading', false);
    }
  }
  const readPara = (no) => read(items.flatMap((it, i) => (it.para === no ? [i] : [])));
  const readAll = () => read(items.flatMap((it, i) => (paraEls.get(it.para).hidden ? [] : [i])));

  function clearMarks() {
    items.forEach((_, i) => STATES.forEach((s) => setState(i, s, false)));
    paraEls.forEach((p) => p.classList.remove('clue-text__para--dim'));
  }
  /** 開始作答：只有候選句有虛線框，點其他句子只會念出來。 */
  function startPick(candidates, onPick) {
    stop();
    clearMarks();
    pick = { candidates: new Set(candidates), onPick };
    candidates.forEach((i) => setState(i, 'candidate', true));
  }
  function endPick() {
    pick = null;
    items.forEach((_, i) => setState(i, 'candidate', false));
  }
  function mark(indexes) {
    indexes.forEach((i) => { setState(i, 'miss', false); setState(i, 'clue', true); });
    items[indexes[0]].el.scrollIntoView?.({ block: 'nearest' });
  }
  function miss(index) {
    setState(index, 'miss', true);
    setState(index, 'candidate', false);
    pick?.candidates.delete(index);
  }
  /** 只讓一段清楚，其他段變淡。 */
  function focusPara(no) {
    paraEls.forEach((p, key) => p.classList.toggle('clue-text__para--dim', key !== no));
    paraEls.get(no).scrollIntoView?.({ block: 'nearest' });
  }
  function dimPara(no) { paraEls.get(no).classList.add('clue-text__para--dim'); }
  function showThrough(count) {
    paras.forEach((no, i) => { paraEls.get(no).hidden = i >= count; });
  }

  return { el, size: items.length, read, readPara, readAll, stop, startPick, endPick, mark, miss, focusPara, dimPara, clearMarks, showThrough };
}
