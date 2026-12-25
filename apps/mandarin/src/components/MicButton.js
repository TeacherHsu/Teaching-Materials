// 「用說的」：把說的話接在輸入框後面。裝置不支援就不出現。
import { h } from '../utils/dom.js';

let active = null;
/** 換畫面時停止收音，晚到的字不會寫進別的格子。 */
export function stopListening() {
  const mic = active;
  active = null;
  if (mic) { mic.onresult = null; try { mic.abort(); } catch { /* 已經停了 */ } }
}

/** @param {{ onText: (text:string)=>void, onNote: (text:string)=>void }} opts @returns {HTMLElement|null} */
export function MicButton({ onText, onNote }) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return null;
  const btn = h('button', { class: 'btn btn--secondary', type: 'button' }, '用說的');
  btn.addEventListener('click', () => {
    if (active) { try { active.stop(); } catch { /* 已經停了 */ } return; }
    const mic = new Recognition();
    active = mic;
    const rest = () => { if (active === mic) active = null; btn.textContent = '用說的'; };
    mic.lang = 'zh-TW';
    mic.interimResults = false;
    mic.maxAlternatives = 1;
    mic.onresult = (event) => onText(event.results?.[0]?.[0]?.transcript || '');
    mic.onerror = () => { if (active === mic) onNote('沒聽清楚。再說一次，或用鍵盤打。'); };
    mic.onend = rest;
    btn.textContent = '正在聽…（再按一次停止）';
    try { mic.start(); } catch { rest(); onNote('這台裝置不能用說的，請用鍵盤打。'); }
  });
  return btn;
}
