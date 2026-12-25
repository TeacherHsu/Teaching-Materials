#!/usr/bin/env node
// 聲音搭橋隊斷點工具。
//   node scripts/bridge-breaks.mjs --list 115AG3H02    待確認清單寫到 ~/mandarin-work（含課文，不進 repo）
//   node scripts/bridge-breaks.mjs --apply 115AG3H02   讀回已確認的清單，只把位置與雜湊寫進 repo
//   node scripts/bridge-breaks.mjs --check             核對雜湊與位置
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { classroomPassword } from './classroom-password.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const FILE = path.join(ROOT, 'public/data/bridge-breaks.json');
const LONG = 12;
const sha = (text) => createHash('sha256').update(text).digest('hex');
const [mode, lessonId] = process.argv.slice(2);
const data = JSON.parse(readFileSync(FILE, 'utf8'));

if (!classroomPassword()) { console.log('⏭  沒有教室密碼，略過斷點檢查'); process.exit(0); }
const envelope = JSON.parse(readFileSync(path.join(ROOT, 'public/data/readings.enc.json'), 'utf8'));
globalThis.window = { localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} } };
globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => envelope });
const K = await import('../src/utils/classroomKey.js');
const { splitSentences } = await import('../src/utils/readingUnits.js');
const { hanCount } = await import('../src/utils/bridgeUnits.js');
await K.unlockWithPassword(classroomPassword());
const piecesOf = (id) => splitSentences(K.getReading(id)?.paras);
const listFile = (id) => path.join(homedir(), 'mandarin-work', `bridge-breaks-${id}.md`);

if (mode === '--list') {
  const target = listFile(lessonId);
  if (existsSync(target)) throw new Error(`已有清單，先確認要不要保留：${target}`);
  const rows = piecesOf(lessonId).flatMap((p, i) => (hanCount(p.text) > LONG ? [`${i}\t${p.text}`] : []));
  writeFileSync(target, `# ${lessonId} 長橋板斷點\n# 在要停頓的地方加「／」。不加就整段一起念。確認後把下一行改成 approved_by: CF\napproved_by:\n${rows.join('\n')}\n`);
  console.log(`${rows.length} 段待確認 → ${target}`);
} else if (mode === '--apply') {
  const text = readFileSync(listFile(lessonId), 'utf8');
  if (!/^approved_by: CF$/m.test(text)) throw new Error('清單還沒有 CF 確認');
  const pieces = piecesOf(lessonId);
  const entries = text.split('\n').filter((l) => /^\d+\t/.test(l)).flatMap((line) => {
    const [index, marked] = line.split('\t');
    const parts = marked.split('／');
    const i = Number(index);
    if (parts.join('') !== pieces[i]?.text) throw new Error(`第 ${i} 段和課文不一致`);
    if (parts.length === 1) return [];
    let n = 0;
    const at = parts.slice(0, -1).map((p) => { n += [...p].length; return n; });
    return [{ i, sha: sha(pieces[i].text), at, approved_by: 'CF', approved_at: new Date().toLocaleDateString('sv-SE') }];
  });
  data.lessons[lessonId] = entries;
  writeFileSync(FILE, `${JSON.stringify(data, null, 1)}\n`);
  console.log(`${entries.length} 段斷點已寫入（只有位置與雜湊）`);
} else {
  let bad = 0;
  for (const [id, entries] of Object.entries(data.lessons)) {
    const pieces = piecesOf(id);
    for (const e of entries) {
      const text = pieces[e.i]?.text;
      const ok = text && sha(text) === e.sha && e.approved_by === 'CF'
        && e.at.length > 0 && e.at.every((n, k) => n > (k ? e.at[k - 1] : 0) && n < [...text].length);
      if (!ok) { bad += 1; console.error(`✗ ${id} 第 ${e.i} 段斷點不符，請重新確認`); }
    }
  }
  if (bad) process.exit(1);
  console.log('✅ 搭橋斷點與課文相符');
}
