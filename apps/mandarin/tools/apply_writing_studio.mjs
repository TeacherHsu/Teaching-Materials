#!/usr/bin/env node
/**
 * 把寫作教材（tools/writing-studio/<課次>.json）寫進課次 JSON 的 writing_studio。
 * 內容全是本站自編，不含課文。預設 draft；CF 核准後才加 --approve。
 *   node tools/apply_writing_studio.mjs 115BG4K01 [--approve]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const lessonId = process.argv[2];
if (!/^115[AB]G\d[A-Z]\d{2}$/.test(lessonId || '')) throw new Error('用法：node tools/apply_writing_studio.mjs <lesson_id> [--approve]');
const design = JSON.parse(readFileSync(path.join(ROOT, `tools/writing-studio/${lessonId}.json`), 'utf8'));
const file = path.join(ROOT, 'public/data', lessonId.slice(0, 7), `lesson${lessonId.slice(7)}.json`);
const lesson = JSON.parse(readFileSync(file, 'utf8'));
lesson.writing_studio = { status: process.argv.includes('--approve') ? 'approved' : 'draft', ...design };
writeFileSync(file, `${JSON.stringify(lesson, null, 2)}\n`);
console.log(`✅ ${lessonId} 寫作教材已寫入（${lesson.writing_studio.status}）`);
