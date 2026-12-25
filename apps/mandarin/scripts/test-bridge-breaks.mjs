// 斷點檔：格式只准位置與雜湊；有教室密碼時再核對課文。
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { lessons } = JSON.parse(readFileSync(path.join(ROOT, 'public/data/bridge-breaks.json'), 'utf8'));
for (const entry of Object.values(lessons).flat()) {
  assert.deepEqual(Object.keys(entry).sort(), ['approved_at', 'approved_by', 'at', 'i', 'sha'], '不得夾帶課文');
  assert.match(entry.sha, /^[0-9a-f]{64}$/);
}
process.stdout.write(execFileSync(process.execPath, [path.join(ROOT, 'scripts/bridge-breaks.mjs'), '--check'], { encoding: 'utf8' }));
