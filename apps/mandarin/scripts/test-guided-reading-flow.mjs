// 四小站整個流程走一遍：三個支持程度、答錯兩次、沒解鎖、中途離開。課文用自編句。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installFakeReading } from './fake-reading.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lesson = JSON.parse(fs.readFileSync(path.join(root, 'public/data/115BG4K/lesson01.json'), 'utf8'));
lesson.guided_reading.status = 'approved';
const ID = lesson.lesson_id;
const counts = [4, 5, 7, 4, 6, 7, 5, 7, 10];
await installFakeReading({ [ID]: counts.map((n) => Array.from({ length: n }, (_, i) => `自編短文第${'零一二三四五六七八九'[i]}句，`).join('')) });
const { buildReadingActivity } = await import('../src/activities/reading.js');
const { setScaffoldLevel } = await import('../src/utils/deviceSettings.js');
const { startScoreSession, endScoreSession } = await import('../src/utils/scoreSession.js');
const { loadGuidedProgress, clearGuidedProgress } = await import('../src/utils/guidedReading.js');
const K = await import('../src/utils/classroomKey.js');
const g = lesson.guided_reading;

const visible = (n) => { for (let x = n; x; x = x.parentNode) if (x.hidden) return false; return true; };
function driver() {
  let finished = 0;
  startScoreSession('reading:段落理解');
  const el = buildReadingActivity(lesson, () => { finished += 1; });
  const buttons = () => el.findAll((n) => n.tagName === 'button' && !n.disabled && visible(n));
  const has = (text) => buttons().some((b) => b.textContent === text);
  const press = (text) => {
    const hit = buttons().find((b) => b.textContent === text);
    assert.ok(hit, `找不到按鈕「${text}」，現在有：${buttons().map((b) => b.textContent).filter(Boolean).join('／')}`);
    hit.dispatch('click');
  };
  const groups = () => el.findAll((n) => n.hasClass('clue-text__group'));
  const all = (cls) => el.findAll((n) => n.hasClass(cls));
  return { el, has, press, groups, all, text: () => el.textContent, finished: () => finished };
}
function toSegments(d) {
  d.press('下一個語詞'); d.press('開始讀'); d.press('我讀完了'); d.press('猜一猜'); d.press('開始整理東西'); d.press('開始讀');
}
function readAll(d) { while (d.has('再往下讀')) d.press('再往下讀'); d.press('我讀完了'); d.press('我懂了'); }
function segment(d, i) {
  readAll(d);
  while (d.has('下一步')) d.press('下一步');
  if (d.has('換我找')) d.press('換我找');
  d.groups()[g.segments[i].clue.answer].dispatch('click');
  d.press('選出重點');
  const answer = g.segments[i].gist.options[0];
  assert.ok(!d.all('story-map__text').some((n) => n.textContent === answer), '答對以前地圖不可以出現重點');
  d.press(answer);
  d.press('放進地圖');
  assert.ok(d.all('story-map__text').some((n) => n.textContent === answer), '按下後卡片放進地圖');
}
function ending(d, level) {
  d.press('把它們連起來');
  d.press('下一排'); d.press('整理桌子'); d.press('繼續'); d.press('下一排'); d.press('下一排');
  d.press('和花、家裡不搭'); d.press('繼續');
  d.press(g.connect.cause.options[0]); d.press('繼續');
  if (level === 'support') d.press('看它移到哪裡');
  else { d.press('最後面'); d.press('繼續'); }
  assert.equal(d.all('story-map__label').at(-1).textContent, '先說結果');
  d.press('移回課文的順序');
  assert.equal(d.all('story-map__label')[0].textContent, '先說結果');
  d.press('去說故事');
  if (level === 'challenge') d.press('打開地圖');
  d.press('說說我的想法'); d.press('不一定'); d.press('我說完了'); d.press('完成');
  assert.equal(d.finished(), 1);
  assert.equal(loadGuidedProgress(ID), null, '完成後清掉進度');
}

// 1. 三個程度都能走完；候選句與選項數正確
for (const [level, candidates, options] of [['support', 2, 2], ['standard', 3, 3], ['challenge', 6, 4]]) {
  setScaffoldLevel(level);
  const d = driver();
  toSegments(d);
  readAll(d);
  if (level === 'support') { d.press('下一步'); d.press('下一步'); d.press('換我找'); }
  assert.equal(d.all('clue-text__group--candidate').length, candidates, `${level} 候選句數`);
  d.groups()[3].dispatch('click');
  assert.ok(d.text().includes(g.segments[0].clue.praise), '回饋要說學生做了什麼');
  d.press('選出重點');
  assert.equal(d.all('guided-choice__option').length, options, `${level} 選項數`);
  d.press(g.segments[0].gist.options[0]); d.press('放進地圖'); d.press('讀下一小段');
  segment(d, 1);
  assert.ok(d.text().includes('你猜的是「開始整理東西」。課文裡，他先做了什麼？'), 'B 段後回看猜測');
  d.press('讀下一小段'); segment(d, 2); d.press('讀下一小段'); segment(d, 3);
  ending(d, level);
  const score = endScoreSession();
  assert.equal(score.total, level === 'support' ? 11 : 12);
  assert.equal(score.firstTryCount, score.total);
}

// 2. 答錯：第一次說明並給提示，第二次一起看，學生自己點正解才繼續
setScaffoldLevel('standard');
{
  const d = driver();
  toSegments(d); readAll(d);
  d.groups()[2].dispatch('click');
  assert.ok(d.text().includes(g.segments[0].clue.wrong[2]));
  assert.ok(!d.has('選出重點'));
  assert.ok(!d.has('看怎麼找'), '答錯後重看示範會讓作答次數歸零，誤記成獨立答對');
  d.groups()[4].dispatch('click');
  assert.ok(d.groups()[3].hasClass('clue-text__group--clue'), '第二次錯要畫出線索');
  assert.ok(!d.has('選出重點'), '要自己點一次');
  d.groups()[3].dispatch('click');
  d.press('選出重點');
  const [, w1, w2] = g.segments[0].gist.options;
  d.press(w1);
  assert.ok(d.text().includes(g.segments[0].gist.why[w1]));
  d.press(w2);
  assert.ok(!d.has('放進地圖'));
  d.press(g.segments[0].gist.options[0]);
  d.press('放進地圖');

  // 3. 中途離開：進度不含課文；接著做時星星計算包含上次的題目
  assert.ok(!window.localStorage.getItem('mandarin:guided-reading').includes('自編短文'));
  endScoreSession();
  const again = driver();
  again.press('接著做');
  assert.ok(again.text().includes('（2／4）'));
  assert.ok(again.text().includes(g.segments[0].gist.options[0]));
  const score = endScoreSession();
  assert.deepEqual([score.total, score.revealedCount], [2, 2]);
  clearGuidedProgress(ID);
}

// 4.「也接受」的句子算對，兩句一起標；不懂時有方法可選
{
  const d = driver();
  toSegments(d); segment(d, 0); d.press('讀下一小段'); segment(d, 1); d.press('讀下一小段');
  while (d.has('再往下讀')) d.press('再往下讀');
  d.press('我讀完了'); d.press('還不太懂');
  assert.ok(d.text().includes('你發現有地方不清楚'));
  d.press('看難詞');
  assert.ok(d.text().includes('雜草叢生'));
  d.press('一句一句看'); d.press('下一句'); d.press('我準備好了');
  d.press('看提示'); d.press('看提示'); d.press('看提示');
  assert.ok(d.groups()[5].hasClass('clue-text__group--clue'));
  d.groups()[5].dispatch('click');
  assert.ok(d.text().includes('你看了提示，再想一次'));
  clearGuidedProgress(ID); endScoreSession();
  setScaffoldLevel('challenge');
  const e = driver();
  toSegments(e); segment(e, 0); e.press('讀下一小段'); segment(e, 1); e.press('讀下一小段');
  readAll(e);
  e.groups()[6].dispatch('click');
  assert.ok(e.groups()[5].hasClass('clue-text__group--clue') && e.groups()[6].hasClass('clue-text__group--clue'));
  clearGuidedProgress(ID); endScoreSession();
}

// 5. 沒解鎖：看不到課文、找線索不計分，仍可走完
setScaffoldLevel('standard');
K.lock();
{
  const d = driver();
  toSegments(d);
  assert.ok(d.text().includes('打開課本，讀第 2、3 段'));
  assert.equal(d.groups().length, 0);
  for (let i = 0; i < 4; i += 1) {
    d.press('我讀完了'); d.press('我懂了'); d.press('我找到了');
    d.press(g.segments[i].gist.options[0]); d.press('放進地圖');
    if (i < 3) d.press('讀下一小段');
  }
  ending(d, 'standard');
  assert.equal(endScoreSession().total, 8);
}

// 6. 沒有四小站資料、或還是草稿：維持原本流程
{
  const old = buildReadingActivity({ ...lesson, guided_reading: undefined }, () => {});
  assert.ok(old.textContent.includes('看課文地圖'));
  const draft = buildReadingActivity({ ...lesson, guided_reading: { ...g, status: 'draft' } }, () => {});
  assert.ok(draft.textContent.includes('看課文地圖'));
}
console.log('✅ 四小站流程：三個程度、答錯、提示、接著做、未解鎖、舊流程');
