import { h } from '../utils/dom.js';
import { SpeakButton } from '../components/SpeakButton.js';
import { MODULE_COLOR_KEYS, moduleColorVars } from '../activities/moduleRegistry.js';
import { volumeLabel, volumeHref } from '../utils/volumeLabel.js';
import { firstTerm } from '../utils/termSchedule.js';

export function HomePage(courseIndex, now = new Date()) {
  const root = h('div', { class: 'container' }, [
    h('div', { class: 'page-hero' }, [
      h('div', { class: 'quiz-option-row' }, [
        h('h1', {}, '國語課文樂園'),
        SpeakButton({ text: '國語課文樂園', label: '聽', variant: 'speak-button--option' }),
      ]),
      h('p', { class: 'meta' }, '選擇課本開始學習'),
    ]),
  ]);
  // 「繼續學習」不放首頁（CF 2026-10-04）：一台平板不同年級共用，首頁不分年級會帶錯課；
  // 改放在各年級頁，只顯示該年級的上次進度。
  // 一冊一個按鈕（CF 2026-12-21）：「翰林一上」「翰林一下」分開，同學期的排在一起；
  // 目前的學期在上方，切換日期見 utils/termSchedule.js（上學期期末考完隔天，下學期移到上方）。
  const first = firstTerm(now);
  const terms = [first, ...['上', '下'].filter((x) => x !== first)];
  for (const term of terms) {
    const entries = [];
    courseIndex.grades.forEach((grade, i) => {
      for (const volume of grade.volumes || []) {
        if (volume.term === term) entries.push({ grade, volume, i });
      }
    });
    if (!entries.length) continue;
    const grid = h('div', { class: 'card-grid' });
    for (const { grade, volume, i } of entries) {
      const colorKey = MODULE_COLOR_KEYS[i % MODULE_COLOR_KEYS.length];
      const styleAttr = Object.entries(moduleColorVars(colorKey))
        .map(([k, v]) => `${k}:${v}`)
        .join(';');
      const label = volumeLabel({ ...volume, grade: grade.grade });
      const link = h(
        'a',
        {
          class: 'nav-card nav-card--cover',
          href: volumeHref({ ...volume, grade: grade.grade }),
          'aria-label': label,
          style: styleAttr,
        },
        [h('div', { class: 'nav-card__title' }, label)],
      );
      grid.appendChild(
        h('div', { class: 'quiz-option-row' }, [
          link,
          SpeakButton({ text: label, label: '聽', variant: 'speak-button--option' }),
        ]),
      );
    }
    const heading = `${term}學期`;
    root.appendChild(h('section', { class: 'home-term', 'aria-label': heading }, [
      h('div', { class: 'quiz-option-row home-term__head' }, [
        h('h2', { class: 'home-term__title' }, heading),
        SpeakButton({ text: heading, label: '聽', variant: 'speak-button--option' }),
      ]),
      grid,
    ]));
  }

  // 錯題複習不放首頁（CF 2026-10-03）：同一台平板會給不同年級用，
  // 首頁的「不分課本」錯題卡會讓六年級學生看到二年級的錯題。
  // 入口移到各課次頁的加練挑戰區，範圍限定在該冊。
  return root;
}
