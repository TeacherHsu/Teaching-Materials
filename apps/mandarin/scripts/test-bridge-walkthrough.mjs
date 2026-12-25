// 聲音搭橋隊：三種程度隨機念對、念錯、沒聲音、換老師判讀，都要走得到成果頁，不會卡住或出錯。
import assert from 'node:assert/strict';
import { installFakeSpeechSynthesis } from './fake-dom.mjs';
import { installFakeReading, installFakeRecognition } from './fake-reading.mjs';

const ID = '115AG3H02';
const TEXT = ['小貓輕輕跳上窗台，看著外面的大雨。小狗高興跑過草地。', '「好香！」小兔子說，紅蘿蔔長大了。'];
await installFakeReading({ [ID]: TEXT });
installFakeSpeechSynthesis([{ lang: 'zh-TW', name: '美佳' }]);
const mic = installFakeRecognition();
window.matchMedia = () => ({ matches: true });
globalThis.localStorage = window.localStorage;
const settings = await import('../src/utils/deviceSettings.js');
const { BridgePage } = await import('../src/pages/BridgePage.js');
let broken = null;
process.on('unhandledRejection', (e) => { broken = e; });

const tick = async () => { for (let i = 0; i < 4; i += 1) await new Promise((r) => { setTimeout(r, 0); }); };
let seed = 7;
const random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };

for (const level of ['support', 'standard', 'challenge']) {
  for (let run = 0; run < 6; run += 1) {
    settings.setScaffoldLevel(level);
    const page = BridgePage({ lesson_id: ID, lesson_no: 2, volume: { grade: 3, code: '115AG3H' } });
    await tick();
    const find = (label) => page.find((n) => n.tagName === 'button' && n.textContent === label);
    find('開始念').dispatch('click');
    await tick();
    let steps = 0;
    while (!/今天念完/.test(page.textContent)) {
      steps += 1;
      assert.ok(steps < 300, `${level} 卡住：${page.textContent}`);
      const roll = random();
      const teacher = find('念對了');
      if (roll < 0.05) find(teacher ? '改用自動判斷' : '改由老師判讀').dispatch('click');
      else if (teacher) (roll < 0.6 ? teacher : find('再練習')).dispatch('click');
      else {
        find('我來念').dispatch('click');
        await tick();
        if (roll < 0.15) mic.fail('no-speech'); else mic.say(roll < 0.6 ? TEXT.join('') : '大象');
      }
      await tick();
      if (broken) throw broken;
    }
    assert.match(page.textContent, /今天念完 \d+ 句，開口練習 \d+ 次。/);
  }
}
console.log('✅ 搭橋：三種程度隨機操作都走得完');
process.exit(0);
