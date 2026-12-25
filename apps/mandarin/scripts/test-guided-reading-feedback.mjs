// 回饋列與地圖：狀態不能只靠顏色；沒答對以前地圖不洩漏重點。
import assert from 'node:assert/strict';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const { FeedbackNote } = await import('../src/components/FeedbackNote.js');
const { StoryMap } = await import('../src/components/StoryMap.js');

const titles = ['found', 'retry', 'hint', 'shown'].map((tone) => {
  const note = FeedbackNote({ tone, text: '自編回饋' });
  assert.ok(note.textContent.includes('自編回饋'));
  assert.equal(note.getAttribute('role'), 'status');
  const icon = note.find((n) => n.hasClass('feedback-note__icon'));
  assert.match(icon.innerHTML, /<svg/);
  return `${note.find((n) => n.tagName === 'strong').textContent}|${icon.innerHTML}`;
});
assert.equal(new Set(titles).size, 4, '四種回饋的文字和圖示都要不同');
assert.ok(FeedbackNote({ tone: 'found', title: '放好了', text: '自編' }).textContent.includes('放好了'));

const map = StoryMap([{ id: 'o', label: '開頭', icon: 'sparkle' }, { id: 'A', label: '甲', icon: 'flower', image: '/assets/x/a.webp' }, { id: 'B', label: '乙', icon: 'vase' }]);
const labels = () => map.el.findAll((n) => n.hasClass('story-map__label')).map((n) => n.textContent);
const cells = () => map.el.findAll((n) => n.hasClass('story-map__cell'));
assert.deepEqual(map.el.findAll((n) => n.hasClass('story-map__text')).map((n) => n.textContent), ['？', '？', '？']);
assert.ok(!map.el.find((n) => n.tagName === 'img'), '答對前不放場景圖，圖片會洩漏重點');
map.fill('A', '自編重點', true);
map.fill('A', '自編重點');
assert.equal(map.el.findAll((n) => n.tagName === 'img').length, 1, '答對才出現場景圖，而且只放一張');
assert.ok(cells()[1].hasClass('story-map__cell--filled') && cells()[1].hasClass('story-map__cell--new'));
assert.ok(cells()[1].textContent.includes('自編重點'));
assert.ok(!cells()[2].hasClass('story-map__cell--filled'));
map.current('B');
assert.equal(cells()[2].getAttribute('aria-current'), 'step');
map.timeOrder(true);
assert.deepEqual(labels(), ['甲', '乙', '開頭']);
map.timeOrder(false);
assert.deepEqual(labels(), ['開頭', '甲', '乙']);
console.log('✅ 四小站的回饋列與地圖');
