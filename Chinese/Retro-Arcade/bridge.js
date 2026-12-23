// 句型搭橋（句型練習）。
// 玩法參考橫向捲軸「跳過斷崖」的經典平台遊戲類型；角色、畫面、關卡都是本站自己做的。
// 一個句子就是一座斷掉的橋：句中的成對關聯詞被挖成兩個空格（斷口），選對一組關聯詞（例：雖然……但是……），
// 兩塊橋板落下補好斷口，小探險家走過橋、讀完整句。選錯時，那組詞先放進句子讓學生讀讀看，
// 探險家往前試探，橋板一踩就斷，人掛在懸崖邊，再爬回來。題目來自課次資料已核准的句型例句（tools/build_data.py）。
(function () {
  'use strict';
  const C = window.ArcadeCore;
  const U = window.ArcadeUI;
  const { h, $ } = U;
  const GAME = 'bridge';
  const TITLE = '句型搭橋';

  // 口語台詞：每種情況好幾句輪流說（U.line 不會連續說同一句）
  const L = {
    intro: ['句子斷成兩半了！選一組關聯詞，把橋接起來。'],
    prompt: ['讀讀看：', '下一座橋：', '這一句是：', '來，聽聽看：'],
    wrong: ['哇，差點掉下去！這一組放進去怪怪的。', '唉唷，橋板斷掉了！這一組不太對喔。', '好險，掛在懸崖邊！換一組試試看。'],
    reveal: ['抓緊喔！我們一起看，亮起來的這一組才對，點它把橋搭好。', '來，就是亮起來的這一組，點它過橋！'],
    good: ['橋搭好了，衝啊！', '讚！一次就選對！', '太厲害了，順利過橋！', '漂亮！這座橋好穩！', '哇，又拿到一顆星星！'],
    helped: ['過橋了！有看提示也很棒喔。', '橋搭好了，越來越熟了！', '成功過橋！下次會更快喔。'],
    learned: ['一起把橋搭好了，記住這一組喔！', '沒關係，這一組我們學起來了！', '慢慢來，我們一起走過去！'],
  };

  let bank, settings, deck, stats, goal, done, ctx, current = null, streak = 0, stars = 0, firstAsk = true;

  // ---------- 像素舞台：左右兩座崖、中間兩個斷口、下面是河 ----------
  // planks：0～2 塊橋板；drop：橋板落下進度；bad：試錯的裂橋板 {fall}；pose：探險家姿勢
  function draw({ planks = 0, walkX = 30, walkY = 40, pose = null, frame = 0, drop = 1, star = true, bad = null, wobble = 0 } = {}) {
    const W = 192, H = 96;
    ctx.fillStyle = '#7ec8f0'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#a8dcf5'; ctx.fillRect(0, 0, W, 20);
    ctx.fillStyle = '#ffffff'; [[20, 12], [120, 8], [160, 18]].forEach(([x, y]) => { ctx.fillRect(x, y, 14, 3); ctx.fillRect(x + 3, y - 2, 8, 2); });
    // 河
    ctx.fillStyle = '#3b82c4'; ctx.fillRect(0, 74, W, 22);
    ctx.fillStyle = '#7ec8f0'; for (let x = 0; x < W; x += 16) ctx.fillRect(x + ((done * 4) % 16), 80, 6, 1);
    // 兩邊的崖（草地＋土）
    const cliff = (x0, x1) => {
      ctx.fillStyle = '#3fa45b'; ctx.fillRect(x0, 56, x1 - x0, 4);
      ctx.fillStyle = '#7b5a3c'; ctx.fillRect(x0, 60, x1 - x0, 36);
      ctx.fillStyle = '#5a3f27'; for (let x = x0; x < x1; x += 8) for (let y = 64; y < 96; y += 8) ctx.fillRect(x + ((y / 8) % 2) * 4, y, 2, 2);
    };
    cliff(0, 56); cliff(136, W);
    ctx.fillStyle = '#5a3f27'; ctx.fillRect(94, 60, 4, 16);   // 中間的橋墩
    const plank = (x, y, color = '#c8743f', edge = '#8f4a22') => {
      ctx.fillStyle = color; ctx.fillRect(x, y, 40, 5);
      ctx.fillStyle = edge; ctx.fillRect(x, y + 4, 40, 1); for (let k = x; k < x + 40; k += 8) ctx.fillRect(k, y, 1, 5);
    };
    if (planks >= 1) plank(56, Math.round(56 - (1 - (planks === 1 ? drop : 1)) * 40));
    if (planks >= 2) plank(96, Math.round(56 - (1 - drop) * 40));
    if (bad) {                                          // 選錯的那組：灰色、有裂痕，踩上去就斷掉往下掉
      const y = Math.round(56 - (1 - bad.drop) * 40 + bad.fall * 34);
      plank(56, y, '#a7b0bd', '#6b7785'); plank(96, y + Math.round(bad.fall * 6), '#a7b0bd', '#6b7785');
      ctx.fillStyle = '#2b1d12'; ctx.fillRect(74, y, 1, 5); ctx.fillRect(75, y + 2, 2, 1); ctx.fillRect(114, y + Math.round(bad.fall * 6), 1, 5);
    }
    if (star) U.drawSprite(ctx, 'star', 164, 38);
    U.drawSprite(ctx, pose || (frame ? 'walker2' : 'walker1'), Math.round(walkX + wobble), Math.round(walkY));
  }

  async function cross() {
    await U.tween(500, (t) => draw({ planks: 2, drop: t }));
    await U.tween(1600, (t) => draw({ planks: 2, walkX: 30 + t * 134, frame: Math.floor(t * 12) % 2, star: t < 0.95 }));
    draw({ planks: 2, walkX: 164, star: false, pose: 'walkerCheer' });
  }
  // 選錯：裂掉的橋板落下 → 探險家往前試探 → 一踩就斷、掛在懸崖邊晃一晃 → 爬回來。
  // 減少動態時不播移動，但「掛在懸崖邊」的姿勢會停一下，學生一樣看得到結果。
  async function teeter() {
    await U.tween(300, (t) => draw({ bad: { drop: t, fall: 0 } }));
    await U.tween(450, (t) => draw({ bad: { drop: 1, fall: 0 }, walkX: 30 + t * 22, frame: Math.floor(t * 6) % 2 }));
    U.sfx.fall();
    await U.tween(380, (t) => draw({ bad: { drop: 1, fall: t }, walkX: 52 - t * 4, walkY: 40 + t * 16, pose: 'walkerHang' }));
    await U.tween(700, (t) => draw({ walkX: 48, walkY: 56, pose: 'walkerHang', wobble: Math.round(Math.sin(t * Math.PI * 4) * 1.4) }));
    draw({ walkX: 48, walkY: 56, pose: 'walkerHang' });
    await U.hold(500);
    await U.tween(450, (t) => draw({ walkX: 48 - t * 18, walkY: 56 - t * 16, frame: Math.floor(t * 6) % 2 }));
    draw();
  }

  // ---------- 一題 ----------
  function setFeedback(kind, text, say = text, opts) {
    const f = $('feedback');
    f.className = `feedback ${kind || ''}`; f.textContent = text;
    if (say) U.speak(say, opts);
  }
  // 句子用片段組起來；空格是 null
  const blanks = (q) => q.item.segs.map((s) => (s == null ? '＿＿' : s)).join('');
  function renderSentence(q, fillWith = null, cls = '') {
    let k = 0;
    const parts = q.item.segs.map((s) => {
      if (s != null) return document.createTextNode(s);
      const text = fillWith ? fillWith[k] : '';
      k++;
      return h('span', { class: `gap ${text ? cls : ''}`, 'aria-label': text ? `空格${k}：${text}` : `空格${k}` }, text);
    });
    $('sentence').replaceChildren(...parts);
  }
  const piecesOf = (label) => label.split('……').filter(Boolean);
  function hud(q) {
    $('count').textContent = `第 ${Math.min(done + 1, goal)} 座橋／${goal} 座`;
    const l = bank.lessons.find((x) => x.no === q.item.lesson);
    $('lesson').textContent = streak >= 2 ? `★ ${stars}｜連對 ${streak} 題` : (stars ? `★ ${stars}` : (l ? `第${l.no}課 ${l.title}` : ''));
    $('lesson').classList.toggle('streak', streak >= 2);
  }

  function play(q) {
    hud(q);
    $('next').replaceChildren();
    setFeedback('', '', '');
    draw({ planks: 0 });
    renderSentence(q);
    $('taskSpeak').replaceChildren(U.speakBtn(() => `${L.intro[0]}${blanks(q)}`, '念題目給我聽'));
    const step = C.attempt();
    let busy = false;
    const btns = q.options.map((label) => h('button', { class: 'stone', type: 'button', 'aria-label': `放進「${label}」` }, label));
    btns.forEach((b, i) => b.addEventListener('click', () => choose(b, q.options[i])));
    $('stones').replaceChildren(...btns);
    // 第一題念完整說明，之後換不同的短句帶出句子
    if (settings.autoSpeak) U.speak(`${firstAsk ? L.intro[0] : U.line(L.prompt)}${blanks(q)}`);
    firstAsk = false;
    btns[0].focus();

    async function choose(b, label) {
      if (b.disabled || busy) return;
      busy = true;
      const pieces = piecesOf(label);
      if (label === q.item.answer) {
        btns.forEach((x) => { x.disabled = true; });
        b.classList.add('yes', 'pop');
        renderSentence(q, pieces, 'fill');
        const result = step.result();
        stats.add(result); deck.report(q.item, result);
        streak = result === 'independent' ? streak + 1 : 0;
        stars++;
        const big = !!U.STREAK[streak];
        const praise = result === 'independent' ? (U.STREAK[streak] || U.line(L.good)) : U.line(result === 'helped' ? L.helped : L.learned);
        if (big) U.sfx.streak(streak); else U.sfx.good();
        U.burst($('sentence'), big);
        setFeedback(result === 'learned' ? 'learn' : 'ok', `${praise}「${label}」`, praise);
        U.speak(q.item.sentence, { queue: true });
        hud(q);
        await cross();
        done++;
        $('count').textContent = `第 ${done} 座橋／${goal} 座`;
        if (done >= goal) { U.finish(stats, { title: `走完 ${goal} 座橋，拿到 ${stars} 顆星星！`, again: start }); return; }
        const nx = h('button', { class: 'px-btn primary big', type: 'button', onclick: next }, '下一座橋');
        $('next').replaceChildren(nx); nx.focus();
        return;
      }
      // 選錯：這組詞先放進句子讓學生讀讀看（紅色），探險家試著走過去，掛在懸崖邊再爬回來
      streak = 0;
      b.classList.add('no', 'nudge'); b.disabled = true;
      renderSentence(q, pieces, 'try');
      const r = step.miss(btns.filter((x) => !x.disabled).length);
      const say = U.line(L.wrong);
      if (r === 'hint') setFeedback('hint', `${say}（提示：${q.item.hint}）`, `${say}提示，${q.item.hint}`);
      else setFeedback('learn', U.line(L.reveal));
      hud(q);
      await teeter();
      renderSentence(q);
      busy = false;
      if (r !== 'hint') {
        const right = btns[q.options.indexOf(q.item.answer)];
        right.classList.add('answer'); right.focus();
      }
    }
  }

  function next() {
    U.stopSpeak();
    current = C.bridgeRound(deck.draw(), settings.options);
    play(current);
  }

  function start() {
    U.setup({
      game: GAME, title: TITLE, items: bank.pattern,
      steps: [['👀', '讀句子，找到兩個空格（斷掉的地方）'], ['🧱', '選一組關聯詞放進空格'], ['🌉', '讀起來通順，橋就搭好了（選錯的話，小探險家會掛在懸崖邊喔）'], ['⭐', '走過橋拿星星，不限時間']],
      onStart: (s) => {
        settings = s;
        const pool = bank.pattern.filter((q) => s.lessons.has(q.lesson));
        deck = C.makeDeck(pool); stats = C.makeStats(); goal = C.goal(pool.length); done = 0; streak = 0; stars = 0; firstAsk = true;
        next();
      },
    });
  }

  U.loadBank().then((b) => {
    bank = b;
    U.header(bank, TITLE);
    ctx = U.stage($('scene'), 192, 96);
    U.commonToggles(GAME);
    done = 0; draw();
    if (!bank.pattern.length) return U.fail(`${bank.grade}${U.range(bank)}的課本沒有成對關聯詞的句型練習，這一組不開句型搭橋。`);
    start();
  }).catch(() => U.fail('題庫載入失敗，請重新整理。'));
})();
