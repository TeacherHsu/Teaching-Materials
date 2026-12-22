// lessonGrade 要能從上學期（A）與下學期（B）的課次代碼取出年級。
import assert from 'node:assert/strict';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const { lessonGrade } = await import('../src/activities/reading.js');

for (const [id, grade] of [
  ['115AG1H01', 1], ['115AG2H12', 2], ['115AG3H04', 3], ['115AG4K07', 4], ['115AG6H02', 6],
  ['115BG4K01', 4], ['115BG4K12', 4],
  ['115BG3H01', 3], ['115BG3H12', 3], ['115BG6H01', 6], ['115BG6H09', 6],
  ['115BG1H01', 1], ['115BG2H05', 2], ['115BG3K10', 3], ['115BG4H01', 4], ['115BG5K02', 5], ['115BG6H12', 6],
]) assert.equal(lessonGrade(id), grade, id);
assert.equal(lessonGrade(''), 6, '無法判斷時維持原本的預設');
assert.equal(lessonGrade('abc'), 6);
console.log('test-lesson-grade: ok');
