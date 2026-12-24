// 情境探索取課文：一般課次讀一課；跨課遊戲（config.readings）依序接成一份，段號連續往下數。

/** 這個遊戲用到哪些課次的課文。 */
export const situationReadingIds = config => config.readings?.map(r => r.lessonId) || [config.lessonId];

/**
 * 取得遊戲要用的課文；還沒解鎖，或任何一課沒有課文時回 null（視為尚未解鎖）。
 * 各課段數和設定不符時丟錯，避免兩課的界線錯位卻看不出來。
 */
export function getSituationReading(config, getReading) {
  if (!config.readings) return getReading(config.lessonId);
  const parts = config.readings.map(r => getReading(r.lessonId));
  if (parts.some(p => !p)) return null;
  parts.forEach((p, i) => {
    if (p.paras.length !== config.readings[i].paragraphs) throw new Error(`Situation lesson: reading paragraphs ${config.readings[i].lessonId}`);
  });
  return { ...parts[0], paras: parts.flatMap(p => p.paras) };
}

/** 課次頁入口的說明；跨課遊戲要讓學生知道會連著讀哪幾課。 */
export function situationEntryDescription(config) {
  if (!config.readings) return '走進課文場景，動手試一試。';
  return `把第${config.readings.map(r => Number(r.lessonId.slice(-2))).join('、')}課的故事連起來，動手試一試。`;
}
