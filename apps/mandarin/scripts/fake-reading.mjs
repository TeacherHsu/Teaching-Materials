// 測試用：把自編句加密成 readings.enc.json 的格式並解鎖。不可放真課文。
import { installFakeDom } from './fake-dom.mjs';

const b64 = (buf) => Buffer.from(buf).toString('base64');

/** @param {Record<string, string[]>} lessons 課次代號 → 每段一個字串 */
export async function installFakeReading(lessons) {
  installFakeDom();
  window.addEventListener = () => {};
  window.removeEventListener = () => {};
  // 頁面會用到、fake-dom 沒有的兩個方法（只支援單一 class 選擇器）
  const proto = Object.getPrototypeOf(document.createElement('div'));
  proto.querySelector = function querySelector(selector) { return this.find((n) => n !== this && n.hasClass(selector.slice(1))); };
  proto.replaceWith = function replaceWith(next) { this.parentNode.insertBefore(next, this); this.remove(); };
  const toParas = (sentences) => sentences.map((text) => [[[text, [...text].map((c) => (/\p{Script=Han}/u.test(c) ? 'ㄅ' : '')).join(' '), null]]]);
  const payload = Object.fromEntries(Object.entries(lessons).map(([id, s]) => [id, { title: '自編', paras: toParas(s) }]));
  const password = 'test-only';
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 1000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, true, ['encrypt']);
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(payload)));
  const envelope = { v: 1, iter: 1000, salt: b64(salt), iv: b64(iv), lessons: Object.keys(lessons), data: b64(data) };
  globalThis.fetch = async (url) => ({
    ok: true, status: 200,
    json: async () => (String(url).includes('readings.enc') ? envelope : String(url).includes('bridge-breaks') ? { v: 1, lessons: {} } : { chars: {} }),
  });
  const K = await import('../src/utils/classroomKey.js');
  await K.unlockWithPassword(password);
}

/** 假的語音辨識：呼叫 say(text) 等於學生念完這句。 */
export function installFakeRecognition() {
  const mic = { active: null };
  mic.say = (text) => {
    const rec = mic.active;
    if (!rec) throw new Error('麥克風沒有開');
    rec.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: text }], { isFinal: true })] });
    rec.stop();
  };
  mic.fail = (error) => { const rec = mic.active; rec.onerror({ error }); rec.onend(); };
  window.SpeechRecognition = class {
    start() { mic.active = this; }
    stop() { mic.active = null; this.onend(); }
    abort() { mic.active = null; }
  };
  return mic;
}
