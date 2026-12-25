#!/usr/bin/env node
/** 把一批四小站設計整理成一張審查表（Markdown，不含課文）：node tools/guided_reading_review.mjs 115BG4K02 115BG4K03 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = [];
for (const id of process.argv.slice(2)) {
  const g = JSON.parse(readFileSync(path.join(ROOT, `tools/guided-reading/${id}.json`), 'utf8'));
  const { title } = JSON.parse(readFileSync(path.join(ROOT, 'public/data', id.slice(0, 7), `lesson${id.slice(7)}.json`), 'utf8'));
  const place = ([para, a, b]) => `第 ${para} 段第 ${a === b ? a + 1 : `${a + 1}–${b + 1}`} 句`;
  const { predict } = g.opening;
  out.push(`## ${id.slice(5)} ${title}`, '', `**先認識的語詞**：${g.words.map((w) => w.word).join('、')}`, '',
    ...(g.form === 'short' ? [] : [`**開頭**：重點卡「${g.opening.card}」。${g.opening.note}`, '']), `**猜一猜**：${predict.stem}（${predict.options.join('／')}）`, '',
    '| 小段 | 線索題 → 答案位置 | 重點卡（正解） | 其他選項 |', '|---|---|---|---|');
  for (const s of g.segments) out.push(`| ${s.label} | ${s.clue.stem} → ${place(s.groups[s.clue.answer])} | ${s.gist.options[0]} | ${s.gist.options.slice(1).join('<br>')} |`);
  out.push('', '**點錯句子時的說明**', '');
  for (const s of g.segments) for (const [k, text] of Object.entries({ ...s.clue.wrong, ...s.clue.accept })) out.push(`- ${place(s.groups[k])}：${text}`);
  out.push('', '**選錯重點時的說明**', '');
  for (const s of g.segments) for (const [k, text] of Object.entries(s.gist.why)) out.push(`- ${k} → ${text}`);
  if (g.plain) out.push('', '**看語詞的說法**', '', ...Object.entries(g.plain).map(([w, t]) => `- ${w}：${t}`));
  if (g.form === 'short') {
    out.push('', `**第 3 站排圖**：${g.connect.order.stem}（${g.segments.map((s) => s.gist.options[0]).join(' → ')}）`);
  }
  const cols = g.connect.columns || [{ key: 'see', label: '看到' }, { key: 'feel', label: '覺得' }, { key: 'act', label: '動手' }];
  if (g.form !== 'short') out.push('', '**第 3 站表格**（粗體是學生要答的）', '', `| | ${cols.map((c) => c.label).join(' | ')} |`, `|---|${cols.map(() => '---|').join('')}`);
  for (const r of g.form === 'short' ? [] : g.connect.rows) out.push(`| ${r.object} | ${cols.map((c) => (r.ask === c.key ? `**${r[c.key]}**` : r[c.key])).join(' | ')} |`);
  const { cause } = g.connect;
  out.push('', `**全課問題**：${cause.stem}`, '', `- 正解：${cause.options[0]}`, ...cause.options.slice(1).map((o) => `- ${o} → ${cause.why[o]}`), `- 答完後：${cause.after}`, '',
    ...(g.connect.order && g.form !== 'short' ? [`**課文順序和事情順序**：${g.connect.order.stem}（${g.connect.order.options.join('／')}；正解：${g.connect.order.answer}）`, ''] : []),
    `**說故事**：${g.retell.frames.join(' ')}`, '', `**說想法**：${g.retell.opinion.stem}（${g.retell.opinion.options.join('／')}）`, '');
}
console.log(out.join('\n'));
