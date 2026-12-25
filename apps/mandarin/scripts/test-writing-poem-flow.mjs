// 寫出特色（小詩寫法）：三種支持程度、兩隻動物都走得完；一小句一行；中途離開接得回來。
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
const lesson = JSON.parse(readFileSync(new URL('../public/data/115BG4K/lesson03.json', import.meta.url), 'utf8'));
const { places, model } = lesson.writing_studio;
const open = () => openStudio(buildWritingStudio, lesson);
const start = (level) => { u.clearWriting(); setScaffoldLevel(level); return open(); };
const verses = (p, box) => p.root.findAll((n) => n.hasClass?.(box))[0].findAll((n) => n.hasClass?.('writing-verse')).map((n) => n.textContent);

const throughModel = (p) => {
  p.click('找找看'); p.click(model.sentence[1].text); p.click('繼續'); p.click(model.sentence[2].text); p.click('繼續');
  p.click(model.join.options[0]); p.click('繼續'); p.click('去選一隻動物');
};
const toWriting = (p, place = 0, goal = 0) => { throughModel(p); p.pick(place); p.option(goal); };
const modeOf = (p) => (p.root.find((n) => n.tagName === 'textarea') ? 'free' : p.has('我自己寫') ? 'cards' : 'frame');
const writeOne = (p) => {
  const mode = modeOf(p);
  if (mode === 'cards') { p.option(0); p.option(1); p.option(2); p.click('放進畫面'); }
  if (mode === 'frame') { p.type('我一直努力'); p.type('像一陣風'); p.type('從來不喊累'); p.click('放進畫面'); }
  if (mode === 'free') p.type('我一直努力\n像一陣風\n從來不喊累');
  return mode;
};

const expected = { support: ['cards', 'frame', 'frame'], standard: ['cards', 'frame', 'free'], challenge: ['frame', 'free', 'free'] };
for (const [level, modes] of Object.entries(expected)) {
  for (const [at, place] of places.entries()) {
    const p = start(level);
    toWriting(p, at);
    const seen = [];
    for (let i = 0; i < 3; i += 1) {
      assert.equal(p.stage(), i + 1, `寫第 ${i + 1} 節時，要看得到這一節的圖`);
      seen.push(writeOne(p));
      p.click(i < 2 ? '看下一張圖' : '把三節連起來');
    }
    assert.deepEqual(seen, modes, `${level} 的幫忙要逐節減少`);
    const lead = (text) => (level === 'challenge' ? p.type(text) : p.option(0));
    assert.ok(p.sees('跟大家打招呼')); lead(`愛幫忙的${place.name}`);
    assert.ok(p.sees('可是也有很棒的地方') && !p.sees('你想讓'), '小詩不用選小東西，也沒有事件');
    assert.equal(p.stage(), 3); lead('每天都很努力');
    assert.equal(p.stage(), 4, '寫完結尾，牠站上台了'); lead('很勤奮');
    assert.ok(p.sees('你寫了一首小詩'));
    const lines = verses(p, 'writing-passage');
    assert.ok(lines.length >= 15 && lines.every((t) => /[，。]$/u.test(t) && !/[，。]./u.test(t)), `一小句一行：${lines.join('／')}`);
    p.click('不用改了'); assert.ok(p.has('寫題目'), '三節用一樣的寫法是節奏，不建議換');
    p.click('寫題目'); p.option(0); p.option(0); p.pick(0);
    const [work] = u.listWorks(lesson.lesson_id);
    const all = work.paragraphs.flat();
    assert.deepEqual(work.paragraphs.map((x) => x.length), [1, 3, 2]);
    assert.ok(all.every((t) => t.endsWith('。') && !/，，|[{}\n]|undefined|像像|我我/u.test(t)), all.join(''));
    work.paragraphs[1].forEach((t) => assert.match(t, /^我.+，像.+，.+。$/u));
    assert.ok(all[0].startsWith('大家好，我是') && all[5].startsWith('請選我'));
    assert.equal(u.loadDraft(lesson.lesson_id), null);
    for (const want of [0, 1, 2, 3, 4]) { p.click('下一頁'); assert.equal(p.stage(), want); assert.ok(verses(p, 'writing-book__text').length >= 2); }
    assert.ok(!p.has('下一頁'));
    assert.ok(p.sees('我想投給這隻動物') && p.sees('把整首'), '印出來的回應單要跟著小詩換');
  }
}

// 每一步關掉再打開，都回到同一步；打到一半的字、換過的「好像」也還在
let q = start('challenge');
const reopen = (expect) => { q = open(); q.click('接著寫'); assert.ok(q.sees(expect), `接續後應該看到「${expect}」：${q.root.textContent.slice(0, 160)}`); };
throughModel(q); q.pick(0);
reopen('今天你想試試看哪一個'); q.option(2);
reopen('你就是小螞蟻'); assert.equal(q.stage(), 1); q.type('我舉起大餅乾'); q.write('一位');
reopen('這樣看起來像什麼'); assert.equal(q.value(), '一位'); q.type('一位大力士');
reopen('厲害在哪裡'); q.type('走再遠也不怕'); q.check(1);
reopen('排成一節了'); assert.ok(q.sees('好像')); q.click('放進畫面');
reopen('這一節自己寫：小螞蟻排隊走路'); assert.equal(q.stage(), 2);
q.type('我和朋友一起走'); assert.ok(q.sees('好像還沒寫到「像什麼」'), '只提醒，不擋');
q.type('我和朋友一起走'); q.click('看下一張圖');
q.type('我爬樹，像小猴子，不怕高'); q.click('把三節連起來');
reopen('跟大家打招呼'); q.type('我是小螞蟻');
reopen('你的個子很小，可是也有很棒的地方'); q.type('我跑得不快，可是很努力');
reopen('請大家選你'); assert.equal(q.stage(), 4); q.type('請投我一票');
reopen('你寫了一首小詩'); q.click('改句子'); q.write('大家好\n我是小螞蟻'); q.click('存起來');
q.click('不用改了'); q.click('寫題目');
reopen('幫你的小詩取一個題目'); q.option(0); reopen('你要送給誰讀'); q.option(1); reopen('選一個筆名'); q.pick(1);
assert.equal(u.listWorks(lesson.lesson_id)[0].paragraphs.flat().join(''), '大家好，我是小螞蟻。我舉起大餅乾，好像一位大力士，走再遠也不怕。我和朋友一起走。我爬樹，像小猴子，不怕高。我跑得不快，可是很努力。請投我一票。');

// 第一格就寫完整節：三格都填好，直接看整節
const f = start('challenge'); toWriting(f);
f.type('我搬餅乾，像一輛小貨車，再重也不怕'); assert.ok(f.sees('排成一節了'));
f.click('放進畫面'); assert.equal(u.loadDraft(lesson.lesson_id).spots[0].text, '我搬餅乾，像一輛小貨車，再重也不怕。');

// 整節寫好以後，回頭改「像什麼」：寫好的「厲害的地方」不會不見
const g = start('challenge'); toWriting(g);
g.type('搬餅乾'); g.type('大力士'); g.type('我走回家都不休息');
g.click('像大力士，'); g.type('一輛大車，載很多東西'); g.click('放進畫面');
assert.equal(u.loadDraft(lesson.lesson_id).spots[0].text, '我搬餅乾，像一輛大車，載很多東西，我走回家都不休息。');

// 選錯會說明，不會前進
const wrong = start('standard');
wrong.click('找找看'); wrong.click(model.sentence[0].text);
assert.ok(wrong.sees('這一段寫的是「做什麼」') && !wrong.has('繼續'));
console.log('✅ 寫出特色：三種支持程度、兩隻動物都走得完，一小句一行，中途離開接得回來');
process.exit(0);
