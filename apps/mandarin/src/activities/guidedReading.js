// 「讀懂課文」四小站：讀之前 → 一小段一小段讀 → 連起來 → 說出來。
// 設計稿：sped-os docs/specs/2026-12-25-reading-four-stations-design.md
// 一年級短課文版（form: 'short'）：docs/specs/2026-12-25-reading-four-stations-short-design.md，選重點改成選圖，表格改成排圖。
// 原則：先讀、再想，最後才看到整理好的重點。重點卡由學生選出來才放進地圖。
import { h, clear } from '../utils/dom.js';
import { getReading, isUnlocked } from '../utils/classroomKey.js';
import { getOverride, getScaffoldLevel, getScaffoldLevelKey, reciteZhuyinOn } from '../utils/deviceSettings.js';
import { speak, cancelSpeaking } from '../utils/speech.js';
import { playCorrectSound } from '../utils/celebrate.js';
import { recordOutcome, restoreOutcomes } from '../utils/scoreSession.js';
import { isPreview } from '../utils/preview.js';
import { navigate } from '../router/router.js';
import {
  sentencesByPara, clueCandidates, levelOptions, createAttempt, toOutcome, praiseFor, stationSummary,
  newProgress, loadGuidedProgress, saveGuidedProgress, clearGuidedProgress,
} from '../utils/guidedReading.js';
import { richZhuyin } from '../utils/richZhuyin.js';
import { SpeakButton } from '../components/SpeakButton.js';
import { ImageFrame } from '../components/ImageFrame.js';
import { FeedbackNote } from '../components/FeedbackNote.js';
import { StationTrail } from '../components/StationTrail.js';
import { StoryMap, STORY_ICONS } from '../components/StoryMap.js';
import { ClueText } from '../components/ClueText.js';
import { GuidedChoice } from '../components/GuidedChoice.js';
import { PictureOrder } from '../components/PictureOrder.js';

const STATIONS = ['讀之前', '一小段一小段讀', '連起來', '說出來'];
const SHORT_STATIONS = ['猜一猜', '讀一讀', '排一排', '說一說'];
const small = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const MARKS = {
  eye: small('<path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>'),
  heart: small('<path d="M12 20C5 15 3 12 3 8.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1C21 12 19 15 12 20z"/>'),
  hand: small('<path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V5.5a1.5 1.5 0 0 1 3 0V12V8.5a1.5 1.5 0 0 1 3 0V15c0 4-3 6-6 6-4 0-5-2-8-7 1-1.5 2-1.5 3 0"/>'),
  person: small('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-7 8-7s8 2 8 7"/>'),
  bubble: small('<path d="M4 5h16v11H11l-5 4v-4H4z"/>'),
  book: small('<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'),
  star: small('<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>'),
  clock: small('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
};
// 第 3 站的表格欄位。每一課可以在資料裡換成適合文體的欄位（例：兩個人對比、節日和希望）
const STORY_COLUMNS = [{ key: 'see', label: '看到', icon: 'eye' }, { key: 'feel', label: '覺得', icon: 'heart' }, { key: 'act', label: '動手', icon: 'hand' }];

// 空格念成「什麼」，不然語音會略過或念出符號
const aloud = (text) => text.replace(/＿+/gu, '什麼');
const speaker = (text) => SpeakButton({ text: aloud(text), variant: 'speak-button--option' });
/** 記下這個元素要念的字，支持層換畫面時會自動念。 */
const says = (el, text) => { el.sayText = aloud(text); return el; };
const withSpeaker = (el, text) => h('div', { class: 'guided-choice__row' }, [el, speaker(text)]);

export function buildGuidedReadingActivity(lesson, guided, onBack) {
  const lessonId = lesson.lesson_id;
  const level = getScaffoldLevel();
  const levelKey = getScaffoldLevelKey();
  const count = Math.max(2, level.optionCount);
  const reading = isUnlocked() ? getReading(lessonId) : null;
  const byPara = reading ? sentencesByPara(reading) : null;
  const showZhuyin = reciteZhuyinOn(lesson.volume?.grade);
  const segments = guided.segments;
  const short = guided.form === 'short';
  // 一年級還在學認字：標準程度也把題目念出來，除非老師自己關掉
  const autoRead = level.autoRead || (short && levelKey === 'standard' && getOverride('autoRead') !== false);
  const rich = richZhuyin(showZhuyin ? guided.zhuyin : null);
  const button = (text, onclick, kind = 'primary') => h('button', { class: `btn btn--${kind}`, type: 'button', onclick }, rich(text));
  const ask = (text) => says(h('div', { class: 'guided-ask' }, [h('p', { class: 'guided-ask__text' }, rich(text)), speaker(text)]), text);
  const note = (opts) => says(FeedbackNote({ ...opts, rich }), opts.text);

  const saved = loadGuidedProgress(lessonId);
  let progress = saved || newProgress();
  let panel = null; // 目前的課文面板

  const map = StoryMap([
    ...(short ? [] : [{ id: 'opening', label: guided.opening.label, icon: guided.opening.icon, image: guided.opening.image }]),
    ...segments.map((s) => ({ id: s.id, label: s.label, icon: s.icon, image: s.image })),
  ], rich);
  const trail = StationTrail(short ? SHORT_STATIONS : STATIONS, rich);
  const textSide = h('div', { class: 'guided__text' });
  const taskSide = h('div', { class: 'guided__task', tabindex: '-1' });
  const body = h('div', { class: 'guided__body' }, [textSide, taskSide]);
  const root = h('div', { class: short ? 'guided guided--short' : 'guided' }, [
    isPreview() && guided.status === 'draft' ? h('span', { class: 'review-pending-badge' }, '待審') : null,
    trail.el, map.el, body,
  ]);

  // 換小段、放卡片時把地圖捲進畫面：卡片變亮是這裡最重要的回饋，不能發生在看不到的地方
  const showMap = () => root.scrollIntoView?.({ block: 'start' });
  // 作答時地圖縮成一條，把位置讓給課文；放卡片時再展開成大圖
  const compactMap = (on) => root.classList.toggle('guided--work', on);
  const save = () => saveGuidedProgress(lessonId, progress);
  /** 換掉任務區，不自動念（正在念課文或自己安排朗讀時用）。 */
  const show = (...nodes) => {
    clear(taskSide);
    nodes.filter(Boolean).forEach((n) => taskSide.appendChild(n));
    taskSide.scrollTop = 0;
    // 按鈕被換掉後焦點會掉回網頁最上面；移到任務區，鍵盤使用者才能接著操作
    taskSide.focus?.({ preventScroll: true });
  };
  /** 念一段話；先停下課文，兩邊才不會互相切斷。 */
  const say = (text) => { panel?.stop(); cancelSpeaking(); return speak(text); };
  /** 換掉任務區；支持層把題目和回饋念出來。 */
  const task = (...nodes) => {
    show(...nodes);
    const text = nodes.map((n) => n?.sayText).filter(Boolean).join('');
    if (autoRead && text) say(text);
  };
  const pauseButton = () => button('先休息，下次接著做', () => { panel?.stop(); cancelSpeaking(); navigate(`/lesson/${lessonId}`); }, 'ghost');
  const results = (prefix) => progress.outcomes.filter((o) => o.id.startsWith(prefix)).map((o) => o.result);

  /** 這一題的作答狀態。答錯或用提示時立刻存，離開再回來才不會變成獨立答對。 */
  const attemptFor = (id) => createAttempt(level.wrongLimit, progress.pending?.[id], (state) => {
    if (progress.outcomes.some((o) => o.id === id)) return;
    progress.pending = { ...progress.pending, [id]: state };
    save();
  });
  const stopReading = () => { panel?.stop(); cancelSpeaking(); };

  function resolve(id, result, skill) {
    // 同一題只記一次：重新整理後再做同一段，不重複計分
    if (progress.outcomes.some((o) => o.id === id)) return;
    progress.outcomes.push({ id, result });
    if (progress.pending) delete progress.pending[id];
    recordOutcome({ ...toOutcome(result), skill });
    save();
  }

  function setText(paras, groups) {
    panel?.stop();
    panel = null;
    clear(textSide);
    if (byPara && paras.every((p) => byPara.has(p))) {
      panel = ClueText({ byPara, paras, groups, showZhuyin });
      textSide.appendChild(panel.el);
    } else {
      textSide.appendChild(ask(`打開課本，讀第 ${paras.join('、')} 段。`));
      textSide.appendChild(h('p', { class: 'meta' }, '（老師在「課文點讀」輸入教室密碼後，這裡會直接顯示課文。）'));
    }
    textSide.hidden = false;
  }
  function hideText() {
    panel?.stop();
    panel = null;
    clear(textSide);
    textSide.hidden = true;
  }

  function wordCard({ word, plain }) {
    const data = (lesson.words || []).find((w) => w.word === word) || { word, meaning: '' };
    // 短課文版可以換成一年級看得懂的說法
    const meaning = [guided.plain?.[word] || data.meaning, plain].filter(Boolean).join('。').replace(/。。/gu, '。');
    return says(h('div', { class: 'guided-word' }, [
      data.image ? ImageFrame({ src: data.image, alt: word }) : null,
      h('div', {}, [
        h('p', { class: 'guided-word__title' }, rich(word)),
        h('p', { class: 'guided-word__meaning' }, rich(meaning)),
        speaker(`${word}。${meaning}`),
      ]),
    ]), `${word}。${meaning}`);
  }

  // ── 第 1 站：讀之前 ────────────────────────────────
  function before() {
    trail.go(0);
    compactMap(true);
    map.current(short ? null : 'opening');
    hideText();
    const words = guided.words || [];
    const showWord = (i) => {
      if (i >= words.length) { if (short) predict(); else openingRead(); return; }
      task(ask('先認識一個語詞。'), wordCard(words[i]), button(i + 1 < words.length ? '下一個語詞' : short ? '猜一猜' : '開始讀', () => showWord(i + 1)));
    };
    showWord(0);
  }

  function openingRead() {
    const { paras, card, note } = guided.opening;
    const groups = byPara ? paras.flatMap((para) => [{ para, sentences: (byPara.get(para) || []).map((_, i) => i) }]) : [];
    setText(paras, groups);
    if (panel && level.autoRead) panel.readAll();
    const present = panel && level.autoRead ? show : task;
    present(
      ask('先讀這一段。'),
      panel ? button('念給我聽', () => panel.readAll(), 'secondary') : null,
      button('我讀完了', () => {
        panel?.stop();
        compactMap(false);
        showMap();
        map.fill('opening', card, true);
        task(ask(note), button('猜一猜', predict));
      }),
    );
  }

  function predict() {
    const { stem, options } = guided.opening.predict;
    compactMap(true);
    showMap();
    const pick = (i) => {
      progress = { ...progress, station: 1, segment: 0, predict: i };
      save();
      task(note({ tone: 'found', title: '記下來了', text: '你有自己的想法了。帶著它往下讀，看看課文怎麼說。' }), button('開始讀', short ? readWhole : readSegment));
    };
    task(ask(stem), says(h('div', { class: 'guided-choice__options' }, options.map((o, i) => (
      withSpeaker(h('button', { class: 'guided-choice__option', type: 'button', onclick: () => pick(i) }, rich(o)), o)))), `${options.join('。')}。`));
  }

  /** 短課文先聽完整課，知道全貌再一段一段找。 */
  function readWhole() {
    setText([...new Set(segments.flatMap((s) => s.paras))], segments.flatMap((s) => s.groups));
    if (panel && autoRead) panel.readAll();
    const present = panel && autoRead ? show : task;
    present(
      ask(panel ? '先把整課聽一遍。' : '先把整課讀一遍。'),
      panel ? button('念給我聽', () => panel.readAll(), 'secondary') : null,
      button(panel ? '我聽完了' : '我讀完了', readSegment),
    );
  }

  // ── 第 2 站：一小段一小段讀 ─────────────────────────
  function readSegment() {
    const seg = segments[progress.segment];
    trail.go(1, `（${progress.segment + 1}／${segments.length}）`);
    map.current(seg.id);
    setText(seg.paras, seg.groups);
    compactMap(true);
    showMap();
    // 三段以上的小段，一次多出現一段，減少一眼看到的字
    const gradual = panel && seg.paras.length > 2 && !seg.together; // together：書信結尾這種一行一段的，一次全部出現
    let shown = gradual ? 1 : seg.paras.length;
    const wordSlot = h('div', { class: 'guided__fix' });
    const step = () => {
      const latest = seg.paras[shown - 1];
      const listen = () => (gradual ? panel.readPara(latest) : panel.readAll());
      panel?.showThrough(shown);
      if (panel && level.autoRead) listen();
      const present = panel && level.autoRead ? show : task;
      present(
        ask('讀一讀，或是聽一聽。'),
        panel ? button('念給我聽', listen, 'secondary') : null,
        button(shown < seg.paras.length ? '再往下讀' : '我讀完了', () => {
          panel?.stop();
          if (shown < seg.paras.length) { shown += 1; step(); } else if (short) findClue(seg); else checkSelf(seg);
        }),
        short ? button('看語詞', () => {
          const cards = seg.words.map((word) => wordCard({ word }));
          panel?.stop();
          clear(wordSlot);
          cards.forEach((c) => wordSlot.appendChild(c));
          if (autoRead) say(cards.map((c) => c.sayText).join('。'));
        }, 'ghost') : null,
        short ? wordSlot : null,
      );
    };
    step();
  }

  function checkSelf(seg) {
    task(ask('這一段，你讀懂了嗎？'), h('div', { class: 'guided__pair' }, [
      button('我懂了', () => findClue(seg), 'secondary'),
      button('還不太懂', () => fixUp(seg), 'secondary'),
    ]));
  }

  function fixUp(seg) {
    const slot = h('div', { class: 'guided__fix' });
    const put = (...nodes) => { clear(slot); nodes.forEach((n) => slot.appendChild(n)); };
    let at = 0;
    const oneByOne = () => {
      panel.read([at]);
      put(button(at + 1 < panel.size ? '下一句' : '從頭再來', () => { at = (at + 1) % panel.size; oneByOne(); }, 'secondary'));
    };
    task(
      note({ tone: 'found', title: '好方法', text: '你發現有地方不清楚，這很重要。選一個方法再讀一次。' }),
      h('div', { class: 'guided__pair' }, [
        panel ? button('再聽一次', () => { clear(slot); panel.readAll(); }, 'secondary') : null,
        button('看難詞', () => {
          const cards = seg.words.map((word) => wordCard({ word }));
          panel?.stop();
          put(...cards);
          if (level.autoRead) say(cards.map((c) => c.sayText).join('。'));
        }, 'secondary'),
        panel ? button('一句一句看', () => { at = 0; oneByOne(); }, 'secondary') : null,
      ]),
      slot,
      button('我準備好了', () => findClue(seg)),
    );
  }

  function findClue(seg) {
    panel?.stop();
    if (!panel) {
      task(ask(seg.clue.stem), ask('在課本上找出線索，指給老師或同學看。'), button('我找到了', () => pickGist(seg)));
      return;
    }
    if (seg.demo && level.autoStrategy && progress.segment === 0 && !results(`${seg.id}:clue`).length) demo(seg);
    else clueTask(seg);
  }

  function demo(seg, i = 0) {
    const frame = seg.demo[i];
    panel.clearMarks();
    if (frame.dim) panel.dimPara(frame.dim);
    say(frame.text);
    const last = i + 1 >= seg.demo.length;
    show(
      h('p', { class: 'guided__think' }, rich('看我怎麼想')), ask(frame.text),
      button(last ? '換我找' : '下一步', () => (last ? clueTask(seg) : demo(seg, i + 1))),
      last ? null : button('跳過', () => clueTask(seg), 'ghost'),
    );
  }

  function clueTask(seg) {
    const { clue } = seg;
    const attempt = attemptFor(`${seg.id}:clue`);
    const hints = [
      { text: clue.hints[0] },
      { text: clue.hints[1], on: () => panel.focusPara(clue.locate) },
      { text: '線索畫出來了，點一下它。', on: () => panel.mark([clue.answer]) },
    ];
    let hintAt = 0;
    const slot = h('div', { class: 'guided-choice__feedback' });
    const reply = (tone, text, ...more) => {
      clear(slot);
      slot.appendChild(FeedbackNote({ tone, text, rich }));
      more.forEach((n) => slot.appendChild(n));
      taskSide.scrollTop = 0;
      stopReading();
      if (autoRead) say(text);
    };
    // 自己按示範算用過幫助；支持層第一次自動播的示範是教學，不算
    const demoButton = seg.demo && !level.autoStrategy ? button('看怎麼找', () => { attempt.help(); demo(seg); }, 'ghost') : null;
    const hintButton = button('看提示', () => {
      attempt.help();
      if (demoButton) demoButton.hidden = true;
      reply('hint', nextHint());
    }, 'ghost');
    function nextHint() {
      const hint = hints[hintAt];
      if (!hint) return ''; // 提示都看過了，只說明錯在哪裡
      hintAt += 1;
      hintButton.hidden = hintAt >= hints.length;
      hint.on?.();
      return hint.text;
    }

    const tools = h('div', { class: 'guided__tools' }, [
      h('p', { class: 'guided__how' }, rich(levelKey === 'challenge' ? '在課文裡點出線索。' : '點一個有虛線框的句子。')),
      hintButton,
      demoButton,
    ]);

    const onPick = (index) => {
      const accepted = clue.accept?.[index];
      if (index === clue.answer || accepted) {
        const result = attempt.result();
        panel.endPick();
        panel.clearMarks();
        panel.mark(accepted ? [clue.answer, index] : [index]);
        tools.hidden = true;
        if (result !== 'revealed') playCorrectSound();
        resolve(`${seg.id}:clue`, result, clue.skill);
        reply(result === 'revealed' ? 'shown' : 'found', accepted || praiseFor(result, clue.praise, attempt.helped()), button(short ? '選一張圖' : '選出重點', () => pickGist(seg)));
        return;
      }
      const why = clue.wrong?.[index] || '這句說的是別的事。';
      panel.miss(index);
      if (demoButton) demoButton.hidden = true;
      if (attempt.miss() === 'reveal') {
        tools.hidden = true;
        panel.startPick([clue.answer], onPick);
        panel.mark([clue.answer]);
        reply('shown', `${why}線索在畫起來的這一句，點一下它，我們繼續。`);
      } else {
        reply('retry', short ? why : `${why}${nextHint()}`);
      }
    };
    panel.startPick(clueCandidates(clue, seg.groups.length, levelKey), onPick);
    task(
      ask(clue.stem),
      slot, tools,
    );
  }

  function pickGist(seg) {
    const { gist } = seg;
    const options = levelOptions(gist.options, count);
    task(GuidedChoice({
      stem: short ? '哪一張圖，說的是這一段？' : '哪一句是這一段的重點？',
      pictures: gist.pictures, rich, brief: short,
      options, answer: gist.options[0], why: gist.why, praise: gist.praise,
      attempt: attemptFor(`${seg.id}:gist`), stopReading, autoRead,
      hints: [
        { text: gist.hint || guided.gist_hint || '這一段在說誰？他做了什麼？' },
        options.length > 2 ? { text: '先劃掉一個。', eliminate: true } : { text: '再讀一次這一段。', after: () => panel?.readAll() },
        panel ? { text: '看看課文裡畫起來的句子。', on: () => panel.mark(gist.evidence) } : null,
      ].filter(Boolean),
      onResolved: (result) => {
        resolve(`${seg.id}:gist`, result, 'reading:段落理解');
      },
      onNext: () => { map.fill(seg.id, gist.options[0], true); segmentDone(seg); },
      nextLabel: '放進地圖',
    }));
  }

  function segmentDone(seg) {
    const last = progress.segment + 1 >= segments.length;
    progress = last ? { ...progress, station: 2 } : { ...progress, segment: progress.segment + 1 };
    save();
    panel?.stop();
    compactMap(false);
    showMap();
    const { predict: guess } = guided.opening;
    const guessed = progress.predict === guess.unsure ? '你原本還不確定。' : `你猜的是「${guess.options[progress.predict]}」。`;
    const review = guess.review_after === seg.id && progress.predict !== null ? ask(`${guessed}${guess.review}`) : null;
    const text = last
      ? `整張地圖都是你拼出來的。${panel ? `線索和重點，你${stationSummary(segments.flatMap((s) => results(`${s.id}:`)))}` : ''}`
      : `「${seg.label}」放進地圖了，還有 ${segments.length - progress.segment} 小段。`;
    task(note({ tone: 'found', title: last ? '地圖完成了' : '放好了', text }), review, button(last ? (short ? '排一排' : '把它們連起來') : '讀下一小段', last ? connect : readSegment), pauseButton());
  }

  // ── 第 3 站：連起來 ────────────────────────────────
  function connect() {
    trail.go(2);
    map.current(null);
    hideText();
    compactMap(true);
    showMap();
    if (short) { orderPictures(); return; }
    const { rows, cause, order, compare } = guided.connect;
    const columns = guided.connect.columns || STORY_COLUMNS;
    const highlight = guided.connect.highlight || { col: 'feel' };
    let glow = false; // 把相同或不同的地方亮起來
    const known = new Set(); // 已經補上的格子
    const table = h('div', { class: `guided-chain guided-chain--cols${columns.length}${compare ? ' guided-chain--compare' : ''}` });
    // 表格放左邊、題目放右邊：填進去的格子和回饋要同時看得到
    textSide.appendChild(table);
    textSide.hidden = false;
    const draw = (upTo) => {
      clear(table);
      rows.slice(0, upTo + 1).forEach((row, i) => table.appendChild(h('div', { class: `guided-chain__row${i === upTo ? ' guided-chain__row--now' : ''}` }, [
        h('strong', { class: 'guided-chain__object' }, [h('span', { class: 'guided-chain__icon', html: STORY_ICONS[row.icon] || STORY_ICONS.sparkle }), h('span', {}, rich(row.object))]),
        ...columns.map(({ key, label, icon }) => {
          const blank = row.ask === key && !known.has(i);
          const lit = glow && (highlight.col === key || highlight.row === i);
          return h('span', { class: `guided-chain__cell${lit ? ' guided-chain__cell--lit' : ''}${blank ? ' guided-chain__cell--blank' : ''}${row.ask === key && !blank ? ' guided-chain__cell--done' : ''}` }, [
            h('small', {}, [h('span', { class: 'guided-chain__mark', html: MARKS[icon] || MARKS.star }), h('span', {}, rich(label))]), h('span', {}, blank ? '？' : rich(row[key])),
          ]);
        }),
      ])));
      // 直式畫面的任務區會蓋住下半部，把正在做的這一排捲到看得到的地方
      table.children[upTo]?.scrollIntoView?.({ block: 'nearest' });
    };
    const lightUp = () => { glow = true; draw(rows.length - 1); };
    const showRow = (i) => {
      if (i >= rows.length) { askCause(); return; }
      const row = rows[i];
      draw(i);
      if (!row.ask) { task(ask(row.intro), button('下一排', () => showRow(i + 1))); return; }
      task(GuidedChoice({
        stem: row.stem, options: levelOptions(row.options, count), answer: row.options[0], rich,
        hints: [{ text: row.hint }], praise: row.praise, attempt: attemptFor(`connect:${row.object}`), stopReading, autoRead: level.autoRead,
        onResolved: (result) => { known.add(i); draw(i); resolve(`connect:${row.object}`, result, 'reading:詮釋整合'); },
        onNext: () => showRow(i + 1),
      }));
    };
    const askCause = () => {
      draw(rows.length - 1);
      const options = levelOptions(cause.options, count);
      task(GuidedChoice({
        stem: cause.stem, options, answer: cause.options[0], why: cause.why, praise: cause.praise, rich,
        attempt: attemptFor('connect:cause'), stopReading, autoRead: level.autoRead,
        hints: [{ text: cause.hints[0], on: lightUp }, options.length > 2 ? { text: cause.hints[1], eliminate: true } : null].filter(Boolean),
        onResolved: (result) => {
          resolve('connect:cause', result, 'reading:詮釋整合');
          lightUp();
          if (!byPara) {
            textSide.appendChild(ask(`翻開課本，看第 ${cause.spots.map((s) => s.para).join('、')} 段。${cause.after}`));
            return;
          }
          if (showZhuyin && guided.zhuyin) { showSpots(cause); return; } // 二年級：線索句要有注音
          // 四個地方的線索一起亮，學生看得到同樣的意思重複出現
          const clues = h('div', { class: 'guided-clues' });
          cause.spots.forEach((spot) => clues.appendChild(h('p', { class: 'guided-clues__line' }, [
            h('span', { class: 'guided-clues__no' }, `第 ${spot.para} 段`),
            h('mark', {}, spot.sentences.map((n) => byPara.get(spot.para)[n].text).join('')),
          ])));
          clues.appendChild(ask(cause.after));
          clear(textSide);
          textSide.appendChild(clues);
        },
        onNext: () => { hideText(); compactMap(false); showMap(); if (order) askOrder(); else finish(); },
      }));
    };
    const finish = () => { progress = { ...progress, station: 3 }; save(); map.timeOrder(false); tell(); };
    // 只有先說結果的課文，才需要比較課文順序和事情發生的順序
    const askOrder = () => {
      const settle = () => {
        map.timeOrder(true);
        task(ask('照事情發生的先後，它在最後面。'), button('移回課文的順序', () => {
          map.timeOrder(false);
          task(ask(order.after), button('去說故事', finish), pauseButton());
        }));
      };
      if (levelKey === 'support') { task(ask('「先說結果」這張卡，其實是最後才發生的。'), button('看它移到哪裡', settle)); return; }
      task(GuidedChoice({
        stem: order.stem, options: order.options, answer: order.answer, keepOrder: true,
        hints: [{ text: order.hint }], praise: order.praise, attempt: attemptFor('connect:order'), stopReading, autoRead: level.autoRead,
        onResolved: (result) => resolve('connect:order', result, 'reading:詮釋整合'), onNext: settle,
      }));
    };
    showRow(0);
  }

  /** 答完「為什麼」，把有線索的段落放出來並畫起線索句（課文帶注音）。 */
  function showSpots(cause) {
    const paras = [...new Set(cause.spots.map((s) => s.para))];
    const groups = paras.flatMap((para) => {
      const known = segments.flatMap((s) => s.groups).filter((g) => g.para === para);
      return known.length ? known : cause.spots.filter((s) => s.para === para); // 開頭段沒有分句組，只放線索句
    });
    setText(paras, groups);
    panel?.mark(groups.flatMap((g, i) => (cause.spots.some((s) => s.para === g.para && g.sentences.every((n) => s.sentences.includes(n))) ? [i] : [])));
    textSide.appendChild(ask(cause.after));
  }

  /** 短課文：把圖照先後排好，再回答一題「為什麼」。排的時候收起地圖，不先看到順序。 */
  function orderPictures() {
    const { order } = guided.connect;
    map.el.hidden = true;
    show(PictureOrder({
      stem: order.stem, hint: order.hint, praise: order.praise, prefilled: levelKey === 'support' ? 1 : 0,
      cards: segments.map((s) => ({ label: s.label, image: s.image, text: s.gist.options[0] })),
      attempt: attemptFor('connect:order'), autoRead, rich,
      onResolved: (result) => resolve('connect:order', result, 'reading:詮釋整合'),
      onNext: () => { map.el.hidden = false; askWhy(); },
    }));
  }
  function askWhy() {
    const { cause } = guided.connect;
    const options = levelOptions(cause.options, count);
    showMap();
    show(GuidedChoice({
      stem: cause.stem, options, answer: cause.options[0], why: cause.why, praise: cause.praise, rich,
      attempt: attemptFor('connect:cause'), stopReading, autoRead, readOptions: true, brief: true,
      hints: [{ text: cause.hints[0] }, options.length > 2 ? { text: cause.hints[1], eliminate: true } : null].filter(Boolean),
      onResolved: (result) => {
        resolve('connect:cause', result, 'reading:詮釋整合');
        showSpots(cause);
      },
      onNext: () => {
        progress = { ...progress, station: 3 };
        save();
        tell();
      },
    }));
  }

  // ── 第 4 站：說出來（不計分、不儲存學生說的話）──────────
  function tell() {
    trail.go(3);
    map.current(null);
    hideText();
    compactMap(false);
    const { frames, connectors, checks, opinion } = guided.retell;
    const hideMap = levelKey === 'challenge';
    map.el.hidden = hideMap;
    // 一年級多給一級幫助：標準也有句子開頭，挑戰有連接詞
    const help = levelKey === 'support' || (short && levelKey === 'standard') ? frames : levelKey === 'standard' || short ? connectors : [];
    const ticks = checks.map((text) => {
      const el = h('button', { class: 'guided-check', type: 'button', 'aria-pressed': 'false' }, rich(text));
      el.addEventListener('click', () => {
        const on = el.classList.toggle('guided-check--on');
        el.setAttribute('aria-pressed', String(on));
      });
      return el;
    });
    const openMap = button('打開地圖', () => { map.el.hidden = false; openMap.hidden = true; }, 'ghost');
    openMap.hidden = !hideMap;
    task(
      ask(`${hideMap ? '先不看地圖' : '看著地圖'}，用自己的話說${guided.retell.what || '這個故事'}。`),
      help.length ? h('ul', { class: 'guided-frames' }, help.map((t) => h('li', {}, [rich(t), speaker(t)]))) : null,
      openMap,
      ask('說完了，點一點你說到的地方。'),
      h('div', { class: 'guided__pair' }, ticks.map((el, i) => withSpeaker(el, checks[i]))),
      button('說說我的想法', () => {
        map.el.hidden = false;
        const frame = h('div', {});
        const pair = h('div', { class: 'guided__pair' }, opinion.options.map((o) => withSpeaker(button(o, () => {
          clear(frame);
          const prompt = ask(`你選「${o}」。說說看：${opinion.frame}`);
          frame.appendChild(prompt);
          if (autoRead) say(prompt.sayText);
          frame.appendChild(button('我說完了', finale));
        }, 'secondary'), o)));
        task(ask(opinion.stem), short ? says(pair, `${opinion.options.join('。')}。`) : pair, frame);
      }),
    );
  }

  function finale() {
    const all = progress.outcomes.map((o) => o.result);
    trail.finish();
    showMap();
    const text = `你讀完整課，還用自己的話說了出來。${all.length ? stationSummary(all) : ''}`;
    task(note({ tone: 'found', title: '讀完了', text }), button('完成', () => { cancelSpeaking(); clearGuidedProgress(lessonId); onBack(); }));
  }

  // ── 接著做 ───────────────────────────────────────
  function restore() {
    if (!short) map.fill('opening', guided.opening.card);
    const doneCount = progress.station >= 2 ? segments.length : progress.segment;
    segments.slice(0, doneCount).forEach((s) => map.fill(s.id, s.gist.options[0]));
    // 做到一半的那一題沒有放進地圖，這一小段會重做；先把已記的結果加回星星計算
    restoreOutcomes(progress.outcomes.map((o) => toOutcome(o.result)));
    // 猜完就離開的，回來還是先聽整課
    const heard = !short || progress.station !== 1 || progress.segment > 0 || progress.outcomes.length || Object.keys(progress.pending || {}).length;
    [before, heard ? readSegment : readWhole, connect, tell][progress.station]();
  }
  if (saved && saved.station > 0) {
    trail.resume(progress.station, '上次做到一半');
    textSide.hidden = true;
    map.el.hidden = true;
    const go = (fn) => () => { map.el.hidden = false; fn(); };
    task(ask('要接著上次的地方做嗎？'), button('接著做', go(restore)), button('從頭開始', go(() => {
      clearGuidedProgress(lessonId);
      progress = newProgress();
      before();
    }), 'ghost'));
  } else {
    before();
  }
  return root;
}
