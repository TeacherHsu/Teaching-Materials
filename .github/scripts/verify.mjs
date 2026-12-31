#!/usr/bin/env node
/**
 * 完工驗證的單一入口：人、AI 與 PR 檢查（.github/workflows/verify.yml）都跑這一支。
 *
 *   node .github/scripts/verify.mjs                 全部
 *   node .github/scripts/verify.mjs --only=web      只跑一組（web、games、import，可用逗號並列）
 *
 * 結果分三種：
 *   通過
 *   失敗    有任何一項就以 exit 1 結束
 *   未驗證  這台電腦缺教室密碼或本機字典，無法檢查。不算失敗，但也不可回報為通過。
 *
 * 「未驗證」只認下面明列的訊息；同一支測試因其他原因出錯，仍然算失敗。
 */
import { spawn } from 'node:child_process';
import { appendFileSync, existsSync, readdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const APP = path.join(ROOT, 'apps/mandarin');
const WINDOWS = process.platform === 'win32';
const PYTHON = process.env.PYTHON || (WINDOWS ? 'python' : 'python3');
const IN_CI = Boolean(process.env.CI);
// 新增組別時，.github/workflows/verify.yml 的 matrix 也要加。
const GROUPS = ['web', 'games', 'import'];

const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith('--only='))?.slice('--only='.length).split(',');
const badArg = args.find((a) => !a.startsWith('--only=')) || only?.find((g) => !GROUPS.includes(g));
if (badArg !== undefined) {
  console.error(`看不懂的參數：${badArg}\n用法：node .github/scripts/verify.mjs [--only=${GROUPS.join(',')}]`);
  process.exit(2);
}
const groups = only || GROUPS;

const NEEDS_PASSWORD = {
  pattern: /local classroom credential is required|local password required|需要教室密碼/,
  reason: '需要教室密碼',
};
const SKIPPED_ITSELF = { pattern: /⏭|⚠[^\n]*(跳過|略過)|[1-9]\d* skipped/, reason: '部分內容自行略過，缺教室密碼、私有資料或 macOS 工具' };
const NEEDS_DICTIONARY = { pattern: /找不到讀音表或簡編本詞庫|找不到簡編本詞庫/, reason: '需要家中 Mac 的本機字典' };
const NEEDS_PYTHON_PACKAGE = { pattern: /No module named '?(pytest|lxml|PIL)/, reason: '這台電腦沒有安裝 pytest、lxml 或 Pillow' };

const results = [];

function run(command, commandArgs, cwd) {
  return new Promise((resolve) => {
    // Windows 的 npm 是 npm.cmd，要透過 shell 才能執行；參數都是本檔寫死的，沒有外部輸入。
    const child = spawn(command, commandArgs, { cwd, shell: WINDOWS && command === 'npm' });
    let output = '';
    child.stdout.on('data', (d) => { output += d; });
    child.stderr.on('data', (d) => { output += d; });
    child.on('error', (e) => resolve({ code: 1, output: `${output}${e.message}` }));
    child.on('close', (code) => resolve({ code: code ?? 1, output }));
  });
}

async function check(name, command, commandArgs, { cwd = ROOT, unverifiedWhen = [] } = {}) {
  const { code, output } = await run(command, commandArgs, cwd);
  const failedFor = code !== 0 && unverifiedWhen.find((u) => u.pattern.test(output));
  const skippedFor = code === 0 && SKIPPED_ITSELF.pattern.test(output) && SKIPPED_ITSELF;
  const unverified = failedFor || skippedFor;
  const status = unverified ? '未驗證' : code === 0 ? '通過' : '失敗';
  results.push({ name, status, reason: unverified?.reason, output });
  if (status !== '通過') console.log(`${status}  ${name}${unverified ? `：${unverified.reason}` : ''}`);
  return status !== '失敗';
}

const npm = (script, options) => check(`npm run ${script}`, 'npm', ['run', script], { cwd: APP, ...options });
const node = (name, nodeArgs, options) => check(name, process.execPath, nodeArgs, options);
const python = (name, pythonArgs, options) => check(name, PYTHON, pythonArgs, options);
const listFiles = (dir, pattern) => {
  const files = readdirSync(path.join(ROOT, dir)).filter((f) => pattern.test(f)).sort();
  // 資料夾改名或測試被刪光時要失敗，不能變成「0 支全部通過」。
  if (!files.length) throw new Error(`${dir} 找不到符合 ${pattern} 的測試`);
  return files.map((f) => `${dir}/${f}`);
};

const jobs = [];

if (groups.includes('web')) {
  if (!existsSync(path.join(APP, 'node_modules'))) {
    console.error('尚未安裝套件，請先執行：cd apps/mandarin && npm ci');
    process.exit(2);
  }
  jobs.push(
    async () => { if (await npm('build')) await npm('check-dist'); },
    () => npm('validate'),
    () => npm('check-workflow'),
    () => npm('check-agent-rules'),
    () => python('共用插圖索引', ['apps/mandarin/scripts/validate_shared_illustrations.py'], {
      unverifiedWhen: IN_CI ? [] : [NEEDS_PYTHON_PACKAGE],
    }),
    async () => {
      const { classroomPassword } = await import('../../apps/mandarin/scripts/classroom-password.mjs');
      if (classroomPassword()) await npm('check-evidence');
      else {
        results.push({ name: 'npm run check-evidence', status: '未驗證', reason: NEEDS_PASSWORD.reason, output: '' });
        console.log(`未驗證  npm run check-evidence：${NEEDS_PASSWORD.reason}`);
      }
    },
    ...listFiles('apps/mandarin/scripts', /^test-.*\.mjs$/).map((file) => () =>
      node(file, [path.join(ROOT, file)], { cwd: APP, unverifiedWhen: [NEEDS_PASSWORD] })),
  );
}

if (groups.includes('games')) {
  for (const game of ['Read-Aloud', 'Retro-Arcade', 'Review-Games']) {
    jobs.push(() => node(`Chinese/${game} 測試`, ['--test', ...listFiles(`Chinese/${game}/tests`, /\.test\.cjs$/)]));
  }
  jobs.push(
    () => node('Chinese/Reading-Tool 測試', ['--test', ...listFiles('Chinese/Reading-Tool/tests', /\.test\.js$/)]),
    () => python('Review-Games 題庫檢查', ['Chinese/Review-Games/tools/check_data.py']),
    () => python('Retro-Arcade 題庫與課次同步', ['Chinese/Retro-Arcade/tools/build_data.py', '--check']),
    () => python('Read-Aloud 題庫與課次同步', ['Chinese/Read-Aloud/tools/build_data.py', '--check'], { unverifiedWhen: [NEEDS_DICTIONARY] }),
    () => python('形似字跑酷題庫與課次同步', ['Chinese/Review-Games/tools/build_shape_run.py', '--check'], { unverifiedWhen: [NEEDS_DICTIONARY] }),
  );
}

if (groups.includes('import')) {
  jobs.push(() => python('大補帖匯入工具測試', ['-m', 'pytest', 'tools/dabutie/tests', '-q'], {
    cwd: APP,
    // CI 會自己裝套件，裝不起來就是設定壞了，要算失敗。
    unverifiedWhen: IN_CI ? [] : [NEEDS_PYTHON_PACKAGE],
  }));
}

// 家用電腦同時開太多程序會卡住，上限 4。
const queue = [...jobs];
await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, async () => {
  while (queue.length) await queue.shift()();
}));

const of = (status) => results.filter((r) => r.status === status).sort((a, b) => a.name.localeCompare(b.name));
const failed = of('失敗');
const unverified = of('未驗證');

for (const r of failed) console.log(`\n──── 失敗：${r.name}\n${r.output.trim().split('\n').slice(-40).join('\n')}`);

const summary = [
  `通過 ${of('通過').length}、失敗 ${failed.length}、未驗證 ${unverified.length}（範圍：${groups.join('、')}）`,
  ...failed.map((r) => `- 失敗：${r.name}`),
  ...unverified.map((r) => `- 未驗證：${r.name}（${r.reason}）`),
].join('\n');
console.log(`\n${summary}`);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## 完工驗證\n\n${summary}\n`);

process.exit(failed.length ? 1 : 0);
