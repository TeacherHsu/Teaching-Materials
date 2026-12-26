// 寫作教材：看作者怎麼寫 → 選地方或故事 → 一句一句寫 → 連起來給人讀。
// 句框、題目和提醒跟著寫法換，放在 utils/writingPatterns.js；這裡只管流程。
// 規劃與依據：sped-os docs/specs/2026-12-25-reading-to-writing-design.md
// 原則：
//   · 寫好一句，畫面就變一塊——學生看得到自己的句子有用。
//   · 幫忙逐句減少（字卡 → 句框 → 自己寫），「給我點子」每一層都能打開。
//   · 不判句子對錯。機器只提醒看得準的事，好不好由讀的人回應。
import { h, clear } from '../utils/dom.js';
import { getScaffoldLevel, getScaffoldLevelKey } from '../utils/deviceSettings.js';
import { speak, cancelSpeaking } from '../utils/speech.js';
import { playCorrectSound, prefersReducedMotion } from '../utils/celebrate.js';
import { isPreview } from '../utils/preview.js';
import { levelOptions } from '../utils/guidedReading.js';
import {
  fill, startMode, nextMode, endSentence, hanCount, usedLessonWords, stripLead, compose, newDraft, loadDraft, saveDraft, saveWork, listWorks,
} from '../utils/writingStudio.js';
import { patternOf, withoutWhen } from '../utils/writingPatterns.js';
import { SpeakButton } from '../components/SpeakButton.js';
import { ImageFrame, resolveImageSrc } from '../components/ImageFrame.js';
import { FeedbackNote } from '../components/FeedbackNote.js';
import { StationTrail } from '../components/StationTrail.js';
import { GuidedChoice } from '../components/GuidedChoice.js';
import { ChangeScene } from '../components/ChangeScene.js';
import { StageScene } from '../components/StageScene.js';
import { MicButton, stopListening } from '../components/MicButton.js';

const Scene = (opts) => (opts.place.stages ? StageScene(opts) : ChangeScene(opts));
const firstPicture = (place) => (place.stages ? { src: place.stages[0], alt: place.alts[0] } : { src: place.before, alt: place.alt_before });
const lastPicture = (place) => (place.stages ? place.stages[place.stages.length - 1] : place.after);
const small = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  eye: small('<path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>'),
  heart: small('<path d="M12 20C5 15 3 12 3 8.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1C21 12 19 15 12 20z"/>'),
  think: small('<path d="M7.5 15.5a4.5 4.5 0 0 1-.6-8.9 5.5 5.5 0 0 1 10.5 1A4 4 0 0 1 17 15.5z"/><circle cx="8" cy="18.6" r="1.2"/><circle cx="5" cy="21.2" r=".7"/>'),
  swap: small('<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>'),
  like: small('<path d="M4 9c2.5-3 5.5-3 8 0s5.5 3 8 0M4 16c2.5-3 5.5-3 8 0s5.5 3 8 0"/>'),
  star: small('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>'),
  hand: small('<path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V5.5a1.5 1.5 0 0 1 3 0V12V8.5a1.5 1.5 0 0 1 3 0V15c0 4-3 6-6 6-4 0-5-2-8-7 1-1.5 2-1.5 3 0"/>'),
};
const PICK_HOW = '點圖上的地方，或點下面的名字。';
const PRIVACY = '寫到別人時，用「同學」「老師」就好，不寫名字。';

const button = (text, onclick, kind = 'primary') => h('button', { class: `btn btn--${kind}`, type: 'button', onclick }, text);
const aloud = (text) => text.replace(/＿+/gu, '什麼');
const speaker = (text) => SpeakButton({ text: typeof text === 'function' ? text : aloud(text), variant: 'speak-button--option' });
const says = (el, text) => { el.sayText = aloud(text); return el; };
/** also：題目下方那行說明，跟題目一起念。 */
const ask = (text, also = '') => says(h('div', { class: 'guided-ask' }, [h('p', { class: 'guided-ask__text' }, text), speaker(text + also)]), text + also);
const line = (text, cls = 'guided__how') => h('p', { class: cls }, text);
const spoken = (text, cls) => h('p', { class: `writing-spoken ${cls}` }, [h('span', {}, text), speaker(text)]);
const note = (tone, text, title) => says(FeedbackNote({ tone, text, title }), text);
// 選擇題自己念的題目會被換畫面切斷，題目交給 show() 念
const quiz = (opts) => says(GuidedChoice(opts), opts.stem);
/** 提醒列：有字才出現，旁邊有喇叭。 */
function noticeLine() {
  const el = h('div', { class: 'writing-slot__message', role: 'status', 'aria-live': 'polite' });
  return { el, say(text) { clear(el); el.appendChild(h('span', {}, text)); el.appendChild(speaker(text)); } };
}
/** 小詩一小句排一行；短文照原來的樣子連著寫。 */
const verseLines = (text) => String(text).match(/[^，。！？；]+[，。！？；」]*/gu) || [text];
const row = (...items) => h('div', { class: 'guided__pair' }, items.filter(Boolean));

export function buildWritingStudio(lesson, studio, { onExit }) {
  const lessonId = lesson.lesson_id;
  const levelKey = getScaffoldLevelKey();
  const level = getScaffoldLevel();
  const count = Math.max(2, level.optionCount);
  const way = patternOf(studio);
  const { name: workName, unit } = way.work || { name: '短文', unit: '篇' };
  const written = (text) => (way.verse ? verseLines(text).map((t) => h('span', { class: 'writing-verse' }, t)) : [text]);
  const tidy = way.tidy || ((text) => text);
  const partOf = Object.fromEntries([...studio.parts, ...way.extraParts].map((p) => [p.key, p]));

  let draft = newDraft();
  let place = null;
  let gift = null;
  let scene = null;

  const trail = StationTrail(way.stations);
  const side = h('div', { class: 'writing__side' });
  const panel = h('div', { class: 'guided__task writing__task', tabindex: '-1' });
  const body = h('div', { class: 'writing__body' }, [side, panel]);
  const root = h('div', { class: 'guided writing' }, [
    isPreview() ? h('span', { class: 'review-pending-badge' }, '待審') : null,
    trail.el, body,
  ]);

  // ── 換畫面 ────────────────────────────────────
  let current = 0;
  let moved = false;
  function station(index, extra) {
    moved = moved || index !== current;
    current = index;
    trail.go(index, extra);
  }
  let reading = 0;
  /** 換畫面、離開時：不再念，也不再收音。 */
  function quiet() { reading += 1; stopListening(); cancelSpeaking(); }
  async function readAll(texts) {
    quiet();
    const mine = reading;
    for (const text of texts) {
      if (mine !== reading || root.isConnected === false) return;
      await speak(text);
    }
  }
  window.addEventListener?.('hashchange', quiet, { once: true });
  function show(...nodes) {
    quiet();
    clear(panel);
    nodes.filter(Boolean).forEach((n) => panel.appendChild(n));
    panel.focus?.({ preventScroll: true });
    // 換站，或手機上按了下面的按鈕才換題，要捲回題目開頭；桌機看得到就不動
    const top = panel.getBoundingClientRect?.().top;
    if (moved || top < 0 || top > window.innerHeight * 0.75) root.scrollIntoView?.({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    moved = false;
    const first = nodes.find((n) => n?.sayText);
    if (level.autoRead && first) speak(first.sayText);
  }
  function keep(step) { draft.step = step; saveDraft(lessonId, draft); }
  /** 打到一半的字也存，關掉再回來還在。 */
  const typing = (key) => (draft.typing?.key === key ? draft.typing.text : '');
  function remember(key, text) { draft.typing = text ? { key, text } : null; saveDraft(lessonId, draft); }
  function wide(on) { body.classList.toggle('writing__body--wide', on); side.hidden = on; }

  function mountScene() {
    place = studio.places.find((p) => p.id === draft.place);
    gift = place?.gifts?.find((g) => g.id === draft.gift) || null;
    clear(side);
    if (!place) return;
    scene = Scene({ place, gift, done: draft.spots.map((s) => s.id), finished: Boolean(draft[way.finishAt]), onPick: writeSpot });
    side.appendChild(scene.el);
    if (draft.goal) side.appendChild(goalNote());
    side.appendChild(h('ol', { class: 'writing__lines', 'aria-label': '我寫好的句子' }));
    paintLines();
  }
  /** 選好的目標一直看得到；選「用課文語詞」時，把可以用的詞也列出來。 */
  function goalNote() {
    const words = draft.goal === 'word' ? `可以用：${studio.lesson_words.slice(0, 6).join('、')}。` : '';
    return spoken(`今天的目標：${studio.goals.find((g) => g.id === draft.goal).text}。${words}`, 'writing__goal');
  }
  function paintLines() {
    const list = side.children[side.children.length - 1];
    if (!scene || !list) return;
    clear(list);
    if (draft.heart) return; // 寫完以後，右邊就看得到全文
    draft.spots.forEach((s) => {
      const text = way.line(s.text, place.spots.find((x) => x.id === s.id));
      list.appendChild(h('li', {}, [h('span', {}, text), speaker(text)]));
    });
  }

  // ── 可以點的字卡；自己寫；用說的；給我點子 ───────────
  function ideaCards(ideas, onPick) {
    return h('div', { class: 'writing-ideas', role: 'group', 'aria-label': '點子' }, ideas.map((raw) => {
      const text = fill(raw, gift);
      const fromLesson = usedLessonWords(text, studio.lesson_words).length > 0;
      const card = h('button', { class: 'guided-choice__option', type: 'button', onclick: () => onPick(text) }, [h('span', {}, text), fromLesson ? h('span', { class: 'writing-tag' }, '課文語詞') : null]);
      return h('div', { class: 'guided-choice__row' }, [card, speaker(text)]);
    }));
  }

  /**
   * 填一格：點子卡和自己寫的輸入框。點子打開時點一下就填好；收起來時自己寫，需要再打開。
   * onDone(文字, 是不是自己寫的, 有沒有打開點子)
   */
  function slotEditor({ ideas, open, value = '', label, memo, clean = (t) => stripLead('', t), onDone }) {
    let opened = false;
    const box = h('div', { class: 'writing-slot' });
    const message = noticeLine();
    const input = h('input', { class: 'writing-input', type: 'text', 'aria-label': label, placeholder: '寫在這裡', autocomplete: 'off', spellcheck: 'false', maxlength: '40' });
    const started = typing(memo) || value;
    input.value = started;
    input.addEventListener('input', () => remember(memo, input.value));
    const done = (text, isOwn) => { draft.typing = null; onDone(text, isOwn, opened); };
    const submit = () => {
      const text = clean(input.value);
      if (hanCount(text) < 2) { message.say('再多寫幾個字。想不到，可以打開點子。'); input.focus(); return; }
      done(text, !ideas.some((i) => fill(i, gift) === text));
    };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) submit(); });
    const mic = MicButton({ onText: (t) => { input.value += t.replace(/[。，]$/u, ''); remember(memo, input.value); }, onNote: message.say });
    const own = h('div', { class: 'writing-own' }, [input, row(button('寫好了', submit), mic), spoken(PRIVACY, 'writing-own__note')]);
    const cards = ideaCards(ideas, (text) => done(text, false));
    const swap = button(open ? '我自己寫' : '給我點子', () => {
      if (open) { own.hidden = false; swap.hidden = true; input.focus(); } else { opened = true; cards.hidden = false; swap.hidden = true; }
    }, 'ghost');
    own.hidden = open && !started;
    cards.hidden = !open;
    swap.hidden = open && Boolean(started);
    [open ? cards : own, message.el, open ? own : cards, swap].forEach((n) => box.appendChild(n));
    return box;
  }

  // ── 第 1 站：看作者怎麼寫 ─────────────────────────
  function showModel() {
    station(0); // 還沒選地方以前不存檔，上次的草稿才不會被蓋掉
    wide(false);
    clear(side);
    const { model } = studio;
    const picture = ({ image, alt }) => { clear(side); side.appendChild(ImageFrame({ src: image, alt })); };
    picture(model);
    let at = 0;
    const segments = model.sentence.map((seg) => {
      const el = h('button', { class: `writing-seg writing-seg--${seg.part}`, type: 'button', disabled: 'disabled' }, [h('span', { class: 'writing-seg__icon', html: ICONS[partOf[seg.part].icon] }), h('span', {}, seg.text)]);
      el.addEventListener('click', () => tap(seg, el));
      return el;
    });
    const whole = model.sentence.map((s) => s.text).join('');
    const sentence = h('div', { class: 'writing-model' }, [h('p', { class: 'writing-model__line' }, segments), speaker(whole)]);
    const slot = h('div', { class: 'guided-choice__feedback' });

    const tell = (n) => { slot.appendChild(n); quiet(); if (level.autoRead) speak(n.sayText); };

    function lead() {
      show(ask(model.lead),
        h('ul', { class: 'writing-parts' }, studio.parts.map((p) => h('li', { class: `writing-parts__item writing-seg--${p.key}` }, [h('span', { html: ICONS[p.icon] }), p.label]))),
        sentence, button('找找看', question));
    }
    function question() {
      const q = model.asks[at];
      clear(slot);
      segments.forEach((s) => { s.disabled = false; s.classList.remove('writing-seg--on', 'writing-seg--miss'); s.classList.add('writing-seg--plain'); });
      show(ask(q.stem), sentence, slot);
    }
    function tap(seg, el) {
      const q = model.asks[at];
      clear(slot);
      if (seg.part !== q.part) {
        el.classList.add('writing-seg--miss');
        tell(note('retry', `這一段寫的是「${partOf[seg.part].label}」。${q.hint}`));
        return;
      }
      segments.forEach((s) => { s.disabled = true; s.classList.remove('writing-seg--miss', 'writing-seg--plain'); });
      el.classList.add('writing-seg--on');
      playCorrectSound();
      at += 1;
      tell(note('found', q.praise));
      slot.appendChild(button('繼續', at < model.asks.length ? question : join));
    }
    function join() {
      const j = model.join;
      picture(j);
      const both = `${j.lead}${j.first}${j.second ? `。${j.second}` : ''}。`;
      show(says(line(j.lead, 'guided__think'), both + j.stem),
        h('div', { class: 'writing-join' }, [h('span', {}, `${j.first}${j.second ? '。' : '，'}`), h('span', { class: 'writing-join__gap', 'aria-hidden': 'true' }, '？'), j.second ? h('span', {}, `${j.second}。`) : null, speaker(both)]),
        quiz({
          stem: j.stem, options: levelOptions(j.options, count), answer: j.options[0], why: j.why,
          hints: j.hints.map((text) => ({ text })), praise: j.praise, autoRead: level.autoRead,
          onResolved: () => {}, onNext: joined,
        }));
    }
    function joined() {
      const { result } = model.join;
      show(ask('你接好了！等一下，你也要這樣寫自己的句子。'), h('div', { class: 'writing-line' }, [h('p', {}, result), speaker(result)]), button(way.toPlace, showPlace));
    }
    lead();
  }

  // ── 第 2 站：選地方、選小東西、選目標 ─────────────────
  const pickCard = ({ image, alt, text, extra = '', cls = '', onclick }) => h('div', { class: `writing-pick ${cls}` }, [
    h('button', { class: 'writing-pick__btn', type: 'button', onclick }, [
      h('img', { src: resolveImageSrc(image), alt, draggable: 'false' }),
      h('span', { class: 'writing-pick__name' }, text),
      extra ? h('span', { class: 'meta' }, extra) : null,
    ]),
    speaker(text),
  ]);

  function showPlace() {
    station(1);
    wide(true);
    const doneBefore = new Set(listWorks(lessonId).map((w) => w.place));
    show(ask(way.placeStem),
      h('div', { class: 'writing-picks' }, studio.places.map((p) => pickCard({
        image: firstPicture(p).src, alt: firstPicture(p).alt, text: p.name, extra: doneBefore.has(p.id) ? '寫過了，也可以再寫' : '', cls: 'writing-pick--place',
        onclick: () => { draft = { ...newDraft(), place: p.id }; mountScene(); wide(false); (way.giftFirst ? showGift : showGoal)(); },
      }))));
  }
  function showGift() {
    station(way.giftFirst ? 1 : 3);
    keep('gift');
    wide(false);
    show(ask(way.giftStem(place)),
      h('div', { class: 'writing-picks' }, place.gifts.map((g) => pickCard({
        image: g.image, alt: '', text: g.name,
        onclick: () => { gift = g; draft.gift = g.id; scene.setGift(g); (way.giftFirst ? showGoal : showEvent)(); },
      }))));
  }
  function showGoal() {
    station(1);
    keep('goal');
    show(ask('今天你想試試看哪一個？'),
      h('div', { class: 'writing-ideas' }, studio.goals.map((g) => h('div', { class: 'guided-choice__row' }, [
        h('button', {
          class: 'guided-choice__option', type: 'button',
          onclick: () => {
            draft.goal = g.id;
            // 寫過一篇的學生，這次從少一層的幫忙開始
            draft.mode = listWorks(lessonId).length ? nextMode(startMode(levelKey), 0, levelKey) : startMode(levelKey);
            mountScene();
            showPick();
          },
        }, g.text), speaker(g.text)]))));
  }

  // ── 第 3 站：一句一句寫 ──────────────────────────
  const left = () => place.spots.filter((s) => !draft.spots.some((d) => d.id === s.id));
  const count3 = () => `（${Math.min(draft.spots.length + 1, 3)}／3）`;

  function showPick() {
    station(2, count3());
    keep('spots');
    wide(false);
    const rest = left();
    if (!rest.length) { showOrder(); return; }
    if (way.inOrder) { writeSpot(rest[0].id); return; } // 故事有先後，不用選
    scene.pickable(rest.map((s) => s.id));
    show(ask(draft.spots.length ? '接下來，你想改變哪裡？' : `有了${gift.name}，旁邊看起來就不搭了。你想先改變哪裡？`, PICK_HOW),
      line(PICK_HOW),
      h('div', { class: 'writing-ideas' }, rest.map((s) => h('div', { class: 'guided-choice__row' }, [
        h('button', { class: 'guided-choice__option', type: 'button', onclick: () => writeSpot(s.id) }, s.name), speaker(s.name)]))));
  }

  function writeSpot(id) {
    const spot = place.spots.find((s) => s.id === id);
    scene.pickable(left().map((s) => s.id), id);
    station(2, count3());
    if (draft.mode === 2) { writeFree(spot); return; }
    // 寫到一半也存：填好的格子、開過幾次點子，回來都還在
    if (draft.partial?.id !== id) draft.partial = { id, answers: { ...Object.fromEntries(studio.parts.map((p) => [p.key, null])), link: studio.links[0] }, own: [], ideasOpened: 0 };
    keep('spots');
    const half = draft.partial;
    const { answers } = half;

    /** 句框一直在上面：填好的格子可以點回去改。 */
    const frame = (current) => h('div', { class: `writing-frame writing-spoken${way.verse ? ' writing-frame--verse' : ''}` }, [
      h('p', { 'aria-label': '我的句子' }, way.frame(place, spot, answers).flatMap((t) => (t.part ? gap(t.part, current, t) : t === '\n' ? h('br') : t))),
      speaker(way.frame(place, spot, answers).map((t) => (t.part ? (t.start || '') + (answers[t.part] || way.blank[t.part]) + (t.end || '') : t.trim())).join('')),
    ]);
    const gap = (part, current, { start = '', end = '' }) => {
      const text = answers[part];
      const cls = `writing-gap writing-seg--${part}${part === current ? ' writing-gap--now' : ''}`;
      return text
        ? h('button', { class: cls, type: 'button', 'aria-label': `${partOf[part].label}：${text}，點一下可以改`, onclick: () => fillPart(part) }, [h('span', { html: ICONS[partOf[part].icon] }), start + text + end])
        : [start, h('span', { class: cls }, [h('span', { html: ICONS[partOf[part].icon] }), way.blank[part]]), end];
    };
    function fillPart(part) {
      show(ask(way.question(place, spot, part)), frame(part), slotEditor({
        ideas: spot[part], open: draft.mode === 0, value: half.own.includes(part) || draft.mode > 0 ? answers[part] || '' : '',
        label: partOf[part].label, memo: `${id}-${part}`, clean: (t) => way.clean(place, part, t, spot, answers),
        onDone(text, isOwn, opened) {
          const wrote = way.spread(place, part, text, spot, answers);
          const filled = studio.parts.map((p) => p.key).filter((k) => k in wrote);
          Object.assign(answers, wrote);
          half.own = [...half.own.filter((k) => !filled.includes(k)), ...(isOwn ? filled : [])];
          if (opened) half.ideasOpened += 1;
          keep('spots');
          nextPart();
        },
      }));
    }
    function nextPart() {
      const next = studio.parts.find((p) => !answers[p.key]);
      if (next) fillPart(next.key); else whole();
    }
    function whole() {
      const links = way.linksFor(studio.links, answers);
      if (!links.includes(answers.link)) [answers.link] = links;
      const text = way.build(place, answers, spot);
      show(ask(way.wholeStem, '想改哪一格，就點那一格。'), frame(null),
        links.length < 2 ? h('div', {}) : h('div', { class: 'writing-links' }, [
          spoken(way.linkHow(place), 'guided__how'),
          ...links.map((l) => h('button', { class: `guided-check${l === answers.link ? ' guided-check--on' : ''}`, type: 'button', 'aria-pressed': String(l === answers.link), onclick: () => { answers.link = l; keep('spots'); whole(); } }, l)),
        ]),
        row(SpeakButton({ text: way.line(text, spot), label: '念給我聽', showLabel: true }), button('放進畫面', () => placeSentence(spot, text, half.own.length > 0, half.ideasOpened))),
        line('想改哪一格，就點那一格。'));
    }
    nextPart();
  }

  function writeFree(spot) {
    if (draft.partial?.id !== spot.id) draft.partial = { id: spot.id, ideasOpened: 0 };
    keep('spots');
    const half = draft.partial;
    const memo = `${spot.id}-free`;
    const text = h('textarea', { class: 'writing-input writing-input--big', rows: '3', 'aria-label': way.freeLabel(place, spot), placeholder: '寫在這裡', spellcheck: 'false', maxlength: '120' });
    text.value = typing(memo);
    text.addEventListener('input', () => remember(memo, text.value));
    const message = noticeLine();
    let reminded = false;
    const add = (part, idea) => {
      text.value = way.addIdea(place, tidy(text.value.trim()), part, idea, spot);
      remember(memo, text.value);
      text.focus();
    };
    const drawers = studio.parts.map((p) => {
      const cards = ideaCards(spot[p.key], (idea) => add(p.key, idea));
      cards.hidden = true;
      const open = h('button', { class: `writing-parts__item writing-seg--${p.key}`, type: 'button', 'aria-expanded': 'false' }, [h('span', { html: ICONS[p.icon] }), p.label]);
      let counted = false;
      open.addEventListener('click', () => {
        cards.hidden = !cards.hidden;
        open.setAttribute('aria-expanded', String(!cards.hidden));
        if (!counted) { counted = true; half.ideasOpened += 1; }
      });
      return { open, cards };
    });
    const submit = () => {
      text.value = tidy(text.value);
      if (hanCount(text.value) < 6) { message.say('再多寫一點，讓別人看得懂。'); text.focus(); return; }
      const missing = way.missing(place, text.value, spot).map((k) => `「${k}」`);
      const tip = way.tip(place, text.value) || (missing.length ? `好像還沒寫到${missing.join('和')}。想加就加，不加也可以按「寫好了」。` : '');
      if (tip && !reminded) {
        reminded = true;
        message.say(tip);
        return;
      }
      placeSentence(spot, endSentence(withoutWhen(way.when(spot), text.value, [place.a, place.b])), true, half.ideasOpened);
    };
    show(ask(way.freeStem(place, spot), way.freeHow),
      line(way.freeHow),
      h('div', { class: 'writing-parts' }, drawers.map((d) => d.open)),
      ...drawers.map((d) => d.cards),
      text, message.el,
      row(button('寫好了', submit), MicButton({ onText: (t) => { text.value += t; remember(memo, text.value); }, onNote: message.say }), SpeakButton({ text: () => text.value || '還沒有寫。', label: '念給我聽', showLabel: true })),
      spoken(PRIVACY, 'writing-own__note'));
  }

  function placeSentence(spot, text, isOwn, ideasOpened) {
    draft.spots.push({ id: spot.id, text, own: isOwn });
    if (way.inOrder) draft.order.push(way.when(spot));
    draft.partial = null;
    draft.typing = null;
    draft.mode = nextMode(draft.mode, ideasOpened, levelKey);
    keep('spots');
    scene.pickable([]);
    scene.reveal(spot.id);
    playCorrectSound();
    paintLines();
    const words = usedLessonWords(text, studio.lesson_words);
    const praise = words.length ? `你用了這一課學過的「${words[0]}」。`
      : isOwn ? '這句有你自己想的話。' : way.praise;
    side.scrollIntoView?.({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    show(note('found', `${praise}${way.placed(spot, !left().length)}`, '寫好了'),
      button(left().length ? way.nextSpot : way.toJoin || '把句子連起來', left().length ? showPick : showOrder));
  }

  // ── 第 4 站：連起來、改一改、給人讀 ──────────────────
  function showOrder() {
    station(3);
    keep('order');
    wide(false);
    const i = draft.order.length;
    if (i >= draft.spots.length) { showOpening(); return; }
    const { answer, options } = studio.order[i];
    const s = draft.spots[i].text;
    show(says(line(`第 ${i + 1} 句`, 'guided__think'), `第 ${i + 1} 句。${s}這一句的前面，放哪一個詞？`), h('div', { class: 'writing-line' }, [h('p', {}, [h('span', { class: 'writing-gap writing-gap--now' }, '？'), `，${s}`]), speaker(s)]),
      quiz({
        stem: '這一句的前面，放哪一個詞？', options: levelOptions(options, count), answer, why: studio.order_why,
        hints: [{ text: `這是你做的第 ${i + 1} 件事。你一共做了 ${draft.spots.length} 件事。` }],
        praise: '加上這個詞，讀的人就知道先後順序。', autoRead: level.autoRead,
        onResolved: () => { draft.order.push(answer); keep('order'); paintLines(); },
        onNext: showOrder,
      }));
  }

  /** 開頭、結尾、心情：同一種畫面，差在句子開頭和點子。 */
  function writeLead({ step, stem, lead, ideas, before = [], next }) {
    station(3);
    keep(step);
    show(ask(stem),
      ...before.map((t) => spoken(t, 'writing-before')),
      h('div', { class: 'writing-frame writing-spoken' }, [h('p', {}, [lead, h('span', { class: 'writing-gap writing-gap--now' }, '＿＿＿'), '。']), speaker(`${lead}＿＿。`)]),
      slotEditor({
        ideas, open: levelKey !== 'challenge', label: stem, memo: step, clean: (t) => way.fitLead(place, lead, t),
        onDone(text) { draft[step] = endSentence(way.withLead(place, lead, text)); next(); },
      }));
  }
  function showOpening() {
    writeLead({ step: 'opening', stem: way.openingStem(place), ...place.opening, next: way.giftFirst ? showEvent : place.gifts ? showGift : showEnding });
  }
  function showEvent() {
    station(3);
    keep('event');
    const event = fill(place.event, gift);
    const before = way.giftFirst ? draft.opening : '';
    show(ask(way.eventStem(place)),
      h('div', { class: 'writing-line' }, [h('p', {}, [before, h('strong', {}, event)]), speaker(before + event)]),
      button('寫結尾', showEnding));
  }
  function showEnding() {
    writeLead({ step: 'ending', stem: way.endingStem(place), ...place.ending, next: () => reached('ending', showHeart) });
  }
  function showHeart() {
    writeLead({ step: 'heart', stem: way.heartStem, ...studio.heart, before: [draft.ending], next: () => reached('heart', showReview) });
  }
  /** 畫面走到最後的那一步，再換下一題。 */
  function reached(step, next) {
    if (way.finishAt === step) { scene.finish(); playCorrectSound(); }
    next();
  }

  const paragraphs = () => compose(place, gift, draft);
  /** 小詩一節一段；短文照原來的三段。 */
  const paras = (work) => (way.verse ? work.flat().map((t) => [t]) : work);
  const passage = () => h('div', { class: `writing-passage${way.verse ? ' writing-passage--verse' : ''}` }, paras(paragraphs()).map((p) => h('p', {}, written(p.join('')))));
  const fullText = () => paragraphs().map((p) => p.join('')).join('');

  function showReview() {
    station(3);
    keep('review');
    wide(false);
    scene.finish();
    paintLines();
    show(ask(`你寫了一${unit}${workName}！先聽一遍，再看看要不要改。`), passage(),
      row(SpeakButton({ text: fullText, label: `聽整${unit}`, showLabel: true }), button('改句子', showEdit, 'secondary'), button('不用改了', showVary)));
  }

  /** 句子都長得一樣時，建議其中一句換個說法；換不換由學生決定。 */
  function showVary() {
    const tip = way.vary(place, draft.spots.map((s) => s.text));
    if (!tip) { showCheck(); return; }
    const target = draft.spots[tip.index];
    const change = (option) => { target.text = option; keep('review'); showCheck(); };
    show(ask(tip.stem),
      h('div', { class: 'writing-ideas' }, [target.text, ...tip.options].map((option, i) => h('div', { class: 'guided-choice__row' }, [
        h('button', { class: 'guided-choice__option', type: 'button', onclick: () => (i ? change(option) : showCheck()) }, [h('span', {}, option), i ? null : h('span', { class: 'writing-tag' }, '不換')]), speaker(option)]))));
  }

  function showCheck() {
    keep('review');
    const checks = ['我念過一次，讀得懂', '沒有漏字', studio.goals.find((g) => g.id === draft.goal)?.check].filter(Boolean);
    show(ask('自己檢查。做到了，就點一下。', `${checks.join('。')}。`),
      h('div', { class: 'guided__pair', role: 'group', 'aria-label': '自己檢查' }, checks.map((c) => {
        const el = h('button', { class: 'guided-check', type: 'button', 'aria-pressed': 'false' }, c);
        el.addEventListener('click', () => el.setAttribute('aria-pressed', String(el.classList.toggle('guided-check--on'))));
        return el;
      })),
      passage(), row(button('寫題目', showTitle), button('改句子', showEdit, 'secondary'), SpeakButton({ text: fullText, label: `聽整${unit}`, showLabel: true })));
  }

  function showEdit() {
    keep('review');
    const editing = draft.editing || {};
    const fields = [
      ['opening', draft.opening], ...draft.spots.map((s, i) => [i, s.text]), ['ending', draft.ending], ['heart', draft.heart],
    ].map(([key, value]) => {
      const el = h('textarea', { class: 'writing-input', rows: String(Math.max(2, Math.ceil(value.length / 11))), 'aria-label': '改這一句', maxlength: '120', spellcheck: 'false' });
      el.value = editing[key] ?? value;
      el.addEventListener('input', () => { draft.editing = { ...draft.editing, [key]: el.value }; keep('review'); });
      return { key, el, row: h('div', { class: 'guided-choice__row writing-edit' }, [el, speaker(() => el.value || '這一句是空的。')]) };
    });
    const leave = () => { draft.editing = null; showReview(); };
    show(ask('點進去就可以改。改好了按「存起來」。'), ...fields.map((f) => f.row), spoken(PRIVACY, 'writing-own__note'),
      row(button('存起來', () => {
        fields.forEach(({ key, el }) => {
          const spot = place.spots.find((x) => x.id === draft.spots[key]?.id);
          const text = endSentence(spot ? withoutWhen(way.when(spot), tidy(el.value), [place.a, place.b]) : tidy(el.value));
          if (!hanCount(text)) return; // 整句刪光就保留原句，短文才不會少一塊
          if (typeof key === 'number') draft.spots[key].text = text; else draft[key] = text;
        });
        leave();
      }), button('不改了', leave, 'ghost')));
  }

  function showTitle() {
    keep('title');
    show(ask(`幫你的${workName}取一個題目。`), slotEditor({
      ideas: place.titles, open: true, label: '題目', memo: 'title', onDone(text) { draft.title = text; showReader(); },
    }));
  }
  function showReader() {
    keep('reader');
    show(ask('你要送給誰讀？'), h('div', { class: 'writing-ideas' }, studio.readers.map((r) => h('div', { class: 'guided-choice__row' }, [
      h('button', { class: 'guided-choice__option', type: 'button', onclick: () => { draft.reader = r.id; showPen(); } }, r.label), speaker(r.label)]))));
  }
  function showPen() {
    keep('pen');
    show(ask('選一個筆名，就做成小書。'), h('div', { class: 'writing-picks writing-picks--pens' }, studio.pens.map((p) => pickCard({
      image: `/assets/bridge/pet-${p.id}.webp`, alt: '', text: p.label,
      onclick: () => {
        draft.pen = p.id;
        const work = { ...draft, paragraphs: paragraphs(), at: Date.now() };
        const saved = saveWork(lessonId, work);
        trail.finish();
        showBook(work, saved ? 'saved' : 'unsaved');
      },
    }))));
  }

  // ── 小書 ──────────────────────────────────────
  function showBook(work, fresh = '') {
    const p = studio.places.find((x) => x.id === work.place);
    const g = p.gifts?.find((x) => x.id === work.gift) || null;
    const pen = studio.pens.find((x) => x.id === work.pen);
    const to = studio.readers.find((x) => x.id === work.reader).to;
    const [head, middle, tail] = work.paragraphs;
    const pages = [
      { cover: true, done: work.spots.map((s) => s.id), finished: true, lines: [work.title, `${pen.label}　寫`, to] },
      { done: [], stage: 0, lines: head },
      ...middle.map((t, i) => ({ done: work.spots.slice(0, i + 1).map((s) => s.id), stage: i + 1, lines: [t] })),
      { done: work.spots.map((s) => s.id), finished: true, lines: tail },
    ];
    let at = 0;
    moved = true;
    wide(true);
    const book = h('div', { class: 'writing-book' });
    const status = h('p', { class: 'meta', role: 'status', 'aria-live': 'polite' });
    const prev = button('上一頁', () => { at -= 1; paint(); }, 'secondary');
    const next = button('下一頁', () => { at += 1; paint(); });
    function paint() {
      quiet();
      const page = pages[at];
      clear(book);
      const withGift = way.giftFirst || page.finished; // 對比的故事最後才送東西
      book.appendChild(Scene({ place: p, gift: withGift ? g : null, done: page.done, finished: page.finished, stage: page.stage }).el);
      book.appendChild(h('div', { class: `writing-book__text${page.cover ? ' writing-book__text--cover' : ''}` }, [
        page.cover ? h('img', { class: 'writing-book__pen', src: resolveImageSrc(`/assets/bridge/pet-${work.pen}.webp`), alt: '', draggable: 'false' }) : null,
        ...page.lines.map((t, i) => h(page.cover && !i ? 'h2' : 'p', {}, page.cover ? t : written(t))),
        speaker(page.lines.join('，').replaceAll('。，', '。')),
      ]));
      prev.disabled = at === 0;
      next.disabled = at === pages.length - 1;
      status.textContent = at ? `第 ${at} 頁，共 ${pages.length - 1} 頁` : '封面';
    }
    paint();
    show(fresh ? note('found', `你的${workName}做成小書了！一共 ${hanCount(work.paragraphs.flat().join(''))} 個字，是你一句一句完成的。${fresh === 'unsaved' ? '這台載具存不起來，記得印出來。' : ''}`, '寫好了') : null,
      book, h('div', { class: 'guided__pair writing-book__nav' }, [prev, status, next]),
      row(button('聽整本', () => readAll([work.title, ...work.paragraphs.flat()]), 'secondary'),
        button('印出來', () => window.print(), 'secondary'),
        button(`再寫一${unit}`, () => startOver(showPlace), 'secondary'),
        button('回到本課', onExit, 'ghost')),
      printSheet(work, p, g, pen, to));
  }

  /** 列印：第 1 張是作品和讀者回應，第 2 張是方格，讓學生親手寫一次。螢幕上看不到。 */
  function printSheet(work, p, g, pen, to) {
    const printed = paras(work.paragraphs).map((para) => h('p', { class: 'writing-print__para' }, written(para.join(''))));
    return h('div', { class: `writing-print${way.verse ? ' writing-print--verse' : ''}`, 'aria-hidden': 'true' }, [
      h('section', {}, [
        h('h1', {}, work.title),
        h('p', { class: 'writing-print__by' }, `${pen.label}　寫　　${to}`),
        h('div', { class: 'change-scene' }, [
          h('img', { class: 'change-scene__base', src: resolveImageSrc(lastPicture(p)), alt: '' }),
          g ? h('img', { class: 'change-scene__gift', src: resolveImageSrc(g.image), alt: '', style: `left:${p.stand.x}%;top:${p.stand.y}%;width:${p.stand.w}%` }) : null,
        ]),
        ...(way.verse ? [h('div', { class: 'writing-print__text' }, printed)] : printed),
        h('div', { class: 'writing-print__reply' }, [
          h('p', {}, '讀完請回應作者：'),
          ...(way.replies || ['我最喜歡的一句是：', '我想問作者：']).flatMap((t) => [h('p', {}, t), h('p', { class: 'writing-print__rule' }, '')]),
        ]),
      ]),
      h('section', {}, [
        h('p', { class: 'writing-print__para' }, `挑一句最喜歡的，或把整${unit}〈${work.title}〉寫在格子裡。`),
        h('div', { class: 'writing-print__grid' }, Array.from({ length: 12 * 16 }, () => h('i', {}))),
      ]),
    ]);
  }

  // ── 開始：有寫到一半的，或有作品，先讓學生選 ───────────
  const STEPS = {
    gift: showGift, goal: showGoal, spots: () => (draft.partial ? writeSpot(draft.partial.id) : showPick()), order: showOrder, opening: showOpening, event: showEvent,
    ending: showEnding, heart: showHeart, review: () => (draft.editing ? showEdit() : showReview()), title: showTitle, reader: showReader, pen: showPen,
  };
  const unfinished = () => { const saved = loadDraft(lessonId); return saved && STEPS[saved.step] ? saved : null; };
  function resume() {
    draft = { ...newDraft(), ...unfinished() };
    mountScene();
    wide(!place);
    STEPS[draft.step]();
  }
  /** 重新開始前，寫到一半的要先問過；選了新的地方，舊的才會被換掉。 */
  function startOver(next) {
    const go = () => { draft = newDraft(); scene = null; next(); };
    if (!unfinished()?.spots.length) { go(); return; }
    wide(true);
    show(ask(`你有一${unit}寫到一半。重新開始的話，那一${unit}會不見。`), row(button('接著寫', resume), button('重新開始', go, 'secondary')));
  }
  function showHome() {
    const saved = unfinished();
    const works = listWorks(lessonId);
    if (!saved && !works.length) { showModel(); return; }
    trail.resume(saved ? (saved.spots.length >= 3 ? 3 : saved.goal ? 2 : 1) : 0, saved ? '上次寫到一半' : '歡迎回來');
    wide(true);
    show(ask(saved ? '你上次寫到一半。要接著寫嗎？' : '你想做什麼？'),
      row(saved ? button('接著寫', resume) : button(`再寫一${unit}`, () => startOver(showPlace)),
        button('從頭開始', () => startOver(showModel), 'secondary')),
      works.length ? line('我的作品', 'guided__think') : null,
      works.length ? h('div', { class: 'writing-ideas' }, works.map((w) => h('div', { class: 'guided-choice__row' }, [
        h('button', { class: 'guided-choice__option', type: 'button', onclick: () => { trail.finish(); showBook(w); } }, w.title), speaker(w.title)]))) : null);
  }
  showHome();
  return root;
}
