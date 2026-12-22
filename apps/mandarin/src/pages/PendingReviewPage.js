// 大補帖教材的「待審頁」：#/review/<lesson_id>
// 注意：這不是學生的錯題複習（那是 MistakePage，#/mistakes/...），
// 也不是「舊字新詞」大項（activities/review.js）。三者名字很像，別搞混。
// 原本叫 ReviewPage，2026-10-01 為了和錯題複習區分而改名。
// 原註解：#/review/<lesson_id>（僅 ?preview=1 可進，main.js 已做這層 gate）。
// 規格 docs/specs/2026-09-25-mandarin-dabutie-importer.md §5。
//
// 純靜態站沒有寫回能力：這頁只做「本機暫存審核決定＋下載審核結果 JSON」，
// 真正寫回 lesson JSON 要靠 `python3 tools/dabutie/apply_review.py`。
import { h, clear } from '../utils/dom.js';
import { summaryLabel } from '../activities/mainIdea.js';
import { loadReviewDecisions, saveReviewDecisions } from '../utils/storage.js';

// 每組 items() 回傳 [{id, statusField, content, requirement}]。
// statusField 只是給教師／開發者對照 apply_review.py 用的欄位名稱，
// 下載的審核結果 JSON 不含 statusField（apply_review.py 自己知道每個 id
// 該改哪個欄位）。
const GROUPS = [
  {
    key: 'idiom_builder',
    title: '3 生字變成語 — 成語生活句',
    items(lesson) {
      const idiomsById = new Map((lesson.idioms || []).map((i) => [i.id, i]));
      return (lesson.idiom_sentences || [])
        .filter((s) => s.status === 'draft')
        .map((s) => {
          const idiom = idiomsById.get(s.idiom_id);
          return {
            id: s.id,
            content: s.rewritten || '（空白）',
            requirement: idiom ? `成語：${idiom.idiom}（${idiom.definition}）` : '（找不到對應成語）',
          };
        });
    },
  },
  {
    key: 'sentence_practice',
    title: '4 句型練習 — 句型例句',
    items(lesson) {
      return (lesson.sentence_patterns || [])
        .filter((p) => p.examples_status === 'draft')
        .map((p) => ({
          id: p.id,
          content: (p.examples || []).join('／') || '（空白）',
          requirement: `句型：${p.structure || p.head}（${p.description || ''}）`,
        }));
    },
  },
  {
    key: 'reading_paragraph',
    title: '5 讀懂課文 — 段落大意',
    items(lesson) {
      return (lesson.paragraph_summary || [])
        .filter((p) => p.status === 'draft')
        .map((p, i) => ({
          id: p.id,
          content: p.summary || '（空白）',
          // 欄位名是 paragraph_no；原本寫 para_no，印出來一直是「第 undefined 段」
          requirement: `${summaryLabel(p, i)}・結構區塊：${p.structure_block || p.structure_role || '（未標註）'}`,
        }));
    },
  },
  {
    key: 'main_idea',
    title: '5 讀懂課文 — 主旨與課文大意',
    items(lesson) {
      const mi = lesson.main_idea;
      if (!mi || mi.status !== 'draft') return [];
      return [
        {
          id: mi.id,
          content: `課文大意：${mi.gist || '（空白）'}\n主旨：${mi.theme || '（空白）'}`,
          requirement: '課文大意＋主旨（教師改寫）',
        },
      ];
    },
  },
  {
    key: 'reading_questions',
    title: '5 讀懂課文 — 閱讀理解提問',
    items(lesson) {
      return (lesson.reading_questions || [])
        .filter((q) => q.status === 'draft')
        .map((q) => ({
          id: q.id,
          content: `題幹：${q.stem || '（空白）'}\n提示：${q.answer_hint || '（空白）'}`,
          requirement: `策略標籤：${q.strategy_tag || '（無）'}`,
        }));
    },
  },
  {
    key: 'genre_activity',
    title: '5 讀懂課文 — 依文體的活動（說明文分類／詩句解碼）',
    items(lesson) {
      const ga = lesson.genre_activity;
      if (!ga || ga.status !== 'draft') return [];
      const content = ga.type === 'classify'
        ? `分類：${(ga.categories || []).join('、')}\n${(ga.items || []).map((it) => `・${it.text} → ${it.answer}`).join('\n')}`
        : (ga.pairs || []).map((pair) => {
          // 詩句是課文原文，存在密文裡；待審頁只列位置，對照時請開課文點讀
          const where = `第 ${pair.line.para} 段第 ${pair.line.sentences.map((i) => i + 1).join('、')} 句`;
          return `・${where} → ${pair.meaning}`;
        }).join('\n');
      return [{
        id: ga.id,
        content,
        requirement: ga.type === 'classify'
          ? '說明文分類：細節是改寫的短句，答案要和課文一致'
          : '詩句解碼：詩句從課文密文取原文（要教室密碼），右邊白話意思為改寫',
      }];
    },
  },
  {
    key: 'polysemy',
    title: '6 一字多義 — 例句',
    items(lesson) {
      return (lesson.polysemy || [])
        .filter((p) => p.status === 'draft')
        .map((p) => ({
          id: p.id,
          content: p.sentence || '（空白）',
          requirement: `「${p.char}」義項：${p.definition}`,
        }));
    },
  },
  {
    key: 'listening',
    title: '8 聽聽看 — 聽力題',
    items(lesson) {
      return (lesson.listening || [])
        .filter((l) => l.status === 'draft')
        .map((l) => ({
          id: l.id,
          content: `題目：${l.stem || '（空白）'}\n問題：${l.question || '（空白）'}\n選項：${(l.options || []).join('、')}\n答案：${l.answer || '（空白）'}`,
          requirement: '聽力題（教師原創，無對應大補帖來源）',
        }));
    },
  },
  {
    key: 'rhetoric',
    title: '9 修辭小偵探 — 修辭例句',
    items(lesson) {
      return (lesson.rhetoric || [])
        .filter((r) => r.status === 'draft')
        .map((r) => ({
          id: r.id,
          content: r.child_note ? `${r.example || '（空白）'}\n（${r.child_note}）` : (r.example || '（空白）'),
          requirement: `修辭格：${r.figure}`,
        }));
    },
  },
  {
    key: 'extensions',
    title: '延伸練習連結',
    items(lesson) {
      return (lesson.extensions || [])
        .filter((e) => e.status === 'draft')
        .map((e) => ({
          id: e.id,
          content: e.title || '（無標題）',
          link: e.url,
          requirement: `提供者：${e.provider || '（無）'}／類型：${e.type || '（無）'}／對應：${e.module || '（無）'}${e.version_note ? `／版本：${e.version_note}` : ''}${e.login_required ? '／需登入' : ''}`,
        }));
    },
  },
];

// 「資料疑義」區：標注時發現題目與課文對不上的題目（q.data_issue）。
// 刻意不給核准／退回按鈕，也刻意不計入審核進度 —— apply_review.py 不知道
// 這類疑義該改哪個欄位，給按鈕會讓人以為按了就生效。這區只負責讓教師看見。
function dataIssueSection(lesson) {
  const flagged = (lesson.reading_questions || []).filter((q) => q.data_issue);
  if (flagged.length === 0 && !lesson.reading_issue && !lesson.summary_issue) return null;
  const section = h('section', { class: 'review-group review-group--issue' });
  section.appendChild(h('h2', {}, `⚠ 資料疑義（待教師裁定，${flagged.length + (lesson.reading_issue ? 1 : 0) + (lesson.summary_issue ? 1 : 0)} 筆）`));
  section.appendChild(
    h('p', { class: 'meta' }, '這些題目在標注閱讀證據時發現與課文對不上，無法標注證據。需要教師對照課本裁定，不能由程式判斷。'),
  );
  // 課次層級的疑義（整課課文對不上，不是某一題的問題）
  if (lesson.reading_issue) {
    section.appendChild(
      h('article', { class: 'review-item' }, [
        h('p', { class: 'review-item__content' }, '本課課文（點讀／朗讀／閱讀證據的來源）'),
        h('p', { class: 'review-item__requirement' }, lesson.reading_issue),
      ]),
    );
  }

  if (lesson.summary_issue) {
    section.appendChild(
      h('article', { class: 'review-item' }, [
        h('p', { class: 'review-item__content' }, '本課段落大意'),
        h('p', { class: 'review-item__requirement' }, lesson.summary_issue),
      ]),
    );
  }

  for (const q of flagged) {
    section.appendChild(
      h('article', { class: 'review-item' }, [
        h('p', { class: 'review-item__content' }, `題幹：${q.stem || '（空白）'}`),
        h('p', { class: 'review-item__content' }, `現有答案：${q.answer || '（空白）'}`),
        h('p', { class: 'meta' }, `選項：${(q.options || []).join('、') || '（無）'}`),
        h('p', { class: 'meta' }, `答案來源：${q.answer_source || '（未標）'}`),
        h('p', { class: 'review-item__requirement' }, q.data_issue),
      ]),
    );
  }
  return section;
}

export function PendingReviewPage(lesson) {
  const lessonId = lesson.lesson_id;
  const decisions = loadReviewDecisions(lessonId); // { [id]: { decision, note } }

  const groupsWithItems = GROUPS.map((g) => ({ ...g, list: g.items(lesson) })).filter((g) => g.list.length > 0);
  const allIds = groupsWithItems.flatMap((g) => g.list.map((it) => it.id));
  const total = allIds.length;

  const root = h('div', { class: 'container review-page' });
  root.appendChild(
    h('p', { class: 'breadcrumb' }, [
      h('a', { href: '#/' }, '首頁'),
      h('a', { href: `#/lesson/${lessonId}` }, `第 ${lesson.lesson_no} 課`),
      h('span', { class: 'breadcrumb__current' }, '待審核'),
    ]),
  );
  root.appendChild(h('h1', {}, `第 ${lesson.lesson_no} 課：${lesson.title} — 教材待審`));

  const issues = dataIssueSection(lesson);
  if (issues) root.appendChild(issues);

  if (total === 0) {
    root.appendChild(
      h('p', { class: 'missing-content' }, issues
        ? '除了上面的資料疑義外，沒有其他待審（draft）內容。'
        : '目前沒有待審（draft）內容。可能已全數核准，或這是生產資料（不含草稿）。'),
    );
    root.appendChild(h('a', { class: 'btn', href: `#/lesson/${lessonId}` }, '回課程首頁'));
    return root;
  }

  const progressText = h('p', { class: 'review-progress', role: 'status' }, '');
  root.appendChild(progressText);

  function countDecided() {
    return allIds.filter((id) => decisions[id] && decisions[id].decision).length;
  }
  function updateProgress() {
    progressText.textContent = `已審 ${countDecided()} ／ 共 ${total}`;
  }

  function persist() {
    saveReviewDecisions(lessonId, decisions);
    updateProgress();
  }

  function setDecision(id, decision) {
    decisions[id] = { ...(decisions[id] || {}), decision };
    persist();
  }
  function setNote(id, note) {
    decisions[id] = { ...(decisions[id] || {}), note };
    persist();
  }

  for (const group of groupsWithItems) {
    const section = h('section', { class: 'review-group' });
    const header = h('div', { class: 'review-group__header' }, [
      h('h2', {}, `${group.title}（${group.list.length} 筆）`),
      h(
        'button',
        {
          class: 'btn btn--secondary',
          type: 'button',
          onClick: () => {
            for (const it of group.list) setDecision(it.id, 'approved');
            renderGroupItems();
          },
        },
        '全部核准此組',
      ),
    ]);
    section.appendChild(header);

    const itemsWrap = h('div', { class: 'review-group__items' });
    section.appendChild(itemsWrap);

    function renderGroupItems() {
      clear(itemsWrap);
      for (const it of group.list) {
        itemsWrap.appendChild(renderItem(it));
      }
    }

    function renderItem(it) {
      const current = decisions[it.id] || {};
      const card = h('div', { class: 'review-item' });
      card.appendChild(h('p', { class: 'review-item__requirement' }, it.requirement));
      card.appendChild(
        it.link
          ? h('p', { class: 'review-item__content' }, [
              h('a', { href: it.link, target: '_blank', rel: 'noopener noreferrer' }, it.content),
            ])
          : h('p', { class: 'review-item__content' }, it.content),
      );

      const approveBtn = h(
        'button',
        {
          class: 'btn review-decision review-decision--approved',
          type: 'button',
          'aria-pressed': String(current.decision === 'approved'),
          onClick: () => {
            setDecision(it.id, 'approved');
            renderGroupItems();
          },
        },
        '核准',
      );
      const rejectBtn = h(
        'button',
        {
          class: 'btn btn--secondary review-decision review-decision--rejected',
          type: 'button',
          'aria-pressed': String(current.decision === 'rejected'),
          onClick: () => {
            setDecision(it.id, 'rejected');
            renderGroupItems();
          },
        },
        '退回',
      );
      const actions = h('div', { class: 'review-item__actions' }, [approveBtn, rejectBtn]);
      card.appendChild(actions);

      const note = h('textarea', {
        class: 'review-item__note',
        rows: '2',
        placeholder: '退回時請寫備註（教師可見，供改寫者參考）',
        onChange: (e) => setNote(it.id, e.target.value),
      });
      note.value = current.note || '';
      card.appendChild(h('label', { class: 'review-item__note-label' }, ['備註', note]));

      return card;
    }

    renderGroupItems();
    root.appendChild(section);
  }

  const downloadBtn = h(
    'button',
    { class: 'btn btn--accent', type: 'button' },
    '下載審核結果 JSON',
  );
  downloadBtn.addEventListener('click', () => {
    const payload = {
      lesson_id: lessonId,
      decisions: allIds
        .filter((id) => decisions[id] && decisions[id].decision)
        .map((id) => ({ id, decision: decisions[id].decision, note: decisions[id].note || '' })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lessonId}-review-result.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
  root.appendChild(h('div', { class: 'review-page__footer' }, [downloadBtn]));

  updateProgress();
  return root;
}
