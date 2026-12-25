// 聲音搭橋隊：一站的流程狀態。不碰畫面、麥克風與計時器。
// phase：plank（鋪板）→ cross（過橋）→ repair（修橋）→ done
const SKILLED = 95;

/**
 * @param {{bridges:Array, wholeFirst?:boolean, autoModel?:boolean, modelAllowed?:boolean, repair?:boolean, crossOnly?:boolean}} options
 *   wholeFirst：挑戰程度，先念整座，沒過才拆板
 *   autoModel：支持程度，每塊板先自動示範
 *   modelAllowed：第一次念之前能不能聽示範
 *   crossOnly＋repair:false：成果頁的「再念一次」
 */
export function createBridgeFlow({
  bridges, wholeFirst = false, autoModel = false, modelAllowed = true, repair = true, crossOnly = false,
}) {
  const results = bridges.map(() => ({ first: null, tries: 0, assisted: false, repaired: null }));
  let bridge = 0;
  let plank = 0;
  let attempt = 1;
  let silent = 0;
  let hint = [];
  let readings = 0;
  let split = false;            // 挑戰程度：這座橋已經拆成板
  let queue = [];
  let phase = bridges.length ? startPhase() : 'done';

  const isSingle = () => bridges[bridge].planks.length === 1;
  function startPhase() {
    return wholeFirst || crossOnly ? 'cross' : 'plank';
  }
  function unit() {
    if (phase === 'done') return null;
    return phase === 'plank' ? bridges[bridge].planks[plank] : bridges[bridge];
  }
  function reset() { attempt = 1; silent = 0; hint = []; }

  function snapshot() {
    const done = phase === 'done';
    const assistedRepair = phase === 'repair' && results[bridge].assisted;
    return {
      phase, bridge, plank, attempt, hint, readings, results,
      unit: unit(),
      canHear: !done && (attempt > 1 || modelAllowed || assistedRepair),
      autoHear: !done && (attempt === 3 || (attempt === 1 && (assistedRepair || (autoModel && modelAllowed && phase === 'plank')))),
      echo: attempt === 3,
      teacherPass: silent >= 2,
      placed: done || phase === 'repair' ? null : phase === 'cross' && !(wholeFirst && !split) ? bridges[bridge].planks.length : plank,
    };
  }

  function pickRepairs() {
    const rows = results.map((r, i) => ({ i, score: r.assisted ? -1 : r.first ?? 0 }));
    if (rows.every((r) => r.score >= SKILLED)) return [];
    return rows.sort((a, b) => a.score - b.score || a.i - b.i).slice(0, 2).map((r) => r.i);
  }

  function nextBridge() {
    split = false;
    plank = 0;
    if (phase === 'repair') {
      queue.shift();
    } else if (bridge + 1 < bridges.length) {
      bridge += 1;
      phase = startPhase();
      return;
    } else {
      queue = repair ? pickRepairs() : [];
    }
    if (queue.length) { phase = 'repair'; bridge = queue[0]; } else phase = 'done';
  }

  /** 這次念的是不是「整座橋」。單板橋念那塊板就等於念整座。 */
  const readsWhole = () => phase !== 'plank' || isSingle();

  function pass(kind) {
    const was = phase;
    const whole = readsWhole();
    if (whole && phase !== 'repair' && (kind === 'echo' || kind === 'teacher')) results[bridge].assisted = true;
    if (was === 'plank' && !isSingle()) {
      reset();
      plank += 1;
      if (plank >= bridges[bridge].planks.length) {
        phase = 'cross';
        if (split) attempt = 2;   // 挑戰程度回到整座時算第 2 次機會
      }
      return { outcome: 'plank', kind };
    }
    const from = bridge;
    const improved = was === 'repair' && !results[from].assisted && results[from].repaired > results[from].first;
    reset();
    nextBridge();
    return { outcome: was === 'repair' ? 'repair' : 'cross', kind, bridge: from, improved };
  }

  function read({ passed, accuracy, hint: marks = [] }) {
    readings += 1;
    silent = 0;
    const r = results[bridge];
    r.tries += 1;
    // 跟讀有開口就過，不拿來算進步；只比學生自己念的那一次
    if (phase === 'repair') { if (attempt !== 3) r.repaired = accuracy; }
    else if (readsWhole() && r.first === null) r.first = accuracy;
    if (attempt === 3) return pass('echo');
    if (passed) return pass(attempt === 1 ? 'read' : 'retry');
    hint = marks;
    if (phase === 'repair') { attempt = 3; return { outcome: 'again' }; }
    if (phase === 'cross' && wholeFirst && !split && !isSingle()) {
      split = true; phase = 'plank'; plank = 0; reset();
      return { outcome: 'split' };
    }
    attempt += 1;
    return { outcome: 'again' };
  }

  function send(event) {
    if (phase === 'done') return { outcome: 'ignored', state: snapshot() };
    let result = { outcome: 'ignored' };
    if (event.type === 'read') result = read(event);
    else if (event.type === 'silent') { silent += 1; result = { outcome: 'silent' }; }
    else if (event.type === 'part') { readings += 1; result = { outcome: 'part' }; }   // 一句一句跟的前幾句：只計開口次數
    else if (event.type === 'teacher') { readings += 1; results[bridge].tries += 1; result = pass('teacher'); }
    return { ...result, state: snapshot() };
  }

  return { state: snapshot, send };
}
