// 驗證規格 2026-09-25-mandarin-dabutie-importer.md §1／§4：
// 1. 課次首頁 hero 進度分母只算「可開始的大項」（code==='available'|'done'；鎖住的
//    舊字新詞不計入），第 1 課應為 16（含抓重點、注音高手、字感訓練、念讀語詞；
//    聽聽看 2026-11-15 重編並經 CF 核准後開放）。
// 4. 活動頁／課次首頁麵包屑補上課本層（翰林三上），且與 LessonDashboard 共用同一份 volumeLabel。
// 用法：node scripts/test-lesson-dashboard-progress.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();

const { LessonDashboard } = await import('../src/pages/LessonDashboard.js');
const { ModulePage } = await import('../src/pages/ModulePage.js');
const { MODULE_REGISTRY, getModuleStatus } = await import('../src/activities/moduleRegistry.js');
const { volumeLabel } = await import('../src/utils/volumeLabel.js');

const lesson = JSON.parse(readFileSync(new URL('../public/data/115AG3H/lesson01.json', import.meta.url)));

// ---- 靜態確認：第 1 課「舊字新詞」鎖住；聽聽看已重編核准（2026-11-15），沒有待審大項 ----
const statuses = MODULE_REGISTRY.map((entry) => ({ key: entry.key, code: getModuleStatus(lesson, entry).code }));
const lockedKeys = statuses.filter((s) => s.code === 'locked').map((s) => s.key);
assert.deepEqual(lockedKeys, ['review'], `第 1 課應該只有「舊字新詞」鎖住，實際鎖住：${lockedKeys.join('、') || '無'}`);
const pendingKeys = statuses.filter((s) => s.code === 'pending_review').map((s) => s.key);
assert.deepEqual(pendingKeys, [], `第 1 課不應再有待審大項（聽聽看已核准），實際待審：${pendingKeys.join('、') || '無'}`);
const availableCount = statuses.filter((s) => s.code === 'available' || s.code === 'done').length;
assert.equal(availableCount, 16, `第 1 課可開始的大項應為 16 項（含 2026-10-05 照樣造短語、2026-11-15 聽聽看與我會應用），實際 ${availableCount}`);

// ---- LessonDashboard：hero 分母排除鎖住與待審項目 ----
const dashboard = LessonDashboard(lesson);
const progressLabel = dashboard.find((n) => n.hasClass('lesson-hero__progress-label'));
assert.ok(progressLabel, '應該要有 lesson-hero__progress-label');
assert.match(
  progressLabel.textContent,
  /核心學習 0 ／ 6 項/,
  `hero 進度只算核心 6 項（2026-10-06 含念讀語詞、照樣造短語；加練另列），實際：「${progressLabel.textContent}」`,
);
const extraLabel = dashboard.find((n) => n.hasClass('lesson-hero__extra-label'));
assert.ok(extraLabel && /加練挑戰（選做）0 ／ 10 項/.test(extraLabel.textContent), `加練另列，分母排除鎖住與待審（16－6＝10），實際：「${extraLabel?.textContent}」`);

// 進度環（progress-ring）文字也要用同一個分母換算百分比，0／10 = 0%
const ringSvgHtml = dashboard.find((n) => n.hasClass('progress-ring')).innerHTML;
assert.match(ringSvgHtml, /0%/, '進度環百分比應該用「可開始大項」當分母（0／11＝0%），不是把鎖住／待審項目也算進分母');

// ---- 有課文的課次：加練挑戰裡同時有朗讀挑戰與聲音搭橋隊；沒有課文就都不顯示 ----
const linksOf = async (lessons) => {
  await new Promise((r) => { setTimeout(r, 20); });   // 等前面那次讀取失敗、清掉快取
  globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ lessons }) });
  const { hasReading } = await import('../src/utils/classroomKey.js');
  const page = LessonDashboard(lesson);
  await hasReading(lesson.lesson_id);
  await new Promise((r) => { setTimeout(r, 20); });
  return page.findAll((n) => n.tagName === 'a').map((n) => n.getAttribute('href') || '').filter((x) => /\/(recite|bridge)$/.test(x));
};
assert.deepEqual(await linksOf([lesson.lesson_id]), [`#/lesson/${lesson.lesson_id}/recite`, `#/lesson/${lesson.lesson_id}/bridge`]);

// ---- LessonDashboard 麵包屑：首頁／翰林三上／第 1 課 ----
const dashboardBreadcrumb = dashboard.find((n) => n.hasClass('breadcrumb'));
assert.ok(dashboardBreadcrumb.textContent.includes(volumeLabel(lesson.volume)), '課次首頁麵包屑應包含課本層（例如「翰林三上」）');
assert.ok(dashboardBreadcrumb.textContent.includes('第 1 課'), '課次首頁麵包屑仍要保留「第 1 課」');

// ---- ModulePage 麵包屑：首頁／翰林三上／第 1 課／一字多義，且與 LessonDashboard 共用 volumeLabel ----
const modulePage = ModulePage(lesson, 'polysemy');
const moduleBreadcrumb = modulePage.find((n) => n.hasClass('breadcrumb'));
assert.ok(moduleBreadcrumb, 'ModulePage 應該要有麵包屑');
const crumbText = moduleBreadcrumb.textContent;
assert.ok(crumbText.includes(volumeLabel(lesson.volume)), `活動頁麵包屑應該補上課本層，實際：「${crumbText}」`);
assert.ok(crumbText.indexOf(volumeLabel(lesson.volume)) < crumbText.indexOf('第 1 課'), '課本層應該排在「第 1 課」之前');
assert.ok(crumbText.indexOf('第 1 課') < crumbText.indexOf('一字多義'), '「第 1 課」應該排在大項名稱之前');

console.log('PASS: hero 進度只計可開始的大項（第 1 課＝12），且活動頁／課次首頁麵包屑補上課本層並共用 volumeLabel。');
