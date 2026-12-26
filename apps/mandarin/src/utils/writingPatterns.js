// 每一種「寫法」自己的句框、題目和提醒。流程在 activities/writingStudio.js，內容在課次 JSON。
//   steps：一個人連續做幾件事——我看到……，覺得……，於是……。（四下 1，沒寫 kind 就是這一種）
//   contrast：兩個角色願望一樣、做法不一樣——甲……，乙卻……。（四下 2）
//   poem：一節三小句——我……，像……，……。三節用一樣的寫法，就是一首小詩。（四下 3）
//   intro：介紹一樣東西——名字＋樣子，怎麼做，希望吃的人……。先總說，再介紹三種，最後總結。（四下 4）
import { buildSentence, cleanSlot, stripLead, trimEnds, hanCount, missingParts, repeatedOpening, changeOpening, withOrder } from './writingStudio.js';

const front = (text) => String(text || '').replace(/^[，。！？、；,.!?;\s]+/u, '');
const comma = (text) => (text && !/[，。]$/u.test(text) ? `${text}，` : text);
/** 一小句寫一行也可以：換行的地方補上逗號。 */
const oneLine = (text) => String(text || '').trim().replace(/([，。！？、；,.!?;]?)[^\S\n]*\n\s*/gu, (m, mark) => mark || '，');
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

const poem = () => {
  const label = { do: '做什麼', like: '像什麼', good: '厲害的地方' };
  const SIMILE = '(?:就|好|很)?像(?:是(?!非))?';
  /** 自己打了招呼又介紹自己：「老師好，我是……」。用說的常常沒有標點，也算。 */
  const HELLO = '^([^，,！!。]{0,8}?(?:好|哈囉|嗨|安)[啊呀喔哦囉]?)';
  const OWN_HELLO = new RegExp(`${HELLO}(?:[，,！!、\\s]+我|我(?:是|叫|的名字))`, 'u');
  /** 句子已經有主角（我們、大家……）時，前面不再加「我」。 */
  /** 寫的人就是這隻動物：「小螞蟻搬」「牠搬」都是「我搬」。「螞蟻窩」「他的」「他幫我」說的是別的，不動。 */
  const names = (place) => `(?:${place.name}|${place.name.replace(/^小/u, '')})`;
  const self = (place) => `(?:我(?!們)|${names(place)}(?![們窩洞巢家王后人卵蛋媽爸寶朋姐姊哥弟妹爺奶]|大[王隊軍哥姐])|[他她牠](?![們的人鄉國倆家幫給叫請把被跟和對讓教帶陪])(?!.*我))`;
  /** 先說時間再說我：「晚上我會飛」「有一天，我……」。 */
  const WHEN_I = '(?:在|到|當|每[天次]|有一?[天次]|有時|今天|昨天|早上|晚上|白天|半夜|中午|下午|平常|天[黑亮]|夜|[春夏秋冬]天|下雨|刮風|如果)[^，,。]{0,10}[，,]?我(?![們的家])';
  /** 句子已經有主角（我們、大家、它……）時，前面不再加「我」。 */
  const others = (place, text) => new RegExp(`^(?:我們|[他她牠它]|${names(place)}|大家(?![庭長族風閨])|別人|朋友|同伴|同學|誰|每[個隻位]|${WHEN_I})`, 'u').test(text || '');
  const subject = (place, text) => (others(place, text) ? '' : '我');
  /** 前面幾格的字又抄一次（「我搬餅乾，像……」），只留這一格要寫的。要一字不差才去掉。 */
  const dropCopied = (place, part, text, answers) => {
    const quote = (s) => s.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
    if (part === 'do' || !answers?.do) return text;
    const act = `(?:(?:我|${names(place)})?${quote(answers.do)}[，,。\\s]*)`;
    if (part === 'like') return text.replace(new RegExp(`^${act}(?=${SIMILE})`, 'u'), '');
    return answers.like ? text.replace(new RegExp(`^${act}?${SIMILE}${quote(answers.like)}(?:[，,。\\s]+|$)`, 'u'), '') : text;
  };
  /** 自己又打了「我」「像」，去掉；「像極了」「像樣」是別的詞，要留著。 */
  const clean = (place, part, raw, spot, answers) => {
    const text = dropCopied(place, part, trimEnds(raw), answers);
    if (part === 'do') return peel(trimEnds(text), (t) => trimEnds(t.replace(new RegExp(`^${self(place)}`, 'u'), ''))).replace(new RegExp(`[，,]\\s*${SIMILE}$`, 'u'), '').replace(/,\s*/gu, '，');
    if (part === 'like') return peel(trimEnds(text), (t) => trimEnds(t.replace(new RegExp(`^(?:我(?!們))?(?:(?:覺得|感覺|看起來)[，,]?)*${SIMILE}(?![極樣話])`, 'u'), ''))).replace(/,\s*/gu, '，');
    return trimEnds(text).replace(/,\s*/gu, '，');
  };
  /** 「像……」從哪裡開始：前面是標點，或後面接「一輛、一位」。想像、畫像、好像在飛都不算。 */
  const simile = (text) => {
    const found = text.match(new RegExp(`(^|[，,。、；！!\\s])(?:我(?!們))?(?:看起來)?${SIMILE}(?![極樣話])`, 'u'));
    const near = text.match(/(?:就|好|很)?像(?=[一兩][隻位輛列條架朵片顆支枝棵艘座個匹台臺盞把道陣群串面張塊頭團])/u);
    const at = [found ? found.index + found[1].length : -1, near && !/[想畫雕銅影偶]$/u.test(text.slice(0, near.index)) ? near.index : -1].filter((n) => n >= 0);
    return at.length ? Math.min(...at) : -1;
  };
  /** 「像極了小貨車」「眼睛像燈泡」自己就有「像」，前面不再加。逗號後面的「像」不算。 */
  const linked = (link, like) => (/^像極|^[^，,。；！!]*[^，,。；！!想畫雕銅影偶好就圖蠟錄肖一位個隻台片顆艘]像(?![極樣話])/u.test(like || '') ? '' : link);
  /** 第一個標點前、後各是什麼。 */
  const cut = (text) => { const at = text.search(/[，,。；！!]/u); return at < 0 ? [text, ''] : [text.slice(0, at), front(text.slice(at))]; };
  /** 把整節拆成：做什麼、像什麼、後面的話。合起來就是原來的字，不刪也不改。 */
  const split = (text) => {
    const at = simile(text);
    if (at < 0) return { head: text, like: '', rest: '' };
    const end = text.slice(at).search(/[，,。；！!]/u);
    return end < 0 ? { head: text.slice(0, at), like: text.slice(at), rest: '' } : { head: text.slice(0, at), like: text.slice(at, at + end + 1), rest: text.slice(at + end + 1) };
  };
  return {
    stations: ['看作者怎麼寫', '選一隻動物', '一節一節寫', '連起來給人讀'],
    extraParts: [],
    giftFirst: false,
    inOrder: true,
    verse: true, // 一小句排一行
    work: { name: '小詩', unit: '首' },
    replies: ['我想投給這隻動物，因為：', '我最喜歡的一句是：'],
    finishAt: 'ending',
    toPlace: '去選一隻動物',
    placeStem: '動物大王還在找動物之星。這兩隻動物想參加，可是不知道怎麼介紹自己。你想幫誰寫？',
    nextSpot: '看下一張圖',
    toJoin: '把三節連起來',
    blank: { do: '做什麼', like: '什麼', good: '厲害在哪裡' },
    // start、end：填好以後，「我」「像」和標點跟著那一格走，和示範句長得一樣，手機上也不會單獨掉一行
    frame: (place, spot, answers) => [{ part: 'do', start: subject(place, answers.do), end: '，' }, '\n', { part: 'like', start: linked(answers.link, answers.like), end: '，' }, '\n', { part: 'good', end: '。' }],
    build(place, answers) {
      const act = clean(place, 'do', answers.do);
      const like = clean(place, 'like', answers.like);
      return `${subject(place, act)}${act}，${linked(answers.link, like)}${like}，${clean(place, 'good', answers.good)}。`;
    },
    clean,
    /**
     * 一格裡就寫了兩、三小句：還空著的格子也幫他填好，不用再寫一次。
     * 已經有字的格子不蓋掉，整段留在這一格——學生寫過的話不會不見。
     */
    spread(place, part, text, spot, answers = {}) {
      const taken = (key, value) => Boolean(answers[key]) && answers[key] !== value;
      const { head, like: raw, rest } = split(text);
      const like = clean(place, 'like', raw);
      const act = clean(place, 'do', head);
      const last = clean(place, 'good', rest);
      const [link] = raw.match(/好像|就像/u) || [];
      // 「我的樣子像……」是一句話，不拆
      const whole = hanCount(act) >= 2 && hanCount(like) >= 2 && !/(?:覺得|感覺|樣子|身體|看起來)$/u.test(head);
      const tail = hanCount(last) >= 2 && !taken('good', last) ? { like, good: last } : { like: last ? `${like}，${last}` : like };
      if (part === 'do') return whole && !taken('like', tail.like) ? { do: act, ...tail, ...(link ? { link } : {}) } : { do: text };
      if (part === 'like') {
        // 在這一格又寫了「我……，像……」：前半句併回第一格。中間沒有標點的（「我力氣大像……」）整句留在這一格
        if (whole && /[，,。；！!]\s*$/u.test(head) && (others(place, head) || new RegExp(`^${self(place)}`, 'u').test(head))) {
          const before = answers.do || '';
          const both = !before || act.includes(before) ? act : before.includes(act) ? before : `${before}，${act.startsWith('的') ? '我' : ''}${act}`;
          return { do: both, ...tail, ...(link ? { link } : {}) };
        }
        const [first, after] = cut(text);
        return hanCount(first) >= 2 && hanCount(after) >= 2 && !taken('good', after) ? { like: first, good: after } : { like: text };
      }
      return { [part]: text };
    },
    linksFor: (links, answers) => (linked('像', answers.like) ? links : links.slice(0, 1)),
    linkHow: () => '中間的詞也可以換：像、好像、就像。',
    question: (place, spot, part) => ({ do: `你就是${place.name}。看看圖，你在做什麼？`, like: '這樣看起來像什麼？找一找有一樣的地方。', good: '這樣很厲害！厲害在哪裡？' }[part]),
    /** 點子的先後不管怎麼點，都排成：做什麼、像什麼、厲害的地方。 */
    addIdea(place, text, part, idea, spot) {
      const before = text.replace(/。$/u, '，'); // 後面還要接，先不收尾
      if (part === 'do' && new RegExp(`^(?:我|${names(place)})$`, 'u').test(before)) return before + idea;
      if (part === 'like' && /(?:^|[^想畫雕銅影偶])像$/u.test(before)) return before + idea;
      if (part === 'like' && before === '我') return `我像${idea}`;
      if (part === 'good') return `${comma(before)}${idea}`;
      const { head, like, rest } = split(before);
      if (like) {
        if (part === 'do') return `${head ? comma(head) : '我'}${idea}，${like}${rest}`;
        return `${head}${comma(like)}像${idea}${rest ? `，${front(rest)}` : ''}`;
      }
      // 先點了「厲害的地方」：另外兩樣要插在它前面；自己寫的字不搬動
      const at = Math.min(...(spot?.good || []).map((g) => before.indexOf(g)).filter((n) => n >= 0), before.length);
      const [lead, after] = [before.slice(0, at), before.slice(at)];
      return `${comma(lead)}${part === 'like' ? '像' : lead ? '' : '我'}${idea}${after ? `，${after}` : ''}`;
    },
    wholeStem: '三小句排成一節了。念一次，聽聽看順不順。',
    freeStem: (place, spot) => `這一節自己寫：${place.name}${spot.name}。`,
    freeLabel: (place, spot) => `寫一節${place.name}${spot.name}`,
    freeHow: '先說說看，再寫下來。忘了寫什麼，就點下面三個圖。',
    tidy: oneLine,
    missing(place, text) {
      const { head, like, rest } = split(text);
      if (!like) return /彷彿|好比|一樣|像/u.test(text.replace(/[想畫雕銅影偶]像/gu, '')) ? [] : [label.like];
      return hanCount(rest) >= 2 || head.split(/[，,。；！!]/u).filter((t) => hanCount(t) >= 2).length > 1 ? [] : [label.good];
    },
    tip: () => '',
    praise: '你寫出了做什麼、像什麼和厲害的地方。',
    placed: (spot, last) => (last ? '三節都寫好了！' : '這一節放好了！'),
    when: () => '',
    line: (text) => text,
    /** 開頭、結尾已經有的字又打一次，去掉；寫的是完整的一句，就留著他的句子。 */
    fitLead(place, lead, raw) {
      const t = front(raw).replace(/[，。、；,.;\s]+$/u, '');
      if (lead.startsWith('大家好')) {
        if (!/^大家好[，,！!、\s]*我是/u.test(t) && OWN_HELLO.test(t)) return t.replace(new RegExp(`${HELLO}(?=我)`, 'u'), '$1，');
        return stripLead(lead, t).replace(/^(?:你們好|你好|哈囉|嗨)[，,！!、\s]*/u, '').replace(/^是(?![非否])/u, '');
      }
      const rest = stripLead(lead, t);
      if (rest === t && /^請/u.test(t)) return t;
      return rest.replace(lead.startsWith('請') ? /^因為/u : /^(?:可是|但是|但(?=[我他她牠])|不過(?=[，,我])|卻(?!步))[，,]?/u, '').replace(new RegExp(`^${self(place)}`, 'u'), '');
    },
    withLead(place, lead, text) {
      if (lead.startsWith('大家好')) {
        if (OWN_HELLO.test(text)) return text;
        if (/^(?:我|大家)/u.test(text)) return `大家好，${text}`;
        // 「很高興認識你們」「會搬東西」接「我」；「會搬東西的小螞蟻」接「我是」
        return /^(?:很|會|能|可以|喜歡|愛|有|住|最)/u.test(text) && !/的/u.test(text) && !new RegExp(names(place), 'u').test(text) ? `大家好，我${text}` : lead + text;
      }
      if (lead.startsWith('請') ? /^請/u.test(text) : /可是|但是|[，,]不過/u.test(text)) return others(place, text) || /^請/u.test(text) ? text : `我${text}`;
      return (others(place, text) ? lead.replace(/我$/u, '') : lead) + text;
    },
    openingStem: (place) => `寫開頭：跟大家打招呼，說說你是什麼樣的${place.name}。`,
    eventStem: () => '',
    endingStem: (place) => `寫結尾：${place.ending.lead.split('，')[0].replace('我', '你')}，可是也有很棒的地方。是什麼？`,
    heartStem: '最後一句：請大家選你。',
    vary: () => null, // 三節用一樣的寫法，念起來才有節奏，不建議換
  };
};

const intro = () => {
  const label = { look: '樣子', make: '怎麼做', wish: '心意' };
  const nameOf = (spot) => `(?:${spot.name}|${spot.name.slice(-2)})`; // 「星星米糕」「米糕」說的是同一樣
  /** 句框前面已經有名字：「星星米糕黃黃的」「它黃黃的」「這個米糕黃黃的」都只留「黃黃的」。 */
  const subject = (spot) => `(?:(?:[這那][個種塊碗顆條份些])?${nameOf(spot)}(?![店攤])|[這那][個種塊碗顆條份](?:米食|點心|東西|(?=[像是有很用要，,]))|[它牠]們?|這(?=是|裡面))`;
  /** 「希望大家健康」「希望你喜歡」自己說了是誰，就不再加「吃的人」。 */
  const WHO = /^(?:大家|每一?[個位]|所有|[你您]|我|[他她牠]|吃[了過到完]|吃的人們|客人|小朋友|小孩|大人|同學|朋友|老師|家人|全家|全世界|人們|人人|爸|媽|爺|奶|阿|哥|姐|姊|弟|妹)/u;
  /** 「代表身體健康」自己就接得起來，前面不再加「希望」。 */
  const MEAN = /^(?:代表|表示|象徵)/u;
  const lead = (answers) => (MEAN.test(answers.wish || '') ? '' : `${answers.link}${WHO.test(answers.wish || '') ? '' : '吃的人'}`);
  /** 心意從哪裡開始；沒寫到就是 -1。用說的常常沒有標點，「希望大家」「祝你」也算。 */
  const wishAt = (text) => {
    const m = text.match(/(^|[，,。、；！!\s])[我也]*(?:希望|祝|盼望|代表|表示|象徵)/u);
    const near = text.search(/[我也]{0,2}(?:希望|祝福?)(?=吃的人|大家|每一?[個位]|[你您])/u);
    const at = [m ? m.index + m[1].length : -1, near].filter((n) => n >= 0);
    return at.length ? Math.min(...at) : -1;
  };
  /** 做法從哪裡開始：前面要有標點，後面接「用、裡面、加、包……」。 */
  const makeAt = (text) => {
    const m = text.match(/[，,。；！!\s]\s*(?=[它是也]?(?:用|裡面|把|加|包|先|由|做法|要(?:用|先|放|把|蒸|煮|煎|捲|捏)))/u);
    return m ? m.index + m[0].length : -1;
  };
  /** 前面幾格的字又抄一次，只留這一格要寫的。要一字不差才去掉。 */
  const dropCopied = (part, text, spot, answers) => {
    const quote = (s) => s.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
    const before = { look: [], make: ['look'], wish: ['look', 'make'] }[part].map((k) => answers?.[k]).filter(Boolean);
    return before.reduce((rest, said) => rest.replace(new RegExp(`^${nameOf(spot)}?${quote(said)}(?:[，,。；\\s]+|$)`, 'u'), ''), text);
  };
  const clean = (place, part, raw, spot, answers) => {
    const text = dropCopied(part, trimEnds(raw), spot, answers).replace(/,\s*/gu, '，');
    if (part !== 'wish') return peel(trimEnds(text), (t) => trimEnds(t.replace(new RegExp(`^${subject(spot)}`, 'u'), '')));
    return peel(trimEnds(text), (t) => trimEnds(t.replace(/^我?也?(?:希望|盼望|祝福(?=吃|大家|每|[你您])|祝(?!福))/u, '').replace(/^吃的人(?!們)/u, '')));
  };
  return {
    stations: ['看作者怎麼寫', '選一個攤子', '一種一種寫', '連起來給人讀'],
    extraParts: [],
    giftFirst: false,
    inOrder: true, // 客人一張圖比一張圖多，照順序寫
    work: { name: '介紹單', unit: '張' },
    replies: ['我最想吃的點心是：', '我最喜歡的一句是：'],
    finishAt: 'ending',
    toPlace: '去選一個攤子',
    placeStem: '米食市集快開始了。點心前面的卡片還是空白的，客人不知道那是什麼。你想幫哪一個攤子寫？',
    nextSpot: '寫下一種點心',
    toJoin: '把三種連起來',
    blank: { look: '什麼樣子', make: '怎麼做', wish: '怎麼樣' },
    // 標點跟著那一格走，手機上不會單獨掉一行
    frame: (place, spot, answers) => [spot.name, { part: 'look', end: '，' }, { part: 'make', end: '，' }, { part: 'wish', start: lead(answers), end: '。' }],
    build(place, answers, spot) {
      const one = { ...answers };
      Object.keys(label).forEach((part) => { one[part] = clean(place, part, answers[part], spot); });
      return `${spot.name}${one.look}，${one.make}，${lead(one)}${one.wish}。`;
    },
    clean,
    /**
     * 一格裡就寫了兩、三小段：還空著的格子也幫他填好，不用再寫一次。
     * 已經有字的格子不蓋掉，整段留在這一格——學生寫過的話不會不見。
     */
    spread(place, part, text, spot, answers = {}) {
      const at = wishAt(text);
      const head = at < 0 ? text : text.slice(0, at);
      const pieces = [];
      if (part === 'wish') {
        if (at <= 0 || hanCount(head) < 2) return { wish: text };
        // 「天天開心，希望大家健康」兩小句都是心意；前半真的在講做法，才搬到「怎麼做」
        if (!/用(?![心功])|裡面|加[了上入]|包[著了]|做[的成]|[蒸煮煎捲拌捏]/u.test(head) && !new RegExp(`^${subject(spot)}`, 'u').test(head)) return { wish: text };
        const front = clean(place, 'make', head, spot, answers);
        const before = answers.make || '';
        return { make: !before || front.includes(before) ? front : before.includes(front) ? before : `${before}，${front}`, wish: clean(place, 'wish', text.slice(at), spot) };
      }
      const cut = part === 'look' ? makeAt(head) : -1;
      pieces.push([part, cut < 0 ? head : head.slice(0, cut)]);
      if (cut >= 0) pieces.push(['make', head.slice(cut)]);
      if (at >= 0) pieces.push(['wish', text.slice(at)]);
      if (hanCount(pieces[0][1]) < 2) return { [part]: text };
      const out = {};
      let last = part;
      for (const [key, raw] of pieces) {
        const value = clean(place, key, raw, spot);
        if (key === part || (hanCount(value) >= 2 && (!answers[key] || answers[key] === value))) { out[key] = value; last = key; } else out[last] = `${out[last]}，${trimEnds(raw)}`;
      }
      return out;
    },
    linksFor: (links, answers) => (MEAN.test(answers.wish || '') ? links.slice(0, 1) : links),
    linkHow: () => '「希望」也可以換成「祝」。',
    question: (place, spot, part) => ({ look: `看看圖，${spot.name}長什麼樣子？`, make: `${spot.name}是怎麼做的？裡面有什麼？`, wish: '你想把什麼祝福送給吃的人？' }[part]),
    /** 點子的先後不管怎麼點，都排成：樣子、怎麼做、心意。 */
    addIdea(place, text, part, idea, spot) {
      const before = text.replace(/。$/u, '，'); // 後面還要接，先不收尾
      const at = wishAt(before);
      if (part === 'wish') {
        if (/(?:希望|祝|盼望)(?:吃的人)?$/u.test(before)) return `${before}${before.endsWith('吃的人') ? '' : '吃的人'}${idea}`;
        return `${comma(before)}${at < 0 ? '' : '也'}希望吃的人${idea}`;
      }
      const head = at < 0 ? before : before.slice(0, at);
      const tail = at < 0 ? '' : before.slice(at);
      // 先點了「怎麼做」：樣子要插在它前面；自己寫的字不搬動
      const cut = part === 'look' ? Math.min(...spot.make.map((m) => head.indexOf(m)).filter((n) => n >= 0), head.length) : head.length;
      const [first, rest] = [head.slice(0, cut), trimEnds(head.slice(cut))];
      const start = !first ? spot.name : new RegExp(`^${nameOf(spot)}[是，,]?$`, 'u').test(first) ? first.replace(/[，,]$/u, '') : comma(first);
      return [start + (start.endsWith('是') ? idea.replace(/^是/u, '') : idea), rest, tail].filter(Boolean).join('，');
    },
    wholeStem: '一種點心介紹好了。念一次，聽聽看順不順。',
    freeStem: (place, spot) => `這一種自己寫：介紹${spot.name}。`,
    freeLabel: (place, spot) => `介紹${spot.name}`,
    freeHow: '先說說看，再寫下來。忘了寫什麼，就點下面三個圖。',
    tidy: oneLine,
    missing(place, text, spot) {
      const at = wishAt(text);
      const head = at < 0 ? text : text.slice(0, at);
      return [
        spot && !new RegExp(nameOf(spot), 'u').test(text) ? spot.name : '',
        /[像色圓方尖白黃紅綠黑藍紫金大小軟脆胖扁長直亮角片]|樣子|看起來|形狀/u.test(head) ? '' : label.look,
        /[用加包做蒸煮煎烤炸捏捲拌切壓磨]|裡面/u.test(head) ? '' : label.make,
        at >= 0 || /希望|祝|代表|心意/u.test(text) ? '' : label.wish,
      ].filter(Boolean);
    },
    tip: () => '',
    praise: '你寫出了樣子、怎麼做和心意。',
    placed: (spot, last) => (last ? '三種點心都有介紹了！' : '你看，客人來了！'),
    when: () => '',
    line: (text) => text,
    /** 開頭、結尾已經有的字又打一次，去掉；寫的是完整的一句，就留著他的句子。 */
    fitLead(place, lead0, raw) {
      const t = front(raw).replace(/[，。、；,.;\s]+$/u, '');
      if (lead0.startsWith('無論')) {
        const rest = stripLead(lead0, t);
        return rest === t && /^(?:無論|不管|不論)/u.test(t) ? t : rest.replace(/^都(?!市)/u, '');
      }
      if (lead0.startsWith('我最想')) return t.replace(/^(?:我?最?想要?)?請(?!問)|^我?最?想要?(?=[送給帶做買自])/u, '').replace(/^我(?=自己)/u, '');
      return stripLead(lead0, t);
    },
    withLead(place, lead0, text) {
      if (lead0.startsWith('無論')) {
        if (/^(?:無論|不管|不論)/u.test(text)) return text;
        // 「大家都喜歡」「你會喜歡」自己有主角：「都」要放在主角後面
        const who = text.match(/^(?:大家|[你您我](?:們)?|客人|吃的人|每一?個人|[他她牠]們?|小[^，]{1,2}(?=[都也會很]))/u);
        if (!who) return lead0 + text;
        const rest = text.slice(who[0].length);
        if (/^[的跟和]/u.test(rest) || (!rest.includes('都') && !/^[會很能可要想喜]/u.test(rest))) return text;
        return `${lead0.replace(/都$/u, '')}${who[0]}${rest.includes('都') ? '' : '都'}${rest}`;
      }
      if (lead0.startsWith('我最想')) {
        // 自己寫了完整的一句才不加開頭；「我的家人」「我媽媽」「我最愛的人」是人，要接在「我最想請」後面
        const own = /^因為|^我(?:也|很|最|真的?|一定|就)*(?:(?:想(?!念)|要|會|希望)|(?:愛|喜歡)(?!的|[^，]*的人))|^[^因]*我(?:也|很|最)*(?:想|要|會)請/u.test(text);
        if (own) return text;
        return (/^(?:[送給帶做買]|自己[^，]*吃)/u.test(text) ? '我最想' : lead0) + text;
      }
      return text.includes(place.name) || /^歡迎/u.test(text) ? text : lead0 + text;
    },
    openingStem: (place) => `寫開頭：先告訴客人，${place.name}賣什麼。`,
    eventStem: () => '',
    endingStem: () => '寫結尾：客人不知道要選哪一種。你想跟客人說什麼？',
    heartStem: '最後一句：你最想請誰吃？為什麼？',
    /** 兩種以上都用「希望」時，建議其中一種換成「祝」。 */
    vary(place, texts) {
      const hits = texts.map((t, i) => (t.split(/，希望(?=吃的人|大家|[你您]|每)/u).length === 2 ? i : -1)).filter((i) => i >= 0);
      if (hits.length < 2) return null;
      return { index: hits[1], stem: `有 ${hits.length} 種都用「希望」。這一種要不要換成「祝」？`, options: [texts[hits[1]].replace(/，希望(?=吃的人|大家|[你您]|每)/u, '，祝')] };
    },
  };
};

const KINDS = { steps, contrast, poem, intro };
export const patternOf = (studio) => (KINDS[studio.kind] || steps)(studio);
