// 四小站的設計資料：每一課都要符合的規則。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const { STORY_ICONS } = await import('../src/components/StoryMap.js');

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
  const short = g.form === 'short'; // 一年級短課文版：選重點用圖、第 3 站排圖
  const hasImage = (src) => fs.existsSync(path.join(root, 'public', src));
  for (const w of [...g.words.map((x) => x.word), ...g.segments.flatMap((s) => s.words)]) assert.ok(words.has(w), `${id}：「${w}」不是本課語詞`);

  const checkOptions = (where, options, why, pictures) => {
    assert.equal(options.length, 4, `${where}：要有 4 個選項`);
    assert.equal(new Set(options).size, 4, `${where}：選項重複`);
    const [answer, ...others] = options;
    if (pictures) assert.ok(options.every((o) => pictures[o] && hasImage(pictures[o])) && new Set(Object.values(pictures)).size === 4, `${where}：每個選項要有不同的圖`);
    else assert.ok(answer.length <= Math.max(...others.map((o) => o.length)), `${where}：正解是最長的選項，學生會靠長度猜`);
    if (why) for (const o of others) assert.ok(why[o], `${where}：「${o}」沒有錯因說明`);
    for (const text of Object.values(why || {})) assert.ok(!text.includes(answer), `${where}：錯因說明洩漏正解`);
  };
  for (const s of g.segments) {
    const { clue, gist } = s;
    assert.ok(clue.support.includes(clue.answer) && clue.standard.includes(clue.answer), `${id} ${s.id}：候選句少了正解`);
    assert.equal(clue.support.length, 2);
    // 有的小段只有兩句（短課文、115BG2H09 最後一段），標準程度就只能有兩句可選
    assert.equal(clue.standard.length, Math.min(3, s.groups.length));
    for (const i of clue.standard) if (i !== clue.answer) assert.ok(clue.wrong[i], `${id} ${s.id}：候選句 ${i} 沒有說明`);
    assert.ok(s.groups[clue.answer].para === clue.locate, `${id} ${s.id}：提示指的段落不對`);
    checkOptions(`${id} ${s.id}`, gist.options, gist.why, gist.pictures);
    if (short) assert.equal(gist.pictures?.[gist.options[0]], s.image, `${id} ${s.id}：地圖的圖要和正解的圖相同`);
    for (const group of s.groups) {
      assert.deepEqual(Object.keys(group).sort(), ['para', 'sentences', 'sha'], '句組只能存位置與雜湊');
      assert.equal(group.sha.length, group.sentences.length);
    }
  }
  // 第 3 站：每一格都要有字；不用作答的那一排要有自己的說明
  const rows = short ? [] : g.connect.rows;
  const columns = (g.connect.columns || [{ key: 'see' }, { key: 'feel' }, { key: 'act' }]).map((c) => c.key);
  for (const row of rows) {
    for (const key of columns) assert.ok(row[key], `${id} ${row.object}：「${key}」是空的`);
    assert.ok(row.ask ? columns.includes(row.ask) : row.intro, `${id} ${row.object}：沒有題目也沒有說明`);
  }
  const { highlight } = g.connect;
  if (highlight) assert.ok(columns.includes(highlight.col) || g.connect.rows[highlight.row], `${id}：要亮起來的欄或排不存在`);
  // 插圖與圖示
  for (const card of [...(short ? [] : [g.opening]), ...g.segments]) {
    assert.ok(fs.existsSync(path.join(root, 'public', card.image)), `${id}「${card.label}」沒有插圖`);
    assert.ok(STORY_ICONS[card.icon], `${id}「${card.label}」的圖示 ${card.icon} 不存在`);
  }
  for (const row of rows) assert.ok(STORY_ICONS[row.icon], `${id} ${row.object}：圖示 ${row.icon} 不存在`);
  checkOptions(`${id} 全課原因`, g.connect.cause.options, g.connect.cause.why);
  for (const row of rows.filter((r) => r.ask)) {
    checkOptions(`${id} ${row.object}`, row.options);
    assert.equal(row[row.ask], row.options[0], `${id} ${row.object}：填進表格的字和正解不同`);
  }
  if (short) {
    assert.ok(g.segments.length >= 3, `${id}：至少 3 張圖才能排先後`);
    assert.ok(g.connect.order.stem && g.connect.order.hint && g.connect.order.praise, `${id}：排圖題不完整`);
  }
  if (/G[12]/.test(id)) {
    assert.ok(g.zhuyin, `${id}：一、二年級要有字旁注音`);
    for (const [piece, z] of Object.entries(g.zhuyin)) assert.equal(z.split(' ').length, [...piece].filter((c) => /\p{Script=Han}/u.test(c)).length, `${id}「${piece}」的注音和字數不同`);
    assert.ok(Object.keys(g.plain || {}).every((w) => words.has(w)), `${id}：白話解釋的詞不是本課語詞`);
  }
  // 回饋不可以稱讚聰明或和別人比
  const praises = [...g.segments.flatMap((s) => [s.clue.praise, s.gist.praise]), g.connect.cause.praise];
  for (const p of praises) assert.ok(!/聰明|厲害|最棒|第一名|天才/u.test(p), `「${p}」要說做法，不稱讚聰明`);
}

console.log(`✅ 四小站資料：${files.length} 課`);
