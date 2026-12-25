// 寫作教材流程測試共用：打開教材，像學生一樣點按鈕、選卡片、打字。
import assert from 'node:assert/strict';

export function openStudio(build, lesson) {
  const root = build(lesson, lesson.writing_studio, { onExit() {} });
  const visible = (n) => { for (let e = n; e; e = e.parentNode) if (e.hidden) return false; return true; };
  const buttons = () => root.findAll((n) => n.tagName === 'button' && !n.disabled && visible(n));
  const inputs = () => root.findAll((n) => n.hasClass?.('writing-input') && visible(n));
  const click = (label) => {
    const hit = buttons().find((b) => b.textContent.trim() === label);
    assert.ok(hit, `找不到「${label}」：${buttons().map((b) => b.textContent.trim()).filter(Boolean).join('｜')}`);
    hit.dispatch('click');
  };
  const scene = () => root.findAll((n) => n.hasClass?.('change-scene') && visible(n))[0];
  const nth = (cls) => (i = 0) => buttons().filter((b) => b.hasClass(cls))[i].dispatch('click');
  return {
    root, click,
    has: (label) => buttons().some((b) => b.textContent.trim() === label),
    sees: (text) => root.textContent.includes(text),
    option: nth('guided-choice__option'), pick: nth('writing-pick__btn'), check: nth('guided-check'),
    write: (text) => { const el = inputs()[0]; el.value = text; el.dispatch('input'); },
    value: () => inputs()[0].value,
    type: (text) => { inputs()[0].value = text; click('寫好了'); },
    // 只看畫面上的第一個場景；後面那個是列印用的
    stage: () => Number(scene().getAttribute('data-stage')),
    giftShown: () => visible(scene().find((n) => n.hasClass?.('change-scene__gift'))),
  };
}
