// 寫出改變：三種支持程度都走得完；中途離開接得回來；草稿沒核准就看不到。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom, installFakeSpeechSynthesis } from './fake-dom.mjs';

installFakeDom();
installFakeSpeechSynthesis([{ lang: 'zh-TW', name: '美佳' }]);
Object.assign(window, { matchMedia: () => ({ matches: true }), innerHeight: 800, addEventListener() {}, print() {} });
const { setScaffoldLevel } = await import('../src/utils/deviceSettings.js');
const { buildWritingStudio } = await import('../src/activities/writingStudio.js');
const { WritingPage } = await import('../src/pages/WritingPage.js');
const u = await import('../src/utils/writingStudio.js');
const lesson = JSON.parse(readFileSync(new URL('../public/data/115BG4K/lesson01.json', import.meta.url), 'utf8'));
const studio = lesson.writing_studio;

const open = () => {
  const root = buildWritingStudio(lesson, studio, { onExit() {} });
  const visible = (n) => { for (let e = n; e; e = e.parentNode) if (e.hidden) return false; return true; };
  const buttons = () => root.findAll((n) => n.tagName === 'button' && !n.disabled && visible(n));
  const click = (label) => {
    const hit = buttons().find((b) => b.textContent.trim() === label);
    assert.ok(hit, `找不到「${label}」：${buttons().map((b) => b.textContent.trim()).filter(Boolean).join('｜')}`);
    hit.dispatch('click');
  };
  return {
    root, click,
    has: (label) => buttons().some((b) => b.textContent.trim() === label),
    option: (i = 0) => buttons().filter((b) => b.hasClass('guided-choice__option'))[i].dispatch('click'),
    pick: (i) => buttons().filter((b) => b.hasClass('writing-pick__btn'))[i].dispatch('click'),
    check: (i) => buttons().filter((b) => b.hasClass('guided-check'))[i].dispatch('click'),
    write: (text) => { const el = root.findAll((n) => n.hasClass?.('writing-input') && visible(n))[0]; el.value = text; el.dispatch('input'); },
    value: () => root.findAll((n) => n.hasClass?.('writing-input') && visible(n))[0].value,
    type: (text) => { root.findAll((n) => n.hasClass?.('writing-input') && visible(n))[0].value = text; click('寫好了'); },
  };
};
const toGoal = (p, place = 0) => {
  p.click('找找看'); p.click(studio.model.sentence[1].text); p.click('繼續'); p.click(studio.model.sentence[2].text); p.click('繼續');
  p.click('於是'); p.click('繼續'); p.click('去選一個地方');
  p.pick(place); p.pick(0); p.option(0);
};
const own = '我發現這裡很髒，覺得應該整理，於是動手打掃';
const writeOne = (p) => {
  p.option(0);
  const mode = p.root.find((n) => n.tagName === 'textarea') ? 'free' : p.has('我自己寫') ? 'cards' : 'frame';
  if (mode === 'cards') { p.option(0); p.option(1); p.option(2); p.click('放進畫面'); }
  if (mode === 'frame') { p.type('東西很亂'); p.type('很可惜'); p.type('把它排好'); p.click('放進畫面'); }
  if (mode === 'free') p.type(own);
  return mode;
};
const finish = (p, level) => {
  p.click('把句子連起來');
  ['一開始', '接著', '最後'].forEach((w) => { p.click(w); p.click('繼續'); });
  const lead = (text) => (level === 'challenge' ? p.type(text) : p.option(0));
  lead('很久沒有人來'); p.click('寫結尾'); lead('變成大家喜歡的地方'); lead('很開心');
  p.click('不用改了');
  if (!p.has('寫題目')) p.option(1);
  p.click('寫題目'); p.option(0);
  p.option(0); p.pick(0);
};

const expected = { support: ['cards', 'frame', 'frame'], standard: ['cards', 'frame', 'free'], challenge: ['frame', 'free', 'free'] };
for (const [level, modes] of Object.entries(expected)) {
  for (const place of studio.places.keys()) {
    u.clearWriting();
    setScaffoldLevel(level);
    const p = open();
    toGoal(p, place);
    const seen = [];
    for (let i = 0; i < 3; i += 1) { seen.push(writeOne(p)); if (i < 2) p.click('再改變一個地方'); }
    assert.deepEqual(seen, modes, `${level} 的幫忙要逐句減少`);
    finish(p, level);
    const [work] = u.listWorks(lesson.lesson_id);
    const [head, middle, tail] = work.paragraphs;
    assert.equal(head.length, 2);
    assert.equal(middle.length, 3);
    ['一開始', '接著', '最後'].forEach((w, i) => assert.ok(middle[i].startsWith(`${w}，`), middle[i]));
    assert.equal(tail.length, 2);
    assert.ok(work.paragraphs.flat().every((t) => t.endsWith('。') && !/，，|[{}]/u.test(t)), work.paragraphs.flat().join(''));
    assert.equal(u.loadDraft(lesson.lesson_id), null);
    for (let i = 0; i < 5; i += 1) p.click('下一頁');
    assert.ok(!p.has('下一頁'), '最後一頁不能再往下');
    // 再寫一篇：這次從少一層的幫忙開始
    p.click('再寫一篇'); p.pick(0); p.pick(1); p.option(1);
    assert.equal(writeOne(p), level === 'support' ? 'frame' : level === 'standard' ? 'frame' : 'free');
  }
}

// 中途離開：第二句還沒寫就關掉，回來從下一句接著寫，前一句還在
u.clearWriting();
setScaffoldLevel('standard');
const before = open();
toGoal(before);
writeOne(before);
const back = open();
back.click('接著寫');
assert.equal(u.loadDraft(lesson.lesson_id).spots.length, 1);
assert.ok(back.root.textContent.includes('接下來，你想改變哪裡？'));
assert.equal(writeOne(back), 'frame', '接回來的幫忙和離開時一樣');

// 每一步關掉再打開，都回到同一步；打到一半的字也還在
u.clearWriting();
setScaffoldLevel('challenge');
let q = open();
const reopen = (expect) => { q = open(); q.click('接著寫'); assert.ok(q.root.textContent.includes(expect), `接續後應該看到「${expect}」：${q.root.textContent.slice(0, 160)}`); };
q.click('找找看'); q.click(studio.model.sentence[1].text); q.click('繼續'); q.click(studio.model.sentence[2].text); q.click('繼續');
q.click('於是'); q.click('繼續'); q.click('去選一個地方'); q.pick(0);
reopen('選一樣小東西'); q.pick(0);
reopen('今天你想試試看哪一個'); q.option(0);
reopen('你想先改變哪裡'); q.option(0);
q.type('書很亂'); q.write('好可');
reopen('你覺得怎麼樣'); assert.equal(q.value(), '好可'); assert.ok(q.root.textContent.includes('書很亂'), '填好的格子還在');
q.type('好可惜'); q.type('我們一起排好'); q.click('放進畫面'); q.click('再改變一個地方'); q.option(0);
q.write('我看到坐墊亂');
reopen('這次自己寫一句'); assert.equal(q.value(), '我看到坐墊亂');
q.type(own); q.click('再改變一個地方'); q.option(0); q.type(own); q.click('把句子連起來');
reopen('第 1 句'); q.click('一開始'); q.click('繼續');
reopen('第 2 句'); q.click('接著'); q.click('繼續'); q.click('最後'); q.click('繼續');
reopen('寫開頭'); q.type('圖書角本來很亂');
reopen('開頭有了'); q.click('寫結尾');
q.write('現在很');
reopen('寫結尾'); assert.equal(q.value(), '現在很'); q.type('現在很乾淨！');
reopen('最後一句寫你的心情'); q.type('覺得很開心');
reopen('你寫了一篇短文'); q.click('改句子');
q.write('圖書角本來又亂又暗');
reopen('點進去就可以改'); assert.equal(q.value(), '圖書角本來又亂又暗'); q.click('存起來');
q.click('不用改了'); if (!q.has('寫題目')) q.option(0); q.click('寫題目');
reopen('取一個題目'); q.option(0);
reopen('你要送給誰讀'); q.option(1);
reopen('選一個筆名'); q.pick(1);
const [done] = u.listWorks(lesson.lesson_id);
assert.deepEqual([done.opening, done.ending, done.heart], ['圖書角本來又亂又暗。', '現在，圖書角很乾淨！', '我覺得很開心。']);
assert.ok(done.spots[0].text.includes('於是我們一起排好'), done.spots[0].text);

// 寫到一半的草稿：按「從頭開始」或看舊作品再按「再寫一篇」，都要先問；選了新地方才會換掉
const half = open();
half.click('再寫一篇'); half.pick(0); half.pick(0); half.option(0); writeOne(half);
const spots = () => u.loadDraft(lesson.lesson_id)?.spots.length;
assert.equal(spots(), 1);
const again = open(); again.click('從頭開始');
assert.ok(again.root.textContent.includes('那一篇會不見')); assert.equal(spots(), 1);
again.click('重新開始'); again.click('找找看'); assert.equal(spots(), 1, '還沒選新的地方，舊草稿要留著');
const viaBook = open(); viaBook.option(0); viaBook.click('再寫一篇');
assert.ok(viaBook.root.textContent.includes('那一篇會不見'));
viaBook.click('接著寫'); assert.ok(viaBook.root.textContent.includes('接下來，你想改變哪裡？'));
const fresh = open(); fresh.click('從頭開始'); fresh.click('重新開始'); toGoal(fresh); assert.equal(spots(), 0);

// 載具存不起來（容量滿、被封鎖）：仍然看得到小書，並提醒印出來
u.clearWriting();
setScaffoldLevel('standard');
const { setItem } = window.localStorage;
window.localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
const full = open();
toGoal(full);
for (let i = 0; i < 3; i += 1) { writeOne(full); if (i < 2) full.click('再改變一個地方'); }
finish(full, 'standard');
assert.ok(full.root.textContent.includes('這台載具存不起來') && full.has('下一頁'));
window.localStorage.setItem = setItem;

// 選錯會說明，不會前進
u.clearWriting();
const wrong = open();
wrong.click('找找看'); wrong.click(studio.model.sentence[0].text);
assert.ok(wrong.root.textContent.includes('這一段寫的是「看到」'));
assert.ok(!wrong.has('繼續'));

// 字太少、少一件事：只提醒；第二次按就放行
setScaffoldLevel('challenge');
const short = open();
toGoal(short); writeOne(short); short.click('再改變一個地方'); short.option(0);
short.type('好亂'); assert.ok(short.root.textContent.includes('再多寫一點'));
short.type('我看到地上有很多紙'); assert.ok(short.root.textContent.includes('好像還沒寫到「覺得」和「動手」'));
short.type('我看到地上有很多紙'); assert.ok(short.has('再改變一個地方'));

// 沒核准：一般網址看不到；?preview=1 才看得到；核准後一般網址也看得到
const page = (status, search) => { window.location.search = search; return WritingPage({ ...lesson, writing_studio: { ...studio, status } }).textContent; };
assert.ok(page('draft', '').includes('這一課還沒有寫作教材'));
assert.ok(!page('draft', '?preview=1').includes('這一課還沒有寫作教材'));
assert.ok(!page('approved', '').includes('這一課還沒有寫作教材'));
console.log('✅ 寫出改變：三種支持程度、兩個地方都走得完，中途離開接得回來');
process.exit(0);
