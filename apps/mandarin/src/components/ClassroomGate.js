// 教室密碼門：朗讀挑戰與聲音搭橋隊共用。解鎖成功後呼叫 onUnlocked。
import { h } from '../utils/dom.js';
import { STATUS_ICONS } from './icons.js';
import { cryptoAvailable, unlockWithPassword } from '../utils/classroomKey.js';

export function ClassroomGate(onUnlocked) {
  const input = h('input', {
    class: 'gate__input', type: 'password', autocomplete: 'off',
    autocapitalize: 'off', spellcheck: 'false', inputmode: 'numeric', 'aria-label': '教室密碼',
  });
  const message = h('p', { class: 'gate__message', role: 'status', 'aria-live': 'polite' }, '');
  const submit = h('button', { class: 'btn btn--primary btn--block', type: 'button' }, '進入教室');
  let busy = false;
  async function tryUnlock() {
    const password = input.value.trim();
    if (!password || busy) return;
    if (!cryptoAvailable()) {
      message.textContent = '這個瀏覽器不能解鎖課文，請用 Safari 或 Chrome 開啟正式網址（https）。';
      return;
    }
    busy = true; submit.disabled = true; message.textContent = '開門中……';
    try {
      await unlockWithPassword(password);
      onUnlocked();
    } catch {
      busy = false; submit.disabled = false; input.value = '';
      message.textContent = '密碼不對，再試一次。';
      input.classList.remove('gate__input--shake');
      void input.offsetWidth;
      input.classList.add('gate__input--shake');
      input.focus();
    }
  }
  submit.addEventListener('click', tryUnlock);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryUnlock(); });
  setTimeout(() => input.focus(), 50);
  return h('div', { class: 'card card--centered' }, [
    h('p', { class: 'gate__icon', 'aria-hidden': 'true', html: STATUS_ICONS.lock }),
    h('h1', { class: 'gate__title' }, '請輸入教室密碼'),
    h('p', { class: 'gate__note' }, '課文只給班上同學使用。輸入一次之後，這台載具會記住。'),
    input, message, submit,
  ]);
}
