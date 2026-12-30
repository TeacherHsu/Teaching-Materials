// 課程索引裡登記的每一筆綜合複習，都必須在年級頁看得到，標題寫實際的課次範圍。
// 六下只有 9 課，複習範圍是 7～9；年級頁曾只認 7～12，五款遊戲做好了卻沒顯示（2026-12-30）。
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const { GradePage } = await import('../src/pages/GradePage.js');
const index = JSON.parse(readFileSync(new URL('../public/data/course-index.json', import.meta.url), 'utf8'));

const walk = (node, fn) => {
  fn(node);
  for (const c of node.children || []) if (c.tagName) walk(c, fn);
};
const hasClass = (node, name) => String(node.className || '').split(/\s+/).includes(name);
const find = (root, name) => { const out = []; walk(root, (n) => { if (hasClass(n, name)) out.push(n); }); return out; };

// 畫面上的複習項目：「範圍標題｜網址」
const shown = (root) => find(root, 'course-review').flatMap((section) => {
  const heading = find(section, 'course-review__title')[0].textContent;
  return find(section, 'nav-card--review').map((a) => `${heading}｜${a.getAttribute('href')}`);
}).sort();
const expected = (volumes) => volumes.flatMap((v) => (v.reviews || [])
  .flatMap((r) => r.items.map((item) => `第 ${r.from}～${r.to} 課綜合複習｜${item.url}`))).sort();

let count = 0;
for (const grade of index.grades) {
  assert.deepEqual(shown(GradePage(index, grade.grade)), expected(grade.volumes), `${grade.label}：整個年級頁的綜合複習與索引不符`);
  for (const volume of grade.volumes) {
    const page = GradePage(index, grade.grade, volume.code);
    const want = expected([volume]);
    assert.deepEqual(shown(page), want, `${volume.code}：索引有登記的綜合複習沒有全部顯示`);
    count += want.length;
    // 有分組的年級：複習要放在含該範圍最後一課的那一組裡
    for (const group of find(page, 'course-group')) {
      const hrefs = find(group, 'nav-card--lesson').map((a) => a.getAttribute('href'));
      for (const review of find(group, 'course-review')) {
        const last = find(review, 'course-review__title')[0].textContent.match(/～(\d+) 課/)[1].padStart(2, '0');
        assert.ok(hrefs.includes(`#/lesson/${volume.code}${last}`), `${volume.code}：綜合複習放錯組（最後一課 ${last}）`);
      }
    }
  }
}
assert.ok(count > 0, '索引裡應該有綜合複習');
console.log(`test-grade-page-reviews: ok（${count} 個入口）`);
