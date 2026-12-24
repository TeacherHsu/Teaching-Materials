// 跨課情境探索：一個遊戲讀兩課課文，兩課的頁面都找得到同一個入口。
import assert from 'node:assert/strict';
import { createServer as createHttpServer } from 'node:http';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';
import cooking from '../src/data/situationLessons/115AG3H04.js';
import { validateSituationLesson } from '../src/data/situationLessons/schema.js';
import { getSituationReading, situationReadingIds, situationEntryDescription } from '../src/utils/situationReading.js';
import { splitSentences } from '../src/utils/readingUnits.js';
import { readProgress, saveProgress } from '../src/activities/firstPersonCore.js';

// 1. 課文接合：順序、段號連續；缺一課視為未解鎖；段數不符要報錯。
const para = (...lines) => lines.map(t => [[t, '', null]]);
const store = new Map([
  ['115BG1H07', { title: 'A', paras: [para('甲一。'), para('甲二，', '甲三。')] }],
  ['115BG1H08', { title: 'B', paras: [para('乙一。')] }],
]);
const get = id => store.get(id) || null;
const cross = { lessonId: '115BG1H08', readings: [{ lessonId: '115BG1H07', paragraphs: 2 }, { lessonId: '115BG1H08', paragraphs: 1 }] };
const merged = getSituationReading(cross, get);
assert.deepEqual(splitSentences(merged.paras).map(u => [u.paraIndex, u.text]), [[0, '甲一。'], [1, '甲二，'], [1, '甲三。'], [2, '乙一。']]);
assert.equal(store.get('115BG1H07').paras.length, 2, 'source readings are not mutated');
assert.equal(getSituationReading(cross, id => id === '115BG1H07' ? get(id) : null), null);
assert.throws(() => getSituationReading({ ...cross, readings: [{ lessonId: '115BG1H07', paragraphs: 1 }, { lessonId: '115BG1H08', paragraphs: 2 }] }, get), /reading paragraphs/);
assert.deepEqual(situationReadingIds(cross), ['115BG1H07', '115BG1H08']);

// 2. 單課行為不變。
assert.equal(getSituationReading({ lessonId: '115BG1H08' }, get), store.get('115BG1H08'));
assert.deepEqual(situationReadingIds(cooking), ['115AG3H04']);
assert.equal(situationEntryDescription(cooking), '走進課文場景，動手試一試。');
assert.equal(situationEntryDescription(cross), '把第7、8課的故事連起來，動手試一試。');

// 3. 設定檢查：以現有課次加上 readings 驗證。
const n = cooking.paragraphCounts.length;
const withReadings = readings => ({ ...structuredClone(cooking), readings });
const good = [{ lessonId: '115AG3H03', paragraphs: 1 }, { lessonId: '115AG3H04', paragraphs: n - 1 }];
validateSituationLesson(cooking); validateSituationLesson(withReadings(good));
for (const [name, bad] of Object.entries({
  one: [good[1]], duplicate: [good[1], good[1]], missingSelf: [good[0], { lessonId: '115AG3H05', paragraphs: n - 1 }],
  volume: [{ ...good[0], lessonId: '115AG4K03' }, good[1]], count: [good[0], { ...good[1], paragraphs: n }], format: [{ ...good[0], lessonId: '../x' }, good[1]],
})) assert.throws(() => validateSituationLesson(withReadings(bad)), /readings/, name);

// 4. 兩課共用同一份進度。
const memory = new Map(), storage = { getItem: k => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) };
saveProgress(cooking, readProgress(cooking, storage), storage);
assert.deepEqual([...memory.keys()], ['mandarin:explore:115AG3H04']);

// 5. 真實的 Vite 收集：兩課都指向同一份設定；同一課被兩個遊戲使用要報錯。
const root = await mkdtemp(join(tmpdir(), 'situation-cross-'));
const load = async () => {
  const http = createHttpServer();
  const server = await createServer({ root, configFile: false, logLevel: 'silent', server: { middlewareMode: true, hmr: { server: http } }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom' });
  try { return await server.ssrLoadModule('/index.js'); } finally { await server.close(); }
};
try {
  await writeFile(join(root, 'index.js'), await readFile(new URL('../src/data/situationLessons/index.js', import.meta.url), 'utf8'));
  await writeFile(join(root, '115AG3H04.js'), "export default {lessonId:'115AG3H04'};");
  await writeFile(join(root, '115BG1H08.js'), `export default ${JSON.stringify(cross)};`);
  const { situationLessons, getSituationLesson } = await load();
  assert.equal(getSituationLesson('115BG1H07'), getSituationLesson('115BG1H08'));
  assert.equal(getSituationLesson('115BG1H07').lessonId, '115BG1H08');
  assert.equal(getSituationLesson('115BG1H09'), null);
  assert.equal(Object.keys(situationLessons).length, 2, 'registry still lists each game once');
  await writeFile(join(root, '115BG1H07.js'), "export default {lessonId:'115BG1H07'};");
  await assert.rejects(load, /claimed twice/);
} finally { await rm(root, { recursive: true, force: true }); }
console.log('PASS: cross-lesson situation — merged reading, schema, shared entry and progress, duplicate guard');
