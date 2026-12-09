// 年級頁：同年級有上、下學期兩個冊別時依冊別分段、不混課；只有一個冊別時結構不變。
import assert from 'node:assert/strict';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const { GradePage } = await import('../src/pages/GradePage.js');

const lessonsOf = (code, publisher, n) => Array.from({ length: n }, (_, i) => ({
  lesson_id: `${code}${String(i + 1).padStart(2, '0')}`,
  lesson_no: i + 1,
  title: `${code}-題${i + 1}`,
  data: `data/${code}/lesson${String(i + 1).padStart(2, '0')}.json`,
}));
const volume = (code, term, publisher, n) => ({
  code, publisher, term, label: `115 學年${term}學期`,
  units: [{ no: 1, title: `${term}國語課程`, lessons: lessonsOf(code, publisher, n) }],
});

const walk = (node, fn) => {
  fn(node);
  for (const c of node.children || []) if (c.tagName) walk(c, fn);
};
const hasClass = (node, name) => String(node.className || '').split(/\s+/).includes(name);
const find = (root, pred) => { const out = []; walk(root, (n) => { if (pred(n)) out.push(n); }); return out; };
const lessonHrefs = (root) => find(root, (n) => hasClass(n, 'nav-card--lesson')).map((n) => n.getAttribute('href'));

// 1) 雙冊別（一年級，下學期故意排在前面測順序）：分兩段、各有標題、不混課
{
  const index = { grades: [{ grade: 1, label: '翰林一上', volumes: [volume('115BG1H', '下', '翰林', 3), volume('115AG1H', '上', '翰林', 2)] }] };
  const page = GradePage(index, 1);
  const sections = find(page, (n) => hasClass(n, 'course-volume'));
  assert.equal(sections.length, 2, '兩個冊別要分成兩段');
  const titles = sections.map((s) => find(s, (n) => hasClass(n, 'course-volume__title'))[0].textContent);
  assert.deepEqual(titles, ['翰林一上', '翰林一下'], '標題為出版社＋年級＋學期，上學期在前');
  assert.deepEqual(lessonHrefs(sections[0]), ['#/lesson/115AG1H01', '#/lesson/115AG1H02']);
  assert.deepEqual(lessonHrefs(sections[1]), ['#/lesson/115BG1H01', '#/lesson/115BG1H02', '#/lesson/115BG1H03']);
  assert.equal(lessonHrefs(page).length, 5, '所有課次都在，且只出現一次');
}

// 2) 雙冊別（三年級）：每段各自有 1-6／7-12 分組，L07 不跟另一冊混
{
  const index = { grades: [{ grade: 3, label: '翰林三上', volumes: [volume('115AG3H', '上', '翰林', 12), volume('115BG3H', '下', '翰林', 8)] }] };
  const page = GradePage(index, 3);
  const sections = find(page, (n) => hasClass(n, 'course-volume'));
  assert.equal(sections.length, 2);
  for (const [i, code] of ['115AG3H', '115BG3H'].entries()) {
    const groups = find(sections[i], (n) => hasClass(n, 'course-group'));
    assert.equal(groups.length, 2, `${code} 各自分 1-6、7-12 兩組`);
    for (const href of lessonHrefs(sections[i])) assert.ok(href.startsWith(`#/lesson/${code}`), `${code} 段內不得出現別冊的課：${href}`);
  }
}

// 3) 單冊別：不出現分段標題，結構與原本相同
{
  const index = { grades: [{ grade: 3, label: '翰林三上', volumes: [volume('115AG3H', '上', '翰林', 12)] }] };
  const page = GradePage(index, 3);
  assert.equal(find(page, (n) => hasClass(n, 'course-volume')).length, 0, '單冊別不加分段');
  const groups = find(page, (n) => hasClass(n, 'course-group'));
  assert.equal(groups.length, 2);
  assert.equal(lessonHrefs(page).length, 12);
  const one = { grades: [{ grade: 1, label: '翰林一上', volumes: [volume('115AG1H', '上', '翰林', 7)] }] };
  const p1 = GradePage(one, 1);
  assert.equal(find(p1, (n) => hasClass(n, 'course-volume') || hasClass(n, 'course-group')).length, 0, '一年級單冊別不分組不分段');
  assert.equal(lessonHrefs(p1).length, 7);
}

console.log('test-grade-page-volumes: ok');

// 版權頁學期文字依 course-index 實際冊別組字
{
  const { creditsTermText } = await import('../src/pages/InfoPages.js');
  const only = { grades: [{ grade: 1, volumes: [{ term: '上' }] }, { grade: 2, volumes: [{ term: '上' }] }] };
  const both = { grades: [{ grade: 1, volumes: [{ term: '下' }, { term: '上' }] }] };
  assert.equal(creditsTermText(only), '上學期');
  assert.equal(creditsTermText(both), '上、下學期');
  assert.equal(creditsTermText(null), '上學期');
  console.log('credits term text: ok');
}
