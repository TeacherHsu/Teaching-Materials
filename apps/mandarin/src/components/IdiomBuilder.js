import { h, clear } from '../utils/dom.js';
import { StepJump } from './StepJump.js';
import { DragToSlot } from './DragToSlot.js';
import { ImageFrame } from './ImageFrame.js';
import { TaskBanner } from './TaskBanner.js';
import { SpeakButton } from './SpeakButton.js';
import { missingContentNotice } from '../activities/engine.js';
import { filterByStatus, isPreview } from '../utils/preview.js';
import { shuffle } from '../utils/shuffle.js';

const ROUND_SIZE_MAX = 5;
// 與 activities/review.js 同一套防呆寫法：純 Node（無 Vite）測試環境下
// import.meta.env 不存在，用 optional chaining 退回 '/'，不讓測試載入就先炸掉。
const BASE = (typeof import.meta !== 'undefined' ? import.meta.env?.BASE_URL : undefined) ?? '/';

function reviewPendingBadge() {
  return h('span', { class: 'review-pending-badge' }, '待審');
}

export function pickDistractors(all, excludeId, n, getLabel = (item) => item.id, excludedLabel = null) {
  const seen = new Set(excludedLabel === null ? [] : [excludedLabel]);
  return shuffle(all.filter((x) => x.id !== excludeId))
    .filter((item) => {
      const label = getLabel(item);
      if (seen.has(label)) return false;
      seen.add(label);
      return true;
    })
    .slice(0, n);
}

/**
 * 第一關：把生字拖進成語的空格（成語定義卡＋插圖，插圖若缺圖不塌陷）。
 * 只用 idioms[]（定義原文照登，status:"ready"，不需審核），任何時候都可上線。
 */
// 一般成語圖相對於本課資料夾；"/assets/..." 是沿用別冊的圖，交給 ImageFrame 接回 BASE_URL。
function idiomImageSrc(image, assetBase) {
  if (!image) return null;
  return image.startsWith('/') ? image : `${assetBase}${image}`;
}

function buildRound1(idioms, assetBase) {
  const usable = idioms.filter((idm) => idm.related_char && idm.idiom.includes(idm.related_char));
  const items = shuffle(usable)
    .slice(0, ROUND_SIZE_MAX)
    .map((idm) => {
      // 生字在成語裡出現幾次就留幾格（例：侃侃而談＝□□而談，CF 2026-10-06）。
      // 第一格是可以放字的格子，其餘格子跟著顯示同一個字；其他字照原樣顯示。
      const parts = idm.idiom.split(idm.related_char);
      const inlineSlot = h('button', {
        class: 'sentence-chip drag-to-slot__slot drag-to-slot__inline-slot',
        type: 'button',
        'aria-label': '成語中的答案空格，可將候選答案拖到這裡；點一下可以取消已放入的字',
      }, '＿');
      const inlineSlotWrap = h('span', { class: 'idiom-builder__inline-slot-wrap' }, [inlineSlot]);
      const mirrors = [];
      const lineChildren = [h('span', {}, `成語：${parts[0]}`)];
      parts.slice(1).forEach((rest, i) => {
        if (i === 0) lineChildren.push(inlineSlotWrap);
        else {
          const m = h('span', { class: 'sentence-chip drag-to-slot__inline-slot idiom-builder__mirror-slot', 'aria-hidden': 'true' }, '＿');
          mirrors.push(m);
          lineChildren.push(h('span', { class: 'idiom-builder__inline-slot-wrap' }, [m]));
        }
        if (rest) lineChildren.push(h('span', {}, rest));
      });
      // 放進第一格的字同步到其他格
      if (mirrors.length && typeof MutationObserver !== 'undefined') {
        new MutationObserver(() => { mirrors.forEach((m) => { m.textContent = inlineSlot.textContent; }); })
          .observe(inlineSlot, { childList: true, characterData: true, subtree: true });
      }
      const spoken = idm.idiom.split(idm.related_char).join('什麼');
      const context = h('div', { class: 'idiom-builder__card' }, [
        ImageFrame({ src: idiomImageSrc(idm.image, assetBase), alt: `「${idm.idiom}」插圖` }),
        h('p', { class: 'quiz-stem idiom-builder__idiom-line' }, lineChildren),
        // 空格念成「什麼」，不洩漏答案字
        h('div', { class: 'quiz-option-row' }, [
          h('p', { class: 'meta' }, idm.definition),
          SpeakButton({ text: `成語：${spoken}。意思是：${idm.definition}`, label: '聽', variant: 'speak-button--option' }),
        ]),
      ]);
      const distractorChars = pickDistractors(
        usable,
        idm.id,
        2,
        (item) => item.related_char,
        idm.related_char,
      ).map((d) => ({
        id: `char:${d.related_char}`,
        label: d.related_char,
      }));
      return {
        id: idm.id,
        context,
        inlineSlot,
        inlineSlotWrap,
        speakText: `成語：${idm.idiom.split(idm.related_char).join('＿')}。${idm.definition}`,
        slotLabel: '？',
        options: [{ id: `char:${idm.related_char}`, label: idm.related_char }, ...distractorChars],
        answerId: `char:${idm.related_char}`,
        slotInstruction: '點選正確的字，會直接填入成語中的空格；也可以拖曳到空格。',
        hint: '想一想這個成語的意思，哪一個字放進去最通順？',
        explanation: `「${idm.idiom}」：${idm.definition}`,
      };
    });
  return items;
}

/**
 * 第二關：把成語拖進生活語句的空格。用 idiom_sentences[]（改寫例句，status
 * 需 approved 才算生產環境可用；preview 模式下 draft 也顯示並加「待審」標籤）。
 */
function buildRound2(idioms, idiomSentences) {
  const idiomById = new Map(idioms.map((i) => [i.id, i]));
  const visible = filterByStatus(idiomSentences).filter((s) => {
    const idm = idiomById.get(s.idiom_id);
    return idm && s.rewritten && s.rewritten.includes(idm.idiom);
  });
  const usableIdioms = [...new Set(visible.map((s) => idiomById.get(s.idiom_id)))];

  const items = shuffle(visible)
    .slice(0, ROUND_SIZE_MAX)
    .map((s) => {
      const idm = idiomById.get(s.idiom_id);
      const [prefix, suffix] = s.rewritten.split(idm.idiom);
      const inlineSlot = h('button', {
        class: 'sentence-chip drag-to-slot__slot drag-to-slot__inline-slot',
        type: 'button',
        'aria-label': '句子中的成語空格，可將候選成語填入；點一下可以清除已填入的成語',
      }, '（　　）');
      const inlineSlotWrap = h('span', { class: 'idiom-builder__inline-slot-wrap' }, [inlineSlot]);
      const blanked = `${prefix}（　　）${suffix}`;
      const contextChildren = [h('p', { class: 'quiz-stem' }, [prefix, inlineSlotWrap, suffix])];
      if (s.status === 'draft') contextChildren.unshift(reviewPendingBadge());
      const context = h('div', { class: 'idiom-builder__card' }, contextChildren);
      const distractors = pickDistractors(usableIdioms, idm.id, 2).map((d) => ({ id: d.id, label: d.idiom }));
      return {
        id: s.id,
        context,
        inlineSlot,
        inlineSlotWrap,
        speakText: blanked,
        slotLabel: '（　　）',
        slotValue: (label) => `（${label}）`,
        options: [{ id: idm.id, label: idm.idiom }, ...distractors],
        answerId: idm.id,
        slotInstruction: '點選正確成語，會直接填入句中的括號；也可以拖曳到括號。',
        hint: `想一想「${idm.idiom}」的意思，放進句子裡通不通順？`,
        explanation: `「${idm.idiom}」：${idm.definition}`,
      };
    });
  return items;
}

/**
 * 「生字變成語」：兩關，一次只呈現一關（一畫面一任務）。
 * @param {object} lesson
 * @param {() => void} onBack
 */
export function buildIdiomBuilderActivity(lesson, onBack) {
  const idioms = lesson.idioms || [];
  // 圖檔路徑由資料明確指定（idioms[].image，例 "idioms/迫不及待.webp"），
  // 相對於 assets/<冊別代碼>/lesson<NN>/；不猜檔名。
  const assetBase = `${BASE}assets/${lesson.volume.code}/lesson${String(lesson.lesson_no).padStart(2, '0')}/`;
  const round1Items = buildRound1(idioms, assetBase);
  const round2Items = buildRound2(idioms, lesson.idiom_sentences || []);

  const rounds = [];
  if (round1Items.length >= 3) rounds.push({ key: 'round1', label: '第一關：生字變成語', items: round1Items });
  if (round2Items.length >= 3) rounds.push({ key: 'round2', label: '第二關：成語填句子', items: round2Items });

  const container = h('div', {});
  let roundIndex = 0;

  // 題組跳轉列（第一關／第二關）
  const jump = StepJump({ steps: rounds.map((r) => r.key), moduleKey: 'idiom_builder', onJump: (i) => { roundIndex = i; renderRound(); } });

  function renderRound() {
    clear(container);
    jump.update(roundIndex);
    if (rounds.length === 0) {
      container.appendChild(missingContentNotice('生字變成語：教材審核中（成語例句尚未核准）'));
      return;
    }
    const round = rounds[roundIndex];
    const isLast = roundIndex === rounds.length - 1;
    container.appendChild(TaskBanner({ label: round.label, step: `第 ${roundIndex + 1} 關／共 ${rounds.length} 關` }));
    if (round.key === 'round2' && isPreview() && round2Items.some((it) => it.context.querySelector?.('.review-pending-badge'))) {
      container.appendChild(h('p', { class: 'meta' }, '「待審」標籤只會在預覽模式顯示，正式上線只會出現教師核准過的內容。'));
    }
    container.appendChild(
      DragToSlot({
        items: round.items,
        dragEnabled: true,
        backLabel: isLast ? '回課程首頁' : '繼續：下一關',
        onBack: () => {
          if (isLast) {
            onBack();
          } else {
            roundIndex += 1;
            renderRound();
          }
        },
      }),
    );
  }

  renderRound();
  return h('div', {}, [jump.el, container]);
}
