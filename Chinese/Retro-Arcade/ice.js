// 敲冰找錯字（字音字形）。
// 玩法參考「拿鎚子敲冰塊往上爬」的經典動作遊戲類型；角色、畫面、關卡都是本站自己做的。
// 每一層冰牆是一個語詞，其中一個字寫錯了：①看注音、聽語詞，敲掉寫錯的那塊冰；②從形似字裡選回正確的字補上，
// 冰牆修好就往上爬一層。題目來自形似字跑酷已逐題審過的錯字（tools/build_data.py）。
(function () {
  'use strict';
  const C = window.ArcadeCore;
  const U = window.ArcadeUI;
  const { h, $ } = U;
  const GAME = 'ice';
  const TITLE = '敲冰找錯字';

  let bank, settings, deck, stats, goal, done, zhuyinOn = true;
  let ctx, climb = 0;

  // ---------- 像素舞台：冰山上一層一層的冰台，小登山家站在目前這一層 ----------
  function draw(level, hop = 0) {
    const W = 192, H = 96;
    ctx.fillStyle = '#7ec8f0'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#a8dcf5'; ctx.fillRect(0, 0, W, 24);
    ctx.fillStyle = '#c4e7f8'; ctx.fillRect(0, 0, W, 10);
    // 遠山
    ctx.fillStyle = '#e9f6fc';
    for (let x = 0; x < W; x += 2) {
      const y = 40 + Math.round(10 * Math.abs(Math.sin((x + 20) / 34)));
      ctx.fillRect(x, y, 2, H - y);
    }
    const cam = Math.max(0, level - 2);                 // 鏡頭跟著往上捲
    const floorY = (f) => Math.round(88 - (f - cam) * 26);   // 層距 26，角色頭不會碰到上一層
    for (let f = Math.max(0, Math.floor(cam) - 1); f <= cam + 4; f++) {
      const y = floorY(f);
      if (y < -8 || y > H + 8 || f > goal) continue;
      const fixed = f <= done;
      for (let x = 24; x < 168; x += 12) {
        ctx.fillStyle = fixed ? '#d6f1ff' : '#b9e3f6'; ctx.fillRect(x, y, 12, 8);
        ctx.fillStyle = '#5aa9d6'; ctx.fillRect(x, y + 7, 12, 1); ctx.fillRect(x + 11, y, 1, 8);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 1, y + 1, 4, 1);
      }
      if (f === goal) U.drawSprite(ctx, 'flag', 140, y - 16);
    }
    const cy = floorY(level) - 16 - Math.round(Math.sin(hop * Math.PI) * 10);
    U.drawSprite(ctx, 'climber', 88, cy);
  }
  async function climbUp() {
    const from = climb; climb += 1;
    await U.tween(700, (t) => draw(from + t, t));
    draw(climb);
  }

  // ---------- 一題 ----------
  function hud(q) {
    $('floor').textContent = `第 ${done} 層／${goal} 層`;
    const l = bank.lessons.find((x) => x.no === q.item.lesson);
    $('lesson').textContent = l ? `第${l.no}課 ${l.title}` : '';
  }
  function setFeedback(kind, text, say = text) {
    const f = $('feedback');
    f.className = `feedback ${kind || ''}`; f.textContent = text;
    if (say) U.speak(say);
  }
  function setTask(text, say) {
    $('task').textContent = text;
    $('taskSpeak').replaceChildren(U.speakBtn(say, '念題目給我聽'));
  }
  function wordZy(q) {
    const box = $('wordZy');
    box.replaceChildren(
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
    setTask('這個語詞有一個字寫錯了。敲掉寫錯的冰塊！', `這個語詞有一個字寫錯了，敲掉寫錯的冰塊。${q.item.word}`);
    if (settings.autoSpeak) U.speak(`敲掉寫錯的字。${q.item.word}`);
    tiles[0].focus();

    const showSyllables = () => {
      if (!q.syllables.length) return;
      tiles.forEach((b, i) => { if (!b.querySelector('.syl')) b.append(h('span', { class: 'syl', 'aria-hidden': 'true' }, q.syllables[i])); });
    };

    function pickTile(i, b) {
      if (b.disabled) return;
      if (i === q.idx) {
        U.sfx.crack();
        tiles.forEach((t) => { t.disabled = true; });
        b.classList.remove('target'); b.classList.add('broken'); b.setAttribute('aria-label', `第 ${i + 1} 個字敲掉了，要補上正確的字`);
        setFeedback('ok', `找到了！「${q.wrong[i]}」寫錯了，敲掉！`, `找到了，${q.wrong[i]}寫錯了`);
        return repair(step1.result(), tiles);
      }
      U.sfx.miss();
      b.classList.add('right', 'nudge'); b.disabled = true;
      const remaining = tiles.filter((t) => !t.disabled).length;
      const r = step1.miss(remaining);
      if (r === 'hint') {
        showSyllables();
        setFeedback('hint', `「${q.chars[i]}」寫對了。提示：一個字一個字對照注音念念看，再看看字的樣子。`,
          `${q.chars[i]}寫對了。一個字一個字，對照注音念念看。`);
      } else {
        showSyllables();
        tiles[q.idx].classList.add('target');
        tiles[q.idx].focus();
        setFeedback('learn', `一起看：寫錯的是第 ${q.idx + 1} 個字「${q.wrong[q.idx]}」，敲它一下。`,
          `一起看，寫錯的是第${q.idx + 1}個字，敲它一下。`);
      }
    }
  }

  function repair(result1, tiles) {
    const q = current;
    const step2 = C.attempt();
    const box = $('cands');
    const slot = tiles[q.idx];
    setTask(`哪一個字才對？補進「${q.item.word.slice(0, q.idx)}＿${q.item.word.slice(q.idx + 1)}」`,
      `哪一個字才對？${q.item.word}`);
    const btns = q.candidates.map((ch) => h('button', { class: 'cand', type: 'button', 'aria-label': `補上「${ch}」` }, ch));
    btns.forEach((b, k) => b.addEventListener('click', () => choose(b, q.candidates[k])));
    box.replaceChildren(...btns); box.hidden = false;
    btns[0].focus();

    function choose(b, ch) {
      if (b.disabled) return;
      if (ch === q.answerChar) {
        U.sfx.good();
        btns.forEach((x) => { x.disabled = true; });
        b.classList.add('yes', 'pop');
        slot.classList.remove('broken'); slot.classList.add('fixed', 'pop'); slot.firstChild.textContent = ch;
        slot.setAttribute('aria-label', `第 ${q.idx + 1} 個字補上了「${ch}」`);
        const r = C.combine(result1, step2.result());
        complete(r);
        return;
      }
      U.sfx.miss();
      b.classList.add('no', 'nudge'); b.disabled = true;
      const r = step2.miss(btns.filter((x) => !x.disabled).length);
      if (r === 'hint') {
        setFeedback('hint', `「${ch}」不對。提示：想想「${q.item.word}」的意思，哪個字的部首跟意思有關？`,
          `不對喔。想想${q.item.word}的意思，哪個字的部首跟意思有關？`);
      } else {
        const right = btns[q.candidates.indexOf(q.answerChar)];
        right.classList.add('answer'); right.focus();
        setFeedback('learn', `一起看：正確的是「${q.answerChar}」，點它補上。`, '一起看，點亮起來的字補上。');
      }
    }
  }

  async function complete(result) {
    const q = current;
    stats.add(result); deck.report(q.item, result);
    done++;
    const praise = result === 'independent' ? '修好了！一次就找對！' : result === 'helped' ? '修好了！看提示也找到了。' : '一起修好了，記住它的樣子。';
    setFeedback(result === 'learned' ? 'learn' : 'ok', `${praise}「${q.item.word}」`, `${praise}${q.item.word}`);
    await climbUp();
    $('floor').textContent = `第 ${done} 層／${goal} 層`;
    if (done >= goal) {
      U.finish(stats, { title: `爬上山頂了！完成 ${goal} 層`, again: start });
      return;
    }
    const nx = h('button', { class: 'px-btn primary big', type: 'button', onclick: next }, '往上一層');
    $('next').replaceChildren(nx); nx.focus();
  }

  let current = null;
  function next() {
    U.stopSpeak();
    current = C.iceRound(deck.draw(), settings.options);
    play(current);
  }

  function start() {
    U.setup({
      game: GAME, title: TITLE, items: bank.shape,
      steps: [['👂', '聽語詞、看注音'], ['🔨', '找出寫錯的那個字，敲掉冰塊'], ['🧊', '從下面選出正確的字補上'], ['🧗', '冰牆修好就往上爬一層，不限時間']],
      onStart: (s) => {
        settings = s;
        const pool = bank.shape.filter((q) => s.lessons.has(q.lesson));
        deck = C.makeDeck(pool); stats = C.makeStats(); goal = C.goal(pool.length); done = 0; climb = 0;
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
