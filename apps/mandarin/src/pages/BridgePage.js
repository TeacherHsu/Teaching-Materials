// 聲音搭橋隊：#/lesson/<lesson_id>/bridge
// 念小段鋪橋板 → 連整句過橋 → 修最不熟的兩座 → 念讀成果。
// 不錄音、不寫 localStorage、不呼叫 logAsr（它會存目標句與辨識文字）。
import { h, clear } from '../utils/dom.js';
import { ClassroomGate } from '../components/ClassroomGate.js';
import { SpeakButton } from '../components/SpeakButton.js';
import { ZhuyinText } from '../components/ZhuyinText.js';
import { createBridgeFlow } from '../activities/bridgeFlow.js';
import {
  applyBreaks, buildBridges, buildLongBridges, buildStations, countSentences,
} from '../utils/bridgeUnits.js';
import { judgeReading } from '../utils/bridgeJudge.js';
import { getReading, isUnlocked } from '../utils/classroomKey.js';
import { getScaffoldLevel, reciteZhuyinOn } from '../utils/deviceSettings.js';
import { listen, recognitionSupported } from '../utils/listen.js';
import { splitSentences } from '../utils/readingUnits.js';
import { ensureCharReadings, scorableChars } from '../utils/readingScore.js';
import { cancelSpeaking, shouldWarnNoTaiwanVoice, speak, speechSupported } from '../utils/speech.js';
import { playCorrectSound, prefersReducedMotion } from '../utils/celebrate.js';
import { volumeHref, volumeLabel } from '../utils/volumeLabel.js';

/** 試玩只開這一課；通過教室試玩後才增加。 */
export const BRIDGE_LESSONS = new Set(['115AG3H02']);
const STATION_MAX = { support: 4, standard: 6, challenge: 3 };
const LISTEN_TIMING = { startMs: 8000, silenceMs: 5000 };
const PLANK_MS = 400;
const CROSS_MS = 1000;
const BASE = import.meta.env?.BASE_URL || '/';
const ANIMALS = [
  ['dog', '🐶', '小狗'], ['cat', '🐱', '小貓'], ['rabbit', '🐰', '小兔子'], ['hamster', '🐹', '小倉鼠'],
  ['chick', '🐥', '小雞'], ['penguin', '🐧', '小企鵝'], ['fox', '🦊', '小狐狸'], ['panda', '🐼', '小貓熊'],
  ['koala', '🐨', '無尾熊'], ['turtle', '🐢', '小烏龜'], ['hedgehog', '🦔', '小刺蝟'], ['frog', '🐸', '小青蛙'],
];

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, prefersReducedMotion() ? 0 : ms); });

async function sha256(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function loadBreaks(lessonId) {
  try {
    const res = await fetch(`${BASE}data/bridge-breaks.json`, { cache: 'no-cache' });
    return res.ok ? (await res.json()).lessons?.[lessonId] || [] : [];
  } catch {
    return [];   // 讀不到斷點就念原本的整段
  }
}

function button(label, onClick, cls = 'btn') {
  const el = h('button', { class: cls, type: 'button' }, label);
  el.addEventListener('click', onClick);
  return el;
}

function art(file, emoji, cls) {
  const box = h('span', { class: cls, 'aria-hidden': 'true' });
  const img = h('img', { src: `${BASE}assets/bridge/${file}.webp`, alt: '', draggable: 'false' });
  img.addEventListener('error', () => { clear(box); box.appendChild(document.createTextNode(emoji)); });
  box.appendChild(img);
  return box;
}

const INSTRUCTION = {
  plank: '念這一小段，鋪一塊橋板。',
  cross: '橋鋪好了！把整句連起來念，牠就能過橋。',
  whole: '把這幾句連起來念，牠就能過橋。',
  repair: '這座橋要再加強。把整句再念一次，讓它更牢！',
  again: '快好了！看看有底線的字，再念一次。',
  echo: '先聽一次，再跟著念。',
  failed: '剛剛沒有聽清楚，再念一次。',
  silent: '我沒聽到聲音。靠近一點，再念一次。',
  split: '我們先一句一句念，把橋板鋪好。',
  blocked: '麥克風沒有打開，請老師幫忙。',
  noVoice: '這台裝置沒有台灣國語語音，請老師念一次，你再跟著念。',
};

function praiseFor({ outcome, kind, improved }) {
  if (outcome === 'repair') return improved ? '這一句比剛才更清楚了！' : '你又練了一次，橋更牢了。';
  if (kind === 'echo') return '你聽完，也跟著念出來了。';
  if (kind === 'retry') return '你再試一次，就念出來了！';
  if (outcome === 'cross') return '你把整句連起來念了！';
  if (outcome === 'plank') return '這一段念得很清楚！';
  return '';
}

export function BridgePage(lesson) {
  const lessonId = lesson.lesson_id;
  const backHref = `#/lesson/${lessonId}`;
  const root = h('div', { class: 'container bridge' }, [
    h('p', { class: 'breadcrumb' }, [
      h('a', { href: '#/' }, '首頁'),
      h('a', { href: volumeHref(lesson.volume) }, volumeLabel(lesson.volume)),
      h('a', { href: backHref }, `第 ${lesson.lesson_no} 課`),
      h('span', { class: 'breadcrumb__current' }, '聲音搭橋隊'),
    ]),
  ]);
  const body = h('div', {});
  root.appendChild(body);

  const level = getScaffoldLevel();
  const challenge = level.key === 'challenge';
  const showZhuyin = reciteZhuyinOn(lesson.volume?.grade ?? Number(lessonId.charAt(5)));
  let teacherMode = !recognitionSupported();
  let indexFailed = false;     // 同音字資料載不到：保留老師確認鈕
  let session = null;
  let closed = false;
  let speakRun = 0;
  let onHidden = () => {};

  function stopAll() {
    session?.cancel();
    session = null;
    speakRun += 1;
    cancelSpeaking();
  }
  const visibility = () => { if (document.hidden) { stopAll(); onHidden(); } };
  document.addEventListener?.('visibilitychange', visibility);
  window.addEventListener('hashchange', () => {
    closed = true;
    stopAll();
    document.removeEventListener?.('visibilitychange', visibility);
  }, { once: true });

  function notice(text) {
    clear(body);
    body.appendChild(h('div', { class: 'card card--centered' }, [
      h('p', { class: 'outcome__note' }, text),
      h('a', { class: 'btn btn--primary', href: backHref }, '回到本課'),
    ]));
  }

  async function open() {
    clear(body);
    if (!BRIDGE_LESSONS.has(lessonId)) { notice('這一課的搭橋還沒開放。'); return; }
    if (!isUnlocked()) { body.appendChild(ClassroomGate(open)); return; }
    const reading = getReading(lessonId);
    if (!reading) { notice('這一課還沒有課文可以搭橋。'); return; }
    ensureCharReadings().catch(() => { indexFailed = true; });
    const pieces = await applyBreaks(splitSentences(reading.paras), await loadBreaks(lessonId), sha256);
    if (closed) return;
    const bridges = challenge ? buildLongBridges(pieces) : buildBridges(pieces, lesson.volume?.grade ?? 3);
    if (!bridges.length) { notice('這一課還沒有課文可以搭橋。'); return; }
    showStart(buildStations(bridges, STATION_MAX[level.key] || STATION_MAX.standard), 0);
  }

  function showStart(stations, selected) {
    stopAll();
    onHidden = () => {};
    clear(body);
    const intro = '小動物想過河。用你的聲音，幫牠搭一座橋！';
    const scene = h('div', { class: 'bridge-stage bridge-start__scene' });
    const picks = stations.map((bridges, i) => {
      const b = button('', () => select(i), 'bridge-start__station');
      b.appendChild(h('span', { class: 'bridge-start__no' }, `第 ${i + 1} 站`));
      // 用開頭那一小段讓學生知道要念哪裡
      const from = [...bridges[0].planks[0].text.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')];
      b.appendChild(h('span', { class: 'bridge-start__from' }, from.length > 9 ? `${from.slice(0, 8).join('')}…` : from.join('')));
      return b;
    });
    function select(i) {
      selected = i;
      picks.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      const [file, emoji] = ANIMALS[i % ANIMALS.length];
      clear(scene);
      scene.appendChild(h('h1', { class: 'bridge-start__title' }, '聲音搭橋隊'));
      scene.appendChild(art(`pet-${file}`, emoji, 'bridge-stage__animal'));
    }
    select(selected);
    body.appendChild(h('div', { class: 'card card--centered bridge-start' }, [
      scene,
      h('div', { class: 'quiz-option-row' }, [h('p', { class: 'bridge-start__intro' }, intro), SpeakButton({ text: intro })]),
      h('div', { class: 'bridge-start__stations', role: 'group', 'aria-label': '選擇要念的範圍' }, picks),
      button('開始念', () => playStation(stations, selected), 'btn btn--primary bridge-start__go'),
    ]));
  }

  function playStation(stations, at) {
    const flow = createBridgeFlow({
      bridges: stations[at],
      wholeFirst: challenge,
      autoModel: level.key === 'support',
      modelAllowed: level.reciteModel,
    });
    play(flow, stations[at], at, () => showResult(stations, at, flow.state(), 0));
  }

  function play(flow, bridges, stationIndex, onDone) {
    clear(body);
    const stage = h('div', { class: 'bridge-stage' });
    const text = h('div', { class: `lesson-text bridge-text${showZhuyin ? '' : ' lesson-text--no-zhuyin'}` });
    const praise = h('p', { class: 'bridge__praise', role: 'status', 'aria-live': 'polite' });
    const guide = h('p', { class: 'bridge__guide', 'aria-live': 'polite' });
    const controls = h('div', { class: 'quiz-option-row bridge__controls' });
    const step = h('p', { class: 'meta' });
    const speaker = SpeakButton({ text: () => `${praise.textContent}${guide.textContent}` });
    body.appendChild(h('div', { class: 'card' }, [
      step, stage, text,
      h('div', { class: 'quiz-option-row' }, [
        h('div', {}, [praise, guide]),
        speaker,
      ]),
      controls,
    ]));

    body.scrollIntoView?.({ block: 'start' });   // 讓課文和按鈕同時在畫面裡

    let busy = false;
    let part = 0;              // 挑戰程度跟讀時，跟到第幾句
    let planks = [];
    let animal = null;

    const echoParts = (state) => challenge && state.echo && state.phase !== 'plank';
    const target = (state) => (echoParts(state) ? state.unit.planks[part] : state.unit);

    function drawStage(state) {
      clear(stage);
      const bridge = bridges[state.bridge];
      const placed = state.placed ?? bridge.planks.length;
      planks = bridge.planks.map((_, i) => h('span', {
        class: `bridge-stage__plank${i < placed ? ' bridge-stage__plank--on' : ''}${state.phase === 'repair' ? ' bridge-stage__plank--loose' : ''}`,
      }));
      const [file, emoji] = ANIMALS[stationIndex % ANIMALS.length];
      animal = art(`pet-${file}`, emoji, 'bridge-stage__animal');
      stage.appendChild(h('div', { class: 'bridge-stage__deck', 'aria-hidden': 'true' }, planks));
      stage.appendChild(animal);
    }

    function drawText(state) {
      clear(text);
      const bridge = bridges[state.bridge];
      const now = target(state);
      const chars = [];
      bridge.planks.forEach((plank) => {
        const active = now === bridge || now === plank;
        const box = h('span', { class: `bridge-text__plank${active ? '' : ' bridge-text__plank--rest'}${level.key === 'support' ? ' bridge-text__plank--gap' : ''}` });
        plank.tokens.forEach(([word, zhuyin, say]) => {
          const zs = zhuyin ? zhuyin.split(' ') : [];
          const says = say ? [...say] : [...word];
          [...word].forEach((ch, i) => {
            const z = zs[i] || '';
            const el = h('span', { class: `lesson-text__ch${z ? '' : ' lesson-text__ch--punct'}` }, [ZhuyinText(ch, z)]);
            if (z && active && /\p{Script=Han}/u.test(ch)) chars.push([el, ch, says[i] || ch]);
            const prev = z ? null : box.lastChild;
            if (prev) box.appendChild(h('span', { class: 'bridge-text__keep' }, [prev, el]));   // 標點不落在行首
            else box.appendChild(el);
          });
        });
        text.appendChild(box);
      });
      if (now !== state.unit) return;
      state.hint.forEach((i) => {
        if (!chars[i]) return;
        const [el, ch, say] = chars[i];
        el.classList.add('bridge-text__hint');
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', `${ch}，再練這個字，點一下聽讀音`);
        const hear = () => { if (!session && !busy) demo(say); };
        el.addEventListener('click', hear);
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hear(); } });
      });
    }

    async function demo(sentence) {
      const run = speakRun + 1;
      speakRun = run;
      if (!speechSupported() || await shouldWarnNoTaiwanVoice()) {
        if (run === speakRun) guide.textContent = INSTRUCTION.noVoice;
        return;
      }
      if (run !== speakRun || closed) return;
      // 有些裝置不會回報念完：依句長設時限
      await Promise.race([speak(sentence), new Promise((r) => { setTimeout(r, 3000 + [...sentence].length * 600); })]);
    }

    function guideFor(state) {
      if (state.echo) return INSTRUCTION.echo;
      if (state.attempt === 2 && state.hint.length) return INSTRUCTION.again;
      if (state.phase === 'cross' && challenge && state.attempt === 1) return INSTRUCTION.whole;
      return INSTRUCTION[state.phase];
    }

    function drawControls(state) {
      clear(controls);
      const unit = target(state);
      const add = (node) => controls.appendChild(node);
      if (state.canHear) add(button('聽一聽', () => { if (!session && !busy) demo(unit.say); }, 'btn btn--secondary'));
      if (teacherMode) {
        add(button('念對了', () => finish({ passed: true, accuracy: 100 }), 'btn btn--primary'));
        add(button('再練習', () => finish({ passed: false, accuracy: 0 })));
      } else {
        let startedAt = 0;
        const mic = button('我來念', () => {
          if (busy) return;
          if (session) { if (Date.now() - startedAt > 800) session.stop(); return; }   // 連點不算念完
          startedAt = Date.now();
          speaker.disabled = true;    // 收音時不播提示，免得電腦聽到自己
          speakRun += 1;
          cancelSpeaking();
          mic.textContent = '念完了';
          mic.classList.add('recite__mic--on');
          guide.textContent = '慢慢念，念完按「念完了」。';
          session = listen({
            ...LISTEN_TIMING,
            onDone: ({ heard, code }) => {
              session = null;
              if (closed) return;
              if (heard.length) { finish(judgeReading(scorableChars(unit.tokens), heard)); return; }
              if (code === 'blocked') teacherMode = true;
              else flow.send({ type: 'silent' });
              draw(INSTRUCTION[code] || INSTRUCTION.silent, false);
            },
          });
        }, 'btn btn--primary recite__mic');
        add(mic);
        if (state.teacherPass || indexFailed) add(button('老師確認通過', () => finish(null)));
      }
      if (recognitionSupported()) {
        add(button(teacherMode ? '改用自動判斷' : '改由老師判讀', () => {
          if (busy) return;
          stopAll();
          teacherMode = !teacherMode;
          draw(null, false);
        }, 'btn btn--ghost'));
      }
    }

    /** result＝null 代表老師確認通過。 */
    async function finish(result) {
      if (busy) return;
      busy = true;
      stopAll();
      const before = flow.state();
      if (result && echoParts(before) && part + 1 < before.unit.planks.length) {
        flow.send({ type: 'part' });
        part += 1;             // 一句一句跟，全部跟完才算一次
        busy = false;
        draw();
        return;
      }
      part = 0;
      const sent = flow.send(result ? { type: 'read', ...result } : { type: 'teacher' });
      praise.textContent = praiseFor(sent);
      if (praise.textContent) {
        guide.textContent = '';
        clear(controls);
        playCorrectSound();
        if (before.phase === 'plank') planks[before.plank]?.classList.add('bridge-stage__plank--on');
        if (sent.outcome === 'plank') await wait(PLANK_MS);
        else {
          planks.forEach((p) => { p.classList.add('bridge-stage__plank--on'); p.classList.remove('bridge-stage__plank--loose'); });
          animal.classList.add('bridge-stage__animal--over');
          await wait(CROSS_MS);
        }
      }
      if (closed) return;
      busy = false;
      if (sent.state.phase === 'done') { onDone(); return; }
      draw(sent.outcome === 'split' ? INSTRUCTION.split : null);
    }

    function draw(message = null, autoplay = true) {
      const state = flow.state();
      step.textContent = state.phase === 'repair' ? '再練一次' : `第 ${state.bridge + 1}／${bridges.length} 座橋`;
      drawStage(state);
      drawText(state);
      guide.textContent = message || guideFor(state);
      speaker.disabled = false;
      drawControls(state);
      if (autoplay && !document.hidden && state.autoHear) demo(target(state).say);
    }

    onHidden = () => { if (!busy) draw(null, false); };
    draw();
  }

  function showResult(stations, at, state, extra) {
    stopAll();
    onHidden = () => {};
    clear(body);
    const bridges = stations[at];
    const total = state.readings + extra;
    const summary = `今天念完 ${countSentences(bridges)} 句，開口練習 ${total} 次。`;
    const better = state.results.findIndex((r) => !r.assisted && r.repaired !== null && r.repaired > r.first);
    const last = at + 1 >= stations.length;
    const again = () => {
      const flow = createBridgeFlow({ bridges: [bridges[better]], crossOnly: true, repair: false, modelAllowed: level.reciteModel });
      play(flow, [bridges[better]], at, () => showResult(stations, at, state, extra + flow.state().readings));
    };
    body.appendChild(h('div', { class: 'card card--centered' }, [
      h('div', { class: 'quiz-option-row' }, [h('h1', { class: 'gate__title' }, summary), SpeakButton({ text: summary })]),
      better >= 0 ? h('div', { class: 'quiz-option-row' }, [
        h('p', { class: 'bridge__praise' }, '這一句比第一次更清楚了：'),
        SpeakButton({ text: `這一句比第一次更清楚了：${bridges[better].say}`, ariaLabel: '朗讀進步的句子' }),
      ]) : null,
      better >= 0 ? h('p', { class: 'bridge__better' }, bridges[better].text) : null,
      better >= 0 ? button('再念一次', again) : null,
      h('div', { class: 'quiz-option-row' }, [
        button(last ? '再念這一站' : '念下一站', () => playStation(stations, last ? at : at + 1), 'btn btn--primary'),
        last ? null : button('再念這一站', () => playStation(stations, at)),
        h('a', { class: 'btn', href: backHref }, '回到本課'),
      ]),
      h('details', { class: 'bridge__teacher' }, [
        h('summary', {}, '老師看'),
        h('table', {}, [
          h('thead', {}, [h('tr', {}, ['橋', '第一次整句', '念了幾次', '有協助', '再練後'].map((t) => h('th', {}, t)))]),
          h('tbody', {}, state.results.map((r, i) => h('tr', {}, [
            String(i + 1), r.first === null ? '－' : `${r.first}%`, String(r.tries), r.assisted ? '是' : '否', r.repaired === null ? '－' : `${r.repaired}%`,
          ].map((t) => h('td', {}, t))))),
        ]),
      ]),
    ]));
  }

  open();
  return root;
}
