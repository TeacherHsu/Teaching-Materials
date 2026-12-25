// 聲音搭橋隊：組橋、斷點、分站。句子全部自編。
import assert from 'node:assert/strict';
import { splitSentences } from '../src/utils/readingUnits.js';
import {
  applyBreaks, buildBridges, buildLongBridges, buildStations, countSentences, hanCount, splitPiece,
} from '../src/utils/bridgeUnits.js';

const para = (...lines) => lines.map((line) => [[line, [...line].map((c) => (/\p{Script=Han}/u.test(c) ? 'ㄅ' : '')).join(' '), null]]);
const pieces = (...paras) => splitSentences(paras.map((p) => para(...[].concat(p))));
const shape = (bridges) => bridges.map((b) => b.planks.map((p) => p.text));
const whole = (bridges) => bridges.map((b) => b.text).join('');

const cat = '小貓輕輕跳上窗台，看著外面的大雨。';
assert.deepEqual(shape(buildBridges(pieces(cat), 3)), [['小貓輕輕跳上窗台，', '看著外面的大雨。']], '一句兩板');
assert.deepEqual(shape(buildBridges(pieces('早上，小貓看著窗外的大雨。'), 3)), [['早上，小貓看著窗外的大雨。']], '3 字以下併給後面');
assert.deepEqual(shape(buildBridges(pieces('小貓看著窗外的大雨，喵喵。'), 3)), [['小貓看著窗外的大雨，喵喵。']], '沒有後面就併前面');
assert.deepEqual(shape(buildBridges(pieces('小鳥飛走了。小貓很失望。'), 3)), [['小鳥飛走了。', '小貓很失望。']], '短句合成一座');
assert.equal(buildBridges(pieces('小鳥飛走了。', '小貓很失望。'), 3).length, 2, '不跨自然段');
assert.deepEqual(shape(buildBridges(pieces('他說：「我們一起去公園吧！」'), 3)).flat().join(''), '他說：「我們一起去公園吧！」', '下引號不遺失');

const long = '小狗跑過長長的草地，小貓跳過矮矮的圍牆，小鳥飛過高高的屋頂，大家終於來到熱鬧的公園。';
for (const [grade, cap] of [[2, 14], [3, 24], [6, 30]]) {
  const bridges = buildBridges(pieces(long), grade);
  assert.ok(bridges.every((b) => b.planks.length <= 4 && (b.planks.length === 1 || hanCount(b.text) <= cap)), `${grade} 年級上限`);
  assert.equal(whole(bridges), long, '不漏字、不重複');
}
const poem = buildBridges(pieces(['春天的風', '輕輕吹過', '小小的窗']), 2);
assert.equal(whole(poem), '春天的風輕輕吹過小小的窗', '沒有標點的詩也能組橋');
assert.equal(countSentences(poem), 1);

const three = '小狗跑過草地。小貓跳過圍牆。小鳥飛過屋頂。大家來到公園。';
assert.deepEqual(shape(buildLongBridges(pieces(three))).map((p) => p.length), [3, 1], '挑戰程度最多三句');
assert.ok(buildLongBridges(pieces(long.repeat(3))).every((b) => hanCount(b.text) <= 60), '挑戰程度 60 字以內');

assert.deepEqual(buildStations(Array.from({ length: 16 }, (_, i) => i), 6).map((s) => s.length), [6, 5, 5]);
assert.deepEqual(buildStations([], 6), []);
assert.equal(countSentences(buildBridges(pieces(three), 3)), 4);

const [piece] = splitSentences([[[['小貓一直', 'ㄒㄧㄠˇ ㄇㄠ ㄧˋ ㄓˊ', '小貓義直'], ['看著雨。', 'ㄎㄢˋ ˙ㄓㄜ ㄩˇ ', null]]]]);
const [left, right] = splitPiece(piece, 3);
assert.deepEqual([left.text, left.say, left.tokens[0][1]], ['小貓一', '小貓義', 'ㄒㄧㄠˇ ㄇㄠ ㄧˋ'], '注音與朗讀用字一起切');
assert.equal(right.text, '直看著雨。');

const sha = async (t) => `sha:${t}`;
const source = pieces('小貓一直安安靜靜地看著窗外的大雨。');
const good = await applyBreaks(source, [{ i: 0, sha: await sha(source[0].text), at: [4, 9] }], sha);
assert.deepEqual(good.map((p) => p.text), ['小貓一直', '安安靜靜地', '看著窗外的大雨。']);
assert.deepEqual(await applyBreaks(source, [{ i: 0, sha: '舊', at: [4] }], sha), source, '雜湊不符保留原句');
assert.deepEqual(await applyBreaks(source, [{ i: 0, sha: await sha(source[0].text), at: [9, 4] }], sha), source, '順序錯誤保留原句');
console.log('✅ 搭橋：組橋、斷點、分站');
