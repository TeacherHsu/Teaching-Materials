// 聲音搭橋隊：過關標準、標字、數字轉換。
import assert from 'node:assert/strict';
import { setCharReadings } from '../src/utils/readingScore.js';
import { allowedMisses, digitsToHan, judgeReading } from '../src/utils/bridgeJudge.js';

assert.deepEqual([1, 2, 3, 9, 10, 14, 15, 30].map(allowedMisses), [0, 0, 1, 1, 2, 2, 3, 6]);
assert.deepEqual(['3隻', '１0', '12', '20', '99', '100', '07'].map(digitsToHan), ['三隻', '十', '十二', '二十', '九十九', '100', '07']);

setCharReadings({ 毛: ['ㄇㄠˊ'], 貓: ['ㄇㄠ'], 三: ['ㄙㄢ'] });
const Z = { 貓: 'ㄇㄠ', 三: 'ㄙㄢ' };
const e = (text) => [...text].map((char) => ({ char, zhuyin: Z[char] || 'ㄅ' }));
assert.equal(judgeReading(e('小貓跳上窗台'), ['小毛跳上窗台']).accuracy, 100, '同音、不比聲調');
assert.equal(judgeReading(e('三隻小貓'), ['3隻小貓']).accuracy, 100, '數字');
assert.equal(judgeReading(e('小貓跳上窗台'), ['小貓小貓跳上窗台']).passed, true, '多念不扣');
assert.deepEqual(judgeReading(e('小貓跳上窗台'), ['小貓跳窗台']), { passed: true, accuracy: 83, hint: [3] }, '漏一字仍過關');
assert.equal(judgeReading(e('小貓跳上窗台'), ['小貓窗台']).passed, false);
assert.equal(judgeReading(e('小貓跳上窗台'), ['大狗', '小貓跳上窗台']).passed, true, '取最好的候選');
assert.equal(judgeReading(e('小貓跳上窗台'), ['樹']).hint.length, 2, '最多標兩字');
assert.deepEqual(judgeReading(e('小貓'), []), { passed: false, accuracy: 0, hint: [] });
console.log('✅ 搭橋：過關標準、標字、數字');
