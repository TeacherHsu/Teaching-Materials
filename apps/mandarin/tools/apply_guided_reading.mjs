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

// 句組要照順序剛好蓋滿課文：漏一句，學生就會少讀一句。
// 只有兩段的短課文，可以把一段拆成兩小段讀，所以整課合起來比對。
const used = new Set(design.segments.flatMap((s) => s.paras));
const opening = new Set((design.opening.paras || []).filter((p) => !used.has(p))); // 三年級以上，開頭段在第 1 站讀
const want = [...paras].filter(([p]) => !opening.has(p)).flatMap(([p, list]) => list.map((_, i) => `${p}:${i}`));
const got = design.segments.flatMap((s) => s.groups.flatMap(([p, a, b]) => Array.from({ length: b - a + 1 }, (_, i) => `${p}:${a + i}`)));
if (want.join() !== got.join()) throw new Error('各小段的句組合起來，沒有剛好蓋滿課文');
for (const seg of design.segments) {
  if ([...new Set(seg.groups.map(([p]) => p))].join() !== seg.paras.join()) throw new Error(`${seg.id} 段的句組和段號不合`);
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
