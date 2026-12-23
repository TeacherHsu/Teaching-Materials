// 看義選詞、詞義配對、舊字新詞：同一題（同一輪）不能同時出現兩個都說得通的語詞。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { wordsClash, separateClashing } from '../src/utils/synonyms.js';
import { buildVocabularyQuizItems } from '../src/activities/vocabulary.js';
import { buildReviewQuizItems } from '../src/activities/review.js';

const load = (volume, no) => JSON.parse(fs.readFileSync(new URL(`../public/data/${volume}/lesson${String(no).padStart(2, '0')}.json`, import.meta.url), 'utf8'));
const w = (word, meaning) => ({ word, meaning });

assert.ok(wordsClash(w('高興', '歡喜'), w('快樂', '愉悅')), '人工清單');
assert.ok(wordsClash(w('讚嘆', '讚美、驚嘆'), w('讚美', '稱讚')), '解釋裡寫到另一個語詞');
assert.ok(!wordsClash(w('農夫', '種田的人'), w('口渴', '想喝水')));

const a = w('高興', '一'); const b = w('快樂', '二'); const c = w('小河', '三'); const d = w('小魚', '四');
const rounds = separateClashing([[a, b], [c, d]]);
assert.ok(rounds.every((r) => r.length === 2 && !(r.includes(a) && r.includes(b))), '互撞的要拆到不同輪');
assert.equal(new Set(rounds.flat()).size, 4, '拆開後不能掉題');

// 實際資料：選項是隨機抽的，多跑幾次
const lessons = Array.from({ length: 12 }, (_, i) => load('115BG1H', i + 1));
const all = new Map(lessons.flatMap((l) => l.words.map((x) => [x.word, x])));
let checked = 0;
for (let n = 0; n < 30; n += 1) {
  for (const items of [buildVocabularyQuizItems(lessons[1]), buildReviewQuizItems(lessons)]) {
    for (const item of items.filter((x) => all.has(x.answer))) {
      for (const option of item.options) {
        if (option !== item.answer) { assert.ok(!wordsClash(all.get(option), all.get(item.answer)), `${item.stem}：${item.options}`); checked += 1; }
      }
    }
  }
}
console.log(`✅ 同義詞不同題：檢查 ${checked} 個選項`);
