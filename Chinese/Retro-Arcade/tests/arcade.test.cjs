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

test('十組題庫都在（一下到六下，各兩組）', () => {
  assert.deepEqual(CODES.sort(), ['G1B', 'G1B2', 'G2B', 'G2B2', 'G3B', 'G3B2', 'G4B', 'G4B2', 'G6B', 'G6B2']);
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

test('句型搭橋：三下以上每組至少 4 題；一下、二下沒有成對關聯詞句型，題庫是空的', () => {
  for (const code of CODES) {
    const n = bank(code).pattern.length;
    if (/^G[12]B/.test(code)) assert.equal(n, 0, code);
    else assert.ok(n >= 4, `${code} 只有 ${n} 題`);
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
