// 同義詞互斥：「看義選詞」「詞義配對」的選項裡，不能同時出現兩個都說得通的語詞。
// 例：意思是「歡喜、愉快」，選項有「高興」也有「快樂」，學生選哪個都對，卻有一個會被判錯。
// 判斷方式：①解釋裡直接寫到另一個語詞，或兩個解釋相同（從資料算，不用維護）
//           ②資料算不出來的，寫在 PAIRS（人工清單）。

const PAIRS = [
  ['高興', '快樂', '開心'],
  ['美', '美麗', '漂亮', '好看'],
  ['會', '能', '可以'],
  ['暖和', '溫暖'],
  ['忘', '忘記'],
];

const phrases = (meaning) => String(meaning || '').split(/[、，。；\s]+/u).filter(Boolean);

/** 兩個語詞放在同一題會不會都說得通。 */
export function wordsClash(a, b) {
  if (!a || !b || a.word === b.word) return false;
  if (PAIRS.some((group) => group.includes(a.word) && group.includes(b.word))) return true;
  if (a.meaning && a.meaning === b.meaning) return true;
  return phrases(a.meaning).includes(b.word) || phrases(b.meaning).includes(a.word);
}

/**
 * 配對遊戲一輪一輪出：同一輪裡互撞的語詞，和別輪不會撞的語詞對調。
 * 只有一輪、換不開時維持原樣，題數與每輪題數都不變。
 */
export function separateClashing(rounds) {
  const out = rounds.map((round) => [...round]);
  const clashIn = (round, word, skip) => round.some((w, i) => i !== skip && wordsClash(w, word));
  out.forEach((round, r) => {
    round.forEach((word, i) => {
      if (!clashIn(round, word, i)) return;
      for (let q = 0; q < out.length; q += 1) {
        if (q === r) continue;
        const j = out[q].findIndex((other, k) => !clashIn(round, other, i) && !clashIn(out[q], word, k));
        if (j < 0) continue;
        const other = out[q][j];
        out[q][j] = word;
        round[i] = other;
        return;
      }
    });
  });
  return out;
}
