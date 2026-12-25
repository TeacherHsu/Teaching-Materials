// 每一種「寫法」自己的句框、題目和提醒。流程在 activities/writingStudio.js，內容在課次 JSON。
//   steps：一個人連續做幾件事——我看到……，覺得……，於是……。（四下 1，沒寫 kind 就是這一種）
//   contrast：兩個角色願望一樣、做法不一樣——甲……，乙卻……。（四下 2）
import { buildSentence, cleanSlot, stripLead, trimEnds, hanCount, missingParts, repeatedOpening, changeOpening, withOrder } from './writingStudio.js';

const front = (text) => String(text || '').replace(/^[，。！？、；,.!?;\s]+/u, '');
const comma = (text) => (text && !/[，。]$/u.test(text) ? `${text}，` : text);
/** 一直去掉開頭，去到乾淨為止：孩子可能「小熊，一開始小熊……」連寫好幾次。 */
const peel = (text, once) => {
  let rest = text;
  for (let last = null; rest !== last;) { last = rest; rest = once(rest); }
  return rest;
};
/**
 * 寫的人自己又說了一次時間，去掉重複的，才不會說兩次。
 * 說法不完全一樣也算（「一開始」和「開始的時候，」），但後面要接標點或角色 who，才不會誤刪別的話。
 */
export function withoutWhen(when, text, who = []) {
  if (!when) return text;
  const t = front(text);
  const key = when.replace(/的時候|到了|[後了]/gu, '').slice(-2).replace('大', ''); // 開始、雨、個月、期天
  const near = t.match(new RegExp(`^([${when}的時候以後到了那天剛]{2,12}?)(?:[，,、]|(?=${[...who, '[他她牠]', '大家'].join('|')}))`, 'u'));
  if (near && near[1].includes(key)) return front(t.slice(near[0].length));
  return front(t.replace(new RegExp(`^${when.replace('一開始', '[一剛]開始')}(?:的時候|以後)?`, 'u'), ''));
}

const steps = (studio) => {
  const label = Object.fromEntries(studio.parts.map((p) => [p.key, p.label]));
  return {
    stations: ['看作者怎麼寫', '選一個地方', '一句一句寫', '連起來給人讀'],
    extraParts: [],
    giftFirst: true, // 先選小東西，場景裡一直看得到
    inOrder: false, // 先改哪裡由學生選，寫完再排先後
    finishAt: 'heart',
    toPlace: '去選一個地方',
    placeStem: '這兩個地方很久沒有人整理了。你想改變哪一個？',
    giftStem: (place) => `選一樣小東西，放進${place.name}。`,
    nextSpot: '再改變一個地方',
    blank: { see: '什麼', feel: '怎麼樣', act: '做什麼' },
    frame: (place, spot, answers) => ['我看到', { part: 'see' }, '，覺得', { part: 'feel' }, `，${answers.link}`, { part: 'act' }, '。'],
    build: (place, answers) => buildSentence(answers),
    clean: (place, part, text) => cleanSlot(part, text),
    spread: (place, part, text) => ({ [part]: text }),
    linksFor: (links) => links,
    linkHow: () => `中間的詞也可以換：${studio.links.join('、')}`,
    question: (place, spot, part) => ({ see: `看看${spot.name}，你看到什麼？`, feel: '看到這樣，你覺得怎麼樣？', act: '所以你動手做什麼？' }[part]),
    addIdea: (place, before, part, idea) => `${comma(before)}${{ see: '我看到', feel: '覺得', act: studio.links[0] }[part]}${idea}`,
    wholeStem: '三件事接成一句了。念一次，聽聽看順不順。',
    freeStem: (place, spot) => `這次自己寫一句：${spot.name}怎麼改變？`,
    freeLabel: (place, spot) => `寫一句${spot.name}的改變`,
    freeHow: '先說說看，再寫下來。忘了寫什麼，就點下面三個圖。',
    missing: (place, text) => missingParts(text).map((k) => label[k]),
    tip: () => '',
    praise: '你寫出了看到、覺得和動手。',
    placed: (spot) => `你看，${spot.name}變了！`,
    when: () => '',
    line: (text) => text,
    fitLead: (place, lead, text) => stripLead(lead, text),
    withLead: (place, lead, text) => lead + text,
    openingStem: (place) => `寫開頭：改變以前，${place.name}是什麼樣子？`,
    eventStem: () => '開頭有了！再加一句，說說發生了什麼事。',
    endingStem: (place) => `寫結尾：現在的${place.name}變成什麼樣子？`,
    heartStem: '最後一句寫你的心情。',
    /** 三句都用「我看到」開頭時，建議其中一句換個說法。 */
    vary(place, texts) {
      const hits = repeatedOpening(texts);
      if (!hits.length) return null;
      return { index: hits[1], stem: `有 ${hits.length} 句都用「我看到」開頭。這一句要不要換個開頭？`, options: studio.starters.map((s) => changeOpening(texts[hits[1]], s)) };
    },
  };
};

const contrast = () => {
  // 「卻」放在乙的後面，「可是」放在乙的前面：換詞的時候，位置要跟著換。
  // 寫的是「小松鼠的花盆……」「小松鼠家……」時，「卻」插不進去，改用「可是」。
  const joined = (place, link) => (link === '可是' ? `可是${place.b}` : `${place.b}${link}`);
  const ownsIt = (answers) => /^[的家]/u.test(answers.do || '');
  const linkOf = (answers) => (ownsIt(answers) ? '可是' : answers.link);
  /**
   * 句框已經有的字（時間、角色、接起來的詞）又打一次，都去掉。
   * 寧可多留，不可誤刪：「比不過」「不過去」的「不過」不是接起來的詞。
   */
  const clean = (place, part, text, spot) => {
    const head = part === 'think'
      ? new RegExp(`^(?:${place.a}|[他她牠](?!們))`, 'u')
      : new RegExp(`^(?:可是|但是|不過(?=[，,]|${place.b}|[他她牠])|而是|而(?=[，,]|${place.b}|[他她牠])|卻|${place.b}|[他她牠](?!們))`, 'u');
    const rest = peel(trimEnds(text), (t) => trimEnds(withoutWhen(spot?.when, t, [place.a, place.b]).replace(head, '')));
    return (part === 'think' ? trimEnds(rest.replace(/(?:可是|但是|[，,、；]\s*(?:不過|卻))$/u, '')) : rest).replace(/,\s*/gu, '，');
  };
  /** 乙的那一半從哪裡開始；沒寫到就是 -1。「看著小松鼠」的小松鼠不算。 */
  const turn = (place, text) => {
    const linked = text.search(new RegExp(`(?:可是|但是)${place.b}`, 'u'));
    const but = text.indexOf(`${place.b}卻`);
    const seen = /[看見到著和跟給對把比幫等問叫過慕歡請謝教陪找追]$/u.test(text.slice(0, Math.max(but, 0))); // 「看到小松鼠卻……」是甲看到乙
    const clause = text.match(new RegExp(`(^|[，。,、；])\\s*(?:不過|而)?${place.b}`, 'u'));
    const at = [linked, seen ? -1 : but, clause ? clause.index + clause[1].length : -1].filter((n) => n >= 0);
    return at.length ? Math.min(...at) : -1;
  };
  /** 「收到番茄種子以後，」只是把句框再說一次；「收到番茄很開心以後」多了自己的話，要留著。 */
  const received = (place, text) => {
    const m = text.match(/^收到([^，。,]{0,10}?)(?:以後|之後|後(?![來面天]))/u);
    const known = `${place.b}了這那些個禮物東西的它${(place.gifts || []).map((g) => g.phrase + g.name).join('')}`;
    return m && [...m[1]].every((c) => known.includes(c)) ? text.slice(m[0].length) : text;
  };
  const both = (place, text) => text.includes(place.a) && text.includes(place.b);
  return {
    stations: ['看作者怎麼寫', '選一個故事', '一句一句寫', '連起來給人讀'],
    extraParts: [{ key: 'link', label: '接起來的詞', icon: 'swap' }],
    giftFirst: false, // 故事後面才送東西
    inOrder: true, // 故事有先後，照順序寫
    finishAt: 'ending',
    toPlace: '去選一個故事',
    placeStem: '兩個朋友，願望一樣，做法不一樣。你想寫哪一個故事？',
    giftStem: (place) => `後來，${place.b}帶了一樣東西來找${place.a}。你想讓${place.b}帶什麼？`,
    nextSpot: '看下一張圖',
    blank: { think: '怎麼樣', do: '怎麼做' },
    frame: (place, spot, answers) => [`${spot.when}，${place.a}`, { part: 'think' }, `，${joined(place, linkOf(answers))}`, { part: 'do' }, '。'],
    build(place, answers, spot) {
      const one = { ...answers, think: clean(place, 'think', answers.think, spot), do: clean(place, 'do', answers.do, spot) };
      return `${place.a}${one.think}，${joined(place, linkOf(one))}${one.do}。`;
    },
    clean,
    /** 一格裡就寫完整句（「小熊一直想，小松鼠卻馬上做」）：兩格都幫他填好，不用再寫一次。 */
    spread(place, part, text, spot) {
      const at = part === 'think' || text.startsWith(place.a) ? turn(place, text) : -1;
      const think = at > 0 ? clean(place, 'think', text.slice(0, at), spot) : '';
      const act = at > 0 ? clean(place, 'do', text.slice(at), spot) : '';
      if (hanCount(think) < 2 || hanCount(act) < 2) return { [part]: text };
      const link = /^(?:可是|但是|不過)/u.test(text.slice(at)) ? '可是' : text.slice(at).startsWith(`${place.b}卻`) ? '卻' : null;
      return { think, do: act, ...(link ? { link } : {}) };
    },
    linksFor: (links, answers) => (ownsIt(answers) ? ['可是'] : links),
    linkHow: (place) => `中間的詞也可以換。「卻」放在${place.b}的後面，「可是」放在${place.b}的前面。`,
    question: (place, spot, part) => (part === 'think' ? `${spot.when}，${place.a}怎麼樣？` : `那${place.b}怎麼做？寫出不一樣的做法。`),
    /** 先寫甲、再寫乙。學生先點了乙的點子，甲的也會補在它前面。 */
    addIdea(place, before, part, idea) {
      const at = turn(place, before);
      if (part === 'do') return `${comma(before)}${at < 0 ? `${place.b}卻` : ''}${idea}`;
      const head = at < 0 ? before : before.slice(0, at);
      return `${comma(head)}${head.includes(place.a) ? '' : place.a}${idea}${at < 0 ? '' : `，${before.slice(at)}`}`;
    },
    wholeStem: '兩個朋友的不同，寫進同一句了。念一次，聽聽看順不順。',
    freeStem: (place, spot) => `這次自己寫一句：${spot.when}，${place.a}和${place.b}有什麼不一樣？`,
    freeLabel: (place) => `寫一句${place.a}和${place.b}的不同`,
    freeHow: '先說說看，再寫下來。忘了寫什麼，就點「一直想」或「馬上做」。',
    missing: (place, text) => [place.a, place.b].filter((who) => !text.includes(who)).concat(/卻|可是|但是|不過/u.test(text) ? [] : ['卻']),
    tip: (place, text) => (text.includes(`卻${place.b}`) ? `「卻」要放在${place.b}的後面：${place.b}卻……。想改就改，不改也可以按「寫好了」。` : ''),
    praise: '你寫出了兩個朋友的不同。',
    placed: (spot, last) => (last ? '三句都寫好了！' : '你看，故事往前走了！'),
    when: (spot) => spot.when,
    line: (text, spot) => withOrder(spot.when, text),
    /** 開頭、結尾已經有的字又打一次，去掉；學生自己寫了完整的一句，就留著他的句子。 */
    fitLead(place, lead, raw) {
      const t = front(raw).replace(/[，。、；,.;\s]+$/u, '');
      if (!lead.includes(place.a)) return stripLead(lead, t.replace(/^我也(?=覺得)/u, '')); // 最後的想法
      if (t.startsWith(lead)) return front(t.slice(lead.length));
      if (both(place, t)) return t;
      if (lead.endsWith('想')) {
        const many = /^(?:他們|她們|牠們|我們|大家(?![庭長族])|兩個朋友|[他她牠])(?!家|的)/u;
        const rest = t.replace(many, '').replace(new RegExp(`^(?:${place.a}|${place.b}|我)(?=[也都]?想)`, 'u'), '');
        const wish = rest.replace(/^[也都]?想/u, '');
        if (wish !== rest) return wish;
        return many.test(t) ? `都${rest.replace(/^都/u, '')}` : t;
      }
      return peel(t, (x) => front(received(place, x).replace(/^(?:後來|然後|於是|所以|也(?!許))/u, '')
        .replace(new RegExp(`^(?:${place.a}|他們|她們|牠們|[他她牠])(?![的和跟家])`, 'u'), '')));
    },
    withLead(place, lead, text) {
      const own = text.startsWith(place.a) || text.startsWith(place.b);
      if (!lead.includes(place.a)) return lead + text;
      if (both(place, text)) return text;
      if (lead.endsWith('想')) return own ? text : /^都(?!市)/u.test(text) ? `${place.a}和${place.b}${text}` : lead + text;
      if (text.startsWith('收到')) return place.a + text;
      return (own || /^(?:也許|[他她牠]家)/u.test(text) ? lead.replace(/也$/u, '') : lead) + text;
    },
    openingStem: (place) => `寫開頭：${place.a}和${place.b}都想做什麼？`,
    eventStem: (place) => `故事往下走了。看看${place.a}收到什麼。`,
    endingStem: (place) => `寫結尾：${place.a}收到以後，怎麼做？`,
    heartStem: '最後一句寫你的想法。',
    /** 兩句以上都用「卻」時，建議其中一句換成「可是」。 */
    vary(place, texts) {
      const but = `，${place.b}卻`;
      const hits = texts.map((t, i) => (t.split(but).length === 2 ? i : -1)).filter((i) => i >= 0);
      if (hits.length < 2) return null;
      return { index: hits[1], stem: `有 ${hits.length} 句都用「卻」。這一句要不要換成「可是」？`, options: [texts[hits[1]].replace(but, `，可是${place.b}`)] };
    },
  };
};

const KINDS = { steps, contrast };
export const patternOf = (studio) => (KINDS[studio.kind] || steps)(studio);
