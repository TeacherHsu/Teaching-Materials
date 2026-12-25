// 作答紀錄與自動朗讀：離開再回來不能把答錯記成獨立答對；支持層的題目和回饋都要念出來。課文用自編句。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installFakeReading } from './fake-reading.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lesson = JSON.parse(fs.readFileSync(path.join(root, 'public/data/115BG4K/lesson01.json'), 'utf8'));
lesson.guided_reading.status = 'approved';
const g = lesson.guided_reading;
const ID = lesson.lesson_id;
const counts = [4, 5, 7, 4, 6, 7, 5, 7, 10];
await installFakeReading({ [ID]: counts.map((n) => Array.from({ length: n }, (_, i) => `自編短文第${'零一二三四五六七八九'[i]}句，`).join('')) });

// 假語音：不會自己念完；finish() 代表念完目前這一句，cancel 會讓目前這一句結束（和瀏覽器相同，稍後才通知）
const spoken = [];
let now = null;
globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
window.speechSynthesis = {
  speaking: false, getVoices: () => [], addEventListener() {}, removeEventListener() {},
  speak(u) { now = u; spoken.push(u.text); },
  cancel() { const u = now; now = null; if (u) queueMicrotask(() => u.onend?.()); },
};
const tick = () => new Promise((r) => { setTimeout(r, 2); });
const finish = async () => { const u = now; now = null; u?.onend?.(); await tick(); };

const { buildReadingActivity } = await import('../src/activities/reading.js');
const { setScaffoldLevel } = await import('../src/utils/deviceSettings.js');
const { startScoreSession, endScoreSession } = await import('../src/utils/scoreSession.js');
const { loadGuidedProgress, clearGuidedProgress } = await import('../src/utils/guidedReading.js');

const visible = (n) => { for (let x = n; x; x = x.parentNode) if (x.hidden) return false; return true; };
function open() {
  startScoreSession('reading:段落理解');
  const el = buildReadingActivity(lesson, () => {});
  const buttons = () => el.findAll((n) => n.tagName === 'button' && !n.disabled && visible(n));
  const has = (t) => buttons().some((b) => b.textContent === t);
  const press = (...texts) => texts.forEach((t) => {
    const b = buttons().find((x) => x.textContent === t);
    assert.ok(b, `找不到「${t}」：${buttons().map((x) => x.textContent).filter(Boolean).join('／')}`);
    b.dispatch('click');
  });
  const click = (i) => el.findAll((n) => n.hasClass('clue-text__group'))[i].dispatch('click');
  return { el, has, press, click, text: () => el.textContent };
}
const toClue = (d) => {
  while (d.has('再往下讀')) d.press('再往下讀');
  d.press('我讀完了', '我懂了');
  while (d.has('下一步')) d.press('下一步');
  if (d.has('換我找')) d.press('換我找');
};
const start = () => { const d = open(); d.press('下一個語詞', '開始讀', '我讀完了', '猜一猜', '開始整理東西', '開始讀'); return d; };
const reopen = () => { endScoreSession(); const d = open(); d.press('接著做'); return d; };
const result = (id) => loadGuidedProgress(ID).outcomes.find((o) => o.id === id)?.result;
const reset = (level) => { clearGuidedProgress(ID); endScoreSession(); setScaffoldLevel(level); };
const [A] = g.segments;
const [right, w1, w2] = A.gist.options;

// 1. 找線索：答錯一次、看過答案、只看提示，離開再回來都要保留
for (const level of ['support', 'standard', 'challenge']) {
  reset(level);
  let d = start(); toClue(d); d.click(2);
  d = reopen(); toClue(d); d.click(3);
  assert.equal(result('A:clue'), 'hinted', `${level}：答錯一次後離開`);
}
reset('standard');
{
  let d = start(); toClue(d); d.click(2); d.click(4);
  d = reopen(); toClue(d); d.click(3);
  assert.equal(result('A:clue'), 'revealed');
  reset('standard');
  d = start(); toClue(d); d.press('看提示');
  d = reopen(); toClue(d); d.click(3);
  assert.equal(result('A:clue'), 'hinted');
}

// 2. 選重點、第 3 站也一樣
reset('standard');
{
  let d = start(); toClue(d); d.click(3); d.press('選出重點', w1, w2);
  d = reopen(); toClue(d); d.click(3); d.press('選出重點', right, '放進地圖');
  assert.equal(result('A:gist'), 'revealed');
  for (const s of g.segments.slice(1)) {
    d.press('讀下一小段'); toClue(d); d.click(s.clue.answer); d.press('選出重點', s.gist.options[0], '放進地圖');
  }
  d.press('把它們連起來', '下一排', '換一張桌子');
  d = reopen();
  d.press('下一排', '整理桌子');
  assert.equal(result('connect:桌子'), 'hinted');
}

// 3. 主動看示範算用過幫助；提示用完後再點錯仍有說明
reset('standard');
{
  let d = start(); toClue(d); d.press('看怎麼找', '下一步', '下一步', '換我找'); d.click(3);
  assert.equal(result('A:clue'), 'hinted');
  reset('standard');
  d = start(); toClue(d); d.press('看提示', '看提示', '看提示'); d.click(2);
  assert.ok(d.text().includes(A.clue.wrong[2]), '提示用完後點錯，仍要說明這一句');
}

// 4. 支持層：題目與回饋都念出來
reset('support');
{
  const heard = (text, why) => assert.ok(spoken.some((s) => s.includes(text)), `沒有念：${why}（念了 ${spoken.map((s) => s.slice(0, 12)).join('／')}）`);
  const d = open();
  heard('先認識一個語詞', '語詞');
  d.press('下一個語詞', '開始讀', '我讀完了');
  heard(g.opening.note, '第 1 段說明');
  d.press('猜一猜');
  heard(g.opening.predict.stem, '猜一猜題目');
  heard('我還不確定', '猜一猜選項');
  d.press('我還不確定');
  heard('你有自己的想法了', '猜一猜回饋');
  d.press('開始讀', '我讀完了');
  heard('你讀懂了嗎', '停一下');
  d.press('還不太懂');
  heard('你發現有地方不清楚', '還不太懂');
  d.press('我準備好了', '下一步', '下一步', '換我找');
  heard(A.clue.stem, '線索題目');
  d.click(3); d.press('選出重點', '看提示');
  // 第 2 層提示會重念課文：要先念完回饋，才開始重念
  spoken.length = 0;
  d.press(w1);
  await tick();
  assert.equal(spoken.length, 1);
  assert.ok(spoken[0].includes(A.gist.why[w1]), '錯因要念出來');
  await finish();
  assert.ok(spoken[1]?.includes('自編短文'), '念完回饋才重念這一段');
  // 重念到一半答對：課文停下來，回饋不能被切掉
  spoken.length = 0;
  d.press(right);
  await tick(); await tick();
  assert.equal(spoken.length, 1);
  assert.ok(spoken[0].includes(A.gist.praise));
  d.press('放進地圖');
  heard('放進地圖了', '放卡片');

  // 猜「我還不確定」時，回看的句子要通順
  d.press('讀下一小段'); toClue(d); d.click(3); d.press('選出重點', g.segments[1].gist.options[0], '放進地圖');
  assert.ok(d.text().includes('你原本還不確定。課文裡，他先做了什麼？'));
}

// 5. 標準層不自動念
reset('standard');
{
  spoken.length = 0;
  const d = start(); toClue(d); d.click(3);
  assert.deepEqual(spoken, []);
}
endScoreSession();
clearGuidedProgress(ID);
console.log('✅ 四小站的作答紀錄與自動朗讀');
