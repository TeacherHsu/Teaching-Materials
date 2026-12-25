// 點句作答與選擇題元件。課文用自編句。
import assert from 'node:assert/strict';
import { installFakeReading } from './fake-reading.mjs';

await installFakeReading({ T01: ['小貓看雨，小狗睡覺。', '弟弟唱歌，妹妹跳舞。'] });
const { getReading } = await import('../src/utils/classroomKey.js');
const { sentencesByPara } = await import('../src/utils/guidedReading.js');
const { ClueText } = await import('../src/components/ClueText.js');
const { GuidedChoice } = await import('../src/components/GuidedChoice.js');

// 1. 點句
const byPara = sentencesByPara(getReading('T01'));
assert.deepEqual([...byPara.keys()], [1, 2]);
const groups = [{ para: 1, sentences: [0] }, { para: 1, sentences: [1] }, { para: 2, sentences: [0, 1] }];
const panel = ClueText({ byPara, paras: [1, 2], groups });
const spans = panel.el.findAll((n) => n.hasClass('clue-text__group'));
assert.equal(spans.length, 3);
assert.ok(spans.every((s) => s.getAttribute('role') === 'button' && s.getAttribute('tabindex') === '0'));
const picked = [];
panel.startPick([0, 2], (i) => picked.push(i));
assert.ok(spans[0].hasClass('clue-text__group--candidate') && !spans[1].hasClass('clue-text__group--candidate'));
spans[1].dispatch('click');
assert.deepEqual(picked, [], '不是候選句，點了只會念出來');
spans[2]._listeners.keydown.forEach((fn) => fn({ key: 'Enter', preventDefault() {} }));
assert.deepEqual(picked, [2], '鍵盤也能作答');
panel.miss(0);
spans[0].dispatch('click');
assert.deepEqual(picked, [2], '已經選錯的句子不能再選');
panel.mark([2]);
assert.ok(spans[2].hasClass('clue-text__group--clue'));
panel.focusPara(2);
assert.equal(panel.el.findAll((n) => n.hasClass('clue-text__para--dim')).length, 1);
panel.clearMarks();
assert.equal(panel.el.findAll((n) => n.hasClass('clue-text__para--dim') || n.hasClass('clue-text__group--clue')).length, 0);
panel.showThrough(1);
assert.equal(panel.el.findAll((n) => n.hasClass('clue-text__para') && n.hidden).length, 1);

// 2. 選擇題
function choice(extra = {}) {
  const log = [];
  const el = GuidedChoice({
    stem: '題目', options: ['正', '甲', '乙'], answer: '正', why: { 甲: '甲的說明', 乙: '乙的說明' },
    hints: [{ text: '第一層' }, { text: '第二層', eliminate: true }], praise: '你做了某件事。',
    onResolved: (r) => log.push(r), onNext: () => log.push('next'), ...extra,
  });
  const press = (text) => {
    const b = el.findAll((n) => n.tagName === 'button').find((n) => n.textContent === text);
    assert.ok(b, `找不到「${text}」`);
    b.dispatch('click');
  };
  return { el, press, log, text: () => el.textContent };
}
const a = choice();
a.press('正');
assert.deepEqual(a.log, ['independent']);
assert.ok(a.text().includes('你做了某件事。'));
a.press('繼續');
assert.deepEqual(a.log, ['independent', 'next']);

const b = choice();
b.press('甲');
assert.ok(b.text().includes('甲的說明') && b.text().includes('第一層'));
b.press('乙');
assert.deepEqual(b.log, [], '揭曉後要學生自己點，不能自動跳過');
assert.ok(b.el.find((n) => n.hasClass('guided-choice__option--show')));
b.press('正');
assert.deepEqual(b.log, ['revealed']);

const c = choice();
c.press('看提示');
c.press('看提示');
assert.equal(c.el.findAll((n) => n.hasClass('guided-choice__option--out')).length, 1);
c.press('正');
assert.deepEqual(c.log, ['hinted']);
assert.ok(c.text().includes('你看了提示，再想一次'));
console.log('✅ 四小站的點句作答與選擇題');
