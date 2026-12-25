// 朗讀挑戰：念完要出現成績卡；同一頁再念一次要和上次比速度。
import assert from 'node:assert/strict';
import { installFakeReading, installFakeRecognition } from './fake-reading.mjs';

await installFakeReading({ '115AG3H99': ['小貓跳上窗台。', '小狗跑過草地。'] });
const mic = installFakeRecognition();
let now = 1000;
Date.now = () => now;
const { RecitePage } = await import('../src/pages/RecitePage.js');
const page = RecitePage({ lesson_id: '115AG3H99', lesson_no: 99, volume: { grade: 3, code: '115AG3H' } });
const click = (label) => page.find((n) => n.tagName === 'button' && n.textContent === label).dispatch('click');

click('開始念');
now += 6000;
mic.say('小貓跳上窗台');
assert.match(page.textContent, /100 分/);
assert.match(page.textContent, /這一句 6 個字，念對 6 個。/);
assert.ok(page.find((n) => n.tagName === 'button' && n.textContent === '下一句'));
click('再念一次');
now += 3000;
mic.say('小貓跳上窗台');
assert.match(page.textContent, /比上次快一些。/);
console.log('✅ 朗讀挑戰成績卡');
