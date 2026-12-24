async function runP1Fixture() {
/* cdp.mjs 的操作腳本。只在 QA 頁注入固定 RNG／時間，不由正式 HTML 引用。
   網址可帶 qaLevel=support|standard|challenge、qaMode=solo|duel|duel-face、qaSlide=3|99。
   截圖局直接設定 view 狀態，不修改出題資料、遊戲分數或學習紀錄。 */
const wait = ms => new Promise(r => setTimeout(r, ms));
const params = new URLSearchParams(location.search);
let seed = 271828;
Math.random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
Date.now = () => 1792108800000;
const views = [];
let roomView;
if (window.Detective3D) {
  const mount = Detective3D.mount;
  Detective3D.mount = (host, opts) => { roomView = mount(host, opts); return roomView; };
}
if (window.RG3D) {
  const mount = RG3D.mount;
  RG3D.mount = opts => { const v = mount({ ...opts, quality: params.get('qaQuality') === 'high' ? 'high' : 'standard' }); if (v) views.push(v); return v; };
}
const choose = (label, value) => {
  const el = document.querySelector(`select[aria-label="${label}"]`) || [...document.querySelectorAll("label")].find(l => l.querySelector("strong")?.textContent === label)?.querySelector("select");
  if (el) { el.value = value; el.dispatchEvent(new Event('change', { bubbles: true })); }
};
const clickText = text => {
  const b = [...document.querySelectorAll('button')].find(b => b.textContent.includes(text));
  if (!b) throw Error('找不到操作：' + text); b.click();
};
choose('支持程度', params.get('qaLevel') || 'standard');
choose('作答時間', '0');
choose('隊伍數', '4'); choose('玩家數', '4'); choose('蛇的規則', params.get('qaSlide') || '3');
if (location.pathname.includes('dobble')) choose('模式', params.get('qaMode') || 'solo');
if (location.pathname.includes('bingo')) { choose('模式', '4'); choose('分隊玩法', 'versus'); }
clickText('開始遊戲'); await wait(6000);
const v = views[0];
if (v && ['snakes', 'monopoly'].includes(v.kind)) {
  const cell = v.kind === 'snakes' ? 13 : 1;
  for (let i = 0; i < 4; i++) await v.moveToken(i, cell, { instant: true });
  if (v.kind === 'monopoly') v.setOwner(cell, 0);
  v.stepMark(0, cell, 3); v.draw(); await wait(1000);
}
if (location.pathname.includes('dobble')) {
  const discs = [...document.querySelectorAll('.disc')];
  const shared = [...discs[0].querySelectorAll('.sym')].find(b => [...discs[1].querySelectorAll('.sym')].some(c => c.textContent === b.textContent));
  shared?.click(); await wait(300);
}
const results = [];
for (const view of views.filter(v => !v.disposed)) {
  if (params.has('qaDice') && ['snakes', 'monopoly'].includes(view.kind)) {
    for (const n of [1, 1, 6, 6, 2, 3, 4, 5]) await view.rollDice(n);
    results.push({ die: view.dieValue, rotation: view.dice?.rotation.toArray() });
  }
  if (view.kind === 'bingo') {
    const size = Math.sqrt(view.buttons.length);
    const lines = [Array.from({length:size}, (_, i) => i), Array.from({length:size}, (_, i) => i * size), Array.from({length:size}, (_, i) => i * (size + 1)), Array.from({length:size}, (_, i) => (i + 1) * (size - 1))];
    lines.flat().forEach(i => view.markCell(i, false)); view.setLines(lines);
    results.push({ badges: view.host.querySelectorAll('.rg3d-line-badge').length, lines: view.lineState });
  }
  if (view.kind === 'dobble' && view.active) {
    const discs = [...view.host.querySelectorAll('.disc')];
    const word = [...discs[0].querySelectorAll('.sym')].find(n => [...discs[1].querySelectorAll('.sym')].some(b => b.textContent === n.textContent))?.textContent;
    if (word) {
      view.markMatch(word); await wait(60); const before = {...view.renderer.info.memory};
      for (let i = 0; i < 20; i++) { view.markMatch(word); await wait(20); }
      const after = {...view.renderer.info.memory};
      if (after.textures > before.textures || after.geometries > before.geometries) throw Error('Repeated matching grew GPU resources');
      results.push({ word, before, after });
    }
  }
}
await wait(300);
window.RG_P1_QA = { views, results };
return { results, fixture: location.pathname, rng: seed, tokens: v ? [...v.tokens] : [], owners: v ? [...v.owners] : [], snakes: v?.snakes, labels: [...document.querySelectorAll('.rg3d-cell-label')].map(el => ({ text: el.textContent, rect: el.getBoundingClientRect().toJSON() })), words: [...document.querySelectorAll('.bword, .sym')].map(el => el.textContent) };

}
return runP1Fixture();
