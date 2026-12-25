import { buildPhraseBuilderActivity } from '../activities/phraseBuilder.js';
import { buildApplicationActivity } from '../activities/application.js';
import { LibraryStrategy } from '../components/LibraryStrategy.js';
import { MODULE_STRATEGY } from '../activities/strategyLibrary.js';
import { strategySeen, markStrategySeen, getScaffoldLevel } from '../utils/deviceSettings.js';
import { onStrategyNudge } from '../utils/strategyNudge.js';
import { buildWordReadingActivity } from '../activities/wordReading.js';
import { h, clear } from '../utils/dom.js';
import { SpeakButton, SpeakTip } from '../components/SpeakButton.js';
import { missingContentNotice } from '../activities/engine.js';
import { buildIdiomBuilderActivity } from '../components/IdiomBuilder.js';
import { buildMainIdeaActivity } from '../activities/mainIdea.js';
import { buildZhuyinTypingActivity } from '../activities/zhuyinTyping.js';
import { buildReadingActivity } from '../activities/reading.js';
import { buildCharactersActivity } from '../activities/characters.js';
import { buildVocabularyActivity } from '../activities/vocabulary.js';
import { buildSentencePracticeActivity } from '../activities/sentencePractice.js';
import { buildPolysemyActivity } from '../activities/polysemy.js';
import { buildListeningActivity } from '../activities/listening.js';
import { buildRhetoricActivity } from '../activities/rhetoric.js';
import { buildReviewActivity } from '../activities/review.js';
import { buildVisualSearchActivity } from '../activities/visualSearch.js';
import { buildPolyphonesActivity } from '../activities/polyphones.js';
import { buildLookalikesActivity } from '../activities/lookalikes.js';
import { buildExtensionLinks } from '../components/ExtensionLinks.js';
import { findModuleEntry, getModuleStatus, MODULE_REGISTRY, moduleColorVars } from '../activities/moduleRegistry.js';
import { StrategyCardCompact } from '../components/StrategyCard.js';
import { recordAttempt } from '../utils/records.js';
import { strategyFor } from '../activities/strategyCards.js';
import { saveModuleComplete, saveModuleStars, getLessonStars } from '../utils/storage.js';
import { startScoreSession, endScoreSession, setTransferMode } from '../utils/scoreSession.js';
import { startMistakeContext, endMistakeContext } from '../utils/mistakes.js';
import { computeModuleStars, starsMarkup } from '../utils/scoring.js';
import { celebrateComplete } from '../utils/celebrate.js';
import { moduleIconMarkup } from '../components/icons.js';
import { navigate } from '../router/router.js';
import { isPreview } from '../utils/preview.js';
import { volumeLabel, volumeHref } from '../utils/volumeLabel.js';
import { activeGuidedReading } from '../utils/guidedReading.js';

const ACTIVITY_BUILDERS = {
  characters: buildCharactersActivity,
  vocabulary: buildVocabularyActivity,
  sentence_practice: buildSentencePracticeActivity,
  idiom_builder: buildIdiomBuilderActivity,
  reading: buildReadingActivity,
  main_idea: buildMainIdeaActivity,
  zhuyin_typing: buildZhuyinTypingActivity,
  polysemy: buildPolysemyActivity,
  listening: buildListeningActivity,
  rhetoric: buildRhetoricActivity,
  polyphones: buildPolyphonesActivity,
  lookalikes: buildLookalikesActivity,
  review: buildReviewActivity,
  visual_search: buildVisualSearchActivity,
  word_reading: buildWordReadingActivity,
  phrase_builder: buildPhraseBuilderActivity,
  application: buildApplicationActivity,
};

/** 可開始的大項清單，用來算「本課星星 N／最高 M」的分母（M = 這些大項數 × 3）。 */
function availableModuleKeys(lesson) {
  return MODULE_REGISTRY.filter((entry) => {
    const s = getModuleStatus(lesson, entry);
    return s.code === 'available' || s.code === 'done';
  }).map((entry) => entry.key);
}

// 每個大項題目預設的技能標籤；題目自己帶 skill（讀懂課文依提問策略、找部首、選關聯詞）時以題目為準
const MODULE_SKILL = {
  characters: 'char:pronunciation', vocabulary: 'word:meaning', idiom_builder: 'idiom',
  sentence_practice: 'sentence:order', reading: 'reading:段落理解', main_idea: 'main-idea',
  zhuyin_typing: 'zhuyin', polysemy: 'polysemy', polyphones: 'polyphone', lookalikes: 'lookalike',
  listening: 'listening', rhetoric: 'rhetoric', review: 'review', visual_search: 'visual-search',
  word_reading: 'reading-aloud:word',
  phrase_builder: 'phrase:pattern',
  application: 'application:functional-reading',
};

export function ModulePage(lesson, moduleKey) {
  const entry = findModuleEntry(moduleKey);
  const mod = lesson.modules[moduleKey];
  const label = (mod && mod.label) || (entry && entry.label) || moduleKey;
  const status = entry ? getModuleStatus(lesson, entry) : { code: 'coming_soon', text: '即將推出' };
  // 四小站要讓地圖、課文、回饋同時看得到：版面加寬，並收掉上方的裝飾與小方法卡
  const guided = moduleKey === 'reading' && Boolean(activeGuidedReading(lesson));
  const root = h('div', { class: guided ? 'container container--guided' : 'container' });
  if (entry) {
    const colorVars = moduleColorVars(entry.color);
    root.setAttribute('style', Object.entries(colorVars).map(([k, v]) => `${k}:${v}`).join(';'));
  }
  root.appendChild(
    h('p', { class: 'breadcrumb' }, [
      h('a', { href: '#/' }, '首頁'),
      h('a', { href: volumeHref(lesson.volume) }, volumeLabel(lesson.volume)),
      h('a', { href: `#/lesson/${lesson.lesson_id}` }, `第 ${lesson.lesson_no} 課`),
      h('span', { class: 'breadcrumb__current' }, label),
    ]),
  );

  const playable = status.code === 'available' || status.code === 'done';
  if (!playable) {
    root.appendChild(h('h1', {}, label));
    root.appendChild(missingContentNotice(status.text));
    root.appendChild(
      h('a', { class: 'btn', href: `#/lesson/${lesson.lesson_id}`, style: 'margin-top:16px' }, '回課程首頁'),
    );
    return root;
  }

  if (entry && !guided) {
    root.appendChild(
      h('div', { class: 'module-page-strip', 'aria-hidden': 'true' }, [
        h('span', { class: 'module-page-strip__icon', html: moduleIconMarkup(entry.icon) }),
      ]),
    );
  }
  root.appendChild(
    h('div', { class: 'quiz-option-row' }, [
      h('h1', {}, label),
      SpeakButton({ text: label, label: '聽', variant: 'speak-button--option' }),
    ]),
  );
  if (!guided) { const tip = SpeakTip(); if (tip) root.appendChild(tip); }
  if (isPreview()) {
    root.appendChild(h('p', { class: 'meta' }, '預覽模式：待審（draft）內容會顯示並加「待審」標籤，正式上線不會出現。'));
  }

  // 學習策略先講一次，不只在答錯時才出現（見 activities/strategyCards.js）。
  // 收成一行「本關小方法」：首屏留給任務；第一次看「學方法」示範時整個藏起來，不重複
  const strategy = guided ? null : strategyFor(moduleKey);
  const strategyCard = strategy ? StrategyCardCompact({ text: strategy }) : null;
  if (strategyCard) root.appendChild(strategyCard);

  const onBack = () => navigate(`/lesson/${lesson.lesson_id}`);
  const activitySlot = h('div', {});
  root.appendChild(activitySlot);

  const builder = ACTIVITY_BUILDERS[moduleKey];
  if (builder) {
    startScoreSession(MODULE_SKILL[moduleKey] || null);
    // 錯題盒要知道這一題是哪一課哪一大項的（和 scoreSession 同一個模式）
    startMistakeContext(lesson.lesson_id, moduleKey);
    const onModuleDone = () => {
      const meta = endScoreSession();
      endMistakeContext();
      // 星星給學生（精熟導向），正確率留給教師（診斷用），兩套訊號刻意分開。
      recordAttempt(lesson.lesson_id, moduleKey, meta);
      const stars = computeModuleStars(meta);
      const { stars: bestStars, isNewRecord } = saveModuleStars(lesson.lesson_id, moduleKey, stars);
      saveModuleComplete(lesson.lesson_id, moduleKey);
      clear(activitySlot);
      activitySlot.appendChild(renderModuleCompleteSummary({ lesson, stars, bestStars, isNewRecord, onBack }));
    };
    // 學方法（CF 2026-10-04）：每個學生代碼第一次進這個關卡先看示範、一起做一步；
    // 之後顯示「再看一次方法」。學完方法後的題目記為遷移題。
    const strategyKey = MODULE_STRATEGY[moduleKey];
    const mountActivity = () => {
      clear(activitySlot);
      if (strategyCard) strategyCard.hidden = false;
      if (strategyKey) {
        // 不強制：第一次進來直接做題，方法鈕放在上面，想看再點
        const seen = strategySeen(moduleKey);
        const again = h('button', { class: `btn ${seen ? 'btn--ghost' : 'btn--secondary'} strategy-again`, type: 'button' }, seen ? '再看一次方法' : '先看這關的方法');
        again.addEventListener('click', showStrategy);
        activitySlot.appendChild(h('div', { class: 'strategy-again-row' }, [again]));
      }
      activitySlot.appendChild(builder(lesson, onModuleDone));
    };
    const showStrategy = () => {
      clear(activitySlot);
      if (strategyCard) strategyCard.hidden = true;
      activitySlot.appendChild(LibraryStrategy(strategyKey, () => {
        markStrategySeen(moduleKey);
        setTransferMode(true);
        mountActivity();
      }, () => mountActivity()));
    };
    // 支持組（或老師個別打開）：第一次自動示範，可跳過；其他組直接做題
    if (strategyKey && !strategySeen(moduleKey) && getScaffoldLevel().autoStrategy) showStrategy();
    else mountActivity();
    // 連續 2 題第一次就答錯、還沒看過方法 → 提醒一次
    onStrategyNudge(strategyKey ? () => {
      if (strategySeen(moduleKey) || activitySlot.querySelector?.('.strategy-nudge')) return;
      const go = h('button', { class: 'btn btn--secondary', type: 'button' }, '看看方法');
      const no = h('button', { class: 'btn btn--ghost', type: 'button' }, '不用了');
      const text = '這幾題有點難，要不要看看這關的方法？';
      const box = h('div', { class: 'strategy-nudge quiz-option-row', role: 'status' }, [
        h('p', { class: 'strategy-nudge__text' }, text),
        SpeakButton({ text, label: '聽', variant: 'speak-button--option' }),
        go, no,
      ]);
      go.addEventListener('click', showStrategy);
      no.addEventListener('click', () => box.remove?.() ?? box.parentNode?.removeChild(box));
      activitySlot.insertBefore(box, activitySlot.firstChild);
      box.scrollIntoView?.({ block: 'nearest' });
    } : null);
  } else {
    activitySlot.appendChild(missingContentNotice());
  }

  // 「認識生字」的筆順入口已放在第一步任務提示下方，讓學生開始看字時就能找到；其他延伸資源維持放在大項底部。
  const extensionLinks = moduleKey === 'characters' ? null : buildExtensionLinks(lesson, moduleKey);
  if (extensionLinks) root.appendChild(extensionLinks);

  return root;
}

/**
 * 大項完成後的星星摘要卡：這次得到幾顆星、整課累計、若刷新最佳紀錄加提示。
 * total=0（此大項沒有可判定題目，例如純瀏覽步驟）時不顯示星星列，只顯示完成訊息。
 */
function renderModuleCompleteSummary({ lesson, stars, bestStars, isNewRecord, onBack }) {
  const keys = availableModuleKeys(lesson);
  const lessonStars = getLessonStars(lesson.lesson_id, keys);
  const lessonStarsMax = keys.length * 3;

  const children = [
    h('div', { class: 'completion-feedback__badge', 'aria-hidden': 'true', html: DONE_BADGE }),
    h('h2', {}, '完成！'),
  ];
  if (bestStars > 0 || stars > 0) {
    children.push(
      h('div', { class: 'quiz-option-row', style: 'justify-content:center' }, [
        h('p', { class: 'completion-feedback__stars-label' }, '這次得到：'),
        h('span', { html: starsMarkup({ earned: stars, max: 3 }) }),
      ]),
    );
    if (isNewRecord) {
      children.push(h('p', { class: 'completion-feedback__new-record' }, '新紀錄！'));
    }
  }
  children.push(
    h('p', { class: 'meta' }, `本課累計星星：${lessonStars} ／ ${lessonStarsMax}`),
  );
  children.push(
    h('div', { class: 'card-grid', style: 'margin-top:16px' }, [
      h('button', { class: 'btn', type: 'button', onclick: onBack }, '回任務地圖'),
    ]),
  );

  const summary = h(
    'div',
    { class: 'completion-feedback completion-feedback--module', role: 'status', 'aria-live': 'polite' },
    children,
  );
  if (stars > 0) {
    celebrateComplete(summary, { moduleColor: 'var(--module-color)', isNewRecord, starsEarned: stars });
  }
  return summary;
}

const DONE_BADGE = `<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3l6-6.5"/></svg>`;
