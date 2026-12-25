#!/usr/bin/env node
/**
 * 把四小站設計（tools/guided-reading/<課次>.json）寫進課次 JSON 的 guided_reading。
 * 句組只存段號、句序與雜湊，不存課文。預設一律 draft；CF 核准後才加 --approve。
 *   node tools/apply_guided_reading.mjs 115BG4K01 [--approve] [--polyphones]  （一、二年級：--polyphones 列出要人工看過的多音字）
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { guidedZhuyin } from './guided_zhuyin.mjs';
import { lessonSentences, sentenceHash } from './reading_evidence.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const lessonId = process.argv[2];
if (!/^115[AB]G\d[A-Z]\d{2}$/.test(lessonId || '')) throw new Error('用法：node tools/apply_guided_reading.mjs <lesson_id> [--approve]');

const design = JSON.parse(readFileSync(path.join(ROOT, `tools/guided-reading/${lessonId}.json`), 'utf8'));
const file = path.join(ROOT, 'public/data', lessonId.slice(0, 7), `lesson${lessonId.slice(7)}.json`);
const lesson = JSON.parse(readFileSync(file, 'utf8'));
const paras = new Map((await lessonSentences(lessonId)).map((p) => [p.para, p.sentences]));

function spot([para, from, to]) {
  const sentences = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  return {
    para,
    sentences,
    sha: sentences.map((i) => {
      const text = paras.get(para)?.[i];
      if (text === undefined) throw new Error(`第 ${para} 段沒有第 ${i} 句`);
      return sentenceHash(text);
    }),
  };
}

for (const seg of design.segments) {
  // 句組要剛好蓋滿這一小段：漏一句，學生就會少讀一句
  const want = seg.paras.flatMap((p) => paras.get(p).map((_, i) => `${p}:${i}`));
  const got = seg.groups.flatMap(([p, a, b]) => Array.from({ length: b - a + 1 }, (_, i) => `${p}:${a + i}`));
  if (want.join() !== got.join()) throw new Error(`${seg.id} 段的句組沒有剛好蓋滿課文`);
  seg.groups = seg.groups.map(spot);
}
design.connect.cause.spots = design.connect.cause.spots.map(spot);

// 一、二年級的題目、選項和回饋都有字旁注音
if (/^115[AB]G[12]/.test(lessonId)) {
  const { table, polyphones } = guidedZhuyin(design, lesson);
  design.zhuyin = table;
  delete design.zhuyin_readings;
  if (process.argv.includes('--polyphones')) console.log(polyphones.join('\n'));
}

lesson.guided_reading = { status: process.argv.includes('--approve') ? 'approved' : 'draft', ...design };
writeFileSync(file, `${JSON.stringify(lesson, null, 2)}\n`);
console.log(`✅ ${lessonId} 四小站已寫入（${lesson.guided_reading.status}）`);
