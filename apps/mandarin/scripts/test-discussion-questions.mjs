#!/usr/bin/env node
/**
 * 說說看（discussion_questions）資料閘門（2026-12-09，一下、二下起）。
 * - 每題要有 id、題目、狀態（draft／approved）與來源。
 * - from_reading_question 必須指回本課真的存在的閱讀提問（讀懂課文靠它避免同一題出現兩次）。
 * - 一下、二下的題目不可依賴課本頁碼或插圖（學生手邊不一定有課本，CF 2026-12-09）。
 * - 正式建置要濾掉未核准的討論題草稿。
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const dataRoot = new URL('../public/data/', import.meta.url);
let total = 0;
for (const volume of readdirSync(dataRoot).filter((v) => /^115[AB]G\d/.test(v))) {
  for (const name of readdirSync(new URL(`${volume}/`, dataRoot)).filter((f) => /^lesson\d+\.json$/.test(f))) {
    const lesson = JSON.parse(readFileSync(new URL(`${volume}/${name}`, dataRoot), 'utf8'));
    const ids = new Set();
    const questionIds = new Set((lesson.reading_questions || []).map((q) => q.id));
    for (const q of lesson.discussion_questions || []) {
      total += 1;
      const label = `${lesson.lesson_id} ${q.id}`;
      assert.ok(q.id && !ids.has(q.id), `${label} id 重複或缺漏`);
      ids.add(q.id);
      assert.ok(String(q.stem || '').trim(), `${label} 缺題目`);
      assert.ok(['draft', 'approved', 'rejected'].includes(q.status), `${label} 狀態只能是 draft／approved／rejected`);
      assert.ok(q.source, `${label} 要標來源`);
      if (q.from_reading_question) {
        assert.ok(questionIds.has(q.from_reading_question), `${label} 指回的閱讀提問 ${q.from_reading_question} 不存在`);
      }
      if (/^115B/.test(volume)) {
        assert.doesNotMatch(q.stem, /課本第|第\s*\d+\s*頁|插圖/u, `${label} 不可依賴課本頁碼或插圖`);
      }
    }
  }
}

const filter = readFileSync(new URL('./filter-build-data.mjs', import.meta.url), 'utf8');
assert.match(filter, /l\.discussion_questions = l\.discussion_questions\.filter\(\(q\) => isPublic\(q\.status\)\)/,
  '正式建置要濾掉未核准的討論題');
const reading = readFileSync(new URL('../src/activities/reading.js', import.meta.url), 'utf8');
assert.match(reading, /movedToDiscussion\.has\(q\.id\)/, '討論題上線後，原開放題不可在讀題步驟再出現一次');

console.log(`說說看資料閘門通過（${total} 題）`);
