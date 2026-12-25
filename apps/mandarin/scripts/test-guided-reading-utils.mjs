// 四小站的判斷：支持程度、作答結果、回饋文字、進度、草稿開關、接續計分。
import assert from 'node:assert/strict';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const G = await import('../src/utils/guidedReading.js');
const { startScoreSession, restoreOutcomes, recordOutcome, endScoreSession } = await import('../src/utils/scoreSession.js');

// 1. 程度
const clue = { answer: 3, support: [2, 3], standard: [2, 3, 4] };
assert.deepEqual(G.clueCandidates(clue, 6, 'support'), [2, 3]);
assert.deepEqual(G.clueCandidates(clue, 6, 'standard'), [2, 3, 4]);
assert.deepEqual(G.clueCandidates(clue, 6, 'challenge'), [0, 1, 2, 3, 4, 5]);
assert.deepEqual(G.levelOptions(['正', '一', '二', '三'], 2), ['正', '一']);

// 2. 作答與回饋
const a = G.createAttempt();
assert.equal(a.result(), 'independent');
assert.equal(a.miss(), 'hint');
assert.equal(a.result(), 'hinted');
assert.equal(a.miss(), 'reveal');
assert.equal(a.result(), 'revealed');
const b = G.createAttempt();
b.help();
assert.equal(b.result(), 'hinted');
assert.deepEqual(G.toOutcome('hinted'), { firstTry: false, revealed: false });
assert.equal(G.praiseFor('independent', '你找到原因了。'), '你找到原因了。');
assert.match(G.praiseFor('hinted', '你找到原因了。', true), /看了提示.*你找到原因了/u);
assert.match(G.praiseFor('hinted', '你找到原因了。'), /又想了一次/u);
assert.equal(G.stationSummary(['independent', 'hinted', 'revealed', 'independent']), '自己找到 2 個，再想一次找到 1 個，一起看了 1 個。');

// 3. 進度依課次分開；壞資料當作沒有
G.saveGuidedProgress('X01', { ...G.newProgress(), station: 1 });
assert.equal(G.loadGuidedProgress('X01').station, 1);
assert.equal(G.loadGuidedProgress('X02'), null);
G.clearGuidedProgress('X01');
assert.equal(G.loadGuidedProgress('X01'), null);
window.localStorage.setItem('mandarin:guided-reading', '{壞掉');
assert.equal(G.loadGuidedProgress('X01'), null);

// 4. 草稿只在預覽出現
assert.equal(G.activeGuidedReading({ guided_reading: { status: 'draft' } }), null);
assert.ok(G.activeGuidedReading({ guided_reading: { status: 'approved' } }));
assert.equal(G.activeGuidedReading({}), null);

// 5. 接續計分：上次的題目算進星星
startScoreSession('reading:段落理解');
restoreOutcomes([G.toOutcome('independent'), G.toOutcome('hinted'), G.toOutcome('revealed')]);
recordOutcome({ firstTry: true, revealed: false });
const score = endScoreSession();
assert.deepEqual([score.total, score.firstTryCount, score.hintedCount, score.revealedCount], [4, 2, 1, 1]);
console.log('✅ 四小站的判斷與進度');
