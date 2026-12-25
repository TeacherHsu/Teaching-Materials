// 四小站的回饋列：圖示＋一句話＋喇叭。四種語氣用圖示、文字與底色一起分辨，不只靠顏色。
import { h } from '../utils/dom.js';
import { SpeakButton } from './SpeakButton.js';

const svg = (d) => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TONES = {
  found: { title: '找到了', icon: svg('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>') },
  retry: { title: '再看一次', icon: svg('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.5h4.5"/>') },
  hint: { title: '提示', icon: svg('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>') },
  shown: { title: '一起看', icon: svg('<path d="M3 6c3-1.5 6-1.5 9 0 3-1.5 6-1.5 9 0v13c-3-1.5-6-1.5-9 0-3-1.5-6-1.5-9 0z"/><path d="M12 6v13"/>') },
};

/** @param {{tone: 'found'|'retry'|'hint'|'shown', text: string, title?: string, rich?: (text:string) => string|HTMLElement}} opts */
export function FeedbackNote({ tone, text, title = TONES[tone].title, rich = (t) => t }) {
  const { icon } = TONES[tone];
  return h('div', { class: `feedback-note feedback-note--${tone}`, role: 'status', 'aria-live': 'polite' }, [
    h('span', { class: 'feedback-note__icon', html: icon }),
    h('p', { class: 'feedback-note__text' }, [h('strong', {}, rich(title)), h('span', {}, rich(text))]),
    SpeakButton({ text, variant: 'speak-button--option' }),
  ]);
}
