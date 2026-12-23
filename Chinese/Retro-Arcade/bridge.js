// 句型搭橋（句型練習）。
// 玩法參考橫向捲軸「跳過斷崖」的經典平台遊戲類型；角色、畫面、關卡都是本站自己做的。
// 一個句子就是一座斷掉的橋：句中的成對關聯詞被挖成兩個空格（斷口），選對一組關聯詞（例：雖然……但是……），
// 兩塊橋板落下補好斷口，小探險家走過橋、讀完整句。題目來自課次資料已核准的句型例句（tools/build_data.py）。
(function () {
  'use strict';
  const C = window.ArcadeCore;
  const U = window.ArcadeUI;
  const { h, $ } = U;
  const GAME = 'bridge';
  const TITLE = '句型搭橋';

  let bank, settings, deck, stats, goal, done, ctx, current = null;

  // ---------- 像素舞台：左右兩座崖、中間兩個斷口、下面是河 ----------
  // planks：0～2 塊橋板已補上；walkX：探險家的位置；fall：橋板落下的進度
  function draw({ planks = 0, walkX = 30, frame = 0, drop = 1, star = true } = {}) {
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
    // 兩個斷口的橋墩
    ctx.fillStyle = '#5a3f27'; ctx.fillRect(94, 60, 4, 16);
    // 橋板
    const plank = (x, t) => {
      const y = Math.round(56 - (1 - t) * 40);
      ctx.fillStyle = '#c8743f'; ctx.fillRect(x, y, 40, 5);
      ctx.fillStyle = '#8f4a22'; ctx.fillRect(x, y + 4, 40, 1); for (let k = x; k < x + 40; k += 8) ctx.fillRect(k, y, 1, 5);
    };
    if (planks >= 1) plank(56, planks === 1 ? drop : 1);
    if (planks >= 2) plank(96, drop);
    if (star) U.drawSprite(ctx, 'star', 164, 38);
    U.drawSprite(ctx, frame ? 'walker2' : 'walker1', Math.round(walkX), 40);
  }

  async function cross() {
    await U.tween(500, (t) => draw({ planks: 2, drop: t }));
    await U.tween(1600, (t) => draw({ planks: 2, walkX: 30 + t * 134, frame: Math.floor(t * 12) % 2, star: t < 0.95 }));
    draw({ planks: 2, walkX: 164, star: false });
  }

  // ---------- 一題 ----------
  function setFeedback(kind, text, say = text) {
    const f = $('feedback');
    f.className = `feedback ${kind || ''}`; f.textContent = text;
    if (say) U.speak(say);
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

  function play(q) {
    $('count').textContent = `第 ${done + 1} 座橋／${goal} 座`;
    const l = bank.lessons.find((x) => x.no === q.item.lesson);
    $('lesson').textContent = l ? `第${l.no}課 ${l.title}` : '';
    $('next').replaceChildren();
    setFeedback('', '', '');
    draw({ planks: 0 });
    renderSentence(q);
    $('taskSpeak').replaceChildren(U.speakBtn(() => `選一組關聯詞，放進兩個空格。${blanks(q)}`, '念題目給我聽'));
    const step = C.attempt();
    let busy = false;
    const btns = q.options.map((label) => h('button', { class: 'stone', type: 'button', 'aria-label': `放進「${label}」` }, label));
    btns.forEach((b, i) => b.addEventListener('click', () => choose(b, q.options[i])));
    $('stones').replaceChildren(...btns);
    if (settings.autoSpeak) U.speak(blanks(q));
    btns[0].focus();

    async function choose(b, label) {
      if (b.disabled || busy) return;
      const pieces = piecesOf(label);
      if (label === q.item.answer) {
        busy = true;
        U.sfx.good();
        btns.forEach((x) => { x.disabled = true; });
        b.classList.add('yes', 'pop');
        renderSentence(q, pieces, 'fill');
        const result = step.result();
        stats.add(result); deck.report(q.item, result);
        const praise = result === 'independent' ? '橋搭好了！一次就選對！' : result === 'helped' ? '橋搭好了！看提示也找到了。' : '一起把橋搭好了。';
        setFeedback(result === 'learned' ? 'learn' : 'ok', `${praise}「${label}」`, `${praise}${q.item.sentence}`);
        await cross();
        done++;
        $('count').textContent = `第 ${done} 座橋／${goal} 座`;
        if (done >= goal) { U.finish(stats, { title: `走完 ${goal} 座橋了！`, again: start }); return; }
        const nx = h('button', { class: 'px-btn primary big', type: 'button', onclick: next }, '下一座橋');
        $('next').replaceChildren(nx); nx.focus();
        return;
      }
      // 選錯：先把這組詞放進空格讓學生看看讀起來怎樣，再拿出來
      busy = true;
      U.sfx.miss();
      b.classList.add('no', 'nudge'); b.disabled = true;
      renderSentence(q, pieces, 'try');
      await U.sleep(1200);
      renderSentence(q);
      busy = false;
      const r = step.miss(btns.filter((x) => !x.disabled).length);
      if (r === 'hint') {
        setFeedback('hint', `「${label}」放進去讀起來不對。提示：${q.item.hint}`, `放進去讀起來不對。提示，${q.item.hint}`);
      } else {
        const right = btns[q.options.indexOf(q.item.answer)];
        right.classList.add('answer'); right.focus();
        setFeedback('learn', `一起看：這一句要用「${q.item.answer}」，點它把橋搭起來。`, '一起看，點亮起來的那一組，把橋搭起來。');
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
      steps: [['👀', '讀句子，找到兩個空格（斷掉的地方）'], ['🧱', '選一組關聯詞放進空格'], ['🌉', '讀起來通順，橋就搭好了'], ['⭐', '小探險家走過橋拿星星，不限時間']],
      onStart: (s) => {
        settings = s;
        const pool = bank.pattern.filter((q) => s.lessons.has(q.lesson));
        deck = C.makeDeck(pool); stats = C.makeStats(); goal = C.goal(pool.length); done = 0;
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
