// 復古街機複習遊戲：純邏輯、題庫閘門、頁面底線。不啟動瀏覽器（實機與 iPad 仍要另外試玩）。
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../arcade-core.js');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const bank = (code) => {
  const ctx = { window: {} };
  vm.runInNewContext(read(`data/${code}.js`), ctx);
  return ctx.window.ARCADE_BANK;
};
const CODES = fs.readdirSync(path.join(ROOT, 'data')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
const seeded = (seed = 1) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

test('十九組題庫都在（115 上學期 9 組、下學期 10 組）', () => {
  assert.deepEqual(CODES.sort(), ['G1A', 'G1B', 'G1B2', 'G2A', 'G2A2', 'G2B', 'G2B2', 'G3A', 'G3A2', 'G3B', 'G3B2',
    'G4A', 'G4A2', 'G4B', 'G4B2', 'G6A', 'G6A2', 'G6B', 'G6B2']);
});

test('選項數跟著支持程度 2／3／4，正解一定在裡面、不重複', () => {
  for (const [lv, n] of [['support', 2], ['standard', 3], ['challenge', 4]]) {
    assert.equal(C.LEVELS[lv].options, n);
    for (let i = 0; i < 50; i++) {
      const o = C.pickOptions('甲', ['乙', '丙', '丁', '戊', '甲', '乙'], n, seeded(i + 1));
      assert.equal(o.length, n);
      assert.ok(o.includes('甲'));
      assert.equal(new Set(o).size, n);
    }
  }
});

test('敲冰找錯字：每一題都找得到唯一的錯字，候選字有正解和剛敲掉的錯字', () => {
  for (const code of CODES) {
    for (const item of bank(code).shape) {
      for (const n of [2, 3, 4]) {
        const r = C.iceRound(item, n, seeded(item.word.length + n));
        assert.equal(r.chars.length, item.word.length, item.word);
        assert.notEqual(r.idx, -1, item.word);
        assert.equal(r.chars.filter((c, i) => c !== item.word[i]).length, 1, `${code} ${r.wrong}`);
        assert.ok(r.candidates.includes(r.answerChar) && r.candidates.includes(r.wrong[r.idx]), item.word);
        assert.ok(r.candidates.length >= 2 && r.candidates.length <= n, item.word);
        assert.equal(new Set(r.candidates).size, r.candidates.length, item.word);
      }
    }
  }
});

test('敲冰找錯字：每組每一課都有題目，注音字數和語詞一致（有注音時）', () => {
  for (const code of CODES) {
    const b = bank(code);
    for (const l of b.lessons) assert.ok(b.shape.some((q) => q.lesson === l.no), `${code} 第${l.no}課`);
    for (const q of b.shape) if (q.zhuyin) assert.equal(C.syllables(q.zhuyin, q.word.length).length, q.word.length, q.word);
  }
});

test('句型搭橋：挖空後補回關聯詞等於原句；干擾項不含正解、不和正解共用關聯詞；提示不洩漏答案', () => {
  for (const code of CODES) {
    for (const q of bank(code).pattern) {
      let k = 0;
      assert.equal(q.segs.map((s) => (s == null ? q.pieces[k++] : s)).join(''), q.sentence);
      assert.equal(k, q.pieces.length);
      assert.ok(q.pieces.length >= 2, `只出成對的關聯詞：${q.sentence}`);
      assert.ok(!q.options.includes(q.answer));
      assert.ok(q.options.length >= 2, q.sentence);
      for (const o of q.options) {
        const ps = o.split('……').filter(Boolean);
        assert.equal(ps.length, q.pieces.length, o);
        assert.ok(!ps.some((p) => q.pieces.includes(p)), `${q.sentence}：${o}`);
      }
      for (const p of q.pieces) if (p.length > 1) assert.ok(!q.hint.includes(p), `${q.sentence} 提示洩漏 ${p}`);
      assert.ok(q.hint.length > 0);
    }
  }
});

test('句型搭橋：每組不是 0 題（不開）就是至少 4 題；一年級沒有成對關聯詞句型；三年級以上每組都開', () => {
  for (const code of CODES) {
    const n = bank(code).pattern.length;
    assert.ok(n === 0 || n >= 4, `${code} 只有 ${n} 題`);
    if (/^G1/.test(code)) assert.equal(n, 0, code);
    if (/^G[346]/.test(code)) assert.ok(n >= 4, `${code} 只有 ${n} 題`);
  }
});
test('句型搭橋：兩個空格不會黏在一起；「的、在、是」這類短語用字不當關聯詞', () => {
  for (const code of CODES) for (const q of bank(code).pattern) {
    q.segs.forEach((s, i) => { if (s == null) assert.notEqual(q.segs[i + 1], null, `${code} ${q.sentence}`); });
    for (const p of q.pieces) assert.ok(!['的', '在', '是', '不', '了', '有', '讓'].includes(p), `${code} ${q.sentence}`);
  }
});
test('年級頁入口：每組都有敲冰找錯字；句型搭橋只登記在有題目的組；偵探密室已移除', () => {
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, '../../apps/mandarin/public/data/course-index.json'), 'utf8'));
  const urls = index.grades.flatMap((g) => g.volumes.flatMap((v) => (v.reviews || []).flatMap((r) => r.items.map((i) => i.url))));
  assert.ok(!urls.some((u) => /detective/.test(u)));
  for (const code of CODES) {
    assert.ok(urls.includes(`../Chinese/Retro-Arcade/ice.html?g=${code}`), code);
    assert.equal(urls.includes(`../Chinese/Retro-Arcade/bridge.html?g=${code}`), bank(code).pattern.length > 0, code);
  }
});

test('作答：第一次錯給提示，第二次錯揭曉；剩一個選項時直接揭曉', () => {
  const a = C.attempt();
  assert.equal(a.result(), 'independent');
  assert.equal(a.miss(3), 'hint');
  assert.equal(a.result(), 'helped');
  assert.equal(a.miss(2), 'reveal');
  assert.equal(a.result(), 'learned');
  const b = C.attempt();
  assert.equal(b.miss(1), 'reveal');
  assert.equal(C.combine('independent', 'helped'), 'helped');
  assert.equal(C.combine('helped', 'learned'), 'learned');
  assert.equal(C.combine('independent', 'independent'), 'independent');
});

test('牌堆：沒有自己答對的題，隔 3 題再出一次，而且只再出一次', () => {
  const items = Array.from({ length: 8 }, (_, i) => ({ id: i }));
  const deck = C.makeDeck(items, seeded(7));
  const first = deck.draw();
  deck.report(first, 'helped');
  const seq = [deck.draw(), deck.draw(), deck.draw()];
  assert.ok(!seq.includes(first));
  assert.equal(deck.draw(), first);
  deck.report(first, 'learned');
  const later = Array.from({ length: 3 }, () => deck.draw()); // 第一輪剩下的牌
  assert.ok(!later.includes(first));
  assert.equal(C.goal(37), 10);
  assert.equal(C.goal(6), 6);
});

for (const page of ['ice', 'bridge']) {
  const html = read(`${page}.html`);
  test(`${page}：不載入外部資源、不計時、尊重減少動態`, () => {
    const all = html + read(`${page}.js`) + read('arcade-ui.js') + read('arcade.css');
    assert.doesNotMatch(all, /(src|href)=["']https?:/);
    assert.doesNotMatch(all, /@import|fonts\.googleapis|cdn/i);
    assert.doesNotMatch(read(`${page}.js`), /setInterval|倒數|秒內/);
    assert.match(read('arcade.css'), /@media \(prefers-reduced-motion: reduce\)[\s\S]*animation-duration: 0ms/);
    assert.match(read('arcade.css'), /body\.calm \*[^{]*\{[^}]*animation-duration: 0ms !important/);
  });
  test(`${page}：js／css 的 ?v= 版本號一致`, () => {
    const vs = [...html.matchAll(/\?v=(\w+)/g)].map((m) => m[1]);
    assert.ok(vs.length >= 4);
    assert.equal(new Set(vs).size, 1);
  });
  test(`${page}：程式語法正確`, () => {
    assert.doesNotThrow(() => new vm.Script(read(`${page}.js`)));
  });
}

test('朗讀只用台灣國語語音，找不到就不念', () => {
  const ui = read('arcade-ui.js');
  assert.match(ui, /if \(!voice \|\| !text\) return;/);
  assert.match(ui, /u\.lang = 'zh-TW'/);
});

test('觸控目標：按鈕與冰塊、橋板最小 56px 以上', () => {
  assert.match(read('arcade.css'), /\.px-btn \{ min-height: 56px; min-width: 56px;/);
  assert.match(read('ice.html'), /\.ice \{[^}]*width: 88px; min-height: 104px/);
  assert.match(read('ice.html'), /\.cand \{ width: 96px; height: 96px;/);
  assert.match(read('bridge.html'), /\.stone \{ min-height: 72px;/);
});

// 2026-12-23 CF 回饋：語音口語化、不重複；答錯要有對應畫面（敲冰被冰塊砸到、過橋掛在懸崖邊）
const phraseLists = (file) => {
  const src = read(file);
  const block = src.slice(src.indexOf('const L = {'), src.indexOf('};', src.indexOf('const L = {')));
  return [...block.matchAll(/^\s+(\w+): \[(.*)\],?$/gm)].map((m) => [m[1], [...m[2].matchAll(/'([^']+)'/g)].map((x) => x[1])]);
};
for (const file of ['ice.js', 'bridge.js']) {
  test(`${file}：台詞每種情況至少兩句可以輪流（說明只有一句、只在第一題念）`, () => {
    const lists = phraseLists(file);
    assert.ok(lists.length >= 6);
    for (const [key, ls] of lists) {
      if (key === 'intro') { assert.equal(ls.length, 1); continue; }
      assert.ok(ls.length >= 2, `${file} ${key} 只有 ${ls.length} 句`);
      assert.equal(new Set(ls).size, ls.length, `${file} ${key} 有重複的句子`);
    }
    for (const key of ['prompt', 'good']) assert.ok(lists.find(([k]) => k === key)[1].length >= 4, `${file} ${key} 要至少 4 句`);
    assert.match(read(file), /firstAsk \? /);
  });
}
test('台詞抽籤：一輪內每句都會出現一次，不連續重複', () => {
  const ctx = { window: { ArcadeCore: C, matchMedia: () => ({ matches: false }), addEventListener() {} }, document: { body: { classList: { contains: () => false } } }, setTimeout, Math, Map, Promise, Object };
  ctx.window.window = ctx.window;
  vm.runInNewContext(read('arcade-ui.js').replace("if ('speechSynthesis' in window)", 'if (false)'), ctx);
  const U = ctx.window.ArcadeUI;
  const list = ['甲{w}', '乙{w}', '丙{w}', '丁{w}'];
  let prev = null;
  for (let round = 0; round < 20; round++) {
    const seen = new Set();
    for (let k = 0; k < list.length; k++) {
      const s = U.line(list, { w: '！' });
      assert.ok(s.endsWith('！'));
      assert.notEqual(s, prev);
      prev = s; seen.add(s);
    }
    assert.equal(seen.size, list.length);
  }
});
test('答錯的畫面：敲冰被冰塊砸到（暈眩姿勢），搭橋掛在懸崖邊再爬回來；像素圖每列都是 16 格', () => {
  const ui = read('arcade-ui.js');
  for (const name of ['climberHurt', 'climberCheer', 'walkerHang', 'walkerCheer']) {
    const block = ui.slice(ui.indexOf(`${name}: [`), ui.indexOf('],', ui.indexOf(`${name}: [`)));
    const rows = [...block.matchAll(/'([^']*)'/g)].map((m) => m[1]);
    assert.equal(rows.length, 16, name);
    assert.ok(rows.every((r) => r.length === 16), name);
  }
  const ice = read('ice.js'), bridge = read('bridge.js');
  assert.match(ice, /async function bonk\(\)[\s\S]*climberHurt[\s\S]*U\.hold\(/);
  assert.equal((ice.match(/await bonk\(\)/g) || []).length, 2, '找錯字、選正字答錯都會被砸到');
  assert.match(bridge, /async function teeter\(\)[\s\S]*walkerHang[\s\S]*U\.hold\(/);
  assert.match(bridge, /renderSentence\(q, pieces, 'try'\);[\s\S]*await teeter\(\);/);
  // 減少動態時也停在受傷／掛著的姿勢：hold 不跟 calm 歸零
  assert.match(ui, /const hold = \(ms\) => new Promise\(\(r\) => setTimeout\(r, ms\)\);/);
});
test('答對獎勵：彩紙只噴一次、關掉動畫就不噴；連續答對 3、5、8 題有特別的誇獎與音效', () => {
  const ui = read('arcade-ui.js'), css = read('arcade.css');
  assert.match(ui, /function burst\(el, big = false\) \{\s*if \(calm\(\) \|\| !el\) return;/);
  assert.match(css, /animation: bit [^;]* 1 forwards/);
  assert.match(ui, /const STREAK = \{ 3: [^}]+5: [^}]+8: /);
  for (const f of ['ice.js', 'bridge.js']) assert.match(read(f), /U\.sfx\.streak\(streak\)/);
});
