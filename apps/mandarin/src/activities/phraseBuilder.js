// 照樣造短語（2026-10-05）：看圖理解 → 示範拆詞塊 → 點詞塊組短語 → 語意判定 → 小確認題。
//
// 教材原則：
// - 題目來自課次 JSON 的 sentence_patterns（官方「各課短語句型練習」）；詞塊拆分、圖片描述、
//   語意判定與回饋是本站編寫，放在 lesson.phrase_builders，status=draft 時只在預覽模式出現，
//   教師確認後改 approved。元件不寫任何教材內容，換課只改資料。
// - 判定完全資料化：accepted（說得通）、semantic_rejects（順序對但意思怪，附回饋）、
//   每一輪 rounds[i].answer（最符合圖片）。不呼叫任何外部 AI。
// - 三級提示：① 圖片線索 ② 句型線索（格子標出「怎麼樣的／什麼東西」）③ 刪掉多餘詞塊。
// - 答錯不重置：保留學生排好的詞塊，可以點格子拿掉、換一個。
import { h, clear } from '../utils/dom.js';
import { TaskBanner } from '../components/TaskBanner.js';
import { SpeakButton } from '../components/SpeakButton.js';
import { ImageFrame } from '../components/ImageFrame.js';
import { CompletionFeedback } from '../components/CompletionFeedback.js';
import { HintPanel } from '../components/HintPanel.js';
import { StepJump } from '../components/StepJump.js';
import { missingContentNotice } from './engine.js';
import { filterByStatus } from '../utils/preview.js';
import { recordOutcome } from '../utils/scoreSession.js';
import { speak } from '../utils/speech.js';
import { shuffle } from '../utils/shuffle.js';

const isFreeSlot = (slot) => !slot.fixed && slot.copy_of === undefined;
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

export function readyPhraseBuilders(lesson) {
  return filterByStatus(lesson.phrase_builders || []).filter((p) => p.slots?.length && p.rounds?.length && p.bank?.length);
}

export function canStartPhraseBuilder(lesson) {
  return readyPhraseBuilders(lesson).length > 0;
}

/**
 * 判定一組詞塊。回傳 kind：
 *   'fit'        結構對、意思通、而且最符合這張圖
 *   'ok-other'   結構對、意思通，但不是這張圖的意思
 *   'semantic'   結構對，意思不自然（附回饋）
 *   'structure'  位置放錯
 *   'incomplete' 還沒放滿
 */
export function judgePhrase(spec, round, chunks) {
  // 固定字（slots[i].fixed，例如「越」「的」）自動補上；
  // copy_of 的格子＝和另一格同一個詞（例如「想也不想」「一朵又一朵」），自動跟著填
  chunks = spec.slots.map((s, i) => (s.fixed ? s.fixed : chunks[i]));
  chunks = chunks.map((c, i) => (spec.slots[i].copy_of !== undefined ? chunks[spec.slots[i].copy_of] : c));
  if (chunks.length < spec.slots.length || chunks.some((c) => !c)) return { kind: 'incomplete' };
  const roleOf = (text) => spec.bank.find((b) => b.text === text)?.role;
  const free = (i) => !spec.slots[i].fixed && spec.slots[i].copy_of === undefined;
  if (!chunks.every((c, i) => !free(i) || roleOf(c) === spec.slots[i].role)) return { kind: 'structure' };
  if (same(chunks, round.answer)) return { kind: 'fit' };
  if ((spec.accepted || []).some((a) => same(a, chunks))) return { kind: 'ok-other' };
  const reject = (spec.semantic_rejects || []).find((r) => same(r.chunks, chunks));
  return { kind: 'semantic', feedback: reject?.feedback || '順序對了。想一想：平常會這樣說嗎？再看看圖片。' };
}

function chunkRow(chunks, slots, { showLabels = true } = {}) {
  return h('div', { class: 'phrase-chunks' }, chunks.map((c, i) => h('span', { class: `phrase-chunk phrase-chunk--${slots[i] && !isFreeSlot(slots[i]) ? 'fixed' : (slots[i]?.role || '')}` }, [
    showLabels && slots[i] && isFreeSlot(slots[i]) ? h('span', { class: 'phrase-chunk__label' }, slots[i].label) : null,
    h('span', { class: 'phrase-chunk__text' }, c),
  ].filter(Boolean))));
}

// 三步驟（2026-10-05 參考站「短語短句」分析後調整）：
//   ① 認識積木：課本短語一塊一塊放聲思考，最後「換你試試」換一塊（零壓力）
//   ② 一起想：第一張圖，每一格配一個引導問題（slots[i].ask），格子標籤看得到
//   ③ 看圖自己想：之後的圖，不給問題與標籤（第 2 級提示再打開）
// 圖還沒補上（rounds[].image.src 為 null）：圖框照留，用圖片描述代替圖，題目用語也不叫學生看圖。
export function withoutPicture(text) {
  return text
    .replace(/看圖：/g, '讀一讀，想一想：')
    .replace(/再看一次圖片?/g, '再讀一次')
    .replace(/再看看圖片/g, '再讀一讀')
    .replace(/這張圖片|這張圖/g, '這段話')
    .replace(/圖片裡|圖裡/g, '這段話裡')
    .replace(/和圖片/g, '和這段話');
}

const STAGES = ['認識積木', '一起想', '看圖自己想', '自己造一個'];

function stageBar(active, spec) {
  const pictured = (spec.rounds || []).some((r) => r.image?.src);
  const stages = pictured ? STAGES : STAGES.map((name) => name.replace('看圖', ''));
  return h('ol', { class: 'phrase-stages', 'aria-label': '照樣造短語的步驟' }, stages.map((name, i) => h('li', {
    class: `phrase-stages__item${i === active ? ' phrase-stages__item--now' : i < active ? ' phrase-stages__item--done' : ''}`,
    'aria-current': i === active ? 'step' : null,
  }, `${i < active ? '✓ ' : i === active ? '▶ ' : ''}${name}`)));
}

const isFree = isFreeSlot;

export function buildPhraseBuilderActivity(lesson, onBack) {
  const specs = readyPhraseBuilders(lesson);
  const container = h('div', {});
  if (!specs.length) {
    container.appendChild(missingContentNotice('照樣造短語：這一課的短語還在等老師確認'));
    return container;
  }
  const steps = specs.map((_, i) => `phrase-${i}`);
  let specIndex = 0;
  let correct = 0;
  let total = 0;
  let jump = null;

  function renderSpec() {
    clear(container);
    jump?.update(specIndex);
    const spec = specs[specIndex];
    let roundIndex = 0;
    let stage = 'demo';

    function finishRound() {
      if (roundIndex + 1 < spec.rounds.length) { roundIndex += 1; stage = 'build'; renderStage(); return; }
      if (stage !== 'create') { stage = 'create'; renderStage(); return; }
      if (specIndex + 1 < specs.length) { specIndex += 1; renderSpec(); return; }
      clear(container);
      container.appendChild(CompletionFeedback({ correct, total, onBack, backLabel: '回課程首頁' }));
    }

    function sayRow(text, cls = '') {
      return h('div', { class: `quiz-option-row phrase-feedback__row ${cls}` }, [
        h('p', {}, text),
        SpeakButton({ text, label: '聽', variant: 'speak-button--option' }),
      ]);
    }

    function renderStage() {
      clear(container);
      const round = spec.rounds[roundIndex];
      const guided = roundIndex === 0;
      const hasPicture = Boolean(round?.image?.src);
      const pic = (text) => (hasPicture ? text : withoutPicture(text));
      const pictureParts = () => [
        h('div', { class: 'phrase-image phrase-image--small' }, [ImageFrame({ src: round.image?.src || null, alt: round.image?.alt || '' })]),
        ...(!hasPicture && round.image?.alt ? [sayRow(`${round.image.alt}。`, 'phrase-scene')] : []),
      ];

      if (stage === 'demo') {
        // ① 認識積木：一塊一塊放聲思考
        container.appendChild(stageBar(0, spec));
        const head = spec.example.chunks.join('');
        // 示範短語出自課本才寫「課本」；本站自編的（source 寫明範例／示範自編）寫「例子」（CF 2026-12-22）
        const from = /(範例|示範).*自編/.test(spec.source || '') ? '例子' : '課本';
        container.appendChild(TaskBanner({ label: `認識積木：看看${from}的短語怎麼一塊一塊組成` }));
        container.appendChild(h('div', { class: 'quiz-option-row' }, [
          h('p', { class: 'phrase-demo__head' }, `${from}：${head}`),
          SpeakButton({ text: head, label: '聽', variant: 'speak-button--option' }),
        ]));
        const lines = [];
        spec.slots.forEach((slot, i) => {
          const c = spec.example.chunks[i];
          if (slot.fixed) lines.push({ upto: i, text: `「${slot.fixed}」不用換，照著放。` });
          else if (slot.copy_of !== undefined) lines.push({ upto: i, text: `這一塊和前面一樣，也放「${c}」。` });
          else lines.push({ upto: i, text: `這一塊要放「${slot.label}」，${from}放的是「${c}」。` });
        });
        lines.push({ upto: spec.slots.length - 1, text: `合起來就是：「${head}」。${spec.explain}` });
        let k = 0;
        const row = h('div', {});
        const think = h('div', { class: 'phrase-think' });
        const next = h('button', { class: 'btn btn--secondary', type: 'button' }, '');
        const tryBox = h('div', {});
        const drawDemo = () => {
          clear(row); clear(think);
          const shown = spec.example.chunks.map((c, i) => (i <= lines[k].upto ? c : '＿'));
          row.appendChild(chunkRow(shown, spec.slots));
          think.appendChild(sayRow(lines[k].text, 'phrase-think__row'));
          speak(lines[k].text);
          next.textContent = k + 1 < lines.length ? `下一塊（${k + 2}／${lines.length}）` : '換你試試';
        };
        // 學習策略：照樣造短語的核心＝「不變的照抄、可以換的換同一類、念念看通不通」。
        // 示範完先請學生自己點出「不變的字」（找出句型骨架），再換一塊試試。
        const hasFixed = spec.slots.some((s) => s.fixed);
        function findFixed(then) {
          clear(tryBox);
          tryBox.appendChild(sayRow('先找一找：哪幾塊照抄、不用換？點出來。'));
          const picked = new Set();
          const fb = h('div', {});
          const tiles = h('div', { class: 'phrase-bank' }, spec.example.chunks.map((c, i) => {
            const b = h('button', { class: 'phrase-tile', type: 'button', 'aria-pressed': 'false' }, c);
            b.addEventListener('click', () => {
              clear(fb);
              if (spec.slots[i].fixed) {
                picked.add(i); b.classList.add('phrase-tile--right'); b.setAttribute('aria-pressed', 'true'); b.disabled = true;
                const all = spec.slots.map((s, j) => (s.fixed ? j : -1)).filter((j) => j >= 0);
                if (all.every((j) => picked.has(j))) {
                  fb.appendChild(sayRow(`✓ 對！${all.map((j) => `「${spec.slots[j].fixed}」`).join('')}照抄。其他的格子可以換。`, 'phrase-feedback--right'));
                  then();
                } else fb.appendChild(sayRow('對！還有別的照抄的字嗎？', 'phrase-feedback--right'));
              } else {
                fb.appendChild(sayRow(`「${c}」是可以換的那一塊，換掉還是同一種說法。再找找看。`, 'phrase-feedback--try'));
              }
            });
            return b;
          }));
          tryBox.appendChild(tiles);
          tryBox.appendChild(fb);
        }
        next.addEventListener('click', () => {
          if (k + 1 < lines.length) { k += 1; drawDemo(); return; }
          next.hidden = true;
          if (hasFixed) {
            findFixed(() => {
              const go = h('button', { class: 'btn btn--secondary', type: 'button' }, '換你試試');
              go.addEventListener('click', () => { go.remove?.(); trySwap(); });
              tryBox.appendChild(h('div', { class: 'quiz-option-row' }, [go]));
            });
          } else trySwap();
        });
        function trySwap() {
          // 換你試試：換第一塊可以換的積木，選什麼都不扣分
          const at = spec.slots.findIndex(isFree);
          const slot = spec.slots[at];
          if (!hasFixed) clear(tryBox);
          const swapBox = h('div', {});
          tryBox.appendChild(swapBox);
          swapBox.appendChild(sayRow(`換你試試：換一塊「${slot.label}」，看看變成什麼短語。`));
          const out = h('div', {});
          const choices = h('div', { class: 'phrase-bank' }, spec.bank.filter((b) => b.role === slot.role).map((b) => {
            const btn = h('button', { class: 'phrase-tile', type: 'button' }, b.text);
            btn.addEventListener('click', () => {
              const chunks = spec.example.chunks.map((c, i) => (i === at ? b.text : (spec.slots[i].copy_of === at ? b.text : c)));
              const phrase = chunks.join('');
              const ok = (spec.accepted || []).some((a) => same(a, chunks));
              clear(out);
              out.appendChild(chunkRow(chunks, spec.slots));
              out.appendChild(sayRow(ok ? `✓ 「${phrase}」也說得通！換一塊，就是新的短語。` : `「${phrase}」說起來有點怪，再換一塊試試看。`, ok ? 'phrase-feedback--right' : 'phrase-feedback--try'));
            });
            return btn;
          }));
          swapBox.appendChild(choices);
          swapBox.appendChild(out);
        }
        const start = h('button', { class: 'btn btn--primary', type: 'button' }, '我知道了，開始練習');
        start.addEventListener('click', () => { stage = 'build'; renderStage(); });
        container.appendChild(row);
        container.appendChild(think);
        container.appendChild(h('div', { class: 'quiz-option-row' }, [next]));
        container.appendChild(tryBox);
        container.appendChild(h('div', { class: 'quiz-option-row phrase-start' }, [start]));
        drawDemo();
        return;
      }

      if (stage === 'build') {
        // ② 一起想（第一張圖）／③ 看圖自己想（之後的圖）
        container.appendChild(stageBar(guided ? 1 : 2, spec));
        container.appendChild(TaskBanner({
          label: hasPicture
            ? (guided ? '一起想：看圖，回答下面的問題，一塊一塊選積木' : '看圖自己想：組出和圖片一樣意思的短語')
            : (guided ? '一起想：讀句子，回答下面的問題，一塊一塊選積木' : '自己想：組出和句子一樣意思的短語'),
          step: spec.rounds.length > 1 ? `第 ${roundIndex + 1}／${spec.rounds.length} 題` : '',
        }));
        const [imageBox, ...description] = pictureParts();
        container.appendChild(imageBox);
        description.forEach((el) => container.appendChild(el));
        const scene = round.scene || (hasPicture ? round.image?.alt : '') || '';
        if (scene) container.appendChild(sayRow(scene, 'phrase-scene'));

        const picked = spec.slots.map((s) => s.fixed || null);
        const sync = () => spec.slots.forEach((s, i) => { if (s.copy_of !== undefined) picked[i] = picked[s.copy_of]; });
        const firstEmpty = () => picked.findIndex((p, i) => !p && isFree(spec.slots[i]));
        let attempts = 0;
        let hintLevel = 0;
        let hintUsed = false;
        let showLabels = guided;
        let showAsks = guided;
        let hidden = new Set();
        const answerRow = h('div', { class: 'phrase-answer', 'aria-label': '你的短語' });
        const askBox = h('div', { class: 'quiz-option-row phrase-asks' });
        const bankRow = h('div', { class: 'phrase-bank', role: 'group', 'aria-label': '積木' });
        const feedback = h('div', { class: 'phrase-feedback', role: 'status', 'aria-live': 'polite' });

        // 一次只問一個問題（工作記憶負荷低）：只顯示「現在這一格」的引導問題，放滿了就不顯示
        function drawAsks() {
          clear(askBox);
          const now = firstEmpty();
          const slot = now >= 0 ? spec.slots[now] : null;
          askBox.hidden = !showAsks || !slot?.ask;
          if (askBox.hidden) return;
          askBox.appendChild(h('p', { class: 'phrase-ask-now' }, [
            h('span', { class: 'phrase-ask-now__tag' }, '現在想'),
            h('span', {}, `${slot.ask}（放進「${slot.label}」）`),
          ]));
          askBox.appendChild(SpeakButton({ text: slot.ask, label: '聽', variant: 'speak-button--option' }));
        }
        function drawAnswer() {
          clear(answerRow);
          const now = firstEmpty();
          spec.slots.forEach((slot, i) => {
            const filled = picked[i];
            if (!isFree(slot)) {
              answerRow.appendChild(h('span', { class: 'phrase-slot phrase-slot--fixed', 'aria-label': slot.fixed ? `固定的字：${slot.fixed}` : `和前面一樣：${filled || '還沒放'}` }, [
                h('span', { class: 'phrase-slot__text' }, filled || '＿'),
              ]));
              return;
            }
            const b = h('button', {
              class: `phrase-slot phrase-slot--${slot.role}${filled ? ' phrase-slot--filled' : ''}${showAsks && i === now ? ' phrase-slot--now' : ''}`,
              type: 'button',
              'aria-label': filled ? `${slot.label}：${filled}，點一下拿掉` : `空格${showLabels ? `，要放「${slot.label}」` : ''}`,
            }, [
              showLabels ? h('span', { class: 'phrase-chunk__label' }, slot.label) : null,
              h('span', { class: 'phrase-slot__text' }, filled || '＿＿'),
            ].filter(Boolean));
            b.addEventListener('click', () => { if (picked[i]) { picked[i] = null; sync(); redraw(); } });
            answerRow.appendChild(b);
          });
        }
        function drawBank() {
          clear(bankRow);
          spec.bank.filter((c) => !hidden.has(c.text)).forEach((c) => {
            const used = spec.slots.some((s, i) => isFree(s) && picked[i] === c.text);
            const b = h('button', { class: `phrase-tile${used ? ' phrase-tile--used' : ''}`, type: 'button', disabled: used ? 'disabled' : null }, c.text);
            b.addEventListener('click', () => {
              const at = firstEmpty();
              if (at < 0 || used) return;
              picked[at] = c.text;
              sync();
              redraw();
            });
            bankRow.appendChild(b);
          });
        }
        // 策略自我檢核（三步驟）：① 不變的照抄 ② 換上同一類的詞 ③ 念念看通不通
        let readAloud = false;
        const stepsBox = h('ol', { class: 'phrase-steps', 'aria-label': '照樣造短語三步驟' });
        function drawSteps() {
          clear(stepsBox);
          const filled = firstEmpty() < 0;
          const items = [
            [spec.slots.some((x) => x.fixed) ? '不變的字照抄（虛線框已經放好）' : '看清楚有幾格', true],
            ['每一格換上同一類的詞', filled],
            ['念念看，通不通？', filled && readAloud],
          ];
          items.forEach(([text, done]) => stepsBox.appendChild(h('li', { class: `phrase-steps__item${done ? ' phrase-steps__item--done' : ''}` }, `${done ? '✓ ' : ''}${text}`)));
        }
        const sayIt = h('button', { class: 'btn btn--secondary', type: 'button' }, '念念看');
        sayIt.addEventListener('click', () => {
          const full = spec.slots.map((x, i) => (x.copy_of !== undefined ? picked[x.copy_of] : picked[i]) || '').join('');
          if (firstEmpty() >= 0) { say('先把格子放滿，再念念看。', 'phrase-feedback--info'); return; }
          speak(full); readAloud = true; drawSteps();
          say(`聽聽看：「${full}」。通順嗎？覺得可以就按「檢查」。`, 'phrase-feedback--info');
        });
        function redraw() { readAloud = false; drawAnswer(); drawAsks(); drawBank(); drawSteps(); clear(feedback); }

        const check = h('button', { class: 'btn btn--primary', type: 'button' }, '檢查');
        const reset = h('button', { class: 'btn', type: 'button' }, '重新開始');
        const hintBtn = h('button', { class: 'btn btn--ghost', type: 'button' }, '看提示（1／3）');
        reset.addEventListener('click', () => { spec.slots.forEach((s, i) => { picked[i] = s.fixed || null; }); redraw(); });
        const say = (text, cls) => { clear(feedback); feedback.appendChild(sayRow(text, cls)); };

        check.addEventListener('click', () => {
          const r = judgePhrase(spec, round, picked);
          if (r.kind === 'incomplete') { say('還有空格，先把格子放滿。', 'phrase-feedback--info'); return; }
          attempts += 1;
          // CF 2026-10-05：只要語境合理、結構正確就給過（不一定要和圖片一模一樣）
          if (r.kind === 'fit' || r.kind === 'ok-other') {
            const firstTry = attempts === 1 && !hintUsed;
            total += 1; if (firstTry) correct += 1;
            recordOutcome({ firstTry, revealed: false, skill: 'phrase:pattern' });
            const phrase = picked.join('');
            say(r.kind === 'fit'
              ? `✓ 很好！「${phrase}」這樣說很合理。`
              : `✓ 「${phrase}」也說得通！${pic('圖片裡')}的是「${round.answer.join('')}」，這樣說也可以。`, 'phrase-feedback--right');
            speak(`很好！${phrase}`);
            [sayIt, check, reset, hintBtn].forEach((b) => { b.hidden = true; b.disabled = true; });
            const go = h('button', { class: 'btn btn--primary', type: 'button' }, '下一步');
            go.addEventListener('click', () => { stage = 'check'; renderStage(); });
            feedback.appendChild(h('div', { class: 'quiz-option-row' }, [go]));
            return;
          }
          if (r.kind === 'semantic') say(pic(r.feedback), 'phrase-feedback--try');
          else {
            showLabels = true; drawAnswer();
            say(`位置放錯了。對照前面的例子：${spec.explain}`, 'phrase-feedback--try');
            feedback.appendChild(chunkRow(spec.example.chunks, spec.slots));
          }
        });

        hintBtn.addEventListener('click', () => {
          hintUsed = true;
          hintLevel += 1;
          let text = '';
          if (hintLevel === 1) {
            imageBox.classList.add('phrase-image--focus');
            text = pic(round.image_hint || '再看一次圖片，圖片裡最重要的是什麼？');
          } else if (hintLevel === 2) {
            showLabels = true; showAsks = true; drawAnswer(); drawAsks();
            text = `看格子上的字：${spec.slots.map((s) => `「${s.fixed || (s.copy_of !== undefined ? '同上' : s.label)}」`).join('＋')}。`;
          } else {
            const keep = new Set(round.answer);
            spec.slots.filter(isFree).forEach((slot) => {
              const extra = spec.bank.find((c) => c.role === slot.role && !keep.has(c.text));
              if (extra) keep.add(extra.text);
            });
            hidden = new Set(spec.bank.map((c) => c.text).filter((t) => !keep.has(t)));
            picked.forEach((t, i) => { if (t && isFree(spec.slots[i]) && hidden.has(t)) picked[i] = null; });
            sync(); drawAnswer(); drawBank();
            text = '拿掉了一些用不到的積木，在剩下的裡面選。';
          }
          clear(feedback);
          feedback.appendChild(HintPanel({ message: text }));
          hintBtn.textContent = `看提示（${Math.min(hintLevel + 1, 3)}／3）`;
          hintBtn.hidden = hintLevel >= 3;
        });

        redraw();
        container.appendChild(stepsBox);
        container.appendChild(askBox);
        container.appendChild(answerRow);
        container.appendChild(bankRow);
        container.appendChild(h('div', { class: 'quiz-option-row phrase-actions' }, [sayIt, check, reset, hintBtn]));
        container.appendChild(feedback);
        return;
      }

      if (stage === 'create') {
        // ④ 自己造一個：沒有圖、沒有標準答案，用學過的方法自己組一個說得通的新短語（遷移，不計分）
        container.appendChild(stageBar(3, spec));
        container.appendChild(TaskBanner({ label: '自己造一個：用同樣的方法，組一個你自己的短語' }));
        container.appendChild(sayRow('不變的照抄，可以換的格子換上你想到的詞，念念看通不通。'));
        const picked = spec.slots.map((x) => x.fixed || null);
        const sync = () => spec.slots.forEach((x, i) => { if (x.copy_of !== undefined) picked[i] = picked[x.copy_of]; });
        const firstEmpty = () => picked.findIndex((p, i) => !p && isFree(spec.slots[i]));
        const answerRow = h('div', { class: 'phrase-answer' });
        const bankRow = h('div', { class: 'phrase-bank', role: 'group', 'aria-label': '積木' });
        const fb = h('div', { class: 'phrase-feedback', role: 'status', 'aria-live': 'polite' });
        const draw = () => {
          clear(answerRow); clear(bankRow); clear(fb);
          spec.slots.forEach((slot, i) => {
            if (!isFree(slot)) { answerRow.appendChild(h('span', { class: 'phrase-slot phrase-slot--fixed' }, [h('span', { class: 'phrase-slot__text' }, picked[i] || '＿')])); return; }
            const b = h('button', { class: `phrase-slot phrase-slot--${slot.role}${picked[i] ? ' phrase-slot--filled' : ''}`, type: 'button' }, [
              h('span', { class: 'phrase-chunk__label' }, slot.label), h('span', { class: 'phrase-slot__text' }, picked[i] || '＿＿'),
            ]);
            b.addEventListener('click', () => { if (picked[i]) { picked[i] = null; sync(); draw(); } });
            answerRow.appendChild(b);
          });
          spec.bank.forEach((c) => {
            const used = spec.slots.some((x, i) => isFree(x) && picked[i] === c.text);
            const b = h('button', { class: `phrase-tile${used ? ' phrase-tile--used' : ''}`, type: 'button', disabled: used ? 'disabled' : null }, c.text);
            b.addEventListener('click', () => { const at = firstEmpty(); if (at < 0) return; picked[at] = c.text; sync(); draw(); });
            bankRow.appendChild(b);
          });
        };
        const check = h('button', { class: 'btn btn--primary', type: 'button' }, '檢查');
        check.addEventListener('click', () => {
          const r = judgePhrase(spec, { answer: [] }, picked);
          clear(fb);
          if (r.kind === 'incomplete') { fb.appendChild(sayRow('還有空格，先把格子放滿。', 'phrase-feedback--info')); return; }
          if (r.kind === 'ok-other' || r.kind === 'fit') {
            const phrase = picked.join('');
            fb.appendChild(sayRow(`✓ 你自己造出「${phrase}」！這就是照樣造短語。`, 'phrase-feedback--right'));
            speak(phrase);
            check.hidden = true; check.disabled = true;
            const go = h('button', { class: 'btn btn--primary', type: 'button' }, '下一步');
            go.addEventListener('click', finishRound);
            fb.appendChild(h('div', { class: 'quiz-option-row' }, [go]));
          } else if (r.kind === 'semantic') fb.appendChild(sayRow(r.feedback, 'phrase-feedback--try'));
          else { fb.appendChild(sayRow(`位置放錯了。對照前面的例子：${spec.explain}`, 'phrase-feedback--try')); fb.appendChild(chunkRow(spec.example.chunks, spec.slots)); }
        });
        const skip = h('button', { class: 'btn btn--ghost', type: 'button' }, '先跳過');
        skip.addEventListener('click', finishRound);
        draw();
        container.appendChild(answerRow);
        container.appendChild(bankRow);
        container.appendChild(h('div', { class: 'quiz-option-row phrase-actions' }, [check, skip]));
        container.appendChild(fb);
        return;
      }

      if (stage === 'check') {
        // 小確認：排得對不代表意思合理
        const c = round.check;
        if (!c) { finishRound(); return; }
        container.appendChild(stageBar(guided ? 1 : 2, spec));
        container.appendChild(TaskBanner({ label: '想一想：意思合不合理？' }));
        pictureParts().forEach((el) => container.appendChild(el));
        container.appendChild(h('div', { class: 'quiz-option-row' }, [
          h('p', { class: 'quiz-stem' }, pic(c.prompt)),
          SpeakButton({ text: pic(c.prompt), label: '聽題目', variant: 'speak-button--option' }),
        ]));
        const fb = h('div', { class: 'phrase-feedback', role: 'status', 'aria-live': 'polite' });
        const opts = h('div', { class: 'quiz-options' });
        // 資料把合理的那句寫在第一個，畫面要洗牌
        shuffle(c.options).forEach((o) => {
          const b = h('button', { class: 'quiz-option', type: 'button' }, o.text);
          b.addEventListener('click', () => {
            clear(fb);
            fb.appendChild(sayRow(`${o.correct ? '✓ ' : '再想想：'}${pic(o.feedback)}`, o.correct ? 'phrase-feedback--right' : 'phrase-feedback--try'));
            if (o.correct) {
              opts.querySelectorAll?.('button').forEach((x) => { x.disabled = true; });
              b.classList.add('quiz-option--correct');
              const go = h('button', { class: 'btn btn--primary', type: 'button' }, '下一步');
              go.addEventListener('click', finishRound);
              fb.appendChild(h('div', { class: 'quiz-option-row' }, [go]));
            } else {
              b.disabled = true;
            }
          });
          opts.appendChild(h('div', { class: 'quiz-option-row' }, [b, SpeakButton({ text: o.text, label: '聽選項', variant: 'speak-button--option' })]));
        });
        container.appendChild(opts);
        container.appendChild(fb);
      }
    }
    renderStage();
  }

  jump = StepJump({ steps, moduleKey: 'phrase_builder', onJump: (k) => { specIndex = k; renderSpec(); } });
  renderSpec();
  return h('div', {}, [jump.el, container]);
}
