// 聲音搭橋隊頁面：自編句走完一站；不得在裝置留下課文或辨識文字。
import assert from 'node:assert/strict';
import { installFakeSpeechSynthesis } from './fake-dom.mjs';
import { installFakeReading, installFakeRecognition } from './fake-reading.mjs';

const ID = '115AG3H02';
const LONG = '115AG3H98';
await installFakeReading({
  [ID]: ['小貓輕輕跳上窗台，看著外面的大雨。', '小狗高興跑過草地，追著紅色的皮球。'],
  [LONG]: ['小貓輕輕跳上窗台。小狗高興跑過草地。'],
});
installFakeSpeechSynthesis([{ lang: 'zh-TW', name: '美佳' }]);
const mic = installFakeRecognition();
window.matchMedia = () => ({ matches: true });   // 減少動態：不等動畫
const stored = [];
const setItem = window.localStorage.setItem;
window.localStorage.setItem = (k, v) => { stored.push(`${k}=${v}`); setItem(k, v); };
globalThis.localStorage = window.localStorage;
const settings = await import('../src/utils/deviceSettings.js');
const { BridgePage, BRIDGE_LESSONS } = await import('../src/pages/BridgePage.js');

const tick = async () => { for (let i = 0; i < 5; i += 1) await new Promise((r) => { setTimeout(r, 2); }); };
const open = async (id = ID) => {
  const page = BridgePage({ lesson_id: id, lesson_no: 2, volume: { grade: 3, code: '115AG3H' } });
  await tick();
  return page;
};
const find = (page, label) => page.find((n) => n.tagName === 'button' && n.textContent === label);
const click = async (page, label) => { const b = find(page, label); assert.ok(b, `找不到按鈕：${label}`); b.dispatch('click'); await tick(); };
const say = async (page, text) => { await click(page, '我來念'); mic.say(text); await tick(); };

settings.setScaffoldLevel('standard');
let page = await open();
await click(page, '開始念');
await say(page, '小貓輕輕跳上窗台');
assert.match(page.textContent, /這一段念得很清楚/);
await say(page, '看著外面的大雨');
await say(page, '小貓輕輕跳上窗台看著外面的大雨');
assert.match(page.textContent, /第 2／2 座橋/);
await say(page, '小狗');
assert.equal(page.findAll((n) => n.hasClass('bridge-text__hint')).length, 2, '最多標兩字');
await say(page, '小狗高興跑過草地');
assert.match(page.textContent, /你再試一次，就念出來了/);
await say(page, '追著紅色的皮球');
await say(page, '小狗高興跑過草地追著紅色的球');
assert.match(page.textContent, /再練一次/, '有不熟的句子就修橋');
await say(page, '小狗高興跑過草地追著紅色的皮球');
assert.match(page.textContent, /這一句比剛才更清楚了/);
await say(page, '小貓輕輕跳上窗台看著外面的大雨');
assert.match(page.textContent, /今天念完 2 句，開口練習 9 次。/);
assert.ok(find(page, '再念這一站'));

// 收音時不能播提示、連點不算念完；麥克風被擋就改成老師判讀
page = await open();
await click(page, '開始念');
await click(page, '我來念');
const speaker = page.find((n) => n.hasClass('speak-button') && n.getAttribute('aria-label') === '朗讀：');
assert.equal(speaker.disabled, true);
await click(page, '念完了');
assert.ok(find(page, '念完了'), '連點後仍在收音');
mic.fail('not-allowed');
await tick();
assert.equal(speaker.disabled, false);
assert.match(page.textContent, /麥克風沒有打開/);
assert.equal(find(page, '我來念'), null);
await click(page, '念對了');
assert.match(page.textContent, /這一段念得很清楚/);

// 挑戰：先整座，沒過拆板；第三次一句一句跟
settings.setScaffoldLevel('challenge');
BRIDGE_LESSONS.add(LONG);
page = await open(LONG);
await click(page, '開始念');
assert.match(page.textContent, /把這幾句連起來念/);
assert.equal(find(page, '聽一聽'), null, '第一次沒過才出現示範');
await say(page, '大象');
assert.match(page.textContent, /我們先一句一句念/);
await say(page, '小貓輕輕跳上窗台');
await say(page, '小狗高興跑過草地');
await say(page, '大象');
assert.match(page.textContent, /先聽一次，再跟著念/);
await say(page, '大象');
assert.match(page.textContent, /先聽一次，再跟著念/, '跟完第一句，換第二句');
await say(page, '大象');
assert.match(page.textContent, /你聽完，也跟著念出來了/);

const spill = stored.filter((s) => /小貓|小狗|皮球|窗台/.test(s));
assert.deepEqual(spill, [], '裝置不得留下課文或辨識文字');
assert.match((await open('115AG3H99')).textContent, /還沒開放/);
console.log('✅ 搭橋頁面');
process.exit(0);
