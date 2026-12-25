// 四小站的設計資料：每一課都要符合的規則。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const dir = path.join(root, 'tools/guided-reading');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
assert.ok(files.length >= 1);
for (const file of files) {
  const id = file.replace('.json', '');
  const lesson = JSON.parse(fs.readFileSync(path.join(root, 'public/data', id.slice(0, 7), `lesson${id.slice(7)}.json`), 'utf8'));
  const g = lesson.guided_reading;
  assert.ok(g, `${id}：還沒有寫入課次 JSON，請跑 tools/apply_guided_reading.mjs`);
  const words = new Set(lesson.words.map((w) => w.word));
  for (const w of [...g.words.map((x) => x.word), ...g.segments.flatMap((s) => s.words)]) assert.ok(words.has(w), `${id}：「${w}」不是本課語詞`);

  const checkOptions = (where, options, why) => {
    assert.equal(options.length, 4, `${where}：要有 4 個選項`);
    assert.equal(new Set(options).size, 4, `${where}：選項重複`);
    const [answer, ...others] = options;
    assert.ok(answer.length <= Math.max(...others.map((o) => o.length)), `${where}：正解是最長的選項，學生會靠長度猜`);
    if (why) for (const o of others) assert.ok(why[o], `${where}：「${o}」沒有錯因說明`);
    for (const text of Object.values(why || {})) assert.ok(!text.includes(answer), `${where}：錯因說明洩漏正解`);
  };
  for (const s of g.segments) {
    const { clue, gist } = s;
    assert.ok(clue.support.includes(clue.answer) && clue.standard.includes(clue.answer), `${id} ${s.id}：候選句少了正解`);
    assert.equal(clue.support.length, 2);
    assert.equal(clue.standard.length, 3);
    for (const i of clue.standard) if (i !== clue.answer) assert.ok(clue.wrong[i], `${id} ${s.id}：候選句 ${i} 沒有說明`);
    assert.ok(s.groups[clue.answer].para === clue.locate, `${id} ${s.id}：提示指的段落不對`);
    checkOptions(`${id} ${s.id}`, gist.options, gist.why);
    for (const group of s.groups) {
      assert.deepEqual(Object.keys(group).sort(), ['para', 'sentences', 'sha'], '句組只能存位置與雜湊');
      assert.equal(group.sha.length, group.sentences.length);
    }
  }
  checkOptions(`${id} 全課原因`, g.connect.cause.options, g.connect.cause.why);
  for (const row of g.connect.rows.filter((r) => r.ask)) {
    checkOptions(`${id} ${row.object}`, row.options);
    assert.equal(row[row.ask], row.options[0], `${id} ${row.object}：填進表格的字和正解不同`);
  }
  // 回饋不可以稱讚聰明或和別人比
  const praises = [...g.segments.flatMap((s) => [s.clue.praise, s.gist.praise]), g.connect.cause.praise];
  for (const p of praises) assert.ok(!/聰明|厲害|最棒|第一名|天才/u.test(p), `「${p}」要說做法，不稱讚聰明`);
}

console.log(`✅ 四小站資料：${files.length} 課`);
