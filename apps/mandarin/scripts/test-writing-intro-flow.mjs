// 寫出心意（介紹寫法）：三種支持程度、兩個攤子都走得完；寫好一種，客人就多一位；中途離開接得回來。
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
const lesson = JSON.parse(readFileSync(new URL('../public/data/115BG4K/lesson04.json', import.meta.url), 'utf8'));
const { places, model } = lesson.writing_studio;
const open = () => openStudio(buildWritingStudio, lesson);
const start = (level) => { u.clearWriting(); setScaffoldLevel(level); return open(); };

const throughModel = (p) => {
  p.click('找找看'); p.click(model.sentence[1].text); p.click('繼續'); p.click(model.sentence[2].text); p.click('繼續');
  p.click(model.join.options[0]); p.click('繼續'); p.click('去選一個攤子');
};
const toWriting = (p, place = 0, goal = 0) => { throughModel(p); p.pick(place); p.option(goal); };
const modeOf = (p) => (p.root.find((n) => n.tagName === 'textarea') ? 'free' : p.has('我自己寫') ? 'cards' : 'frame');
const writeOne = (p, spot) => {
  const mode = modeOf(p);
  if (mode === 'cards') { p.option(0); p.option(1); p.option(2); p.click('放進畫面'); }
  if (mode === 'frame') { p.type('它小小圓圓的'); p.type('用白米做的'); p.type('希望大家開心'); p.click('放進畫面'); }
  if (mode === 'free') p.type(`${spot.name}小小圓圓的\n用白米做的\n希望大家開心`);
  return mode;
};

const expected = { support: ['cards', 'frame', 'frame'], standard: ['cards', 'frame', 'free'], challenge: ['frame', 'free', 'free'] };
for (const [level, modes] of Object.entries(expected)) {
  for (const [at, place] of places.entries()) {
    const p = start(level);
    toWriting(p, at);
    const seen = [];
    for (let i = 0; i < 3; i += 1) {
      assert.equal(p.stage(), i + 1, `寫第 ${i + 1} 種時，要看得到這一種點心`);
      seen.push(writeOne(p, place.spots[i]));
      assert.ok(p.sees(i < 2 ? '客人來了' : '三種點心都有介紹了'));
      p.click(i < 2 ? '寫下一種點心' : '把三種連起來');
    }
    assert.deepEqual(seen, modes, `${level} 的幫忙要逐種減少`);
    const lead = (text) => (level === 'challenge' ? p.type(text) : p.option(0));
    assert.ok(p.sees('先告訴客人')); lead('都是新口味');
    assert.ok(p.sees('你想跟客人說什麼') && !p.sees('你想讓'), '介紹單不用選小東西，也沒有事件');
    assert.equal(p.stage(), 3); lead('很好吃');
    assert.equal(p.stage(), 4, '寫完結尾，攤子前面都是客人'); lead('老師吃');
    assert.ok(p.sees('你寫了一張介紹單'));
    p.click('不用改了');
    if (!p.has('寫題目')) { assert.ok(p.sees('要不要換成「祝」')); p.option(1); }
    p.click('寫題目'); p.option(0); p.option(0); p.pick(0);
    const [work] = u.listWorks(lesson.lesson_id);
    const all = work.paragraphs.flat();
    assert.deepEqual(work.paragraphs.map((x) => x.length), [1, 3, 2], '先總說，再介紹三種，最後總結');
    assert.ok(all.every((t) => t.endsWith('。') && !/，，|[{}\n]|undefined|希望希望|吃的人吃的人/u.test(t)), all.join(''));
    work.paragraphs[1].forEach((t, i) => assert.match(t, new RegExp(`^${place.spots[i].name}.+，.+，(?:希望|祝).+。$`, 'u')));
    assert.ok(all[0].startsWith(place.opening.lead) && all[4].startsWith('無論你選哪一種，都') && all[5].startsWith('我最想請'));
    assert.equal(u.loadDraft(lesson.lesson_id), null);
    for (const want of [0, 1, 2, 3, 4]) { p.click('下一頁'); assert.equal(p.stage(), want); }
    assert.ok(!p.has('下一頁'));
    assert.ok(p.sees('我最想吃的點心是') && p.sees('把整張'), '印出來的回應單要跟著介紹單換');
  }
}

// 每一步關掉再打開，都回到同一步；打到一半的字、換過的「祝」也還在
let q = start('challenge');
const reopen = (expect) => { q = open(); q.click('接著寫'); assert.ok(q.sees(expect), `接續後應該看到「${expect}」：${q.root.textContent.slice(0, 160)}`); };
throughModel(q); q.pick(0);
reopen('今天你想試試看哪一個'); q.option(2);
reopen('星星米糕長什麼樣子'); assert.equal(q.stage(), 1); q.type('星星米糕亮晶晶的'); q.write('用南');
reopen('星星米糕是怎麼做的'); assert.equal(q.value(), '用南'); q.type('用南瓜做的');
reopen('你想把什麼祝福送給吃的人'); q.type('你天天開心'); q.check(1);
reopen('一種點心介紹好了'); assert.ok(q.sees('祝你天天開心')); q.click('放進畫面');
reopen('這一種自己寫：介紹彩虹米捲'); assert.equal(q.stage(), 2);
q.type('我很喜歡彩虹米捲，因為很好吃'); assert.ok(q.sees('好像還沒寫到') && q.sees('「心意」'), '只提醒，不擋');
q.type('我很喜歡彩虹米捲，因為很好吃'); q.click('寫下一種點心');
q.type('雲朵米布丁軟軟的，用牛奶煮的，希望大家好好睡'); q.click('把三種連起來');
reopen('先告訴客人'); q.type('歡迎來到小兔子的攤子');
reopen('你想跟客人說什麼'); q.type('大家都會喜歡');
reopen('你最想請誰吃'); assert.equal(q.stage(), 4); q.type('我想送給同學，因為同學幫過我');
reopen('你寫了一張介紹單'); q.click('不用改了'); q.click('寫題目');
reopen('幫你的介紹單取一個題目'); q.option(0); reopen('你要送給誰讀'); q.option(1); reopen('選一個筆名'); q.pick(1);
assert.equal(u.listWorks(lesson.lesson_id)[0].paragraphs.flat().join(''), '歡迎來到小兔子的攤子。星星米糕亮晶晶的，用南瓜做的，祝你天天開心。我很喜歡彩虹米捲，因為很好吃。雲朵米布丁軟軟的，用牛奶煮的，希望大家好好睡。無論你選哪一種，大家都會喜歡。我最想送給同學，因為同學幫過我。');

// 第一格就寫完整句：三格都填好，直接看整句
const f = start('challenge'); toWriting(f);
f.type('星星米糕黃黃的，裡面有南瓜，希望大家長高'); assert.ok(f.sees('一種點心介紹好了'));
f.click('放進畫面'); assert.equal(u.loadDraft(lesson.lesson_id).spots[0].text, '星星米糕黃黃的，裡面有南瓜，希望大家長高。');

// 選錯會說明，不會前進
const wrong = start('standard');
wrong.click('找找看'); wrong.click(model.sentence[0].text);
assert.ok(wrong.sees('這一段寫的是「樣子」') && !wrong.has('繼續'));
console.log('✅ 寫出心意：三種支持程度、兩個攤子都走得完，寫好一種就多一位客人，中途離開接得回來');
process.exit(0);
