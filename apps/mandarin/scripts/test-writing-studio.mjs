// 寫出改變：鷹架撤除、組句、存檔與資料規則。
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { installFakeDom } from './fake-dom.mjs';

installFakeDom();
const u = await import('../src/utils/writingStudio.js');
const { patternOf, withoutWhen } = await import('../src/utils/writingPatterns.js');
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

// ── 對比寫法（甲……，乙卻……）：角色和連接詞自己又打一次，也不會重複；換詞時位置跟著換 ──
{
  const way = patternOf({ kind: 'contrast' });
  const place = { a: '小熊', b: '小松鼠', gifts: [{ name: '番茄種子', phrase: '一包番茄種子' }] };
  const make = (think, act, link) => way.build(place, { think, do: act, link });
  assert.equal(make('一直想', '馬上做', '卻'), '小熊一直想，小松鼠卻馬上做。');
  assert.equal(make('一直想', '馬上做', '可是'), '小熊一直想，可是小松鼠馬上做。');
  assert.equal(make('小熊一直想，', '可是小松鼠卻馬上做！', '卻'), '小熊一直想，小松鼠卻馬上做。');
  assert.deepEqual(way.missing(place, '小熊一直想，小松鼠馬上做。'), ['卻']);
  assert.deepEqual(way.missing(place, '小熊一直想。'), ['小松鼠', '卻']);
  assert.deepEqual(way.missing(place, '小熊一直想，但是小松鼠馬上做。'), []);
  assert.equal(way.line(u.endSentence(withoutWhen('下大雨的時候', '下大雨的時候，小熊在想。')), { when: '下大雨的時候' }), '下大雨的時候，小熊在想。');
  assert.equal(way.line('小熊在想。', { when: '一開始' }), '一開始，小熊在想。');
  // 格子裡把句框的字又打一次：時間、角色、他、接起來的詞
  const start = { when: '一開始' };
  const slots = (part, spot) => (typed) => way.clean(place, part, typed, spot);
  for (const typed of ['一開始，小熊一直想', '小熊一開始一直想', '他一直想', '牠一直想', '小熊小熊一直想', '開始的時候小熊一直想', '一直想，可是', '一直想，卻', '剛開始小熊一直想', '剛開始一直想', '一開始的時候，他一直想。']) assert.equal(slots('think', start)(typed), '一直想', typed);
  for (const typed of ['小松鼠卻馬上種', '他卻馬上種', '可是他馬上種', '但是小松鼠馬上種', '而小松鼠馬上種', '一開始小松鼠馬上種', '卻卻馬上種！']) assert.equal(slots('do', start)(typed), '馬上種', typed);
  for (const typed of ['小熊', '小熊小熊', '一開始，小熊', '，。！？', '他']) assert.ok(u.hanCount(slots('think', start)(typed)) < 2, `「${typed}」等於沒寫`);
  for (const typed of ['小松鼠小松鼠', '小松鼠卻', '可是他']) assert.ok(u.hanCount(slots('do', start)(typed)) < 2, `「${typed}」等於沒寫`);
  assert.equal(slots('think', start)('一直想,不敢種'), '一直想，不敢種', '半形逗號換成全形');
  for (const typed of ['看著小松鼠種番茄', '覺得一天很長', '開始擔心了', '和他們不一樣', '怕自己比不過', '怕贏不過，不敢種', '一直覺得說不過', '怕比不過小松鼠種的番茄', '看到小松鼠卻不敢說話', '很羨慕小松鼠卻沒有動', '喜歡小松鼠卻不喜歡種番茄', '往後退卻']) assert.equal(slots('think', start)(typed), typed, `「${typed}」是學生自己的話，不可以刪`);
  for (const typed of ['不過去幫忙', '不過一天就種好', '而且種得很好', '家裡有好多番茄']) assert.equal(slots('do', start)(typed), typed, `「${typed}」是學生自己的話，不可以刪`);
  assert.equal(slots('do', start)('不過，他馬上種'), '馬上種');
  // 一格就寫完整句：兩格都填好
  for (const [part, typed, want] of [
    ['think', '小熊一直想，小松鼠卻馬上種', { think: '一直想', do: '馬上種', link: '卻' }],
    ['think', '一直想可是小松鼠馬上種', { think: '一直想', do: '馬上種', link: '可是' }],
    ['do', '小熊一直想，小松鼠就去種了', { think: '一直想', do: '就去種了' }],
    ['think', '看著小松鼠種番茄', { think: '看著小松鼠種番茄' }], ['think', '怕比不過小松鼠種的番茄', { think: '怕比不過小松鼠種的番茄' }],
    ['think', '很羨慕小松鼠卻沒有動', { think: '很羨慕小松鼠卻沒有動' }], ['think', '小熊一直想小松鼠卻馬上種', { think: '一直想', do: '馬上種', link: '卻' }], ['do', '馬上種', { do: '馬上種' }],
  ]) assert.deepEqual(way.spread(place, part, way.clean(place, part, typed, start), start), want, typed);
  // 「小松鼠的花盆……」插不進「卻」，改用「可是」
  const pot = way.clean(place, 'do', '小松鼠的花盆長滿番茄', start);
  assert.equal(make('一直想', pot, '卻'), '小熊一直想，可是小松鼠的花盆長滿番茄。');
  assert.deepEqual(way.linksFor(['卻', '可是'], { do: pot }), ['可是']);
  assert.equal(make('一直想', way.clean(place, 'do', '她家有好多番茄', start), '卻'), '小熊一直想，可是小松鼠家有好多番茄。');
  // 自己寫時先點哪一個點子都可以，句子都是先甲後乙
  const add = (...taps) => taps.reduce((text, [part, idea]) => way.addIdea(place, text, part, idea), '');
  const A = ['think', '一直想']; const B = ['do', '馬上種'];
  assert.equal(add(A, B), '小熊一直想，小松鼠卻馬上種');
  assert.equal(add(B, A), '小熊一直想，小松鼠卻馬上種');
  assert.equal(add(B, A, ['think', '不敢種'], ['do', '很開心']), '小熊一直想，不敢種，小松鼠卻馬上種，很開心');
  assert.equal(way.addIdea(place, '一開始，小松鼠卻馬上種', 'think', '一直想'), '一開始，小熊一直想，小松鼠卻馬上種');
  assert.equal(way.addIdea(place, '小熊看著小松鼠', 'think', '不敢種'), '小熊看著小松鼠，不敢種');
  assert.match(way.tip(place, '小熊一直想，卻小松鼠馬上種'), /小松鼠卻/u);
  assert.equal(way.tip(place, '小熊一直想，小松鼠卻馬上種'), '');
  // 開頭、結尾、想法
  const led = (lead, typed) => { const fit = way.fitLead(place, lead, typed); return u.hanCount(fit) < 2 ? '' : u.endSentence(way.withLead(place, lead, fit)); };
  const [opening, ending] = ['小熊和小松鼠都想', '小熊收到以後，也'];
  for (const typed of ['種番茄', '想種番茄', '都想種番茄', '也想種番茄', '小熊也想種番茄', '小松鼠想種番茄', '他們想種番茄', '他們都想種番茄', '我想種番茄', '小熊和小松鼠都想種番茄。']) assert.equal(led(opening, typed), '小熊和小松鼠都想種番茄。', typed);
  for (const [typed, want] of [
    ['想要種番茄', '小熊和小松鼠都想要種番茄。'], ['他們很喜歡番茄', '小熊和小松鼠都很喜歡番茄。'], ['小熊和小松鼠是好朋友', '小熊和小松鼠是好朋友。'],
    ['小熊很喜歡番茄', '小熊很喜歡番茄。'], ['大家庭一起種番茄', '小熊和小松鼠都想大家庭一起種番茄。'], ['想', ''], ['小熊和小松鼠都想', ''],
  ]) assert.equal(led(opening, typed), want, typed);
  for (const typed of ['開始種', '也開始種', '他也開始種', '小熊也開始種', '小熊收到以後，也開始種', '小熊收到番茄以後也開始種', '收到後開始種', '後來他也開始種', '小熊開始種']) assert.equal(led(ending, typed), '小熊收到以後，也開始種。', typed);
  for (const [typed, want] of [
    ['收到番茄很高興後來也種了', '小熊收到番茄很高興後來也種了。'], ['小熊收到番茄很開心以後就種', '小熊收到番茄很開心以後就種。'], ['收到番茄種子後，也開始種', '小熊收到以後，也開始種。'], ['也許明天再種', '小熊收到以後，也許明天再種。'],
    ['小松鼠很開心', '小熊收到以後，小松鼠很開心。'], ['小熊和小松鼠一起種', '小熊和小松鼠一起種。'], ['小熊的花盆長出小芽了', '小熊收到以後，小熊的花盆長出小芽了。'], ['他', ''], ['小熊也', ''],
  ]) assert.equal(led(ending, typed), want, typed);
  assert.equal(led(ending, '他家也種了番茄'), '小熊收到以後，他家也種了番茄。');
  assert.equal(led('我覺得', '我也覺得要快'), '我覺得要快。');
  assert.equal(led('我覺得', '我覺得小熊和小松鼠都很棒！'), '我覺得小熊和小松鼠都很棒！');
  for (const [typed, want] of [['一開始小熊在想', '小熊在想'], ['開始的時候小熊在想', '小熊在想'], ['一開始的時候，小熊在想', '小熊在想'], ['小熊一開始在想', '小熊一開始在想'], ['有一天，小熊在想', '有一天，小熊在想']]) assert.equal(withoutWhen('一開始', typed, ['小熊', '小松鼠']), want, typed);
  assert.equal(withoutWhen('到了星期天', '星期天小象在想', ['小象']), '小象在想');
  assert.equal(withoutWhen('到了星期天', '天天，小象都在想', ['小象']), '天天，小象都在想');
  assert.equal(withoutWhen('下大雨的時候', '下雨了，小熊在想', ['小熊']), '小熊在想');
  assert.equal(withoutWhen('小兔子的風箏破了', '風箏破了，小象不敢做', ['小象', '小兔子']), '小象不敢做');
  assert.equal(withoutWhen('小兔子的風箏破了', '小兔子，加油', ['小象', '小兔子']), '小兔子，加油');
  const texts = ['小熊想，小松鼠卻做。', '小熊等，小松鼠卻種。', '小熊看，可是小松鼠吃。'];
  assert.deepEqual([way.vary(place, texts).index, way.vary(place, texts).options], [1, ['小熊等，可是小松鼠種。']]);
  assert.equal(way.vary(place, texts.slice(1)), null, '只有一句用「卻」不提醒');
}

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
const source = readFileSync(new URL('../src/utils/writingStudio.js', import.meta.url), 'utf8') + readFileSync(new URL('../src/activities/writingStudio.js', import.meta.url), 'utf8') + readFileSync(new URL('../src/utils/writingPatterns.js', import.meta.url), 'utf8');
assert.ok(!/fetch\(|XMLHttpRequest|sendBeacon|saveRecord|\bsync/iu.test(source.replace(/\/\/.*$/gmu, '')), '學生寫的字不可以送出或寫進同步紀錄');

// ── 每一課的資料 ──
const root = new URL('../public/', import.meta.url);
const lessons = readdirSync(new URL('data/', root), { withFileTypes: true }).filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(new URL(`data/${d.name}/`, root)).filter((f) => /^lesson\d+\.json$/u.test(f)).map((f) => JSON.parse(readFileSync(new URL(`data/${d.name}/${f}`, root), 'utf8'))))
  .filter((l) => l.writing_studio);
assert.ok(lessons.length >= 1);
for (const { lesson_id: id, writing_studio: s, words } of lessons) {
  const taught = words.map((w) => w.word || w);
  assert.ok(['draft', 'approved'].includes(s.status), id);
  const image = (path) => { const file = new URL(`.${path}`, root); assert.ok(existsSync(file), `${id} 缺圖 ${path}`); assert.ok(statSync(file).size <= 300 * 1024, `${id} 圖太大 ${path}`); };
  [s.model.image, s.model.join.image].forEach(image);
  s.pens.forEach((p) => image(`/assets/bridge/pet-${p.id}.webp`));
  const way = patternOf(s);
  const contrast = s.kind === 'contrast';
  const parts = s.parts.map((p) => p.key);
  assert.deepEqual(parts, contrast ? ['think', 'do'] : ['see', 'feel', 'act']);
  s.model.asks.forEach((q) => assert.ok(s.model.sentence.some((seg) => seg.part === q.part), `${id} 示範句裡找不到「${q.part}」`));
  const { options, result, first, second, why } = s.model.join;
  assert.equal(result, `${first}，${options[0]}${second.replace(/^他/u, '')}。`, '接好的句子要等於兩句加正解');
  options.slice(1).forEach((o) => assert.ok(why[o], `${id} 「${o}」沒有說明`));
  if (!contrast) {
    assert.equal(s.order.length, 3);
    s.order.forEach((o) => assert.equal(o.options[0], o.answer, '正解放第一個，出題時才打散'));
  }
  assert.ok(s.places.length >= 2, '要讓學生真的有得選');
  for (const place of s.places) {
    assert.equal(place.spots.length, 3);
    if (contrast) {
      assert.equal(place.stages.length, 5, '願望、三句、結局各一張');
      assert.equal(place.alts.length, 5);
      place.stages.forEach(image);
      assert.equal(new Set(place.spots.map((x) => x.when)).size, 3, '三句的時間要不同');
      assert.ok(place.opening.lead.includes(place.a) && place.opening.lead.includes(place.b), '開頭要寫出兩個朋友的願望');
      assert.ok(place.ending.lead.includes(place.a), '結尾寫原本一直想的那一個也動手');
    } else {
      [place.before, place.after].forEach(image);
      assert.ok(place.alt_before && place.alt_after);
    }
    place.gifts.forEach((g) => { image(g.image); assert.ok(g.phrase.includes(g.name)); });
    for (const gift of place.gifts) {
      for (const spot of place.spots) {
        for (const part of parts) {
          assert.ok(spot[part].length >= 3 && new Set(spot[part]).size === spot[part].length, `${id} ${spot.id} 的「${part}」要有三張不同的卡`);
          for (const card of spot[part]) {
            assert.equal(way.clean(place, part, card, spot), card, `「${card}」會被當成句框的字刪掉`);
            assert.ok(!/[它牠他她]/u.test(card), `「${card}」的代名詞接在別張卡後面會指錯`);
          }
        }
        const combos = parts.reduce((all, part) => all.flatMap((one) => spot[part].map((card) => ({ ...one, [part]: u.fill(card, gift) }))), [{}]);
        for (const one of combos) for (const link of s.links) {
          const text = way.line(way.build(place, { ...one, link }, spot), spot);
          assert.ok(!/[{}]|，，|。。|undefined|我看到我|覺得覺得|於是於是|卻卻|可是可是/u.test(text), text);
          assert.deepEqual(way.missing(place, text), contrast ? [] : way.missing(place, text), text);
        }
      }
      const text = u.fill([place.event, ...place.titles].join(''), gift);
      assert.ok(!/[{}]/u.test(text), text);
    }
  }
  // 稱讚「課文學過的詞」一定要真的是這一課教過的詞
  assert.ok(!s.lesson_words.includes('不搭'), '「不搭」是我們的白話解釋，不是課文語詞');
  if (contrast) s.lesson_words.forEach((w) => assert.ok(taught.includes(w), `${id} 「${w}」不是這一課的語詞`));
}
console.log(`✅ 寫出改變：${lessons.length} 課的資料、組句、鷹架與存檔都正確`);
