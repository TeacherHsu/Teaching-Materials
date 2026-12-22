"""raw JSON（各 extractor 輸出）→ schema v2 lesson JSON。
以穩定 id 對應保留既有 approved/rejected 的改寫內容（規格 §3）。
"""
from __future__ import annotations

from common import stable_id

PEDIA_URL = "https://pedia.cloud.edu.tw/Entry/Detail?title={}"


# draft 也要保留：改寫作業（REWRITE-GUIDE.md）把 status 設為 draft 等待教師審核，
# 重跑匯入器不可把它打回 todo_rewrite 並清空已改寫的文字（規格 §3）。
PRESERVED_STATUSES = ("draft", "approved", "rejected")


def _existing_status(existing_by_id: dict, item_id: str, default: str):
    ent = existing_by_id.get(item_id)
    if ent and ent.get("status") in PRESERVED_STATUSES:
        return ent["status"], ent.get("rewritten"), ent.get("review_note")
    return default, None, None


def _preserved(existing_by_id: dict, item_id: str):
    ent = existing_by_id.get(item_id)
    if ent and ent.get("status") in PRESERVED_STATUSES:
        return ent
    return None


def index_existing(existing_lesson: dict | None, key: str) -> dict:
    if not existing_lesson:
        return {}
    items = existing_lesson.get(key) or []
    return {it.get("id"): it for it in items if isinstance(it, dict) and it.get("id")}


def build_characters(char_raw: dict, pedia: dict, lesson_id: str, existing_chars: list[dict] | None = None) -> tuple[list[dict], list[str]]:
    """existing_chars：既有生字（重跑冪等）。fill_char_examples.py 填的 examples／examples_source
    不是 02 來源抽得出來的，重跑匯入時原樣帶過去，不得洗掉。"""
    todos = []
    existing_by_char = {c.get("char"): c for c in (existing_chars or []) if isinstance(c, dict)}
    pedia_chars = pedia.get("characters", {})
    basic = char_raw.get("basic_chars", [])
    extended = char_raw.get("extended_chars", [])
    out = []
    for idx, ch in enumerate(basic + extended):
        typ = "習寫字" if ch in basic else "認讀字"
        info = pedia_chars.get(ch)
        level = "basic" if idx < len(basic) else "challenge"
        if info is None:
            todos.append(f"characters: 「{ch}」不在 pedia 參考檔，zhuyin/radical/stroke_count 待補")
            out.append({
                "char": ch, "zhuyin": None, "stroke_count": None, "radical": None,
                "type": typ, "level": level, "examples": None, "image": None,
                "audio_override": None, "pedia_url": PEDIA_URL.format(ch),
                "source": char_raw.get("source", "dabutie:02各冊生字"),
                "status": "todo",
            })
            continue
        out.append({
            "char": ch,
            "zhuyin": info.get("zhuyin"),
            "stroke_count": info.get("stroke_count"),
            "radical": info.get("radical"),
            "type": typ,
            "level": level,
            "examples": None,
            "image": None,
            "audio_override": None,
            "pedia_url": PEDIA_URL.format(ch),
            "source": char_raw.get("source", "dabutie:02各冊生字"),
            "status": "ready",
        })
        prev = existing_by_char.get(ch)
        if prev and "examples_source" in prev:  # fill_char_examples 處理過（含「寧可留空」的字）
            out[-1]["examples"] = prev.get("examples")
            out[-1]["examples_source"] = prev["examples_source"]
    return out, todos


def build_words(meaning_raw: dict, lesson_id: str, existing_by_id: dict) -> tuple[list[dict], list[str]]:
    todos = []
    out = []
    seen_words = set()
    for rec in meaning_raw.get("records", []):
        char = rec["char"]
        for sense in rec.get("senses", []):
            for ex in sense.get("examples", []):
                if not ex or ex in seen_words:
                    continue
                seen_words.add(ex)
                item_id = stable_id(f"word:{lesson_id}", ex)
                status, rewritten, note = _existing_status(existing_by_id, item_id, "ready")
                entry = {
                    "id": item_id,
                    "word": ex,
                    "zhuyin": None,
                    "meaning": sense.get("definition"),
                    "example_sentence": None,
                    "level": "basic",
                    "image": None,
                    "status": status,
                    "source": meaning_raw.get("source", "dabutie:06字義分析"),
                }
                if rewritten:
                    entry["example_sentence"] = rewritten
                if note:
                    entry["review_note"] = note
                out.append(entry)
    if out:
        todos.append(f"words: {len(out)} 筆 zhuyin 皆為 null（pedia 參考檔無語詞層級注音，僅有單字），待教師/後續工具補上")
    return out, todos


def build_words_from_vocab_explanations(vocab_raw: dict, lesson_id: str, existing_by_id: dict) -> tuple[list[dict], list[str]]:
    """words[]（學會語詞）正本：05形音輕鬆學．■語詞解釋，依課本序號排序（翰林 profile）。
    word/meaning 屬直接公開類（版權表），example_sentence 是原例句，需改寫，走
    todo_rewrite→draft→approved 狀態機，獨立於 word/meaning 的 status（沿用
    sentence_patterns 的 status/examples_status 分工模式）。"""
    todos = []
    out = []
    for w in sorted(vocab_raw.get("words", []), key=lambda w: w.get("no", 0)):
        item_id = stable_id(f"word:{lesson_id}", w["word"])
        existing = existing_by_id.get(item_id)
        example_status = "todo_rewrite"
        example_sentence = None
        status = "ready"
        zhuyin = None
        carry = {}
        if existing:
            # 語詞注音由 fetch-word-zhuyin／apply_word_zhuyin_concised 另行補上，重跑匯入不得洗掉
            zhuyin = existing.get("zhuyin")
            if existing.get("zhuyin_source"):
                carry["zhuyin_source"] = existing["zhuyin_source"]
            if existing.get("image"):
                carry["image"] = existing["image"]
            if existing.get("example_status") in PRESERVED_STATUSES:
                example_status = existing["example_status"]
                example_sentence = existing.get("example_sentence")
            if existing.get("status") in ("approved", "rejected"):
                status = existing["status"]
        out.append({
            "id": item_id,
            "word": w["word"],
            "zhuyin": zhuyin,
            "meaning": w.get("meaning"),
            "example_sentence": example_sentence,
            "example_status": example_status,
            "level": "basic",
            "image": carry.get("image"),
            "status": status,
            "source": vocab_raw.get("source", "dabutie:05形音輕鬆學（語詞解釋）"),
            **({"zhuyin_source": carry["zhuyin_source"]} if "zhuyin_source" in carry else {}),
        })
    if out:
        todos.append(f"words: {len(out)} 筆 zhuyin 皆為 null（pedia 參考檔無語詞層級注音，僅有單字），待教師/後續工具補上")
        todos.append(f"words: {len(out)} 筆 example_sentence 皆為原例句改寫佇列（todo_rewrite），原文見 work/rewrite-queue/")
    return out, todos


def build_word_meanings(meaning_raw: dict) -> list[dict]:
    out = []
    for rec in meaning_raw.get("records", []):
        out.append({
            "char": rec["char"],
            "radical": rec["radical"],
            "strokes": rec["strokes"],
            "senses": [{"definition": s["definition"], "examples": s.get("examples", [])} for s in rec.get("senses", [])],
            "status": "ready",
            "source": meaning_raw.get("source", "dabutie:06字義分析"),
        })
    return out


def build_idioms(idiom_raw: dict, lesson_id: str, existing_by_id: dict, existing_sentences_by_id: dict):
    idioms_out, sentences_out = [], []
    for it in idiom_raw.get("items", []):
        idiom_id = stable_id(f"idiom:{lesson_id}", it["idiom"])
        idioms_out.append({
            "id": idiom_id,
            "idiom": it["idiom"],
            "definition": it["definition"],
            "related_char": it.get("related", ""),
            # 插圖路徑明確指定，相對於 assets/<冊別>/lesson<NN>/（見 IMAGE-HANDOFF.md）
            "image": f"idioms/{it['idiom']}.webp",
            "status": "ready",
            "source": idiom_raw.get("source", "dabutie:07生字延伸成語"),
        })
        for i, sent in enumerate(it.get("sentences", [])):
            sent_id = stable_id(f"idiom_sentence:{lesson_id}:{it['idiom']}", str(i))
            status, rewritten, note = _existing_status(existing_sentences_by_id, sent_id, "todo_rewrite")
            entry = {
                "id": sent_id,
                "idiom_id": idiom_id,
                "rewritten": rewritten,
                "status": status,
                "source": idiom_raw.get("source", "dabutie:07生字延伸成語"),
            }
            if note:
                entry["review_note"] = note
            sentences_out.append(entry)
    return idioms_out, sentences_out


def build_sentence_patterns(phrase_raw: dict, sp_raw: dict, lesson_id: str, existing_by_id: dict, kangxuan: bool = False):
    """kangxuan=True：康軒 07 的短語練習標題是課文短語、解析引用課文句子，都不直接公開——
    短語標題改用「結構」（沒有才留標題），解析留 work/rewrite-queue，待改寫（analysis_status）。"""
    out = []
    used_ids: set[str] = set()
    seen_in_cat: dict[str, int] = {}
    sections = phrase_raw.get("sections", {})
    for section_name, items in sections.items():
        for it in items:
            structure = it.get("structure") or it.get("head")
            pat_id = stable_id(f"sentence_pattern:{lesson_id}", section_name, structure or it.get("head", ""))
            if pat_id in used_ids:
                # 同一課同類別兩項的「結構」相同（康軒短語練習常見）：加上標題區分，id 仍是穩定雜湊
                pat_id = stable_id(f"sentence_pattern:{lesson_id}", section_name, structure or "", it.get("head", ""))
            used_ids.add(pat_id)
            examples_ids = []
            examples_status = "todo_rewrite"
            examples = []
            existing_entry = existing_by_id.get(pat_id)
            if existing_entry and existing_entry.get("examples_status") in PRESERVED_STATUSES:
                examples_status = existing_entry["examples_status"]
                examples = existing_entry.get("examples") or []
            # public_head／student_description：以教專為來源的冊別，另寫給學生看的標題與說明
            head, analysis = it.get("public_head") or it.get("head", ""), it.get("analysis", "")
            extra = {}
            if kangxuan:
                if section_name == "短語練習" and it.get("structure"):
                    head = it["structure"]
                if analysis:
                    extra["analysis_status"] = "todo_rewrite"
                analysis = ""
            # 已改寫（draft／approved／rejected）的解析原樣保留，重跑匯入不得洗成 todo_rewrite 或 draft
            if not analysis and existing_entry and existing_entry.get("analysis_status") in PRESERVED_STATUSES:
                analysis = existing_entry.get("analysis") or ""
                extra["analysis_status"] = existing_entry["analysis_status"]
            out.append({
                "id": pat_id,
                "category": section_name,
                "head": head,
                "structure": structure,
                "description": it.get("student_description") or it.get("description", ""),
                "guide": it.get("guide", ""),
                "analysis": analysis,
                **extra,
                "examples": examples,  # 待改寫，原文於 rewrite-queue
                "examples_status": examples_status,
                "status": "ready",  # 結構/說明本身可公開
                "source": phrase_raw.get("source", "dabutie:08各課短語句型練習"),
            })
    for it in sp_raw.get("items", []):
        pat_id = stable_id(f"sentence_pattern:{lesson_id}", "教冊句型總表", it.get("category", ""))
        if pat_id in used_ids:  # 同一課同一類別有兩個例句（康軒 08 常見）：依該類別第幾句區分
            seen_in_cat[it.get("category", "")] = seen_in_cat.get(it.get("category", ""), 0) + 1
            pat_id = stable_id(f"sentence_pattern:{lesson_id}", "教冊句型總表", it.get("category", ""),
                               str(seen_in_cat[it.get("category", "")]))
        used_ids.add(pat_id)
        existing_entry = existing_by_id.get(pat_id)
        examples_status = "todo_rewrite"
        examples = []
        if existing_entry and existing_entry.get("examples_status") in PRESERVED_STATUSES:
            examples_status = existing_entry["examples_status"]
            examples = existing_entry.get("examples") or []
        out.append({
            "id": pat_id,
            "category": "教冊句型總表",
            "head": it.get("category"),
            "structure": it.get("category"),
            "description": it.get("definition", ""),
            "guide": "",
            "analysis": "",
            "examples": examples,
            "examples_status": examples_status,
            "status": "ready",
            "source": sp_raw.get("source", "dabutie:09教冊句型總表"),
        })
    return out


def build_rhetoric(rhetoric_raw: dict, lesson_id: str, existing_by_id: dict | None = None):
    """一課同一修辭格在來源檔常有多個例句段落（見 11修辭總表反向歸課），
    schema 只留一筆「結構事實」（figure/note）＋一個待改寫 example，
    重複的原文段落只用來取 definition，不可各自產生一筆重複 id 的紀錄
    （曾是重跑產生重複輸出的根因）：先依 figure 去重，僅取每個 figure
    第一次出現的 definition。"""
    existing_by_id = existing_by_id or {}
    by_figure: dict[str, str] = {}
    order: list[str] = []
    for it in rhetoric_raw.get("items", []):
        figure = it.get("figure")
        if not figure:
            continue
        if figure not in by_figure:
            by_figure[figure] = it.get("definition", "")
            order.append(figure)
    out = []
    for figure in order:
        rid = stable_id(f"rhetoric:{lesson_id}", figure)
        existing = _preserved(existing_by_id, rid)
        entry = {
            "id": rid,
            "figure": figure,
            "note": by_figure[figure],
            "example": existing.get("example") if existing else None,
            "status": existing["status"] if existing else "todo_rewrite",
            "source": rhetoric_raw.get("source", "dabutie:11修辭總表"),
        }
        if existing and existing.get("child_note"):
            entry["child_note"] = existing["child_note"]
        if existing and existing.get("review_note"):
            entry["review_note"] = existing["review_note"]
        out.append(entry)
    return out


def build_paragraph_summary(summary_raw: dict, structure_raw: dict, lesson_id: str, existing_by_id: dict | None = None,
                            kangxuan: bool = False, para_fields: bool | None = None):
    """段落大意骨架（summary 本身待改寫）。

    para_fields：輸出課文地圖要用的 paragraph_no／paragraph_span／structure_block（康軒預設開；
    翰林三下、六下另外開，id 仍只用起始段號編）。

    康軒（kangxuan=True）另輸出 reading.js 課文地圖讀的整數 paragraph_no、範圍段 paragraph_span、
    區名 section 與 structure_block（結構區塊：人工對應檔提供，沒有就空字串）；
    id 以「區名｜段號｜段尾」編，避免「內容簡介／讀後心得」兩區段號重複。
    """
    existing_by_id = existing_by_id or {}
    para_fields = kangxuan if para_fields is None else para_fields
    out = []
    role_by_para = {it["para_no"]: it["structure_role"] for it in structure_raw.get("items", []) if "para_no" in it}
    role_by_key = {(it.get("section", ""), it["para_no"]): it["structure_role"]
                   for it in structure_raw.get("items", []) if "para_no" in it}
    for p in summary_raw.get("paragraphs", []):
        span = p.get("para_span") if para_fields else None
        key = f"{p.get('section', '')}|{p['para_no']}|{span[1] if span else ''}" if kangxuan else str(p["para_no"])
        pid = stable_id(f"paragraph_summary:{lesson_id}", key)
        existing = _preserved(existing_by_id, pid)
        role = role_by_key.get((p.get("section", ""), p["para_no"]), role_by_para.get(p["para_no"], ""))
        entry = {
            "id": pid,
            "para_no": p["para_no"],
            "summary": existing.get("summary") if existing else None,
            "structure_role": role,
            "status": existing["status"] if existing else "todo_rewrite",
            "source": summary_raw.get("source", "dabutie:12"),
        }
        if para_fields:
            if summary_raw.get("parts"):  # 教專分的是「前言／故事內容／賞析」等部分，不是課文自然段
                entry["is_part"] = True
            else:
                entry["paragraph_no"] = p["para_no"]
            if span:
                entry["paragraph_span"] = span
            if p.get("section"):
                entry["section"] = p["section"]
            entry["structure_block"] = role
        if existing and existing.get("review_note"):
            entry["review_note"] = existing["review_note"]
        out.append(entry)
    return out


def build_main_idea(summary_raw: dict, lesson_id: str, existing_main_idea: dict | None = None):
    mid = stable_id(f"main_idea:{lesson_id}")
    if existing_main_idea and existing_main_idea.get("status") in PRESERVED_STATUSES and existing_main_idea.get("id") == mid:
        entry = {
            "id": mid,
            "gist": existing_main_idea.get("gist"),
            "theme": existing_main_idea.get("theme"),
            "status": existing_main_idea["status"],
            "source": summary_raw.get("source", "dabutie:12"),
        }
        if existing_main_idea.get("review_note"):
            entry["review_note"] = existing_main_idea["review_note"]
        if existing_main_idea.get("distractors"):  # apply-main-idea-distractors.mjs 寫入，重跑不得洗掉
            entry["distractors"] = existing_main_idea["distractors"]
        return entry
    return {
        "id": mid,
        "gist": None,
        "theme": None,
        "status": "todo_rewrite",
        "source": summary_raw.get("source", "dabutie:12"),
    }


def build_reading_questions(rq_raw: dict, lesson_id: str, existing_by_id: dict | None = None):
    existing_by_id = existing_by_id or {}
    out = []
    for it in rq_raw.get("items", []):
        qid = stable_id(f"reading_question:{lesson_id}", str(it["no"]))
        existing = _preserved(existing_by_id, qid)
        entry = {
            "id": qid,
            "stem": existing.get("stem") if existing else None,
            "strategy_tag": it.get("strategy_tag", ""),
            "answer_hint": existing.get("answer_hint") if existing else None,
            "status": existing["status"] if existing else "todo_rewrite",
            "source": rq_raw.get("source", "dabutie:15閱讀理解提問"),
        }
        # 康軒：自由作答題（移到說說看）與表格作答題（答案是表格，人工處理）的旗標
        for flag in ("free_response", "table_answer"):
            if it.get(flag):
                entry[flag] = True
        if existing and existing.get("review_note"):
            entry["review_note"] = existing["review_note"]
        out.append(entry)
    return out


def build_polysemy(meaning_raw: dict, lesson_id: str, existing_by_id: dict | None = None, authority_records: list[dict] | None = None):
    """模組6 一字多義：逐義項各留一筆待改寫的原創生活句（sentence）。definition/
    options 為結構事實，每次重跑重新算；sentence（教師原創例句）與已核准的
    status 需保留，id 用「char:義項序」而非 hash，方便人工比對 rewrite 檔。

    authority_records（05■字義辨正的 polysemy_groups，翰林 profile 的權威字義
    來源）若提供，該字的義項改以它為準（覆蓋 06字義分析的版本）；若某字原本
    approved 的義項字義因此改變，降級為 draft 待教師重審（規格：現有句子不刪，
    但字義變了就要重審）。"""
    existing_by_id = existing_by_id or {}
    authority_by_char = {r["char"]: r.get("senses", []) for r in (authority_records or []) if r.get("char")}
    records_by_char = {rec["char"]: rec for rec in meaning_raw.get("records", [])}
    for char, senses in authority_by_char.items():
        records_by_char[char] = {
            "char": char,
            "senses": senses,
            "source": "dabutie:05形音輕鬆學（字義辨正）",
        }
    out = []
    for char, rec in records_by_char.items():
        senses = rec.get("senses", [])
        if len(senses) < 2:
            continue
        options = [s.get("definition", "") for s in senses]
        for idx, sense in enumerate(senses):
            pid = f"polysemy:{lesson_id}:{char}:{idx}"
            existing = _preserved(existing_by_id, pid)
            definition = sense.get("definition", "")
            status = existing["status"] if existing else "todo_rewrite"
            review_note = existing.get("review_note") if existing else None
            if existing and existing.get("status") == "approved" and existing.get("definition") not in (None, definition):
                status = "draft"
                review_note = f"字義依05字義辨正更新，待重審（原字義：{existing.get('definition')}）"
            entry = {
                "id": pid,
                "char": char,
                "sentence": existing.get("sentence") if existing else None,
                "definition": definition,
                "options": options,
                "status": status,
                "source": rec.get("source") or meaning_raw.get("source", "dabutie:06字義分析"),
            }
            if review_note:
                entry["review_note"] = review_note
            out.append(entry)
    return out


def build_polysemy_senses(vocab_raw: dict, lesson_id: str, existing_by_id: dict | None = None):
    """05■字義辨正 權威字義來源本體（新頂層欄位 polysemy_senses[]），逐字保留完整
    義項清單＋課本例詞，供人工／前端對照 polysemy[] 題目用的字義是否已同步。
    直接公開類（字義原文照登），status 恆為 ready。"""
    existing_by_id = existing_by_id or {}
    out = []
    for rec in vocab_raw.get("polysemy_groups", []):
        char = rec["char"]
        pid = stable_id(f"polysemy_sense:{lesson_id}", char)
        existing = _preserved(existing_by_id, pid)
        out.append({
            "id": pid,
            "char": char,
            "senses": rec.get("senses", []),
            "status": existing["status"] if existing else "ready",
            "source": vocab_raw.get("source", "dabutie:05形音輕鬆學（字義辨正）"),
        })
    return out


def _load_verified_readings() -> dict:
    """tools/dabutie/verified_readings.json：教師端查證過的多音字讀音（見檔內 _note）。"""
    import json as _json
    from pathlib import Path as _Path
    f = _Path(__file__).with_name("verified_readings.json")
    return _json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}


def build_polyphones(vocab_raw: dict, lesson_id: str, existing_by_id: dict | None = None):
    """一字多音（新頂層欄位 polyphones[]，05■認識多音字）：逐字列出各讀音的義項
    與課本例詞，直接公開類（字義／例詞原文照登）。大補帖端注音無法可靠抽取
    （見 vocab_explanations.py 說明），dabutie_zhuyin 一律 None；呼叫端可另外
    用 pedia 補 zhuyin，pedia 沒有就是 None，不得憑記憶猜。"""
    existing_by_id = existing_by_id or {}
    verified = _load_verified_readings().get(lesson_id, {})
    out = []
    for item in vocab_raw.get("polyphones", []):
        char = item["char"]
        vz = verified.get(char, [])
        pid = stable_id(f"polyphone:{lesson_id}", char)
        existing = _preserved(existing_by_id, pid)
        entry = {
            "id": pid,
            "char": char,
            "readings": [
                {
                    # 翰林：教師查證表；康軒：06 同音提示字／例詞查簡編本的結果（raw reading 自帶 zhuyin）
                    "zhuyin": vz[i] if i < len(vz) else r.get("zhuyin"),
                    "dabutie_zhuyin": None,
                    **({"zhuyin_basis": r["zhuyin_basis"]} if r.get("zhuyin_basis") else {}),
                    # 例詞必須含該字；多音字段落的例句會被逗號切成片段（例：「沒出門」），濾掉
                    "senses": [
                        {**sense, "examples": [e for e in sense.get("examples", []) if char in e]}
                        for sense in r.get("senses", [])
                    ],
                }
                for i, r in enumerate(item.get("readings", []))
            ],
            "status": existing["status"] if existing else "ready",
            "source": vocab_raw.get("source", "dabutie:05形音輕鬆學（認識多音字）"),
        }
        # 康軒：只要有一個讀音簡編本判不出來，整字先 draft，等 CF 裁定（D3：未裁定不得核准上線）
        if not existing and any(r.get("zhuyin_basis") and not r.get("zhuyin") for r in item.get("readings", [])):
            entry["status"] = "draft"
            entry["review_note"] = "讀音待 CF 裁定（簡編本無法唯一判定）"
        out.append(entry)
    return out


def build_lookalikes(vocab_raw: dict, lesson_id: str, pedia: dict, existing_by_id: dict | None = None):
    """形似字（新頂層欄位 lookalikes[]，05■字形辨別，文字方塊裡的表格）：逐組
    列出形似字＋課本例詞，直接公開類。zhuyin 只用 pedia 查得到的，查不到就 None
    （pedia 只有課次生字，形似字組裡常有非本課生字，屬預期會有缺）。"""
    existing_by_id = existing_by_id or {}
    pedia_chars = pedia.get("characters", {})
    out = []
    for group in vocab_raw.get("lookalikes", []):
        gid = stable_id(f"lookalike:{lesson_id}", group.get("label", ""), "".join(c["char"] for c in group.get("chars", [])))
        existing = _preserved(existing_by_id, gid)
        entry = {
            "id": gid,
            "group_no": group.get("label"),
            "chars": [
                {
                    "char": c["char"],
                    "zhuyin": c.get("zhuyin") or (pedia_chars.get(c["char"]) or {}).get("zhuyin"),
                    "example": c.get("example"),
                }
                for c in group.get("chars", [])
            ],
            "status": existing["status"] if existing else "ready",
            "source": vocab_raw.get("source", "dabutie:05形音輕鬆學（字形辨別）"),
        }
        out.append(entry)
    return out


def build_listening(listening_raw: dict, lesson_id: str, existing_items: list[dict] | None = None):
    """16聆聽練習來源常無對應檔案（規格 §6 風險3）：此時 listening[] 完全依賴
    教師以 rewrites 檔原創（apply_rewrites.py 會 upsert 進來），重跑匯入器
    不可把既有 draft/approved 的聆聽題清空——保留既有清單中仍是
    draft/approved/rejected 的項目。"""
    existing_items = existing_items or []
    preserved = [it for it in existing_items if isinstance(it, dict) and it.get("status") in PRESERVED_STATUSES]
    status = listening_raw.get("status", "missing")
    if preserved and status == "missing":
        status = "todo"  # 有教師原創題目，不再顯示「完全無來源」
    return {
        "items": preserved,
        "status": status,
        "source": listening_raw.get("source", "dabutie:16聆聽練習"),
    }


def build_review_words(char_raw: dict, lesson_no: int):
    return {"by_lesson": {str(lesson_no): char_raw.get("basic_chars", []) + char_raw.get("extended_chars", [])}}
