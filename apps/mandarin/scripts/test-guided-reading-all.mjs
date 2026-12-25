// 每一課四小站都從頭走到完成：三個支持程度、全部答對與每題先錯一次。課文用自編句，句數照資料。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installFakeReading } from './fake-reading.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ids = fs.readdirSync(path.join(root, 'tools/guided-reading')).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));
const lessons = ids.map((id) => {
  const lesson = JSON.parse(fs.readFileSync(path.join(root, 'public/data', id.slice(0, 7), `lesson${id.slice(7)}.json`), 'utf8'));
  lesson.guided_reading.status = 'approved';
  return lesson;
});
const text = (n) => Array.from({ length: n }, (_, i) => `自編短文第${'零一二三四五六七八九十'[i] || '末'}句，`).join('');
await installFakeReading(Object.fromEntries(lessons.map((l) => {
  const counts = [];
  for (const { para, sentences } of [...l.guided_reading.segments.flatMap((s) => s.groups), ...l.guided_reading.connect.cause.spots]) counts[para - 1] = Math.max(counts[para - 1] || 0, ...sentences.map((i) => i + 1));
  return [l.lesson_id, Array.from(counts, (n) => text(n || 6))];
})));

const { buildReadingActivity } = await import('../src/activities/reading.js');
const { setScaffoldLevel } = await import('../src/utils/deviceSettings.js');
const { startScoreSession, endScoreSession } = await import('../src/utils/scoreSession.js');
const { loadGuidedProgress, clearGuidedProgress } = await import('../src/utils/guidedReading.js');
const visible = (n) => { for (let x = n; x; x = x.parentNode) if (x.hidden) return false; return true; };

function walk(lesson, levelKey, wrongFirst) {
  const g = lesson.guided_reading;
  const where = `${lesson.lesson_id} ${levelKey}${wrongFirst ? '（先錯一次）' : ''}`;
  clearGuidedProgress(lesson.lesson_id);
  setScaffoldLevel(levelKey);
  startScoreSession('reading:段落理解');
  let finished = false;
  const el = buildReadingActivity(lesson, () => { finished = true; });
  const buttons = () => el.findAll((n) => n.tagName === 'button' && !n.disabled && visible(n));
  const press = (...labels) => labels.forEach((t) => {
    const b = buttons().find((x) => x.textContent === t);
    assert.ok(b, `${where}：找不到「${t}」，有 ${buttons().map((x) => x.textContent).filter(Boolean).join('／')}`);
    b.dispatch('click');
  });
  const has = (t) => buttons().some((b) => b.textContent === t);
  const answer = (options, next = '繼續') => {
    if (wrongFirst) {
      press(options.slice(1).find((o) => has(o)));
      assert.ok(el.textContent.includes('再看一次'), `${where}：答錯沒有回饋`);
    }
    press(options[0], next);
  };
  g.words.forEach((_, i) => press(i + 1 < g.words.length ? '下一個語詞' : '開始讀'));
  press('我讀完了', '猜一猜', g.opening.predict.options[0], '開始讀');
  g.segments.forEach((s, i) => {
    while (has('再往下讀')) press('再往下讀');
    press('我讀完了', '我懂了');
    while (has('下一步')) press('下一步');
    if (has('換我找')) press('換我找');
    const groups = () => el.findAll((n) => n.hasClass('clue-text__group'));
    if (wrongFirst) groups()[s.clue.support.find((n) => n !== s.clue.answer)].dispatch('click');
    groups()[s.clue.answer].dispatch('click');
    press('選出重點');
    answer(s.gist.options, '放進地圖');
    press(i + 1 < g.segments.length ? '讀下一小段' : '把它們連起來');
  });
  g.connect.rows.forEach((row) => { if (row.ask) answer(row.options); else press('下一排'); });
  answer(g.connect.cause.options);
  if (g.connect.order) {
    if (levelKey === 'support') press('看它移到哪裡'); else press(g.connect.order.answer, '繼續');
    press('移回課文的順序', '去說故事');
  }
  const asked = g.segments.length * 2 + g.connect.rows.filter((r) => r.ask).length + 1;
  const outcomes = loadGuidedProgress(lesson.lesson_id).outcomes.filter((o) => o.id !== 'connect:order');
  assert.equal(outcomes.length, asked, `${where}：有題目沒有記錄`);
  assert.ok(outcomes.every((o) => o.result === (wrongFirst ? 'hinted' : 'independent')), `${where}：紀錄不對 ${JSON.stringify(outcomes)}`);
  press('說說我的想法', g.retell.opinion.options[0], '我說完了', '完成');
  assert.ok(finished, `${where}：沒有走到完成`);
  endScoreSession();
}
for (const lesson of lessons) for (const key of ['support', 'standard', 'challenge']) for (const wrong of [false, true]) walk(lesson, key, wrong);
console.log(`✅ ${lessons.length} 課四小站都能走完（三個程度、答對與先錯一次）`);
