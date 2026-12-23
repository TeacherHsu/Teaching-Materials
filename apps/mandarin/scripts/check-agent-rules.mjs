// 把 AGENTS.md 裡可以機器判斷的規則改成檢查（2026-12-23）。
// 1. CLAUDE.md 只匯入 AGENTS.md，規則不另存副本（根目錄與 apps/mandarin 各一份）。
// 2. 資料／密文 JSON 不可用 force-cache（apps/mandarin/AGENTS.md「設計底線」）。
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const repoDir = join(appDir, '..', '..');
const problems = [];

for (const dir of [repoDir, appDir]) {
  const claude = readFileSync(join(dir, 'CLAUDE.md'), 'utf8').trim();
  if (claude !== '@AGENTS.md') {
    problems.push(`${relative(repoDir, join(dir, 'CLAUDE.md')) || 'CLAUDE.md'}：只能有一行 @AGENTS.md，規則請寫在 AGENTS.md`);
  }
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

for (const file of walk(join(appDir, 'src')).filter((f) => /\.(m?js|ts|vue|html)$/.test(f))) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const code = line.replace(/\/\/.*$/, '');
    if (/force-cache/.test(code)) {
      problems.push(`${relative(repoDir, file)}:${i + 1}：不可用 force-cache，請改 cache: 'no-cache'`);
    }
  });
}

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log('PASS agent rules: CLAUDE.md 匯入 AGENTS.md、src 無 force-cache');
