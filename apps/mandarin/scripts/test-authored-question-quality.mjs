// 原創閱讀題的命題品質（answer_source 以 authored: 開頭的題目）。
//
// 擋兩個命題常見的破綻：
// 1. 正解明顯最長——六上第一版 48 題有 43 題正解是唯一最長選項，
//    學生很快就會學到「挑最長的」，題目量到的是應試技巧不是理解。
// 2. 選項數不足——兩個選項猜中率 50%，六上舊題就是這樣。
// 另外要求每題都有證據與三層提示，否則鷹架接不上。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataRoot = path.join(appRoot, 'public', 'data');

let authored = 0;
let lengthCue = 0;
for (const volume of fs.readdirSync(dataRoot, { withFileTypes: true }).filter((e) => e.isDirectory() && /^115[AB]G\d/.test(e.name))) {
  for (const filename of fs.readdirSync(path.join(dataRoot, volume.name)).filter((n) => /^lesson\d+\.json$/.test(n))) {
    const lesson = JSON.parse(fs.readFileSync(path.join(dataRoot, volume.name, filename), 'utf8'));
    for (const q of lesson.reading_questions || []) {
      if (!/^authored:/u.test(q.answer_source || '')) continue;
      authored += 1;
      const where = `${lesson.lesson_id} ${q.id}`;
      assert.equal(q.options.length, 4, `${where}: 原創題要有四個選項`);
      // evidence_pending：課文還沒進 readings（三上待注音校訂），補上後再標
      if (!q.evidence_pending) assert.ok(q.evidence?.length, `${where}: 原創題要標證據`);
      assert.equal(q.hints?.length, 3, `${where}: 原創題要有三層提示`);
      const lengths = q.options.map((o) => o.length);
      const others = q.options.filter((o) => o !== q.answer).map((o) => o.length);
      if (q.answer.length - Math.max(...others) >= 2) lengthCue += 1;
      assert.ok(lengths.every((n) => n > 0));
    }
  }
}

assert.ok(authored > 0, '應該有原創題可以檢查');
// 容許少數題正解本來就比較長，但不能成為規律
assert.ok(lengthCue / authored <= 0.1, `正解明顯最長的題目占 ${lengthCue}/${authored}，學生會學到「挑最長的」`);
console.log(`✅ 原創題品質：${authored} 題都有 4 個選項、證據與三層提示；正解明顯最長 ${lengthCue} 題`);

// 「我會應用」「聽聽看」一樣不能靠長度猜（2026-12-23 五冊審查：回應題有四成多正解明顯最長）。
// 只查 115 下學期；上學期各冊另行整理後再納入。
let taskTotal = 0;
const taskCue = [];
// 一字多音的例詞不能混進頁碼、別的欄位或不含目標字（二上曾把整欄形似字表抽進例詞）
let polyphoneExamples = 0;
for (const volume of fs.readdirSync(dataRoot, { withFileTypes: true }).filter((e) => e.isDirectory() && /^115[AB]G\d/.test(e.name))) {
  for (const filename of fs.readdirSync(path.join(dataRoot, volume.name)).filter((n) => /^lesson\d+\.json$/.test(n))) {
    const lesson = JSON.parse(fs.readFileSync(path.join(dataRoot, volume.name, filename), 'utf8'));
    for (const entry of lesson.polyphones || []) {
      for (const reading of entry.readings || []) {
        for (const example of [...(reading.examples || []), ...(reading.senses || []).flatMap((s) => s.examples || [])]) {
          polyphoneExamples += 1;
          assert.ok(example.includes(entry.char) && !/[\d：■]/u.test(example), `${lesson.lesson_id} 一字多音「${entry.char}」例詞有雜訊：${example}`);
        }
      }
    }
    if (!/^115BG/.test(volume.name)) continue;
    const app = lesson.application || {};
    for (const q of [...(lesson.listening || []), ...(app.questions || []), ...(app.response ? [app.response] : [])]) {
      taskTotal += 1;
      const others = q.options.filter((o) => o !== q.answer).map((o) => o.length);
      if (q.answer.length - Math.max(...others) > 3) taskCue.push(q.id);
    }
  }
}
assert.deepEqual(taskCue, [], `正解比其他選項長 4 字以上：${taskCue.join('、')}`);
console.log(`✅ 聽聽看與我會應用：${taskTotal} 題沒有靠長度就能猜中的；一字多音例詞 ${polyphoneExamples} 個沒有雜訊`);
