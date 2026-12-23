// 「學會語詞」模組：三步依序呈現（一畫面一任務）
// 1. 看圖認識語詞（VocabularyCard，點選後顯示詞義）
// 2. 詞 ↔ 義配對（MatchingGame，3–5 題一組，多組依序進行）
// 3. 看義選詞（ChoiceQuiz，3–5 題一組，多組依序進行）
// 基礎／挑戰：以 word.level 欄位分層，缺欄位時依字數（≥3 字視為挑戰層）。
import { h, clear } from '../utils/dom.js';
import { StepJump } from '../components/StepJump.js';
import { shuffle as shuffled } from '../utils/shuffle.js';
import { VocabularyCard } from '../components/VocabularyCard.js';
import { MatchingGame } from '../components/MatchingGame.js';
import { MemoryGame } from '../components/MemoryGame.js';
import { getScaffoldLevel, shouldShowBackButton, EARLY_EXIT_LABEL } from '../utils/deviceSettings.js';
import { ChoiceQuiz } from '../components/ChoiceQuiz.js';
import { TaskBanner } from '../components/TaskBanner.js';
import { missingContentNotice } from './engine.js';
import { chunkRounds } from '../utils/chunk.js';
import { separateClashing, wordsClash } from '../utils/synonyms.js';
import { PronunciationNotice } from '../components/PronunciationNotice.js';


export function wordLevel(word) {
  if (word.level === 'challenge' || word.level === 'basic') return word.level;
  return word.word && word.word.length >= 3 ? 'challenge' : 'basic';
}

function pickDistractorWords(all, exclude, n) {
  const pool = all.filter((w) => w.word !== exclude.word && !wordsClash(w, exclude));
  return shuffled(pool).slice(0, n);
}

function buildChoiceItem(word, all) {
  const distractors = pickDistractorWords(all, word, 2);
  const options = shuffled([word, ...distractors].map((w) => w.word));
  return {
    id: `word-choice:${word.id || word.word}`,
    stem: `哪一個語詞的意思是「${word.meaning}」？`,
    options,
    answer: word.word,
    explanation: `「${word.word}」：${word.meaning}`,
    hints: vocabularyHints(word, options.length),
  };
}

/**
 * 語詞意思的三層提示：
 *   1 策略：找意思裡最重要的字
 *   2 縮小：把語詞放進挖空例句比一比，並劃掉一個選項（不指出答案用字）
 *   3 示範：把意思念出來，請他把每個語詞放進去說說看
 * 共有的字是從資料算的，沒有就只劃選項。
 */
export function vocabularyHints(word, optionCount) {
  // 第 2 層原本是「意思裡有『X』這個字，找哪個語詞也有」——等於指著答案
  // （2026-10-03 審查建議）。改成「放進句子比一比」：學生要自己代換、自己判斷。
  // 例句裡把目標詞挖空，才不會直接露出答案。
  const example = word.example_status === 'ready' || word.example_status === 'approved' ? String(word.example_sentence || '') : '';
  const blanked = example && example.includes(word.word) ? example.split(word.word).join('＿＿') : '';
  return [
    { text: '先找意思裡最重要的那幾個字。' },
    blanked
      ? { text: `放進句子比一比：「${blanked}」哪個語詞放進去最通順？`, eliminate: optionCount >= 3 ? 1 : 0 }
      : { text: '把每個語詞放進這個意思裡念念看，念起來不通的先劃掉。', eliminate: optionCount >= 3 ? 1 : 0 },
    { text: `聽一聽意思：「${word.meaning}」，把剩下的語詞放進去說說看。`, speak: word.meaning },
  ];
}

/**
 * @param {object} lesson
 * @param {() => void} onBack
 */
// 單課小考用：只出題、不畫面。和下面的 build*Activity 共用同一份出題邏輯，
// 題目才不會兩邊長得不一樣。
export function buildVocabularyQuizItems(lesson) {
  const words = (lesson.words || []).filter((w) => w.status === 'ready' && w.word && w.meaning);
  return words.map((w) => buildChoiceItem(w, words));
}

export function buildVocabularyActivity(lesson, onBack) {
  const words = (lesson.words || []).filter((w) => w.status === 'ready' && w.word && w.meaning);
  const basicFirst = [...words].sort((a, b) => (wordLevel(a) === wordLevel(b) ? 0 : wordLevel(a) === 'basic' ? -1 : 1));

  const recognitionRounds = chunkRounds(basicFirst);
  const matchingRounds = separateClashing(chunkRounds(basicFirst));
  const choiceRounds = chunkRounds(basicFirst).map((round) => round.map((w) => buildChoiceItem(w, words)));

  const steps = [];
  let jump = null;
  if (recognitionRounds.length > 0) steps.push('recognition');
  if (matchingRounds.length > 0) steps.push('matching');
  if (choiceRounds.length > 0) steps.push('choice');

  const container = h('div', {});
  let stepIndex = 0;
  let roundIndex = 0;

  function renderStep() {
    clear(container);
    jump?.update(stepIndex);
    if (steps.length === 0) {
      container.appendChild(missingContentNotice('學會語詞：教材審核中'));
      return;
    }
    const step = steps[stepIndex];
    const isLastStep = stepIndex === steps.length - 1;
    const stepLabel = `第 ${stepIndex + 1} 步／共 ${steps.length} 步`;

    if (step === 'recognition') {
      const isLastRound = roundIndex === recognitionRounds.length - 1;
      const canContinue = !isLastRound;
      container.appendChild(
        TaskBanner({
          label: `${recognitionRounds[roundIndex].some((w) => w.image) ? '看圖片認識語詞' : '認識語詞'}：點選卡片查看解釋`,
          step: stepLabel,
        }),
      );
      const grid = h('div', { class: 'card-grid' });
      for (const w of recognitionRounds[roundIndex]) grid.appendChild(VocabularyCard(w));
      container.appendChild(grid);
      const proceed = () => {
        if (canContinue) {
          roundIndex += 1;
        } else if (isLastStep) {
          onBack();
          return;
        } else {
          stepIndex += 1;
          roundIndex = 0;
        }
        renderStep();
      };
      if (canContinue) {
        const actions = h('div', { class: 'activity-round-actions' });
        // 「本課先完成」預設不顯示，由教師設定控制（見 utils/deviceSettings.js）
        if (shouldShowBackButton(EARLY_EXIT_LABEL)) {
          actions.appendChild(h('button', { class: 'btn btn--secondary', type: 'button', onclick: onBack }, EARLY_EXIT_LABEL));
        }
        actions.appendChild(h('button', { class: 'btn', type: 'button', onclick: proceed }, '加練下一組'));
        container.appendChild(actions);
      } else {
        container.appendChild(h('button', { class: 'btn', type: 'button', style: 'margin-top:16px', onclick: proceed }, isLastStep ? '完成' : '繼續：詞義配對'));
      }
      container.appendChild(PronunciationNotice());
    } else if (step === 'matching') {
      const isLastRound = roundIndex === matchingRounds.length - 1;
      container.appendChild(
        TaskBanner({ label: '把語詞和意思配對起來', step: roundIndex === 0 ? '' : '加練挑戰' }),
      );
      const pairs = matchingRounds[roundIndex].map((w) => ({ left: w.word, right: w.meaning }));
      container.appendChild(
        (getScaffoldLevel().unlockMemory ? MemoryGame : MatchingGame)({
          pairs,
          backLabel: isLastRound ? (isLastStep ? '回課程首頁' : '繼續：看義選詞') : '本課先完成',
          onContinue: isLastRound ? null : () => {
            roundIndex += 1;
            renderStep();
          },
          onBack: () => {
            if (!isLastRound) {
              onBack();
            } else if (isLastStep) {
              onBack();
            } else {
              stepIndex += 1;
              roundIndex = 0;
              renderStep();
            }
          },
        }),
      );
    } else if (step === 'choice') {
      const isLastRound = roundIndex === choiceRounds.length - 1;
      container.appendChild(
        TaskBanner({ label: '看意思選出正確的語詞', step: roundIndex === 0 ? '' : '加練挑戰' }),
      );
      container.appendChild(
        ChoiceQuiz({
          items: choiceRounds[roundIndex],
          backLabel: isLastRound ? '回課程首頁' : '本課先完成',
          onContinue: isLastRound ? null : () => {
            roundIndex += 1;
            renderStep();
          },
          onBack: () => {
            if (!isLastRound) {
              onBack();
            } else {
              onBack();
            }
          },
        }),
      );
    }
  }

  // 題組跳轉列放在 container 外面：各步驟會 clear(container)，列不能跟著被清掉
  jump = StepJump({ steps, moduleKey: 'vocabulary', onJump: (i) => { stepIndex = i; roundIndex = 0; renderStep(); } });
  renderStep();
  return h('div', {}, [jump.el, container]);
}
