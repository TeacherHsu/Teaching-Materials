// 復古街機複習遊戲：純邏輯（出題、選項數、錯題再出、提示與揭曉、學習紀錄）。
// 不碰畫面，瀏覽器與 node 測試共用。
(function (root) {
  'use strict';

  // 支持程度只決定選項數（2／3／4，跟課文樂園的鷹架層一致）；兩款遊戲都不計時。
  const LEVELS = {
    support: { label: '支持', options: 2 },
    standard: { label: '標準', options: 3 },
    challenge: { label: '挑戰', options: 4 },
  };
  const GOAL_MAX = 10;
  const RETRY_GAP = 3;

  function shuffle(arr, rand = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 正解＋最多 n-1 個干擾項，洗牌後回傳；干擾項不重複、不等於正解
  function pickOptions(answer, distractors, n, rand = Math.random) {
    const pool = [...new Set(distractors.filter((d) => d !== answer))];
    return shuffle([answer, ...shuffle(pool, rand).slice(0, Math.max(1, n - 1))], rand);
  }

  // 錯字詞與正確語詞差在第幾個字（只差一個字，build_data.py 已檢查）
  function diffIndex(wrong, word) {
    for (let i = 0; i < word.length; i++) if (wrong[i] !== word[i]) return i;
    return -1;
  }

  // 敲冰找錯字：抽一個錯字詞；第一步找出錯字，第二步從同組形似字裡選回正確的字
  function iceRound(item, n, rand = Math.random) {
    const wrong = shuffle(item.wrong, rand)[0];
    const idx = diffIndex(wrong, item.word);
    const sameSpot = item.wrong.filter((w) => diffIndex(w, item.word) === idx).map((w) => w[idx]);
    const others = sameSpot.filter((c) => c !== wrong[idx]);
    // 一定放入學生剛敲掉的那個錯字，讓他對照兩個字哪裡不一樣
    const rest = shuffle(others, rand).slice(0, Math.max(0, n - 2));
    return {
      item, wrong, idx,
      chars: [...wrong],
      answerChar: item.word[idx],
      candidates: shuffle([item.word[idx], wrong[idx], ...rest], rand),
      syllables: syllables(item.zhuyin, item.word.length),
    };
  }

  function syllables(zhuyin, len) {
    const s = (zhuyin || '').trim().split(/\s+/).filter(Boolean);
    return s.length === len ? s : [];
  }

  function bridgeRound(item, n, rand = Math.random) {
    return { item, options: pickOptions(item.answer, item.options, n, rand) };
  }

  // 牌堆：洗牌依序抽；不是自己答對的題，隔 3 題再出一次（只再出一次）
  function makeDeck(items, rand = Math.random) {
    let pile = shuffle(items, rand);
    let drawn = 0;
    const again = [];
    const retried = new Set();
    return {
      size: () => items.length,
      draw() {
        drawn++;
        const due = again.findIndex((a) => a.due <= drawn);
        if (due >= 0) return again.splice(due, 1)[0].item;
        if (!pile.length) pile = shuffle(items, rand);
        return pile.shift() || null;
      },
      report(item, result) {
        if (result !== 'independent' && !retried.has(item)) {
          retried.add(item);
          again.push({ item, due: drawn + RETRY_GAP + 1 }); // 中間隔 3 題
        }
      },
    };
  }

  // 一個步驟的作答：第一次錯 → 提示；第二次錯（或只剩正解）→ 揭曉，學生點正解繼續。
  function attempt() {
    const st = { misses: 0, hinted: false, revealed: false };
    return {
      state: st,
      miss(remaining = 2) {
        st.misses++;
        if (st.misses >= 2 || remaining <= 1) { st.revealed = true; return 'reveal'; }
        st.hinted = true;
        return 'hint';
      },
      result() {
        if (st.revealed) return 'learned';
        return st.misses || st.hinted ? 'helped' : 'independent';
      },
    };
  }

  // 兩個步驟合併成一題的紀錄：任一步揭曉 → 一起學過；任一步有錯 → 看提示後答對
  function combine(...results) {
    if (results.includes('learned')) return 'learned';
    if (results.includes('helped')) return 'helped';
    return 'independent';
  }

  function makeStats() {
    const s = { independent: 0, helped: 0, learned: 0 };
    return {
      add(r) { s[r]++; },
      get: () => ({ ...s }),
      total: () => s.independent + s.helped + s.learned,
      line: () => `自己答對 ${s.independent} 題｜看提示後答對 ${s.helped} 題｜一起學過 ${s.learned} 題`,
    };
  }

  const goal = (poolSize) => Math.min(GOAL_MAX, poolSize);

  const api = { LEVELS, GOAL_MAX, shuffle, pickOptions, diffIndex, iceRound, bridgeRound, syllables, makeDeck, attempt, combine, makeStats, goal };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ArcadeCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
