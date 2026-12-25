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
// 短課文版有字旁注音：比對文字時去掉注音，並檢查畫面上每個國字都標到了
const plain = (n) => {
  if (n.tagName === 'rt' || n.tagName === 'rp') return '';
  return n.children?.length ? n.children.map((c) => (c.tagName ? plain(c) : c.data)).join('') : n.textContent;
};
const visible = (n) => { for (let x = n; x; x = x.parentNode) if (x.hidden) return false; return true; };

function walk(lesson, levelKey, wrongFirst, locked = false) {
  const g = lesson.guided_reading;
  const short = g.form === 'short';
  const zhuyin = Boolean(g.zhuyin);
  const where = `${lesson.lesson_id} ${levelKey}${wrongFirst ? '（先錯一次）' : ''}`;
  clearGuidedProgress(lesson.lesson_id);
  setScaffoldLevel(levelKey);
  startScoreSession('reading:段落理解');
  let finished = false;
  const el = buildReadingActivity(lesson, () => { finished = true; });
  const buttons = () => el.findAll((n) => n.tagName === 'button' && !n.disabled && visible(n));
  const pictureOf = (n) => n.find((x) => x.tagName === 'img')?.getAttribute('alt');
  const name = (n) => plain(n) || pictureOf(n) || '';
  const checkZhuyin = () => {
    if (!zhuyin) return;
    const bare = (n) => (n.tagName === 'ruby' || (n.tagName && !visible(n)) ? '' : n.children?.length ? n.children.map((c) => (c.tagName ? bare(c) : c.data)).join('') : n.textContent || '');
    const root = el.find((n) => n.hasClass('guided'));
    root.findAll((n) => n.hasClass('meta')).forEach((n) => { n.hidden = true; }); // 給老師看的說明不標注音
    const left = bare(root).match(/\p{Script=Han}+/gu);
    assert.ok(!left, `${where}：這些字沒有注音：${left?.join('、')}`);
  };
  const press = (...labels) => labels.forEach((t) => {
    const b = buttons().find((x) => name(x) === t);
    assert.ok(b, `${where}：找不到「${t}」，有 ${buttons().map(name).filter(Boolean).join('／')}`);
    b.dispatch('click');
    checkZhuyin();
  });
  const has = (t) => buttons().some((b) => name(b) === t);
  const answer = (options, next = '繼續') => {
    if (wrongFirst) {
      press(options.slice(1).find((o) => has(o)));
      assert.ok(plain(el).includes('再看一次'), `${where}：答錯沒有回饋`);
    }
    press(options[0], next);
  };
  g.words.forEach((_, i) => press(i + 1 < g.words.length ? '下一個語詞' : short ? '猜一猜' : '開始讀'));
  if (short) press(g.opening.predict.options[0], '開始讀', locked ? '我讀完了' : '我聽完了');
  else press('我讀完了', '猜一猜', g.opening.predict.options[0], '開始讀');
  g.segments.forEach((s, i) => {
    while (has('再往下讀')) press('再往下讀');
    if (short) press('看語詞', '我讀完了', ...(locked ? ['我找到了'] : []));
    else {
      press('我讀完了');
      if (zhuyin && wrongFirst) press('還不太懂', '看難詞', '我準備好了'); else press('我懂了');
      if (locked) press('我找到了');
    }
    while (has('下一步')) press('下一步');
    if (has('換我找')) press('換我找');
    if (!locked) {
    const groups = () => el.findAll((n) => n.hasClass('clue-text__group'));
    if (wrongFirst) groups()[s.clue.support.find((n) => n !== s.clue.answer)].dispatch('click');
    groups()[s.clue.answer].dispatch('click');
    press(short ? '選一張圖' : '選出重點');
    }
    answer(s.gist.options, '放進地圖');
    press(i + 1 < g.segments.length ? '讀下一小段' : short ? '排一排' : '把它們連起來');
  });
  if (short) {
    const cards = g.segments.map((s) => s.gist.options[0]);
    const todo = levelKey === 'support' ? cards.slice(1) : cards;
    if (wrongFirst) press(todo.at(-1));
    press(...todo, '繼續');
  } else g.connect.rows.forEach((row) => { if (row.ask) answer(row.options); else press('下一排'); });
  answer(g.connect.cause.options);
  if (g.connect.order && !short) {
    if (levelKey === 'support') press('看它移到哪裡'); else press(g.connect.order.answer, '繼續');
    press('移回課文的順序', '去說故事');
  }
  const asked = g.segments.length * (locked ? 1 : 2) + (short ? 1 : g.connect.rows.filter((r) => r.ask).length) + 1;
  const outcomes = loadGuidedProgress(lesson.lesson_id).outcomes.filter((o) => short || o.id !== 'connect:order');
  assert.equal(outcomes.length, asked, `${where}：有題目沒有記錄`);
  assert.ok(outcomes.every((o) => o.result === (wrongFirst ? 'hinted' : 'independent')), `${where}：紀錄不對 ${JSON.stringify(outcomes)}`);
  press('說說我的想法', g.retell.opinion.options[0], '我說完了', '完成');
  assert.ok(finished, `${where}：沒有走到完成`);
  endScoreSession();
}
for (const lesson of lessons) for (const key of ['support', 'standard', 'challenge']) for (const wrong of [false, true]) walk(lesson, key, wrong);
// 沒有輸入教室密碼：一、二年級改看課本，注音也要完整
for (const l of lessons.filter((x) => x.guided_reading.zhuyin)) walk({ ...l, lesson_id: `${l.lesson_id}-locked` }, 'standard', true, true);
console.log(`✅ ${lessons.length} 課四小站都能走完（三個程度、答對與先錯一次）`);
