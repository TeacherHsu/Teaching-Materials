// 復古街機複習遊戲：共用畫面元件（題庫載入、開始設定、朗讀、音效、像素圖、結算）。
// 圖都用程式畫的像素圖，不載入圖片、字型或外部函式庫。
(function () {
  'use strict';
  const C = window.ArcadeCore;
  const $ = (id) => document.getElementById(id);

  const h = (tag, attrs = {}, kids = []) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of [].concat(kids)) if (kid != null) el.append(kid);
    return el;
  };

  // ---------- 代號與題庫 ----------
  const CODES = ['G1A', 'G2A', 'G2A2', 'G3A', 'G3A2', 'G4A', 'G4A2', 'G6A', 'G6A2',
    'G1B', 'G1B2', 'G2B', 'G2B2', 'G3B', 'G3B2', 'G4B', 'G4B2', 'G6B', 'G6B2'];
  const code = () => {
    const g = new URLSearchParams(location.search).get('g');
    return CODES.includes(g) ? g : 'G3B';
  };
  const DATA_VERSION = '20261224a';
  const loadBank = () => new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = `data/${code()}.js?v=${DATA_VERSION}`;
    s.onload = () => resolve(window.ARCADE_BANK);
    s.onerror = () => reject(new Error('題庫載入失敗'));
    document.head.appendChild(s);
  });
  const range = (bank) => `第${bank.lessons[0].no}～${bank.lessons[bank.lessons.length - 1].no}課`;

  // ---------- 本機設定（不含學生資料） ----------
  const store = (game) => ({
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem(`retro-arcade:${game}:${code()}`) || '{}'); return key in v ? v[key] : fallback; } catch (_) { return fallback; }
    },
    set(key, value) {
      try {
        const k = `retro-arcade:${game}:${code()}`;
        const v = JSON.parse(localStorage.getItem(k) || '{}'); v[key] = value; localStorage.setItem(k, JSON.stringify(v));
      } catch (_) { /* 無痕模式 */ }
    },
  });

  // ---------- 動畫與音效 ----------
  const osReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const calm = () => document.body.classList.contains('calm') || osReduced();
  const sleep = (ms) => new Promise((r) => setTimeout(r, calm() ? 0 : ms));

  let audio = null;
  let sfxOn = true;
  const tone = (freq, dur, type = 'square', when = 0, vol = 0.06) => {
    if (!sfxOn) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const t = audio.currentTime + when;
      const o = audio.createOscillator(); const g = audio.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (_) { /* 不支援就安靜 */ }
  };
  // 短短一聲，沒有背景音樂
  const sfx = {
    tap: () => tone(660, 0.05),
    crack: () => { tone(220, 0.06, 'square'); tone(140, 0.08, 'square', 0.05); },
    good: () => { [523, 659, 784].forEach((f, i) => tone(f, 0.09, 'square', i * 0.08)); },
    miss: () => tone(196, 0.14, 'triangle'),
    bonk: () => { tone(330, 0.06, 'square'); tone(165, 0.16, 'triangle', 0.06); },
    fall: () => { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.08, 'triangle', i * 0.07)); },
    streak: (n) => { [523, 659, 784, 1046, 1318].slice(0, Math.min(5, 2 + n)).forEach((f, i) => tone(f, 0.1, 'square', i * 0.07)); },
    win: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.12, 'square', i * 0.1)); },
  };

  // ---------- 朗讀：只用台灣國語語音，沒有就不念 ----------
  let voice = null;
  const pickVoice = () => {
    const vs = speechSynthesis.getVoices();
    voice = vs.find((v) => v.lang === 'zh-TW') || vs.find((v) => /zh[-_]TW/i.test(v.lang)) || null;
  };
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const canSpeak = () => !!voice;
  // queue：接在前一句後面念，不打斷（例：先誇獎，再念整句）
  const speak = (text, { queue = false } = {}) => {
    if (!voice || !text) return;
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/……/g, '，').replace(/＿+/g, '什麼'));
    u.lang = 'zh-TW'; u.voice = voice; u.rate = 0.85;
    speechSynthesis.speak(u);
  };
  const stopSpeak = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };
  const speakBtn = (getText, label) => h('button', {
    class: 'px-btn speak', type: 'button', 'aria-label': label, title: label,
    onclick: () => speak(typeof getText === 'function' ? getText() : getText),
  }, h('span', { 'aria-hidden': 'true' }, '🔊'));
  const voiceNote = () => {
    const el = h('p', { class: 'voice-warn', role: 'note', hidden: true }, '這台裝置沒有台灣國語語音，🔊 不會出聲。請老師念給學生聽。');
    setTimeout(() => { if (!canSpeak()) el.hidden = false; }, 1500);
    return el;
  };

  // ---------- 口語台詞：同一種情況有好幾句，像抽籤一樣輪完一輪才重來，不會一直聽到同一句 ----------
  const bags = new Map();
  function line(list, vars = {}) {
    let bag = bags.get(list);
    if (!bag || !bag.length) {
      const last = bag && bag.last;
      bag = list.map((_, i) => i).sort(() => Math.random() - 0.5);
      if (bag.length > 1 && bag[bag.length - 1] === last) bag.unshift(bag.pop());  // 新一輪第一句不跟上一句重複
      bags.set(list, bag);
    }
    const i = bag.pop();
    bag.last = i;
    return list[i].replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ''));
  }
  // 連續一次答對的次數越多，誇得越大聲（第 3、5、8 題特別慶祝）
  const STREAK = { 3: '連續 3 題一次就對，手感來了！', 5: '連續 5 題都一次對，超強的啦！', 8: '連續 8 題全對，你根本是高手！' };

  // ---------- 答對的像素彩紙：一次噴完就消失，不循環；關掉動畫就不出現 ----------
  function burst(el, big = false) {
    if (calm() || !el) return;
    const r = el.getBoundingClientRect();
    const colors = ['#f2c14e', '#e8833a', '#3fa45b', '#3b82c4', '#d9534f', '#ffffff'];
    const n = big ? 22 : 12;
    for (let k = 0; k < n; k++) {
      const p = document.createElement('i');
      p.className = 'px-bit';
      const ang = (Math.PI * 2 * k) / n + Math.random() * 0.4;
      const dist = (big ? 90 : 60) + Math.random() * 40;
      p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${colors[k % colors.length]};` +
        `--dx:${Math.round(Math.cos(ang) * dist)}px;--dy:${Math.round(Math.sin(ang) * dist - 20)}px`;
      document.body.append(p);
      setTimeout(() => p.remove(), 900);
    }
  }
  // 靜止停一下（減少動態時也要讓學生看到這個姿勢，所以不跟 calm 歸零）
  const hold = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- 像素圖 ----------
  // 每張圖是一組字串，一個字元一個像素；'.' 透明。角色都是本站自己畫的。
  const PALETTE = {
    K: '#2b1d12', O: '#e8833a', o: '#b85c1e', W: '#ffffff', S: '#f5c9a0', E: '#2b1d12', T: '#2a9d8f', t: '#1d6f66',
    B: '#8a5a2b', G: '#9aa5b1', g: '#6b7785', Y: '#f2c14e', y: '#c9962a', U: '#3b6fb6', u: '#2a4f86', P: '#6b4f2a',
    N: '#2d3a5a', R: '#d9534f', L: '#ffe08a', I: '#d6f1ff', i: '#9fd6f0', j: '#5aa9d6', F: '#3fa45b', f: '#2b7a41',
    C: '#cfe8ff', D: '#7b5a3c', d: '#5a3f27', M: '#a7b0bd', m: '#7d8796', V: '#6b3fb0', A: '#f7f3e8',
  };
  const SPRITES = {
    // 冰鎚小登山家：橘色毛帽、青綠外套、木柄鎚子
    climber: [
      '......KKKK......',
      '.....KOOOOK.....',
      '....KOOOOOOK....',
      '....KWWWWWWK.KK.',
      '....KSSSSSSKKGGK',
      '....KSESSESK.KGK',
      '....KSSSSSSK..B.',
      '.....KSSSSK...B.',
      '....KTTTTTTK..B.',
      '...KTTTTTTTTKSB.',
      '...KTtTTTTtTKK..',
      '...KSTTTTTTK....',
      '....KTTTTTTK....',
      '....KttKKttK....',
      '....KNNK.KNNK...',
      '....KKKK.KKKK...',
    ],
    // 被冰塊砸到：眼睛變小點、嘴巴張開，鎚子掉了
    climberHurt: [
      '......KKKK......',
      '.....KOOOOK.....',
      '....KOOOOOOK....',
      '....KWWWWWWK....',
      '....KSSSSSSK....',
      '....KSKSSKSK....',
      '....KSSKKSSK....',
      '.....KSKKSK.....',
      '....KTTTTTTK....',
      '...KTTTTTTTTK...',
      '..KSTtTTTTtTSK..',
      '...KTTTTTTTTK...',
      '....KTTTTTTK....',
      '....KttKKttK....',
      '....KNNK.KNNK...',
      '....KKKK.KKKK...',
    ],
    // 答對歡呼：鎚子舉高、另一隻手也舉起來
    climberCheer: [
      '.............KK.',
      '......KKKK..KGGK',
      '.....KOOOOK.KGGK',
      '....KOOOOOOK.BK.',
      '....KWWWWWWK.B..',
      '....KSSSSSSK.B..',
      '....KSESSESK.B..',
      '....KSKKKKSK.B..',
      '.KS..KSSSSK..S..',
      '..KSKTTTTTTKSK..',
      '...KTTTTTTTTK...',
      '...KTtTTTTtTK...',
      '....KTTTTTTK....',
      '....KttKKttK....',
      '....KNNK.KNNK...',
      '....KKKK.KKKK...',
    ],
    // 搭橋小探險家：黃色安全帽、藍上衣、棕色背包（兩個走路姿勢）
    walker1: [
      '................',
      '......KKKK......',
      '.....KYYYYK.....',
      '....KYYLYYYK....',
      '...KKyyyyyyKK...',
      '....KSSSSSSK....',
      '....KSESSESK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '...KPKUUUUK.....',
      '...KPKUUUUUK....',
      '...KPKUuUUSK....',
      '....KKUUUUK.....',
      '....KNNKKNNK....',
      '...KNNK..KNNK...',
      '...KKK....KKK...',
    ],
    walker2: [
      '................',
      '......KKKK......',
      '.....KYYYYK.....',
      '....KYYLYYYK....',
      '...KKyyyyyyKK...',
      '....KSSSSSSK....',
      '....KSESSESK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '...KPKUUUUK.....',
      '...KPKUUUUUK....',
      '...KPKUuUUSK....',
      '....KKUUUUK.....',
      '.....KNNNNK.....',
      '.....KNNKNK.....',
      '.....KKK.KK.....',
    ],
    // 掛在懸崖邊：兩手抓著崖頂，腳懸空
    walkerHang: [
      '.KK........KK...',
      '.KSK......KSK...',
      '..KSK....KSK....',
      '...KKYYYYKK.....',
      '...KYYLYYYK.....',
      '..KKyyyyyyKK....',
      '...KSSSSSSK.....',
      '...KSKSSKSK.....',
      '...KSSKKSSK.....',
      '....KUUUUK......',
      '...KPUUUUUK.....',
      '...KPUuUUUK.....',
      '....KUUUUK......',
      '....KNKKNK......',
      '...KNK..KNK.....',
      '...KK....KK.....',
    ],
    // 過橋歡呼：兩手舉高
    walkerCheer: [
      '................',
      '..KS..KKKK..SK..',
      '..KS.KYYYYK.SK..',
      '..KSKYYLYYYKSK..',
      '...KKyyyyyyKK...',
      '....KSSSSSSK....',
      '....KSESSESK....',
      '....KSSKKSSK....',
      '.....KSSSSK.....',
      '...KPKUUUUK.....',
      '...KPKUUUUUK....',
      '...KPKUuUUUK....',
      '....KKUUUUK.....',
      '....KNNKKNNK....',
      '...KNNK..KNNK...',
      '...KKK....KKK...',
    ],
    star: [
      '.......K........',
      '......KLK.......',
      '......KLK.......',
      '.....KLLLK......',
      'KKKKKKLLLKKKKKK.',
      '.KLLLLLLLLLLLK..',
      '..KLLLLLLLLLK...',
      '...KLLLLLLLK....',
      '...KLLLLLLLK....',
      '..KLLLKKKLLLK...',
      '..KLLK...KLLK...',
      '.KLK.......KLK..',
      '.KK.........KK..',
      '................',
      '................',
      '................',
    ],
    flag: [
      '..K.............',
      '..KRRRRR........',
      '..KRRRRRRR......',
      '..KRRRRRRRRR....',
      '..KRRRRRRR......',
      '..KRRRRR........',
      '..K.............',
      '..K.............',
      '..K.............',
      '..K.............',
      '..K.............',
      '..K.............',
      '..K.............',
      '.KKK............',
      'KKKKK...........',
      '................',
    ],
  };
  function drawSprite(ctx, name, x, y, scale = 1, flip = false) {
    const rows = SPRITES[name];
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < rows[r].length; c++) {
        const ch = rows[r][c];
        if (ch === '.') continue;
        ctx.fillStyle = PALETTE[ch];
        const cx = flip ? rows[r].length - 1 - c : c;
        ctx.fillRect(Math.round(x + cx * scale), Math.round(y + r * scale), scale, scale);
      }
    }
  }
  // 像素舞台：固定低解析度畫布，用 CSS 放大（image-rendering: pixelated）
  function stage(canvas, w = 192, hgt = 96) {
    canvas.width = w; canvas.height = hgt;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    return ctx;
  }
  // 動畫：每格呼叫 draw(t)（t 從 0 到 1）；減少動態時直接畫最後一格
  function tween(ms, draw) {
    return new Promise((resolve) => {
      if (calm()) { draw(1); resolve(); return; }
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / ms);
        draw(t);
        if (t < 1) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  // ---------- 頂列開關 ----------
  function toggles(game, list) {
    const st = store(game);
    const box = $('toggles');
    for (const t of list) {
      let on = st.get(t.key, t.default);
      const btn = h('button', { class: 'px-btn chip', type: 'button', 'aria-pressed': String(on) });
      const paint = () => { btn.textContent = `${t.icon} ${t.label}${on ? '開' : '關'}`; btn.setAttribute('aria-pressed', String(on)); t.apply(on); };
      btn.addEventListener('click', () => { on = !on; st.set(t.key, on); paint(); sfx.tap(); });
      paint();
      box.append(btn);
    }
  }
  const commonToggles = (game, extra = []) => toggles(game, [
    ...extra,
    { key: 'sfx', icon: '🔔', label: '音效', default: true, apply: (on) => { sfxOn = on; } },
    { key: 'motion', icon: '✨', label: '動畫', default: true, apply: (on) => document.body.classList.toggle('calm', !on) },
  ]);

  // ---------- 開始設定（老師或學生選課次、程度） ----------
  // opts: { game, title, steps: [[圖示, 說明]], items: 題目陣列, onStart(settings) }
  function setup({ game, title, steps, items, onStart, extra = [] }) {
    const bank = window.ARCADE_BANK;
    const st = store(game);
    const count = (no) => items.filter((q) => q.lesson === no).length;
    const lessons = bank.lessons.filter((l) => count(l.no));
    let chosen = new Set((st.get('lessons', null) || lessons.map((l) => l.no)).filter((n) => count(n)));
    if (!chosen.size) chosen = new Set(lessons.map((l) => l.no));
    let level = C.LEVELS[st.get('level', 'support')] ? st.get('level', 'support') : 'support';
    let autoSpeak = st.get('autoSpeak', true);

    const howto = steps.map(([ico, text], i) => h('li', {}, [h('span', { class: 'howto-ico', 'aria-hidden': 'true' }, ico), h('span', {}, `${i + 1}. ${text}`)]));
    const chips = lessons.map((l) => h('label', { class: 'px-chip' }, [
      h('input', { type: 'checkbox', checked: chosen.has(l.no), onchange: (e) => { e.target.checked ? chosen.add(l.no) : chosen.delete(l.no); refresh(); } }),
      `第${l.no}課 ${l.title}`]));
    const levelBtns = Object.entries(C.LEVELS).map(([k, v]) => h('label', { class: 'px-chip' }, [
      h('input', { type: 'radio', name: 'level', value: k, checked: k === level, onchange: () => { level = k; refresh(); } }),
      `${v.label}（${v.options} 個選項）`]));
    const speakChip = h('label', { class: 'px-chip' }, [
      h('input', { type: 'checkbox', checked: autoSpeak, onchange: (e) => { autoSpeak = e.target.checked; } }), '每題自動念一次']);
    const goalText = h('p', { class: 'goal' });
    const go = h('button', { class: 'px-btn primary big', type: 'button' }, '開始');
    const refresh = () => {
      const n = items.filter((q) => chosen.has(q.lesson)).length;
      goalText.textContent = n ? `這次要完成 ${C.goal(n)} 題，不限時間。` : '至少選一課。';
      go.disabled = !n;
    };
    const intro = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'introTitle' }, h('div', { class: 'px-panel intro' }, [
      h('h2', { id: 'introTitle' }, [title, speakBtn(() => `${title}。${steps.map((s) => s[1]).join('。')}`, '念玩法給我聽')]),
      h('ol', { class: 'howto' }, howto),
      h('h3', {}, '① 選課次'), h('div', { class: 'chips' }, chips),
      h('h3', {}, '② 選程度'), h('div', { class: 'chips' }, levelBtns),
      h('div', { class: 'chips' }, [speakChip, ...extra]),
      goalText, voiceNote(), go,
    ]));
    go.addEventListener('click', () => {
      st.set('lessons', [...chosen]); st.set('level', level); st.set('autoSpeak', autoSpeak);
      intro.remove(); $('app').inert = false; sfx.tap();
      onStart({ lessons: chosen, level, options: C.LEVELS[level].options, autoSpeak });
    });
    refresh();
    $('app').inert = true;
    document.body.append(intro);
    go.focus();
  }

  // ---------- 結算 ----------
  function finish(stats, { title, again }) {
    const s = stats.get();
    sfx.win();
    const back = $('back').getAttribute('href');
    const panel = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'endTitle' }, h('div', { class: 'px-panel end' }, [
      h('h2', { id: 'endTitle' }, title),
      h('ul', { class: 'tally' }, [
        h('li', {}, [h('b', {}, String(s.independent)), ' 題自己答對']),
        h('li', {}, [h('b', {}, String(s.helped)), ' 題看提示後答對']),
        h('li', {}, [h('b', {}, String(s.learned)), ' 題一起學過']),
      ]),
      h('div', { class: 'row' }, [
        h('button', { class: 'px-btn primary big', type: 'button', onclick: () => { panel.remove(); $('app').inert = false; again(); } }, '再玩一次'),
        h('a', { class: 'px-btn big', href: back }, '回年級頁'),
      ]),
    ]));
    $('app').inert = true;
    document.body.append(panel);
    panel.querySelector('button').focus();
    speak(`${title}！自己答對 ${s.independent} 題，看提示答對 ${s.helped} 題，一起學了 ${s.learned} 題。`);
  }

  // 頁首：標題、回年級頁連結（回到該冊）
  function header(bank, gameTitle) {
    document.title = `${gameTitle}｜${bank.grade}${range(bank)}｜國語課文樂園`;
    $('title').textContent = `${gameTitle}・${bank.grade}${range(bank)}`;
    $('back').href = `../../mandarin/#/grade/${bank.gradeNo}/${bank.volume}`;
  }

  function fail(msg) {
    $('app').replaceChildren(h('div', { class: 'px-panel' }, [h('p', {}, msg), h('a', { class: 'px-btn', href: '../../mandarin/' }, '回課文樂園')]));
  }

  window.ArcadeUI = { h, $, code, loadBank, range, store, calm, sleep, hold, sfx, speak, line, STREAK, burst, stopSpeak, speakBtn, canSpeak, drawSprite, stage, tween, toggles, commonToggles, setup, finish, header, fail, PALETTE };
})();
