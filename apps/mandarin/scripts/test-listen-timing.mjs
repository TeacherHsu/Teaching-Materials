// 收音：可調的等待時間；沒給參數時維持 3.5 秒。
import assert from 'node:assert/strict';
import { mock } from 'node:test';
import { installFakeDom } from './fake-dom.mjs';
import { installFakeRecognition } from './fake-reading.mjs';

installFakeDom();
const mic = installFakeRecognition();
mock.timers.enable({ apis: ['setTimeout'] });
const { listen } = await import('../src/utils/listen.js');

function run(options) {
  let result = null;
  listen({ ...options, onDone: (r) => { result = r; } });
  return () => result;
}
const hear = (text) => mic.active.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: text }], { isFinal: true })] });

let done = run({});
mock.timers.tick(3499); assert.equal(done(), null);
mock.timers.tick(1); assert.equal(done().code, 'silent', '預設 3.5 秒');

done = run({ startMs: 8000, silenceMs: 5000 });
mock.timers.tick(7999); assert.equal(done(), null, '等 8 秒才算沒開口');
hear('小貓');
mock.timers.tick(4999); assert.equal(done(), null, '中途可停 5 秒');
mock.timers.tick(1); assert.deepEqual(done(), { heard: ['小貓'] });

done = run({});
mic.fail('not-allowed');
assert.equal(done().code, 'blocked');
done = run({});
mic.fail('network');
assert.equal(done().code, 'failed');
mock.timers.reset();
console.log('✅ 收音等待時間');
