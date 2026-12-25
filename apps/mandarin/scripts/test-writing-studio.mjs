// 寫出改變：鷹架撤除、組句、存檔與資料規則。
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const u = await import('../src/utils/writingStudio.js');
const { setStudentCode } = await import('../src/utils/deviceSettings.js');

// ── 鷹架：一句一句撤；開了兩格以上點子就先停在同一層 ──
assert.deepEqual(['support', 'standard', 'challenge'].map(u.startMode), [0, 0, 1]);
assert.equal(u.nextMode(0, 0, 'support'), 1);
assert.equal(u.nextMode(1, 0, 'support'), 1, '支持層最後停在句框，不要求整句自己寫');
assert.equal(u.nextMode(1, 0, 'standard'), 2);
assert.equal(u.nextMode(1, 1, 'standard'), 2, '只打開一格點子，仍可以往上一層');
assert.equal(u.nextMode(1, 2, 'standard'), 1, '打開兩格點子，下一句給一樣多的幫忙');
assert.equal(u.nextMode(2, 3, 'challenge'), 2);
assert.equal(u.startMode('不存在的層級'), u.startMode('standard'));

// ── 組句：學生把句框的字也打進去，不會重複；標點自動補 ──
assert.equal(u.buildSentence({ see: '書很亂', feel: '和花不搭', act: '把書排好' }), '我看到書很亂，覺得和花不搭，於是把書排好。');
assert.equal(u.buildSentence({ see: '我看到書很亂，', feel: '我覺得很可惜。', act: '因此我把書排好！', link: '因此' }), '我看到書很亂，覺得很可惜，因此把書排好。');
assert.equal(u.buildSentence({ see: '書很亂.', feel: '很可惜!', act: '我們一起把書排好' }), '我看到書很亂，覺得很可惜，於是我們一起把書排好。', '「我們」不可以被刪成「們」；半形標點要拿掉');
for (const [lead, typed, want] of [
  ['圖書角本來', '本來很亂', '很亂'], ['圖書角本來', '圖書角本來很亂', '很亂'], ['圖書角本來', '很亂', '很亂'],
  ['現在，圖書角', '現在，圖書角很乾淨', '很乾淨'], ['現在，圖書角', '現在很乾淨', '很乾淨'], ['現在，圖書角', '圖書角很乾淨！', '很乾淨！'],
  ['我覺得', '覺得很開心。', '很開心'], ['我覺得', '我覺得很開心', '很開心'], ['我覺得', '我們都很開心', '我們都很開心'],
]) assert.equal(u.stripLead(lead, typed), want, `${lead}＋${typed}`);
assert.equal(u.endSentence('我把書排好'), '我把書排好。');
assert.equal(u.endSentence('好乾淨!'), '好乾淨！');
assert.equal(u.endSentence('我把書排好，'), '我把書排好。');
assert.equal(u.endSentence('好乾淨！'), '好乾淨！');
assert.equal(u.endSentence('   '), '');
assert.deepEqual(u.missingParts('我看到地上有紙'), ['feel', 'act']);
assert.deepEqual(u.missingParts('我發現地上有紙，覺得很亂，就把它撿起來。'), []);
assert.equal(u.withOrder('接著', '我把窗戶擦乾淨。'), '接著，我把窗戶擦乾淨。');
assert.equal(u.withOrder('接著', '然後我把窗戶擦乾淨。'), '然後我把窗戶擦乾淨。', '學生自己寫了順序詞就不再疊');
assert.deepEqual(u.repeatedOpening(['我看到甲。', '我發現乙。']), [], '只有一句不提醒');
assert.deepEqual(u.repeatedOpening(['我看到甲。', '我發現乙。', '我看到丙。']), [0, 2]);
assert.equal(u.changeOpening('我看到書很亂。', '我發現'), '我發現書很亂。');

// ── 存檔：依學生代碼與課次分開；作品只進自己的 key，不進會同步的學習紀錄 ──
setStudentCode('A01');
u.saveDraft('X01', { ...u.newDraft(), step: 'spots' });
u.saveWork('X01', { title: '第一篇' }, 1);
assert.equal(u.loadDraft('X01'), null, '完成後清掉草稿');
u.saveDraft('X01', { ...u.newDraft(), step: 'gift' });
assert.equal(u.listWorks('X01').length, 1, '存草稿不會蓋掉作品');
setStudentCode('A02');
assert.equal(u.listWorks('X01').length, 0, '換學生代碼看不到別人的作品');
setStudentCode('A01');
assert.equal(u.listWorks('X02').length, 0);
for (let i = 0; i < 20; i += 1) u.saveWork('X01', { title: `第 ${i} 篇` }, i);
assert.equal(u.listWorks('X01').length, 12);
assert.equal(u.listWorks('X01')[0].title, '第 19 篇', '新的排前面');
u.clearWriting();
assert.equal(u.listWorks('X01').length, 0);
window.localStorage.setItem('mandarin:writing-studio:v1', '壞掉的資料');
assert.equal(u.loadDraft('X01'), null, '資料壞掉不會讓頁面打不開');
const source = readFileSync(new URL('../src/utils/writingStudio.js', import.meta.url), 'utf8') + readFileSync(new URL('../src/activities/writingStudio.js', import.meta.url), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest|sendBeacon|saveRecord|\bsync/iu.test(source.replace(/\/\/.*$/gmu, '')), '學生寫的字不可以送出或寫進同步紀錄');

// ── 每一課的資料 ──
const root = new URL('../public/', import.meta.url);
const lessons = readdirSync(new URL('data/', root), { withFileTypes: true }).filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(new URL(`data/${d.name}/`, root)).filter((f) => /^lesson\d+\.json$/u.test(f)).map((f) => JSON.parse(readFileSync(new URL(`data/${d.name}/${f}`, root), 'utf8'))))
  .filter((l) => l.writing_studio);
assert.ok(lessons.length >= 1);
for (const { lesson_id: id, writing_studio: s } of lessons) {
  assert.ok(['draft', 'approved'].includes(s.status), id);
  const image = (path) => { const file = new URL(`.${path}`, root); assert.ok(existsSync(file), `${id} 缺圖 ${path}`); assert.ok(statSync(file).size <= 300 * 1024, `${id} 圖太大 ${path}`); };
  [s.model.image, s.model.join.image].forEach(image);
  s.pens.forEach((p) => image(`/assets/bridge/pet-${p.id}.webp`));
  assert.deepEqual(s.parts.map((p) => p.key), ['see', 'feel', 'act']);
  const { options, result, first, second, why } = s.model.join;
  assert.equal(result, `${first}，${options[0]}${second.replace(/^他/u, '')}。`, '接好的句子要等於兩句加正解');
  options.slice(1).forEach((o) => assert.ok(why[o], `${id} 「${o}」沒有說明`));
  assert.equal(s.order.length, 3);
  s.order.forEach((o) => assert.equal(o.options[0], o.answer, '正解放第一個，出題時才打散'));
  assert.ok(s.places.length >= 2, '要讓學生真的有得選');
  for (const place of s.places) {
    [place.before, place.after].forEach(image);
    assert.equal(place.spots.length, s.order.length);
    assert.ok(place.alt_before && place.alt_after);
    place.gifts.forEach((g) => { image(g.image); assert.ok(g.phrase.includes(g.name)); });
    for (const gift of place.gifts) {
      for (const spot of place.spots) {
        for (const part of ['see', 'feel', 'act']) {
          assert.ok(spot[part].length >= 3 && new Set(spot[part]).size === spot[part].length, `${id} ${spot.name} 的「${part}」要有三張不同的卡`);
          for (const card of spot[part]) {
            assert.equal(u.cleanSlot(part, card), card, `「${card}」會被當成句框的字刪掉`);
            assert.ok(!/[它牠他她]/u.test(card), `「${card}」的代名詞接在別張卡後面會指錯`);
          }
        }
        for (const see of spot.see) for (const feel of spot.feel) for (const act of spot.act) {
          const text = u.buildSentence({ see: u.fill(see, gift), feel: u.fill(feel, gift), act: u.fill(act, gift) });
          assert.ok(!/[{}]|，，|。。|我看到我|覺得覺得|於是於是/u.test(text), text);
        }
      }
      const text = u.fill([place.event, ...place.titles].join(''), gift);
      assert.ok(!/[{}]/u.test(text), text);
    }
  }
  // 稱讚「課文學過的詞」一定要真的是這一課教過的詞
  assert.ok(!s.lesson_words.includes('不搭'), '「不搭」是我們的白話解釋，不是課文語詞');
}
console.log(`✅ 寫出改變：${lessons.length} 課的資料、組句、鷹架與存檔都正確`);
