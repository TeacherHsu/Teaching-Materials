// 設計概念來源標註不可漏（CF 2026-12-27）：
//   1. 每一份形似字跑酷都標示米克師。
//   2. 課文樂園首頁、各冊頁、各課首頁的頁尾標示胡志翔老師。
//   3. 「版權與資料來源」頁兩位都有。
// 只讀檔案，不需要本機字典，所以 PR 檢查也會跑。
// 用法：node scripts/test-design-credits.mjs
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { installFakeDom } from './fake-dom.mjs';

const MIKE = 'https://spedmix.com/';
const HU = 'https://xiulin-mandarin-2026.web.app/';
const src = (file) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8');

const chinese = new URL('../../../Chinese/', import.meta.url);
const runs = readdirSync(chinese).filter((d) => d.startsWith('Shape-Run-') && existsSync(new URL(`${d}/index.html`, chinese)));
assert.ok(runs.length > 0, '找不到任何形似字跑酷頁');
for (const dir of runs) {
  const html = readFileSync(new URL(`${dir}/index.html`, chinese), 'utf8');
  const credit = html.match(/<p class="credit">.*?<\/p>/s)?.[0] || '';
  assert.ok(credit.includes('米克師') && credit.includes(`href="${MIKE}"`),
    `${dir} 缺少米克師的設計來源標註：請改母版 Shape-Run-G6A，再跑 build_shape_run.py`);
}

installFakeDom();
const { SiteFooter } = await import('../src/components/SiteFooter.js');
const creditLinks = (footer) => footer.findAll((n) => n.tagName === 'a' && n.getAttribute('href') === HU);
assert.equal(creditLinks(SiteFooter({ designCredit: true })).length, 1, '頁尾缺少胡志翔老師的設計來源連結');
assert.equal(creditLinks(SiteFooter()).length, 0, '關卡頁不顯示設計來源');

const mounts = src('main.js').split('\n').filter((l) => /\bmount\((HomePage|GradePage|LessonDashboard)\(/.test(l));
for (const page of ['HomePage', 'GradePage', 'LessonDashboard']) {
  assert.ok(mounts.some((l) => l.includes(`${page}(`)), `main.js 找不到 ${page} 的掛載`);
}
for (const line of mounts) {
  assert.ok(line.includes('designCredit: true'), `這個頁面沒有開啟設計來源標註：${line.trim()}`);
}

const info = src('pages/InfoPages.js');
for (const url of [MIKE, HU]) assert.ok(info.includes(url), `「版權與資料來源」頁缺少 ${url}`);

console.log(`test-design-credits: 全部通過（跑酷 ${runs.length} 頁）`);
