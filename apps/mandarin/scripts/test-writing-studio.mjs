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

// ── 小詩寫法（我……，像……，……）：主角和「像」又打一次不會重複；一格寫完整節會幫他分好 ──
{
  const way = patternOf({ kind: 'poem' });
  const place = { name: '小螞蟻' };
  const slot = (part, typed) => way.clean(place, part, typed);
  const make = (one) => way.build(place, { do: '搬餅乾', like: '一輛小貨車', good: '不怕重', link: '像', ...one });
  assert.equal(make({}), '我搬餅乾，像一輛小貨車，不怕重。');
  assert.equal(make({ link: '好像' }), '我搬餅乾，好像一輛小貨車，不怕重。');
  assert.equal(make({ like: '像極了小貨車' }), '我搬餅乾，像極了小貨車，不怕重。');
  for (const typed of ['我搬餅乾', '我我搬餅乾，', '小螞蟻搬餅乾', '螞蟻搬餅乾', '牠搬餅乾。', '我搬餅乾，像']) assert.equal(slot('do', typed), '搬餅乾', typed);
  for (const [typed, want] of [
    ['我們一起搬', '我們一起搬，像一輛小貨車，不怕重。'], ['螞蟻們一起搬', '螞蟻們一起搬，像一輛小貨車，不怕重。'], ['大家一起搬', '大家一起搬，像一輛小貨車，不怕重。'],
    ['我的力氣很大', '我的力氣很大，像一輛小貨車，不怕重。'], ['小螞蟻和同伴排隊', '我和同伴排隊，像一輛小貨車，不怕重。'], ['和同伴們一起走', '我和同伴們一起走，像一輛小貨車，不怕重。'],
  ]) assert.equal(make({ do: typed }), want, typed);
  for (const typed of ['一輛小貨車', '像一輛小貨車', '好像一輛小貨車', '就像是一輛小貨車', '看起來像一輛小貨車', '我像一輛小貨車！']) assert.equal(slot('like', typed), '一輛小貨車', typed);
  for (const typed of ['像樣的車', '是非題', '橡皮筋', '小貨車一樣']) assert.equal(slot('like', typed), typed, `「${typed}」是學生自己的話，不可以刪`);
  for (const typed of ['我', '小螞蟻', '我，像', '。']) assert.ok(u.hanCount(slot('do', typed)) < 2, `「${typed}」等於沒寫`);
  for (const typed of ['像', '好像', '就像，']) assert.ok(u.hanCount(slot('like', typed)) < 2, `「${typed}」等於沒寫`);
  const spread = (part, typed) => way.spread(place, part, slot(part, typed));
  assert.deepEqual(spread('do', '我搬餅乾，像一輛小貨車，再重也不怕'), { do: '搬餅乾', like: '一輛小貨車', good: '再重也不怕' });
  assert.deepEqual(spread('do', '搬餅乾像一輛小貨車'), { do: '搬餅乾', like: '一輛小貨車' });
  assert.deepEqual(spread('do', '我搬餅乾，好像大力士'), { do: '搬餅乾', like: '大力士', link: '好像' });
  assert.deepEqual(spread('like', '一輛小貨車，再重也不怕'), { like: '一輛小貨車', good: '再重也不怕' });
  for (const typed of ['想像自己會飛', '畫一張畫像', '好像在飛', '看他們搬餅乾']) assert.deepEqual(spread('do', typed), { do: typed }, typed);
  // 說的不是自己，就不改成「我」，也不刪
  for (const [typed, want] of [['它很重我搬得動', '它很重我搬得動'], ['他幫我搬餅乾', '他幫我搬餅乾'], ['他的餅乾很大', '他的餅乾很大'], ['螞蟻窩裡睡覺', '螞蟻窩裡睡覺'], ['螞蟻洞很深我挖的', '螞蟻洞很深我挖的'], ['牠看到我就跑', '牠看到我就跑'], ['牠跑得很快', '我跑得很快'], ['螞蟻媽媽教我搬', '螞蟻媽媽教我搬'], ['晚上我會搬餅乾', '晚上我會搬餅乾'], ['有一天，我搬餅乾', '有一天，我搬餅乾'], ['在我家搬餅乾', '我在我家搬餅乾'], ['晚上搬餅乾', '我晚上搬餅乾'], ['小螞蟻朋友幫我搬', '小螞蟻朋友幫我搬'], ['小螞蟻的力氣很大', '我的力氣很大']]) assert.equal(make({ do: typed }), `${want}，像一輛小貨車，不怕重。`, typed);
  // 已經寫好的格子不會被蓋掉；前面幾格又抄一次，不會重複
  const refill = (part, typed, answers) => { const one = { link: '像', ...answers }; return way.build(place, { ...one, ...way.spread(place, part, way.clean(place, part, typed, null, one), null, one) }); };
  const done = { do: '搬餅乾', like: '大力士', good: '我一步一步走回家都不休息' };
  const half = { do: '搬餅乾' };
  assert.equal(refill('like', '一輛很大的車，載很多東西', done), '我搬餅乾，像一輛很大的車，載很多東西，我一步一步走回家都不休息。');
  assert.equal(refill('do', '搬餅乾，像車子，不怕重', done), '我搬餅乾，像車子，不怕重，像大力士，我一步一步走回家都不休息。', '寧可多留，也不蓋掉');
  assert.equal(refill('do', '抬餅乾，像大力士', done), '我抬餅乾，像大力士，我一步一步走回家都不休息。');
  for (const typed of ['我搬餅乾，像一輛車', '我搬餅乾像一輛車', '搬餅乾像一輛車', '小螞蟻搬餅乾，好像一輛車']) assert.equal(refill('like', typed, { ...half, good: '不怕重' }).replace('好像', '像'), '我搬餅乾，像一輛車，不怕重。', typed);
  assert.equal(refill('like', '我搬餅乾，像一輛車，不怕重', half), '我搬餅乾，像一輛車，不怕重。');
  assert.equal(refill('like', '我抬著糖果，像一輛車，不怕重', half), '我搬餅乾，抬著糖果，像一輛車，不怕重。');
  for (const typed of ['我搬餅乾，像大力士，不怕重', '像大力士，不怕重', '搬餅乾像大力士，不怕重']) assert.equal(refill('good', typed, { ...half, like: '大力士' }), '我搬餅乾，像大力士，不怕重。', typed);
  for (const typed of ['我覺得像一輛車', '我覺得很像一輛車', '感覺像一輛車', '我覺得看起來像一輛車']) assert.equal(refill('like', typed, half), '我搬餅乾，像一輛車，。', typed);
  for (const typed of ['我的樣子像一位大力士', '我的身體像一顆球', '我力氣大像一位大力士', '我走路像一隊士兵', '眼睛像燈泡一樣亮', '翅膀像扇子', '大大的眼睛像燈泡', '牙齒像剪刀', '晚上像守衛']) assert.equal(refill('like', typed, { ...half, good: '不怕重' }), `我搬餅乾，${typed}，不怕重。`, `「${typed}」自己就有「像」，第一格也不可以被改`);
  assert.equal(refill('like', '我的力氣很大，像大力士', { ...half, good: '不怕重' }), '我搬餅乾，我的力氣很大，像大力士，不怕重。');
  assert.equal(refill('like', '一位像爸爸的大力士', { ...half, good: '不怕重' }), '我搬餅乾，像一位像爸爸的大力士，不怕重。');
  assert.equal(refill('good', '我跑得快，像一陣風', { ...half, like: '大力士' }), '我搬餅乾，像大力士，我跑得快，像一陣風。');
  assert.equal(refill('do', '我搬餅乾，像車子，累', { good: '不怕重' }), '我搬餅乾，像車子，累，不怕重。', '太短的字也不能丟掉');
  // 點子怎麼點，都排成：做什麼、像什麼、厲害的地方
  const add = (before, ...taps) => taps.reduce((text, [part, idea]) => way.addIdea(place, text, part, idea, { good: ['不怕重'] }), before);
  const [A, B, C] = [['do', '搬餅乾'], ['like', '一輛車'], ['good', '不怕重']];
  for (const order of [[A, B, C], [A, C, B], [B, A, C], [B, C, A], [C, A, B], [C, B, A]]) assert.equal(add('', ...order), '我搬餅乾，像一輛車，不怕重');
  assert.equal(add('我搬餅乾。', B, C), '我搬餅乾，像一輛車，不怕重');
  assert.equal(add('我們一起走', C, B), '我們一起走，像一輛車，不怕重');
  assert.equal(add('搬餅乾', B), '搬餅乾，像一輛車', '沒寫「我」，點子也要接在後面');
  assert.equal(add('在夜裡飛', B, C), '在夜裡飛，像一輛車，不怕重');
  assert.equal(add('我', B), '我像一輛車');
  assert.equal(add('我', A, B), '我搬餅乾，像一輛車');
  assert.equal(add('我搬餅乾，好像', B), '我搬餅乾，好像一輛車');
  assert.equal(add('我搬餅乾', ['do', '走得很遠'], B, C), '我搬餅乾，走得很遠，像一輛車，不怕重');
  for (const [typed, want] of [['我搬餅乾', ['像什麼']], ['我想像自己會飛', ['像什麼']], ['我搬餅乾，像車', ['厲害的地方']], ['我搬餅乾，像車，不怕重', []], ['我搬餅乾，不怕重，像車', []], ['我搬餅乾，和車一樣', []]]) assert.deepEqual(way.missing(place, typed), want, typed);
  assert.equal(way.tidy('我搬餅乾\n像車，\n 不怕重\n'), '我搬餅乾，像車，不怕重', '一小句寫一行，換行的地方補逗號');
  const led = (lead, typed) => { const fit = way.fitLead(place, lead, typed); return u.hanCount(fit) < 2 ? '' : u.endSentence(way.withLead(place, lead, fit)); };
  const [hello, small, vote] = ['大家好，我是', '我的個子很小，可是我', '請選我當動物之星，因為我'];
  for (const typed of ['小螞蟻', '我是小螞蟻', '是小螞蟻', '大家好，我是小螞蟻', '大家好我是小螞蟻。', '嗨！小螞蟻']) assert.equal(led(hello, typed), '大家好，我是小螞蟻。', typed);
  for (const typed of ['你好，我是小螞蟻。', '老師好，我是小螞蟻。', '各位同學好，我是愛幫忙的小螞蟻。', '嗨！我是小螞蟻。']) assert.equal(led(hello, typed), typed, '自己打的招呼要留著');
  for (const [typed, want] of [['老師好我是小螞蟻', '老師好，我是小螞蟻。'], ['大家好呀我是小螞蟻', '大家好呀，我是小螞蟻。'], ['大家好！我是小螞蟻', '大家好，我是小螞蟻。'], ['很高興認識你們', '大家好，我很高興認識你們。'], ['會搬很重的東西的小螞蟻', '大家好，我是會搬很重的東西的小螞蟻。'], ['愛搬東西', '大家好，我愛搬東西。'], ['可愛的動物', '大家好，我是可愛的動物。']]) assert.equal(led(hello, typed), want, typed);
  assert.equal(led(hello, '我叫小螞蟻'), '大家好，我叫小螞蟻。');
  for (const typed of ['力氣很大', '我力氣很大', '可是我力氣很大', '但是我力氣很大', '但我力氣很大', '小螞蟻力氣很大', '我的個子很小，可是我力氣很大']) assert.equal(led(small, typed), '我的個子很小，可是我力氣很大。', typed);
  for (const [typed, want] of [['我跑得不快，可是很努力', '我跑得不快，可是很努力。'], ['我的力氣很大', '我的個子很小，可是我的力氣很大。'], ['我們很團結', '我的個子很小，可是我們很團結。'], ['大家都喜歡我', '我的個子很小，可是大家都喜歡我。']]) assert.equal(led(small, typed), want, typed);
  for (const typed of ['很勤奮', '我很勤奮', '因為我很勤奮', '因為很勤奮']) assert.equal(led(vote, typed), '請選我當動物之星，因為我很勤奮。', typed);
  for (const [typed, want] of [['請選我，因為我很勤奮', '請選我，因為我很勤奮。'], ['請投我一票！', '請投我一票！'], ['大家都喜歡我', '請選我當動物之星，因為大家都喜歡我。']]) assert.equal(led(vote, typed), want, typed);
  for (const lead of [hello, small, vote]) for (const typed of [lead, '我', '']) assert.equal(led(lead, typed), '', `${lead}＋${typed}`);
}

// ── 介紹寫法（名字＋樣子，怎麼做，希望……）：名字和「希望」又打一次不會重複；自己說了祝福誰就照他的 ──
{
  const way = patternOf({ kind: 'intro' });
  const place = { name: '小兔子的攤子' };
  const spot = { name: '星星米糕', make: ['裡面加了南瓜'] };
  const make = (one) => way.build(place, { look: '黃黃的', make: '裡面有南瓜', wish: '天天開心', link: '希望', ...one }, spot);
  const [A, B, C] = ['星星米糕黃黃的', '裡面有南瓜', '希望吃的人天天開心'];
  assert.equal(make({}), `${A}，${B}，${C}。`);
  assert.equal(make({ link: '祝' }), `${A}，${B}，祝吃的人天天開心。`);
  for (const typed of ['星星米糕黃黃的', '米糕黃黃的。', '它黃黃的', '這個米糕黃黃的', '星星米糕，黃黃的', '星星米糕它黃黃的']) assert.equal(make({ look: typed }), `${A}，${B}，${C}。`, typed);
  for (const typed of ['它裡面有南瓜', '這裡面有南瓜', '星星米糕裡面有南瓜，']) assert.equal(make({ make: typed }), `${A}，${B}，${C}。`, typed);
  for (const typed of ['希望吃的人天天開心', '祝吃的人天天開心', '我希望吃的人天天開心', '希望天天開心！']) assert.equal(make({ wish: typed }), `${A}，${B}，${C}。`, typed);
  for (const [typed, want] of [['大家天天開心', '希望大家天天開心'], ['希望你喜歡', '希望你喜歡'], ['每個人都長高', '希望每個人都長高'], ['每天都開心', '希望吃的人每天都開心'], ['代表身體健康', '代表身體健康'], ['吃了會長高', '希望吃了會長高'], ['祝福滿滿', '希望吃的人祝福滿滿'], ['希望我的朋友開心', '希望我的朋友開心']]) assert.equal(make({ wish: typed }), `${A}，${B}，${want}。`, typed);
  for (const [typed, want] of [['這是黃色的', '是黃色的'], ['它的樣子像星星', '的樣子像星星'], ['這樣的形狀很特別', '這樣的形狀很特別'], ['米糕店裡最亮的', '米糕店裡最亮的'], ['這裡很亮', '這裡很亮']]) assert.equal(way.clean(place, 'look', typed, spot), want, typed);
  for (const typed of ['星星米糕', '它', '。']) assert.ok(u.hanCount(way.clean(place, 'look', typed, spot)) < 2, `「${typed}」等於沒寫`);
  for (const typed of ['希望', '希望吃的人', '祝']) assert.ok(u.hanCount(way.clean(place, 'wish', typed, spot)) < 2, `「${typed}」等於沒寫`);
  // 一格裡寫了兩、三段會幫他分好；已經寫好的格子不會被蓋掉
  const refill = (part, typed, answers = {}) => way.spread(place, part, way.clean(place, part, typed, spot, answers), spot, answers);
  assert.deepEqual(refill('look', '星星米糕黃黃的，用南瓜做的，希望大家開心'), { look: '黃黃的', make: '用南瓜做的', wish: '大家開心' });
  assert.deepEqual(refill('look', '黃黃的，像星星，裡面有南瓜'), { look: '黃黃的，像星星', make: '裡面有南瓜' });
  assert.deepEqual(refill('look', '黃黃的希望大家開心'), { look: '黃黃的', wish: '大家開心' }, '用說的沒有標點，也分得開');
  assert.deepEqual(refill('look', '黃黃的，希望大家開心', { wish: '快快長高' }), { look: '黃黃的，希望大家開心' }, '寧可多留，也不蓋掉');
  assert.deepEqual(refill('make', '黃黃的，用南瓜做的，祝你快樂', { look: '黃黃的' }), { make: '用南瓜做的', wish: '你快樂' });
  assert.deepEqual(refill('wish', '裡面有南瓜，希望大家開心', { look: '黃黃的', make: '用蒸的' }), { make: '用蒸的，裡面有南瓜', wish: '大家開心' });
  assert.deepEqual(refill('wish', '星星米糕黃黃的，用蒸的，希望大家開心', { look: '黃黃的', make: '用蒸的' }), { wish: '大家開心' });
  for (const typed of ['很有希望的樣子', '像包子一樣', '像加了糖的雲']) assert.deepEqual(refill('look', typed), { look: typed }, typed);
  // 點子怎麼點，都排成：樣子、怎麼做、心意
  const add = (before, ...taps) => taps.reduce((text, [part, idea]) => way.addIdea(place, text, part, idea, spot), before);
  const [a, b, c] = [['look', '黃黃的'], ['make', '裡面加了南瓜'], ['wish', '長高']];
  for (const order of [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]]) assert.equal(add('', ...order), '星星米糕黃黃的，裡面加了南瓜，希望吃的人長高');
  assert.equal(add('星星米糕', a), '星星米糕黃黃的');
  assert.equal(add('星星米糕很好吃。', b, c), '星星米糕很好吃，裡面加了南瓜，希望吃的人長高');
  assert.equal(add('星星米糕黃黃的，希望', c), '星星米糕黃黃的，希望吃的人長高');
  assert.equal(add('希望大家開心', a), '星星米糕黃黃的，希望大家開心');
  assert.equal(add('星星米糕黃黃的', c, ['wish', '開心']), '星星米糕黃黃的，希望吃的人長高，也希望吃的人開心');
  for (const [typed, want] of [['我喜歡吃', ['星星米糕', '樣子', '怎麼做', '心意']], ['米糕黃黃的', ['怎麼做', '心意']], ['星星米糕黃黃的，用南瓜做的', ['心意']], ['星星米糕黃黃的，用南瓜做的，祝大家快樂', []]]) assert.deepEqual(way.missing(place, typed, spot), want, typed);
  assert.equal(way.tidy('星星米糕黃黃的\n裡面有南瓜'), '星星米糕黃黃的，裡面有南瓜');
  const texts = [make({}), make({ wish: '大家開心' }), make({ link: '祝' })];
  assert.deepEqual([way.vary(place, texts).index, way.vary(place, texts).options], [1, [`${A}，${B}，祝大家開心。`]]);
  assert.equal(way.vary(place, texts.slice(1)), null, '只有一種用「希望」不提醒');
  const led = (lead, typed) => { const fit = way.fitLead(place, lead, typed); return u.hanCount(fit) < 2 ? '' : u.endSentence(way.withLead(place, lead, fit)); };
  const [open, any, invite] = ['小兔子的攤子賣三種米點心，', '無論你選哪一種，都', '我最想請'];
  for (const [typed, want] of [['都是新口味', `${open}都是新口味。`], ['三種米點心都很好吃', `${open}都很好吃。`], ['小兔子的攤子賣三種米點心，都是新口味', `${open}都是新口味。`], ['歡迎來到小兔子的攤子！', '歡迎來到小兔子的攤子！'], ['小兔子的攤子有三種點心', '小兔子的攤子有三種點心。'], [open, '']]) assert.equal(led(open, typed), want, typed);
  for (const typed of ['很好吃', '都很好吃', '無論你選哪一種，都很好吃', '無論你選哪一種都很好吃']) assert.equal(led(any, typed), `${any}很好吃。`, typed);
  for (const [typed, want] of [['不管選什麼都好吃', '不管選什麼都好吃。'], ['大家都會喜歡', '無論你選哪一種，大家都會喜歡。'], ['你會喜歡', '無論你選哪一種，你都會喜歡。'], ['小兔子都很開心', '無論你選哪一種，小兔子都很開心。'], ['你的肚子會飽飽的', '你的肚子會飽飽的。']]) assert.equal(led(any, typed), want, typed);
  for (const typed of ['老師吃', '我最想請老師吃', '我想請老師吃', '請老師吃']) assert.equal(led(invite, typed), '我最想請老師吃。', typed);
  for (const [typed, want] of [['送給老師', '我最想送給老師。'], ['我想送給老師', '我最想送給老師。'], ['我自己吃', '我最想自己吃。'], ['我的朋友吃', '我最想請我的朋友吃。']]) assert.equal(led(invite, typed), want, typed);
  // 「我的家人」是人，不是完整的一句：開頭的「我最想請」不能不見
  for (const typed of ['我的家人', '我媽媽', '我最愛的人', '我想念的奶奶', '我的老師，因為老師很照顧我', '媽媽，因為我想請她休息']) assert.equal(led(invite, typed), `我最想請${typed}。`, typed);
  assert.equal(led(invite, '我自己，因為我很餓'), '我最想請自己，因為我很餓。');
  for (const typed of ['我會請全班一起吃', '如果可以，我想請校長']) assert.equal(led(invite, typed), `${typed}。`, typed);
  // 心意寫了兩小句，前半句不搬到「怎麼做」
  for (const typed of ['天天開心，希望大家健康', '身體健康，也祝你快樂']) assert.deepEqual(way.spread(place, 'wish', typed, spot, { make: '用南瓜做的', link: '希望' }), { wish: typed });
  assert.ok(!way.addIdea(place, '星星米糕是', 'make', '是用米漿做的', { ...spot, make: ['是用米漿做的'] }).includes('是是'));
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
  const poem = s.kind === 'poem';
  const intro = s.kind === 'intro';
  const parts = s.parts.map((p) => p.key);
  assert.deepEqual(parts, { contrast: ['think', 'do'], poem: ['do', 'like', 'good'], intro: ['look', 'make', 'wish'] }[s.kind] || ['see', 'feel', 'act']);
  s.model.asks.forEach((q) => assert.ok(s.model.sentence.some((seg) => seg.part === q.part), `${id} 示範句裡找不到「${q.part}」`));
  const { options, result, first, second, why } = s.model.join;
  assert.equal(result, `${first}，${options[0]}${second.replace(/^他/u, '')}。`, '接好的句子要等於題目加正解');
  options.slice(1).forEach((o) => assert.ok(why[o], `${id} 「${o}」沒有說明`));
  if (!contrast && !poem && !intro) {
    assert.equal(s.order.length, 3);
    s.order.forEach((o) => assert.equal(o.options[0], o.answer, '正解放第一個，出題時才打散'));
  }
  assert.ok(s.places.length >= 2, '要讓學生真的有得選');
  for (const place of s.places) {
    assert.equal(place.spots.length, 3);
    if (contrast || poem || intro) {
      assert.equal(place.stages.length, 5, '開頭、三句、結局各一張');
      assert.equal(place.alts.length, 5);
      place.stages.forEach(image);
    }
    if (poem || intro) {
      assert.ok(place.spots.every((x) => x.name) && !place.gifts && !place.event, '小詩和介紹單沒有小東西，也沒有事件');
    } else if (contrast) {
      assert.equal(new Set(place.spots.map((x) => x.when)).size, 3, '三句的時間要不同');
      assert.ok(place.opening.lead.includes(place.a) && place.opening.lead.includes(place.b), '開頭要寫出兩個朋友的願望');
      assert.ok(place.ending.lead.includes(place.a), '結尾寫原本一直想的那一個也動手');
    } else {
      [place.before, place.after].forEach(image);
      assert.ok(place.alt_before && place.alt_after);
    }
    const gifts = place.gifts || [null];
    gifts.filter(Boolean).forEach((g) => { image(g.image); assert.ok(g.phrase.includes(g.name)); });
    for (const gift of gifts) {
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
          assert.ok(!/[{}]|，，|。。|undefined|我看到我|覺得覺得|於是於是|卻卻|可是可是|像像|我我|希望希望|吃的人吃的人/u.test(text), text);
          assert.deepEqual(way.missing(place, text, spot), contrast || poem || intro ? [] : way.missing(place, text), text);
        }
      }
      const text = u.fill([place.event || '', ...place.titles].join(''), gift);
      assert.ok(!/[{}]/u.test(text), text);
    }
  }
  // 稱讚「課文學過的詞」一定要真的是這一課教過的詞
  assert.ok(!s.lesson_words.includes('不搭'), '「不搭」是我們的白話解釋，不是課文語詞');
  if (contrast || poem || intro) s.lesson_words.forEach((w) => assert.ok(taught.includes(w), `${id} 「${w}」不是這一課的語詞`));
}
console.log(`✅ 寫出改變：${lessons.length} 課的資料、組句、鷹架與存檔都正確`);
