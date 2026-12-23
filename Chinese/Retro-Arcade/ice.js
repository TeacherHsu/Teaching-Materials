// 敲冰找錯字（字音字形）。
// 玩法參考「拿鎚子敲冰塊往上爬」的經典動作遊戲類型；角色、畫面、關卡都是本站自己做的。
// 每一層冰牆是一個語詞，其中一個字寫錯了：①看注音、聽語詞，敲掉寫錯的那塊冰；②從形似字裡選回正確的字補上，
// 冰牆修好就往上爬一層。敲錯會被上面掉下來的冰塊砸到頭（提示自己再看一次）。
// 題目來自形似字跑酷已逐題審過的錯字（tools/build_data.py）。
(function () {
  'use strict';
  const C = window.ArcadeCore;
  const U = window.ArcadeUI;
  const { h, $ } = U;
  const GAME = 'ice';
  const TITLE = '敲冰找錯字';

  // 口語台詞：每種情況好幾句輪流說（U.line 不會連續說同一句）
  const L = {
    intro: ['這一排冰塊裡，有一個字寫錯了。找到它，用力敲下去！'],
    prompt: ['聽聽看：{w}', '這一層是：{w}', '來，下一個：{w}', '仔細看喔，{w}', '{w}。錯字躲在哪裡呢？'],
    found: ['抓到了！就是這個字！', '眼睛好利喔，一下就找到！', '砰！錯字被敲掉了！', '厲害，被你發現了！', '沒錯，就是它在搗蛋！'],
    bonk: ['哎呀，被冰塊砸到了！這個字是對的啦，再找找看。', '唉唷！這塊冰是好的，錯字躲在別的地方。', '咚！砸到頭了。這個字沒寫錯喔，再看一次。'],
    bonkHint: '每塊冰下面出現注音了，一個字一個字對照念念看。',
    reveal1: ['沒關係，我們一起看：錯的是亮起來的這一塊，敲它一下！', '來，幫你圈出來了，敲亮起來的那塊冰。'],
    ask2: ['那正確的字是哪一個呢？', '要補哪個字回去？', '選一個對的字，把冰牆修好！'],
    bonk2: ['哎呀，冰塊又掉下來了！不是這個字喔。', '咚！這個字長得很像，可是不對喔。', '唉唷，差一點點！換一個看看。'],
    bonk2Hint: '想想「{w}」是什麼意思，哪個字的部首跟意思有關？',
    reveal2: ['我們一起看，亮起來的就是正確的字，點它補上去。', '來，就是亮起來的這個字，把它放回去！'],
    good: ['太強了！一次就修好！', '讚喔！冰牆修好了，往上爬！', '好厲害，又爬高一層了！', '漂亮！一次就對！', '哇，你是修冰牆高手耶！'],
    helped: ['有看提示也找到了，很棒喔！', '修好了！下次一定更快！', '找到了！越來越熟了喔。'],
    learned: ['一起修好了，記住它的樣子喔！', '沒關係，這個字我們學起來了！', '慢慢來，這一層我們一起爬上去！'],
  };

  let bank, settings, deck, stats, goal, done, streak = 0, zhuyinOn = true, firstAsk = true;
  let ctx, climb = 0, current = null;

  // ---------- 像素舞台：冰山上一層一層的冰台，小登山家站在目前這一層 ----------
  const floorAt = (level, f) => Math.round(88 - (f - Math.max(0, level - 2)) * 26);  // 層距 26，鏡頭跟著往上捲
  // pose：climber／climberHurt／climberCheer；chunk：掉下來的冰塊 {y} 或碎片 {shards}
  function draw(level, { hop = 0, pose = 'climber', chunk = null, shakeX = 0, dizzy = false } = {}) {
    const W = 192, H = 96;
    ctx.fillStyle = '#7ec8f0'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#a8dcf5'; ctx.fillRect(0, 0, W, 24);
    ctx.fillStyle = '#c4e7f8'; ctx.fillRect(0, 0, W, 10);
    ctx.fillStyle = '#e9f6fc';
    for (let x = 0; x < W; x += 2) {
      const y = 40 + Math.round(10 * Math.abs(Math.sin((x + 20) / 34)));
      ctx.fillRect(x, y, 2, H - y);
    }
    const cam = Math.max(0, level - 2);
    for (let f = Math.max(0, Math.floor(cam) - 1); f <= cam + 4; f++) {
      const y = floorAt(level, f);
      if (y < -8 || y > H + 8 || f > goal) continue;
      const fixed = f <= done;
      for (let x = 24; x < 168; x += 12) {
        ctx.fillStyle = fixed ? '#d6f1ff' : '#b9e3f6'; ctx.fillRect(x, y, 12, 8);
        ctx.fillStyle = '#5aa9d6'; ctx.fillRect(x, y + 7, 12, 1); ctx.fillRect(x + 11, y, 1, 8);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 1, y + 1, 4, 1);
      }
      if (f === goal) U.drawSprite(ctx, 'flag', 140, y - 16);
    }
    const cy = floorAt(level, level) - 16 - Math.round(Math.sin(hop * Math.PI) * 10);
    U.drawSprite(ctx, pose, 88 + shakeX, cy);
    if (dizzy) {                                        // 頭上冒兩顆小星星
      ctx.fillStyle = '#f2c14e';
      for (const [dx, dy] of [[84, -4], [102, -6]]) { ctx.fillRect(dx, cy + dy, 3, 1); ctx.fillRect(dx + 1, cy + dy - 1, 1, 3); }
    }
    if (chunk) {                                        // 掉下來的冰塊，砸到頭就碎成四片
      ctx.fillStyle = '#d6f1ff';
      if (chunk.shards == null) {
        ctx.fillRect(91, chunk.y, 10, 8);
        ctx.fillStyle = '#5aa9d6'; ctx.fillRect(91, chunk.y + 7, 10, 1); ctx.fillRect(100, chunk.y, 1, 8);
      } else {
        const s = chunk.shards;
        for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 0.4], [1, 0.4]]) ctx.fillRect(Math.round(94 + dx * (2 + s * 14)), Math.round(cy - 4 + dy * s * 10), 4, 3);
      }
    }
  }
  async function climbUp() {
    const from = climb; climb += 1;
    await U.tween(800, (t) => draw(from + t, { hop: t, pose: 'climberCheer' }));
    draw(climb, { pose: 'climberCheer' });
    await U.hold(350);
    draw(climb);
  }
  // 敲錯：上面掉一塊冰砸到頭、暈一下。減少動態時不播掉落，但仍停在「被砸到」的姿勢一下子。
  async function bonk() {
    U.sfx.bonk();
    const head = floorAt(climb, climb) - 16;
    await U.tween(380, (t) => draw(climb, { chunk: { y: Math.round(-10 + t * (head - 6)) } }));
    await U.tween(320, (t) => draw(climb, { pose: 'climberHurt', chunk: t < 1 ? { shards: t } : null, shakeX: t < 1 ? (Math.round(t * 8) % 2 ? 1 : -1) : 0, dizzy: true }));
    draw(climb, { pose: 'climberHurt', dizzy: true });
    await U.hold(600);
    draw(climb);
  }

  // ---------- 一題 ----------
  function hud(q) {
    $('floor').textContent = `第 ${done} 層／${goal} 層`;
    const l = bank.lessons.find((x) => x.no === q.item.lesson);
    $('lesson').textContent = streak >= 2 ? `★ 連對 ${streak} 題` : (l ? `第${l.no}課 ${l.title}` : '');
    $('lesson').classList.toggle('streak', streak >= 2);
  }
  function setFeedback(kind, text, say = text, opts) {
    const f = $('feedback');
    f.className = `feedback ${kind || ''}`; f.textContent = text;
    if (say) U.speak(say, opts);
  }
  function setTask(text, say) {
    $('task').textContent = text;
    $('taskSpeak').replaceChildren(U.speakBtn(say, '念題目給我聽'));
  }
  function wordZy(q) {
    $('wordZy').replaceChildren(
      U.speakBtn(() => q.item.word, '念這個語詞'),
      h('span', {}, '聽一聽：'),
      zhuyinOn && q.item.zhuyin ? h('span', { class: 'zy', 'aria-label': `注音 ${q.item.zhuyin}` }, q.item.zhuyin) : null,
    );
  }

  function play(q) {
    hud(q);
    wordZy(q);
    $('next').replaceChildren();
    $('cands').hidden = true; $('cands').replaceChildren();
    setFeedback('', '', '');
    const step1 = C.attempt();
    const tiles = q.chars.map((ch, i) => {
      const b = h('button', { class: 'ice', type: 'button', 'aria-label': `第 ${i + 1} 個字：${ch}` }, [document.createTextNode(ch)]);
      b.addEventListener('click', () => pickTile(i, b));
      return b;
    });
    $('blocks').replaceChildren(...tiles);
    setTask('有一個字寫錯了，敲掉那塊冰！', `${L.intro[0]}${q.item.word}`);
    // 第一題念完整說明，之後只用一句短短的話帶出語詞，而且每次換說法
    if (settings.autoSpeak) U.speak(firstAsk ? `${L.intro[0]}${q.item.word}` : U.line(L.prompt, { w: q.item.word }));
    firstAsk = false;
    tiles[0].focus();
    let busy = false;

    const showSyllables = () => {
      if (!q.syllables.length) return;
      tiles.forEach((b, i) => { if (!b.querySelector('.syl')) b.append(h('span', { class: 'syl', 'aria-hidden': 'true' }, q.syllables[i])); });
    };

    async function pickTile(i, b) {
      if (b.disabled || busy) return;
      if (i === q.idx) {
        U.sfx.crack();
        tiles.forEach((t) => { t.disabled = true; });
        b.classList.remove('target'); b.classList.add('broken'); b.setAttribute('aria-label', `第 ${i + 1} 個字敲掉了，要補上正確的字`);
        U.burst(b);
        setFeedback('ok', U.line(L.found));
        return repair(step1.result(), tiles);
      }
      busy = true;
      b.classList.add('right', 'nudge'); b.disabled = true;
      const r = step1.miss(tiles.filter((t) => !t.disabled).length);
      showSyllables();
      if (r === 'hint') {
        const say = U.line(L.bonk);
        setFeedback('hint', `${say}（提示：${L.bonkHint}）`, say);
      } else {
        tiles[q.idx].classList.add('target');
        setFeedback('learn', U.line(L.reveal1));
      }
      await bonk();
      busy = false;
      if (r !== 'hint') tiles[q.idx].focus();
    }
  }

  function repair(result1, tiles) {
    const q = current;
    const step2 = C.attempt();
    const box = $('cands');
    const slot = tiles[q.idx];
    const ask = U.line(L.ask2);
    setTask(`${ask}補進「${q.item.word.slice(0, q.idx)}＿${q.item.word.slice(q.idx + 1)}」`, `${ask}${q.item.word}`);
    U.speak(ask, { queue: true });
    const btns = q.candidates.map((ch) => h('button', { class: 'cand', type: 'button', 'aria-label': `補上「${ch}」` }, ch));
    btns.forEach((b, k) => b.addEventListener('click', () => choose(b, q.candidates[k])));
    box.replaceChildren(...btns); box.hidden = false;
    btns[0].focus();
    let busy = false;

    async function choose(b, ch) {
      if (b.disabled || busy) return;
      if (ch === q.answerChar) {
        btns.forEach((x) => { x.disabled = true; });
        b.classList.add('yes', 'pop');
        slot.classList.remove('broken'); slot.classList.add('fixed', 'pop'); slot.firstChild.textContent = ch;
        slot.setAttribute('aria-label', `第 ${q.idx + 1} 個字補上了「${ch}」`);
        complete(C.combine(result1, step2.result()), slot);
        return;
      }
      busy = true;
      b.classList.add('no', 'nudge'); b.disabled = true;
      const r = step2.miss(btns.filter((x) => !x.disabled).length);
      if (r === 'hint') {
        const hint = L.bonk2Hint.replace('{w}', q.item.word);
        const say = U.line(L.bonk2);
        setFeedback('hint', `${say}（提示：${hint}）`, `${say}${hint}`);
      } else {
        btns[q.candidates.indexOf(q.answerChar)].classList.add('answer');
        setFeedback('learn', U.line(L.reveal2));
      }
      await bonk();
      busy = false;
      if (r !== 'hint') btns[q.candidates.indexOf(q.answerChar)].focus();
    }
  }

  async function complete(result, slot) {
    const q = current;
    stats.add(result); deck.report(q.item, result);
    done++;
    streak = result === 'independent' ? streak + 1 : 0;
    const big = !!U.STREAK[streak];
    const praise = result === 'independent' ? (U.STREAK[streak] || U.line(L.good)) : U.line(result === 'helped' ? L.helped : L.learned);
    if (big) U.sfx.streak(streak); else U.sfx.good();
    U.burst(slot, big);
    setFeedback(result === 'learned' ? 'learn' : 'ok', `${praise}「${q.item.word}」`, praise);
    U.speak(q.item.word, { queue: true });
    hud(q);
    await climbUp();
    $('floor').textContent = `第 ${done} 層／${goal} 層`;
    if (done >= goal) {
      U.finish(stats, { title: `爬上山頂了！你修好了 ${goal} 面冰牆`, again: start });
      return;
    }
    const nx = h('button', { class: 'px-btn primary big', type: 'button', onclick: next }, '往上一層');
    $('next').replaceChildren(nx); nx.focus();
  }

  function next() {
    U.stopSpeak();
    current = C.iceRound(deck.draw(), settings.options);
    play(current);
  }

  function start() {
    U.setup({
      game: GAME, title: TITLE, items: bank.shape,
      steps: [['👂', '聽語詞、看注音'], ['🔨', '找出寫錯的那個字，敲掉冰塊（敲錯會被冰塊砸到喔）'], ['🧊', '從下面選出正確的字補上'], ['🧗', '冰牆修好就往上爬一層，不限時間']],
      onStart: (s) => {
        settings = s;
        const pool = bank.shape.filter((q) => s.lessons.has(q.lesson));
        deck = C.makeDeck(pool); stats = C.makeStats(); goal = C.goal(pool.length); done = 0; climb = 0; streak = 0; firstAsk = true;
        draw(0); next();
      },
    });
  }

  U.loadBank().then((b) => {
    bank = b;
    U.header(bank, TITLE);
    ctx = U.stage($('scene'), 192, 96);
    U.commonToggles(GAME, [{ key: 'zhuyin', icon: 'ㄅ', label: '注音', default: true, apply: (on) => { zhuyinOn = on; if (current) wordZy(current); } }]);
    goal = 10; done = 0; draw(0);
    if (!bank.shape.length) return U.fail('這組課次還沒有字形題。');
    start();
  }).catch(() => U.fail('題庫載入失敗，請重新整理。'));
})();
