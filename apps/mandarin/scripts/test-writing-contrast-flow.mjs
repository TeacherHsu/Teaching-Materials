// 寫出不同（對比寫法）：三種支持程度、兩個故事都走得完；圖跟著句子往前走；中途離開接得回來。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom, installFakeSpeechSynthesis } from './fake-dom.mjs';
import { openStudio } from './writing-flow-helper.mjs';

installFakeDom();
installFakeSpeechSynthesis([{ lang: 'zh-TW', name: '美佳' }]);
Object.assign(window, { matchMedia: () => ({ matches: true }), innerHeight: 800, addEventListener() {}, print() {} });
const { setScaffoldLevel } = await import('../src/utils/deviceSettings.js');
const { buildWritingStudio } = await import('../src/activities/writingStudio.js');
const u = await import('../src/utils/writingStudio.js');
const lesson = JSON.parse(readFileSync(new URL('../public/data/115BG4K/lesson02.json', import.meta.url), 'utf8'));
const { places, model } = lesson.writing_studio;
const open = () => openStudio(buildWritingStudio, lesson);
const start = (level) => { u.clearWriting(); setScaffoldLevel(level); return open(); };

const throughModel = (p) => {
  p.click('找找看'); p.click(model.sentence[3].text); p.click('繼續'); p.click('卻'); p.click('繼續');
  p.click('可是'); p.click('繼續'); p.click('去選一個故事');
};
const toWriting = (p, place = 0, goal = 0) => { throughModel(p); p.pick(place); p.option(goal); };
const modeOf = (p) => (p.root.find((n) => n.tagName === 'textarea') ? 'free' : p.has('我自己寫') ? 'cards' : 'frame');
const writeOne = (p, { a, b }) => {
  const mode = modeOf(p);
  if (mode === 'cards') { p.option(0); p.option(1); p.click('放進畫面'); }
  if (mode === 'frame') { p.type(`${a}一直在想`); p.type('馬上動手'); p.click('放進畫面'); }
  if (mode === 'free') p.type(`${a}還在想，${b}卻做好了`);
  return mode;
};
const finish = (p, level) => {
  const lead = (text) => (level === 'challenge' ? p.type(text) : p.option(0));
  p.click('把句子連起來'); lead('做一件新的事');
  assert.ok(p.sees('你想讓'), '寫完開頭才選要送什麼');
  assert.equal(p.giftShown(), false, '還沒送東西以前，圖上不能先出現');
  p.pick(1);
  assert.equal(p.giftShown(), true);
  assert.equal(p.stage(), 3);
  p.click('寫結尾'); lead('開始動手了');
  assert.equal(p.stage(), 4, '寫完結尾，原本一直想的那一個也動手了');
  lead('先做再說'); p.click('不用改了');
  if (!p.has('寫題目')) { assert.ok(p.sees('要不要換成「可是」')); p.option(1); }
  p.click('寫題目'); p.option(0); p.option(0); p.pick(0);
};

const expected = { support: ['cards', 'frame', 'frame'], standard: ['cards', 'frame', 'free'], challenge: ['frame', 'free', 'free'] };
for (const [level, modes] of Object.entries(expected)) {
  for (const [at, place] of places.entries()) {
    const p = start(level);
    toWriting(p, at);
    const seen = [];
    for (let i = 0; i < 3; i += 1) {
      assert.equal(p.stage(), i + 1, `寫第 ${i + 1} 句時，要看得到這一段的圖`);
      assert.ok(p.sees(place.spots[i].when));
      seen.push(writeOne(p, place));
      assert.equal(p.stage(), Math.min(i + 2, 3), '寫好一句，圖就往前走');
      if (i < 2) p.click('看下一張圖');
    }
    assert.deepEqual(seen, modes, `${level} 的幫忙要逐句減少`);
    finish(p, level);
    const [work] = u.listWorks(lesson.lesson_id);
    const [head, middle, tail] = work.paragraphs;
    assert.equal(head.length, 1);
    assert.deepEqual(middle.map((t) => t.split('，')[0]), place.spots.map((s) => s.when), '三句照故事的先後');
    middle.forEach((t) => assert.ok(t.includes(place.a) && t.includes(place.b) && /卻|可是/u.test(t), t));
    assert.equal(tail.length, 3);
    assert.ok(tail[0].includes(place.gifts[1].phrase), tail[0]);
    assert.ok(work.paragraphs.flat().every((t) => t.endsWith('。') && !/，，|[{}]|undefined/u.test(t)), work.paragraphs.flat().join(''));
    assert.equal(u.loadDraft(lesson.lesson_id), null);
    // 小書：開頭是第 0 張，三句各一張，最後一頁才出現小東西
    for (const want of [0, 1, 2, 3, 4]) { p.click('下一頁'); assert.equal(p.stage(), want); assert.equal(p.giftShown(), want === 4); }
    assert.ok(!p.has('下一頁'));
  }
}

// 每一步關掉再打開，都回到同一步；打到一半的字、換過的連接詞也還在
let q = start('challenge');
const reopen = (expect) => { q = open(); q.click('接著寫'); assert.ok(q.sees(expect), `接續後應該看到「${expect}」：${q.root.textContent.slice(0, 160)}`); };
throughModel(q); q.pick(0);
reopen('今天你想試試看哪一個'); q.option(2);
reopen('一開始，小熊怎麼樣？'); assert.equal(q.stage(), 1);
q.type('一直在想'); q.write('馬上');
reopen('那小松鼠怎麼做'); assert.equal(q.value(), '馬上'); q.type('馬上去種'); q.check(1);
reopen('寫進同一句了'); assert.ok(q.sees('可是小松鼠')); q.click('放進畫面');
reopen('這次自己寫一句：下大雨的時候'); assert.equal(q.stage(), 2);
q.type('小熊還在等，小松鼠去拿傘'); assert.ok(q.sees('好像還沒寫到「卻」'), '只提醒，不擋');
q.type('下大雨的時候，小熊還在等，小松鼠去拿傘'); q.click('看下一張圖');
q.type('三個月後，小熊的花盆是空的，小松鼠卻有番茄'); q.click('把句子連起來');
reopen('寫開頭'); q.type('小熊和小松鼠都想種番茄');
reopen('你想讓小松鼠帶什麼'); q.pick(0);
reopen('看看小熊收到什麼'); q.click('寫結尾');
reopen('小熊收到以後，怎麼做'); q.type('也開始種');
reopen('最後一句寫你的想法'); assert.equal(q.stage(), 4); q.type('動手最重要');
reopen('你寫了一篇短文'); q.click('不用改了'); q.click('寫題目');
reopen('取一個題目'); q.option(0); reopen('你要送給誰讀'); q.option(1); reopen('選一個筆名'); q.pick(1);
assert.equal(u.listWorks(lesson.lesson_id)[0].paragraphs.flat().join(''), '小熊和小松鼠都想種番茄。一開始，小熊一直在想，可是小松鼠馬上去種。下大雨的時候，小熊還在等，小松鼠去拿傘。三個月後，小熊的花盆是空的，小松鼠卻有番茄。後來，小松鼠帶著一包番茄種子來找小熊。小熊收到以後，也開始種。我覺得動手最重要。');

// 自己寫：先點「馬上做」再點「一直想」，句子還是先甲後乙；「卻」放錯位置會提醒，不擋
const drawer = (p, label) => p.root.findAll((n) => n.tagName === 'button' && n.hasClass('writing-parts__item') && n.textContent.trim() === label)[0].dispatch('click');
const spotsNow = () => u.loadDraft(lesson.lesson_id).spots.map((s) => s.text);
const toFree = () => { const p = start('challenge'); toWriting(p); writeOne(p, places[0]); p.click('看下一張圖'); assert.equal(modeOf(p), 'free'); return p; };
let f = toFree();
const [think, act] = [places[0].spots[1].think[0], places[0].spots[1].do[0]];
drawer(f, '馬上做'); f.option(0); drawer(f, '一直想'); f.option(0);
assert.equal(f.value(), `小熊${think}，小松鼠卻${act}`);
f.click('寫好了');
assert.equal(spotsNow()[1], `小熊${think}，小松鼠卻${act}。`);
f = toFree(); f.type('小熊還在等，卻小松鼠去拿傘了');
assert.ok(f.sees('「卻」要放在小松鼠的後面') && spotsNow().length === 1);
f.click('寫好了'); assert.equal(spotsNow().length, 2, '提醒過一次就不再擋');

// 第一格就寫完整句：兩格都填好，直接看整句；「小松鼠的……」只能用「可是」
f = start('challenge'); toWriting(f);
f.type('一開始，小熊一直想，小松鼠卻馬上去種'); assert.ok(f.sees('寫進同一句了'));
f.click('放進畫面'); assert.equal(spotsNow()[0], '小熊一直想，小松鼠卻馬上去種。');
f = start('challenge'); toWriting(f);
f.type('他一直想'); f.type('小松鼠的花盆長出小芽了'); assert.ok(!f.has('卻'));
f.click('放進畫面'); assert.equal(spotsNow()[0], '小熊一直想，可是小松鼠的花盆長出小芽了。');

// 選錯會說明，不會前進
const wrong = start('standard');
wrong.click('找找看'); wrong.click('卻');
assert.ok(wrong.sees('這一段寫的是「接起來的詞」') && !wrong.has('繼續'));
console.log('✅ 寫出不同：三種支持程度、兩個故事都走得完，圖跟著句子往前走，中途離開接得回來');
process.exit(0);
