import { MODULE_COLOR_KEYS, moduleColorVars } from '../activities/moduleRegistry.js';
import { h } from '../utils/dom.js';
import { SpeakButton } from '../components/SpeakButton.js';
import { getLastLesson } from '../utils/deviceSettings.js';

const CN_NUM = ['', '一', '二', '三', '四', '五', '六'];
const TERM_ORDER = { 上: 0, 下: 1 };

// 分段標題：「翰林一上」「翰林一下」（CF 2026-12-09 指定，出版社名一律寫出）。
export function volumeSectionTitle(volume, gradeNo) {
  return `${volume.publisher || ''}${CN_NUM[Number(gradeNo)] || gradeNo}${volume.term || ''}`;
}

// volumeCode：只顯示這一冊（首頁一冊一個按鈕，CF 2026-12-21）；省略時顯示整個年級（舊連結仍可用）。
export function GradePage(courseIndex, gradeNo, volumeCode = null) {
  const fullGrade = courseIndex.grades.find((g) => String(g.grade) === String(gradeNo));
  const onlyVolume = fullGrade && volumeCode ? fullGrade.volumes.find((v) => v.code === volumeCode) : null;
  const grade = onlyVolume
    ? { ...fullGrade, label: volumeSectionTitle(onlyVolume, fullGrade.grade), volumes: [onlyVolume] }
    : (volumeCode ? null : fullGrade);
  const root = h('div', { class: 'container' });
  root.appendChild(h('p', { class: 'breadcrumb' }, [h('a', { href: '#/' }, '首頁'), h('span', { class: 'breadcrumb__current' }, grade ? grade.label : '找不到課本')]));
  if (!grade) {
    root.appendChild(h('div', { class: 'missing-content' }, '找不到這本課本的資料。'));
    return root;
  }
  root.appendChild(
    h('div', { class: 'page-hero' }, [
      h('div', { class: 'quiz-option-row' }, [
        h('h1', {}, grade.label),
        SpeakButton({ text: grade.label, label: '聽', variant: 'speak-button--option' }),
      ]),
    ]),
  );
  // 繼續學習：只顯示這個年級（＋學生代碼）的上次進度
  const last = getLastLesson(grade.grade);
  // 單一冊別頁只接續這一冊的課（上學期的進度不要出現在下學期頁）
  if (last?.lessonId && (!onlyVolume || last.lessonId.startsWith(onlyVolume.code))) {
    root.appendChild(h('div', { class: 'continue-card quiz-option-row' }, [
      h('a', { class: 'btn btn--primary continue-card__btn', href: `#/lesson/${last.lessonId}` }, `繼續學習：${last.label}`),
      SpeakButton({ text: `繼續學習：${last.label}`, label: '聽', variant: 'speak-button--option' }),
    ]));
  }
  const lessons = [];
  for (const volume of grade.volumes) {
    for (const unit of volume.units) {
      for (const lesson of unit.lessons) {
        // 單元名稱是 TODO 或只是「N 年級上學期國語課程」這種樣板字時不顯示
        const unitLabel = unit.title.startsWith('TODO') || /國語課程$/.test(unit.title)
          ? '' : unit.title;
        const cardLabel = `第 ${lesson.lesson_no} 課：${lesson.title}，${volume.label}`;
        const titleText = `第 ${lesson.lesson_no} 課：${lesson.title}`;
        // 課次卡片沿用這一冊的顏色與課號徽章。原本全部純白，和站上其他
        // 頁面的卡片語彙不一致，掃視時也分不出第幾課。
        const colorKey = MODULE_COLOR_KEYS[(lesson.lesson_no - 1) % MODULE_COLOR_KEYS.length];
        const link = h('a', {
          class: 'nav-card nav-card--lesson',
          href: `#/lesson/${lesson.lesson_id}`,
          'aria-label': cardLabel,
          style: Object.entries(moduleColorVars(colorKey)).map(([k, v]) => `${k}:${v}`).join(';'),
        }, [
          h('span', { class: 'nav-card__no', 'aria-hidden': 'true' }, String(lesson.lesson_no)),
          // 卡片上不再重複冊別（頁面標題已經寫了「康軒四上」），那行比課名
          // 還長、又每張都一樣，只會搶走視線。單元名稱有意義時才顯示。
          h('div', { class: 'nav-card__body' }, [
            h('div', { class: 'nav-card__title' }, lesson.title),
            unitLabel ? h('div', { class: 'nav-card__meta' }, unitLabel) : null,
          ].filter(Boolean)),
        ]);
        lessons.push({ lesson, titleText, link, volume });
      }
    }
  }

  const makeGrid = (items) => {
    const grid = h('div', { class: 'card-grid' });
    for (const { titleText, link } of items) {
      grid.appendChild(h('div', { class: 'quiz-option-row' }, [
        link,
        SpeakButton({ text: titleText, label: '聽', variant: 'speak-button--option' }),
      ]));
    }
    return grid;
  };

  // 跨課統整複習（course-index 的 volume.reviews）：放在對應課次區塊的最後，
  // 之後同範圍的統整教材只要在資料裡加一筆，不必改程式。
  const makeReview = (start, end, items) => {
    const heading = `第 ${start}～${end} 課綜合複習`;
    const grid = h('div', { class: 'card-grid' });
    for (const item of items) {
      const speakText = item.description ? `${item.title}：${item.description}` : item.title;
      grid.appendChild(h('div', { class: 'quiz-option-row' }, [
        h('a', {
          class: 'nav-card nav-card--review',
          href: item.url,
          'aria-label': `${heading}：${item.title}`,
        }, [
          h('span', { class: 'nav-card__no', 'aria-hidden': 'true' }, '★'),
          h('div', { class: 'nav-card__body' }, [
            h('div', { class: 'nav-card__title' }, item.title),
            item.description ? h('div', { class: 'nav-card__meta' }, item.description) : null,
          ].filter(Boolean)),
        ]),
        SpeakButton({ text: speakText, label: '聽', variant: 'speak-button--option' }),
      ]));
    }
    return h('section', { class: 'course-review', 'aria-label': heading }, [
      h('div', { class: 'quiz-option-row course-review__head' }, [
        h('h2', { class: 'course-review__title' }, heading),
        SpeakButton({ text: heading, label: '聽', variant: 'speak-button--option' }),
      ]),
      grid,
    ]);
  };

  // 標題與範圍一律用資料裡的 from／to，不可比對固定的 12：六下只有 9 課，
  // 曾因此整區沒顯示（2026-12-30）。同範圍的多筆合併成一區。
  const appendReviews = (container, volumes, belongsHere = () => true) => {
    const ranges = new Map();
    for (const r of volumes.flatMap((v) => v.reviews || []).filter(belongsHere)) {
      const key = `${r.from}-${r.to}`;
      if (!ranges.has(key)) ranges.set(key, { from: r.from, to: r.to, items: [] });
      ranges.get(key).items.push(...r.items);
    }
    for (const { from, to, items } of ranges.values()) {
      if (items.length) container.appendChild(makeReview(from, to, items));
    }
  };

  // 一個冊別的課次區塊（原本整頁的排法：二～六年級依課號 1-6／7-12 分組，一年級不分組）。
  const renderVolumeBody = (container, items, volumes) => {
    if (Number(grade.grade) >= 2 && Number(grade.grade) <= 6) {
      for (const [start, end] of [[1, 6], [7, 12]]) {
        const group = items.filter(({ lesson }) => lesson.lesson_no >= start && lesson.lesson_no <= end);
        if (!group.length) continue;
        // 六下只有 9 課：標題寫實際的最後一課，不寫固定的 12
        const last = Math.max(...group.map(({ lesson }) => lesson.lesson_no));
        const details = h('details', { class: 'course-group' });
        details.appendChild(h('summary', { class: 'course-group__summary' }, [
          h('span', {}, `第 ${start}～${last} 課`),
          h('span', { class: 'course-group__count' }, `${group.length} 課`),
        ]));
        details.appendChild(makeGrid(group));
        // 依複習範圍的最後一課歸組
        appendReviews(details, volumes, (r) => r.to >= start && r.to <= end);
        container.appendChild(details);
      }
      const otherLessons = items.filter(({ lesson }) => lesson.lesson_no < 1 || lesson.lesson_no > 12);
      if (otherLessons.length) container.appendChild(makeGrid(otherLessons));
    } else {
      container.appendChild(makeGrid(items));
      // 一年級不分組：綜合複習接在課次後面
      appendReviews(container, volumes);
    }
  };

  if (grade.volumes.length <= 1) {
    // 只有一個冊別：畫面與加入下學期之前完全相同
    renderVolumeBody(root, lessons, grade.volumes);
  } else {
    // 同年級有上、下學期：依冊別分段，各段有標題，上學期在前，課次不混在一起
    const termRank = (v) => (TERM_ORDER[v.term] ?? 9);
    const ordered = [...grade.volumes].sort((a, b) => termRank(a) - termRank(b));
    for (const volume of ordered) {
      const items = lessons.filter((item) => item.volume === volume);
      if (!items.length) continue;
      const title = volumeSectionTitle(volume, grade.grade);
      const body = h('div', { class: 'course-volume__body' });
      renderVolumeBody(body, items, [volume]);
      root.appendChild(h('section', { class: 'course-volume', 'aria-label': title }, [
        h('div', { class: 'quiz-option-row course-volume__head' }, [
          h('h2', { class: 'course-volume__title' }, title),
          SpeakButton({ text: title, label: '聽', variant: 'speak-button--option' }),
        ]),
        body,
      ]));
    }
  }
  return root;
}
