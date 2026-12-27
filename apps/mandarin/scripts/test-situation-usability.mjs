// 115B 情境探索可用性回歸：單點描線、文字選項連動、放置目標名稱、教師資訊缺欄、猜測標示、自動播放偏好。
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { mountConfiguredOperation } from '../src/activities/situation/operations.js';
import { mountStrategy, predictionReminder, storySummaryLines } from '../src/activities/situation/strategies.js';
import { operate, operationComplete } from '../src/activities/firstPersonInteraction.js';
import { createPlayback, sourceNote } from '../src/activities/firstPersonPresentation.js';

const dir = new URL('../src/data/situationLessons/', import.meta.url);
const lessons = [];
for (const f of readdirSync(dir).filter((n) => /^115[AB]G/.test(n))) lessons.push((await import(new URL(f, dir))).default);
const second = lessons.filter((l) => l.lessonId.startsWith('115B'));
assert.equal(second.length, 19);

class Element {
  constructor(tag = 'div') { this.tagName = tag; this.dataset = {}; this.style = { setProperty() {} }; this.children = []; this.attrs = {}; this.events = {}; this.classes = new Set(); this.classList = { add: (n) => this.classes.add(n), remove: (n) => this.classes.delete(n), toggle() {} }; this.parentElement = null; }
  append(...xs) { for (const x of xs) { this.children.push(x); if (x && typeof x === 'object') { x.parent = this; x.parentElement = this; } } }
  appendChild(x) { this.append(x); return x; }
  setAttribute(k, v) { this.attrs[k] = v; if (k.startsWith('data-')) this.dataset[k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v; }
  addEventListener(k, f) { (this.events[k] ||= []).push(f); }
  removeEventListener(k, f) { this.events[k] = (this.events[k] || []).filter((fn) => fn !== f); }
  replaceChildren(...xs) { this.children = []; this.append(...xs); }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter((x) => x !== this); }
  querySelector(s) { return this.children.find((x) => s === '[data-strategy-next]' && x.attrs?.['data-strategy-next']) || this.children.map((x) => x.querySelector?.(s)).find(Boolean); }
  getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 100 }; }
  setPointerCapture() {}
  animate() { const a = { cancel() {} }; queueMicrotask(() => a.onfinish?.()); return a; }
  click() { for (const f of this.events.click || []) f({ target: this }); }
  closest(s) { return s === 'button' && this.tagName === 'button' ? this : null; }
}
globalThis.document = { createElement: (t) => new Element(t), createElementNS: (_, t) => new Element(t), createTextNode: (text) => ({ textContent: text }) };
globalThis.Image = class extends Element { constructor() { super('img'); } };
globalThis.innerWidth = 1366; globalThis.innerHeight = 900;

// 1. 真實單點＝按下→放開→click。過去每次按下會把進度歸零，三個節點以上的描線永遠點不完。
let traces = 0;
for (const lesson of lessons) for (const scene of lesson.scenes) for (const spec of scene.operation.objects) {
  if ((spec.gesture || scene.operation.type) !== 'tracePath' || scene.operation.profile) continue;
  const step = scene.operation.steps.indexOf(spec.event || spec.action);
  if (step < 0) continue;
  traces++;
  const stage = new Element(), wrap = new Element(), plane = new Element(); stage.append(wrap); wrap.append(plane);
  const state = { step, collected: [] };
  const ctl = mountConfiguredOperation(plane, { scene, state, changed() {}, reduced: () => true }, { operate: (a) => operate(scene, state, a), complete: () => operationComplete(scene, state) });
  ctl.setPaused(false);
  const node = plane.children[0].children.find((n) => n.dataset?.action === spec.action);
  const at = { button: 0, pointerId: 1, clientX: spec.x, clientY: spec.y, stopPropagation() {} };
  for (let i = 0; i < spec.path.length && state.step === step; i++) {
    node.onpointerdown(at); node.onpointerup(at); node.onclick();
    if (i < spec.path.length - 1) assert.equal(state.step, step, '點滿節點數才算完成');
  }
  assert.equal(state.step, step + 1, `${lesson.lessonId} 第${scene.act}幕 ${spec.action} 只用點的也要能完成`);
  ctl.dispose();
}
assert.ok(traces >= 39);

// 2. 點文字選項＝點圖上標記；選錯可再選，不會重複計入。
let choices = 0;
for (const lesson of second) for (const scene of lesson.scenes) for (const strategy of scene.strategies || []) {
  if (strategy.type === 'predict') continue;
  choices++;
  const panel = new Element(), plane = new Element(), stage = new Element(); let done = 0;
  const dispose = mountStrategy({ strategy, panel, plane, stage, states: lesson.meter.states, onWords() {}, onDone: () => done++, focus() {} });
  const all = (n) => [n, ...(n.children || []).flatMap(all)];
  const text = (i) => all(panel).find((n) => n.tagName === 'button' && n.children[0]?.textContent === strategy.options[i].label);
  const mark = (i) => plane.children.find((n) => n.tagName === 'button' && n.attrs['aria-label'] === strategy.options[i].label);
  strategy.options.forEach((o, i) => assert.ok(text(i), `${lesson.lessonId} 文字選項「${o.label}」要能點`));
  const wrong = strategy.options.findIndex((_, i) => !strategy.answer.includes(i));
  if (wrong >= 0) { text(wrong).click(); assert.equal(panel.querySelector('[data-strategy-next]'), undefined); assert.ok(!mark(wrong).classes.has('fp-strategy-hit')); }
  for (const i of strategy.answer) { text(i).click(); text(i).click(); assert.ok(mark(i).classes.has('fp-strategy-hit') && text(i).classes.has('fp-strategy-hit'), '兩邊同步'); }
  panel.querySelector('[data-strategy-next]').click(); assert.equal(done, 1);
  dispose();
}
assert.equal(choices, 35);

// 3. 放置目標要說出放到哪裡；同時出現的目標不可同名。
for (const lesson of second) for (const scene of lesson.scenes) {
  const targets = scene.operation.objects.filter((o) => o.target);
  for (const t of targets) assert.doesNotMatch(t.label, /物件移到這裡/, `${lesson.lessonId} ${t.action}`);
  for (let step = 0; step < scene.operation.steps.length; step++) {
    const names = targets.filter((t) => step >= (t.fromStep ?? 0) && step <= (t.toStep ?? Infinity)).map((t) => t.label);
    assert.equal(new Set(names).size, names.length, `${lesson.lessonId} 第${scene.act}幕第${step}步目標同名`);
  }
}

// 4. 教師資訊缺欄不顯示 undefined。
for (const lesson of lessons) assert.doesNotMatch(sourceNote(lesson.source), /undefined|；。/);
assert.equal(sourceNote({ text: '甲', questions: '乙', checked: '2026-12-27' }), '甲；乙。核對：2026-12-27。');
assert.equal(sourceNote({ text: '甲', questions: '乙', strategy: '丙', checked: '丁' }), '甲；乙；丙。核對：丁。');

// 5. 舊猜測標明是「剛才」，到摘要題就收起；自動播放記住選擇。
assert.equal(predictionReminder({ options: ['會'] }, 0), '剛才你猜：會');
assert.equal(createPlayback().automatic, true); assert.equal(createPlayback(false).automatic, false);
const page = readFileSync(new URL('../src/pages/FirstPersonPage.js', import.meta.url), 'utf8');
assert.match(page, /fp-prediction-reminder'\)\?\.remove\(\);\n\s+state\.found=/);
assert.equal(page.match(/createPlayback\(prefs\.autoplay\)/g).length, 2);
for (const l of second) { const n = storySummaryLines(l, l.scenes.map(() => ({ done: true }))); assert.ok(n.length >= 3 && n.every((t) => t && !/undefined/.test(t)), `${l.lessonId} 逐幕回顧`); }
// 6. 教師解鎖只放記憶體，不寫進瀏覽器儲存空間。
assert.doesNotMatch(page, /(local|session)Storage[^\n]*teacher/i);
console.log(`PASS: ${traces} 處描線可單點完成、${choices} 題文字選項連動、放置目標不同名、教師資訊無 undefined、猜測標示與自動播放偏好`);
