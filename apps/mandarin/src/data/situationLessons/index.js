// Vite discovers lesson files; Node-only legacy tests use the compatibility fallback.
import cooking from './115AG3H04.js';
let files;
try {
  files = import.meta.glob(['./*.js', '!./index.js', '!./schema.js'], { eager: true, import: 'default' });
} catch (error) {
  if (typeof import.meta.glob === 'function') throw error;
  files = { './115AG3H04.js': cooking };
}
export const situationLessons = Object.fromEntries(Object.values(files).map(lesson => [lesson.lessonId, lesson]));
// 跨課遊戲（config.readings）在每個相關課次都找得到同一份設定；一課只能屬於一個遊戲。
const byLesson = new Map();
for (const lesson of Object.values(situationLessons)) {
  for (const id of lesson.readings?.map(r => r.lessonId) || [lesson.lessonId]) {
    if (byLesson.has(id)) throw new Error(`Situation lesson: ${id} is claimed twice`);
    byLesson.set(id, lesson);
  }
}
export const getSituationLesson = id => byLesson.get(id) || null;
