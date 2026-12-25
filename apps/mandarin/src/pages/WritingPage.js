// 寫出改變：#/lesson/<lesson_id>/write
import { h } from '../utils/dom.js';
import { SpeakButton } from '../components/SpeakButton.js';
import { buildWritingStudio } from '../activities/writingStudio.js';
import { activeWritingStudio } from '../utils/writingStudio.js';
import { moduleColorVars } from '../activities/moduleRegistry.js';
import { navigate } from '../router/router.js';
import { volumeHref, volumeLabel } from '../utils/volumeLabel.js';

export function WritingPage(lesson) {
  const studio = activeWritingStudio(lesson);
  const back = `#/lesson/${lesson.lesson_id}`;
  const label = studio?.title || '寫出改變';
  const root = h('div', {
    class: 'container container--guided',
    style: Object.entries(moduleColorVars('rose')).map(([k, v]) => `${k}:${v}`).join(';'),
  }, [
    h('p', { class: 'breadcrumb' }, [
      h('a', { href: '#/' }, '首頁'),
      h('a', { href: volumeHref(lesson.volume) }, volumeLabel(lesson.volume)),
      h('a', { href: back }, `第 ${lesson.lesson_no} 課`),
      h('span', { class: 'breadcrumb__current' }, label),
    ]),
  ]);
  if (!studio) {
    root.appendChild(h('div', { class: 'card card--centered' }, [
      h('p', { class: 'outcome__note' }, '這一課還沒有寫作教材。'),
      h('a', { class: 'btn btn--primary', href: back }, '回到本課'),
    ]));
    return root;
  }
  root.appendChild(h('div', { class: 'writing-head' }, [
    h('h1', {}, label),
    h('p', { class: 'writing-sub' }, studio.intro),
    SpeakButton({ text: `${label}。${studio.intro}`, variant: 'speak-button--option' }),
  ]));
  root.appendChild(buildWritingStudio(lesson, studio, { onExit: () => navigate(`/lesson/${lesson.lesson_id}`) }));
  return root;
}
