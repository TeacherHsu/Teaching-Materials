// 選擇題、選填題、圈選題的選項一律洗牌（CF 2026-12-31）。
// 題庫常把正解寫在第一個，所以「直接照資料順序畫選項」就等於公布答案。
// 新增元件沒洗牌、或排序題一開場就是正解順序，這支會失敗。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { questionCardOrder } from '../src/utils/shuffle.js';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(APP, '../..');

// 1. 直接用資料順序走訪選項的程式，要在同一行洗牌，或列在這裡說明原因
const ALLOWED = [
  ['utils/mistakes.js', 'item.options.map(String)', '只存紀錄，不是畫面'],
  ['utils/writingPatterns.js', 'studio.starters', '寫作提示，沒有正解'],
  ['components/DragToSlot.js', 'options', '前面已 shuffle(item.options)'],
  ['components/ChoiceQuiz.js', 'options.forEach', '前面已 shuffle(trimOptions())'],
  ['components/ReadAllButton.js', 'options.forEach', '朗讀畫面順序，由呼叫端洗牌'],
  ['activities/guidedReading.js', 'options.map((o, i)', '讀前猜測，沒有正解'],
  ['activities/guidedReading.js', 'opinion.options', '表達意見，沒有正解'],
  ['activities/visualSearch.js', 'item.options.map', '題目由 optionsWithAnswer 洗牌'],
  ['activities/writingStudio.js', 'tip.options', '寫作點子，沒有正解'],
  ['activities/situation/strategies.js', 'strategy.options.', '預測沒有正解；圖上標記位置固定，文字列用 seededOrder'],
  ['pages/TeacherPage.js', 'choices.map', '教師設定選單'],
  ['pages/ReaderPage.js', 'options.forEach', '字級、語速設定'],
];
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const src = path.join(APP, 'src');
const unshuffled = [];
for (const file of files(src).filter((f) => f.endsWith('.js') && !f.includes(`${path.sep}data${path.sep}`))) {
  const rel = path.relative(src, file).split(path.sep).join('/');
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (!/\b(options|choices|opts)\s*\.\s*(map|forEach)\(/.test(line) || /shuffle|seededOrder/i.test(line)) return;
    if (/^\s*(\/\/|\*)/.test(line)) return;
    if (!ALLOWED.some(([f, text]) => f === rel && line.includes(text))) unshuffled.push(`${rel}:${i + 1} ${line.trim().slice(0, 120)}`);
  });
}
assert.deepEqual(unshuffled, [], '選項沒有洗牌；確定沒有正解才加進 ALLOWED 並寫原因');

// 2. 情境探索：排序題不可一開場就是正解；單選正解不可集中在同一個位置
const lessons = path.join(src, 'data/situationLessons');
const positions = [0, 0, 0];
for (const name of fs.readdirSync(lessons).filter((f) => /^\d.*\.js$/.test(f))) {
  const module = await import(pathToFileURL(path.join(lessons, name)));
  for (const lesson of Object.values(module).filter((l) => l?.scenes)) {
    for (const q of lesson.scenes.flatMap((s) => s.questions || []).filter((x) => x.options)) {
      const order = questionCardOrder(q, lesson.lessonId);
      if (Array.isArray(q.answer)) assert.notDeepEqual(order, q.answer, `${lesson.lessonId} ${q.id} 一開場就是正解順序`);
      else positions[order.indexOf(q.answer)] += 1;
    }
  }
}
assert.ok(Math.max(...positions) < positions.reduce((a, b) => a + b, 0) * 0.6, `情境探索正解位置太集中：${positions}`);

// 3. 靜態網頁：題庫把正解寫在固定位置，畫選項的那一行要洗牌
for (const [file, render] of [
  ['Math/K/G4A/06_三角形/index.html', 'q.o.map('],
  ['Math/K/G4B/01_多位數的乘與除/index.html', 'step.options'],
  ['Math/K/G4B/04_數量規則/index.html', 'step.options]'],
  ['Math/K/G4B/04_數量規則/index.html', 'p.opts]'],
  ['social-skills/conflict/impulse-choice-game/index.html', 's.choices.map('],
]) {
  const line = fs.readFileSync(path.join(REPO, file), 'utf8').split('\n').find((l) => l.includes(render));
  assert.match(line || '', /shuffle/i, `${file} 的選項沒有洗牌`);
}
assert.match(fs.readFileSync(path.join(REPO, 'social-skills/body-boundary/index.html'), 'utf8'), /order\.map\(i=>/, 'body-boundary 的選項沒有洗牌');

console.log('PASS: 選項都有洗牌，排序題不會一開場就是正解。');
