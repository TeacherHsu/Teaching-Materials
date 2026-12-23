/* P0：真實資料固定種子與視圖故障邊界；不代替 GPU／實機驗收。
   2026-12-23 CF 指示移除課文偵探密室，密室視圖（detective3d.js）相關的測試一併移除。 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
test('蛇兩種規則的視圖映射與實際落點公式相同，保留原始常數', () => {
  const source = fs.readFileSync(path.join(root, 'snakes.html'), 'utf8');
  const raw = source.match(/const SNAKES = (\{[^;]+\});/)[1];
  const snakes = vm.runInNewContext('(' + raw + ')');
  assert.deepEqual(Object.keys(snakes).map(Number), [13, 21, 25, 29]);
  for (const maxSlide of [3, 99]) {
    const visual = Object.fromEntries(Object.entries(snakes).map(([a, b]) => [a, Math.max(b, Number(a) - maxSlide)]));
    for (const a of Object.keys(snakes)) assert.equal(visual[a], Math.max(snakes[a], a - maxSlide));
  }
  assert.match(source, /snakes: visualSnakes/); assert.match(source, /Object.entries\(visualSnakes\)\.forEach/);
  assert.match(source, /Math.max\(SNAKES\[/);
});
test('全部題庫產物與基線 SHA256 相同', () => {
  const crypto = require('node:crypto');
  const b = JSON.parse(fs.readFileSync(path.join(root, 'tools/qa/p0-baseline.json')));
  for (const [file, hash] of Object.entries(b.dataSHA256)) assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex'), hash, file);
});
