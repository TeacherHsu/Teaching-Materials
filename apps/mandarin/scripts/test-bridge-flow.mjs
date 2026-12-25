// 聲音搭橋隊：三種程度、三次機會、修橋、老師確認。
import assert from 'node:assert/strict';
import { createBridgeFlow } from '../src/activities/bridgeFlow.js';

const bridge = (n) => ({ text: '橋', planks: Array.from({ length: n }, (_, i) => ({ text: `板${i}` })) });
const ok = { type: 'read', passed: true, accuracy: 100 };
const no = { type: 'read', passed: false, accuracy: 40, hint: [1] };
const near = { type: 'read', passed: true, accuracy: 90 };

// 標準：兩塊板 → 整句 → 全部熟練時不修橋
let f = createBridgeFlow({ bridges: [bridge(2)] });
assert.equal(f.send(ok).outcome, 'plank');
assert.equal(f.send(ok).state.phase, 'cross');
assert.equal(f.send(ok).state.phase, 'done');
assert.equal(f.state().readings, 3);
assert.equal(f.send(ok).outcome, 'ignored');

// 單板橋：念一次就過橋，並採計第一次結果
f = createBridgeFlow({ bridges: [bridge(1)] });
let r = f.send(near);
assert.equal(r.outcome, 'cross');
assert.equal(r.state.results[0].first, 90);
assert.equal(r.state.phase, 'repair');
r = f.send(ok);
assert.deepEqual([r.outcome, r.improved, r.state.phase], ['repair', true, 'done']);

// 三次機會：第三次跟讀，有開口就過，並列為修橋優先
f = createBridgeFlow({ bridges: [bridge(1), bridge(1), bridge(1)] });
assert.deepEqual(f.send(no).state.hint, [1]);
assert.equal(f.state().canHear, true);
f.send(no);
assert.deepEqual([f.state().echo, f.state().autoHear], [true, true]);
assert.equal(f.send(no).kind, 'echo');
f.send(near); f.send(ok);
assert.deepEqual([f.state().phase, f.state().bridge, f.state().autoHear], ['repair', 0, true], '跟讀過的先修，先聽示範');
r = f.send(no);
assert.equal(r.state.attempt, 3, '修橋第二次就是跟讀');
r = f.send(no);
assert.deepEqual([r.improved, r.state.bridge], [false, 1]);
assert.equal(f.send(ok).state.phase, 'done', '只修兩座');

// 自己第二次念過不算有協助；修橋的跟讀不算進步
f = createBridgeFlow({ bridges: [bridge(1)] });
f.send(no); f.send(ok);
assert.deepEqual([f.state().results[0].assisted, f.state().phase, f.state().autoHear], [false, 'repair', false]);
f.send({ ...no, accuracy: 20 });
r = f.send(ok);
assert.deepEqual([r.improved, r.state.results[0].repaired], [false, 20]);

// 沒聽到不算一次；連續兩次出現老師確認
f = createBridgeFlow({ bridges: [bridge(1)] });
f.send({ type: 'silent' });
assert.deepEqual([f.state().teacherPass, f.state().attempt, f.state().readings], [false, 1, 0]);
assert.equal(f.send({ type: 'silent' }).state.teacherPass, true);
assert.equal(f.send({ type: 'teacher' }).state.results[0].assisted, true);

// 支持：每塊板自動示範，整句不自動；教師關閉示範時要等第一次沒過
f = createBridgeFlow({ bridges: [bridge(2)], autoModel: true });
assert.equal(f.state().autoHear, true);
f.send(ok); f.send(ok);
assert.deepEqual([f.state().phase, f.state().autoHear, f.state().canHear], ['cross', false, true]);
f = createBridgeFlow({ bridges: [bridge(2)], autoModel: true, modelAllowed: false });
assert.deepEqual([f.state().autoHear, f.state().canHear], [false, false]);
assert.equal(f.send(no).state.canHear, true);

// 挑戰：先整座；沒過才拆板，回來算第 2 次
f = createBridgeFlow({ bridges: [bridge(2)], wholeFirst: true, modelAllowed: false });
assert.equal(f.state().phase, 'cross');
assert.equal(f.send(no).outcome, 'split');
f.send(ok); f.send(ok);
assert.deepEqual([f.state().phase, f.state().attempt], ['cross', 2]);
assert.equal(f.send(no).state.attempt, 3);
const before = [f.state().readings, f.state().results[0].tries];
f.send({ type: 'part' });
assert.deepEqual([f.state().readings, f.state().results[0].tries], [before[0] + 1, before[1]], '跟讀前幾句只計開口次數');
r = f.send(no);
assert.equal(r.state.results[0].first, 40, '保留第一次整座的結果');

// 成果頁再念一次：只念整句、不修橋
f = createBridgeFlow({ bridges: [bridge(3)], crossOnly: true, repair: false });
assert.equal(f.state().phase, 'cross');
assert.equal(f.send(near).state.phase, 'done');
assert.equal(createBridgeFlow({ bridges: [] }).state().phase, 'done');
console.log('✅ 搭橋：流程');
