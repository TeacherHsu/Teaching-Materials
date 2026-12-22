#!/usr/bin/env python3
"""翰林大補帖匯入器 CLI 入口（冊別設定見 volumes.py）。
用法：
  python3 tools/dabutie/import_lesson.py [--volume 115BG1H] \\
      --src <大補帖根目錄> --lesson 1 --work <work目錄> --out <lesson json輸出路徑>
--volume 預設 115AG3H（三上）。
規格：docs/specs/2026-09-25-mandarin-dabutie-importer.md
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from common import SourceNotFoundError, desensitize_l0, read_json, write_json  # noqa: E402
import merge  # noqa: E402
import source_profiles  # noqa: E402
from volumes import DEFAULT_VOLUME, characters_override, get_volume, is_kangxuan, pedia_path, source_root  # noqa: E402
from extractors import (  # noqa: E402
    characters as ex_characters,
    idioms as ex_idioms,
    listening as ex_listening,
    phrases_sentences as ex_phrases,
    reading_questions as ex_reading_questions,
    rhetoric as ex_rhetoric,
    sentence_patterns as ex_sentence_patterns,
    structure_map as ex_structure_map,
    summary as ex_summary,
    vocab_explanations as ex_vocab_explanations,
    word_meanings as ex_word_meanings,
    kangxuan as ex_kangxuan,
)

def load_pedia(volume: dict | None = None) -> dict:
    volume = volume or get_volume(DEFAULT_VOLUME)
    path = pedia_path(volume)
    if path is None or not path.exists():
        return {"lessons": {}, "characters": {}}
    return json.loads(path.read_text(encoding="utf-8"))


def lesson_id_for(volume_code: str, lesson_no: int) -> str:
    return f"{volume_code}{lesson_no:02d}"


def validate_src(src: Path, volume: dict | None = None) -> None:
    """匯入前先確認來源根目錄真的存在、且長得像大補帖（三上要有「1.備課資料」；
    一下二下等沒有外層資料夾的冊別，至少要有生字資料夾）。
    找不到就大聲失敗（非 0 exit），不得讓後續抽取器各自吞掉例外、靜默回傳空資料。
    路徑比對一律 NFC 正規化，容忍 unzip/ditto/Finder 解壓造成的檔名編碼差異。
    """
    if not src.exists():
        print(f"[匯入失敗] --src 指定的資料夾不存在：{src}", file=sys.stderr)
        sys.exit(2)
    layout = (volume or get_volume(DEFAULT_VOLUME))["layout"]
    expected = "／".join(layout["root"]) or "／".join(layout["characters"])
    try:
        from common import resolve_path
        root = source_root(src, layout)
        if not layout["root"]:
            resolve_path(root, *layout["characters"])
    except SourceNotFoundError as e:
        print(f"[匯入失敗] 來源根目錄底下找不到「{expected}」，來源解壓可能不完整或損毀：", file=sys.stderr)
        print(str(e), file=sys.stderr)
        print(
            "提示：本機 unzip（Info-ZIP）對這份大補帖 zip 的中文檔名會產生亂碼／"
            "「Illegal byte sequence」，請改用 macOS `ditto -x -k <zip> <目的地>` "
            "或 Finder 雙擊解壓，不要用 unzip。",
            file=sys.stderr,
        )
        sys.exit(2)


def run_extractors(src: Path, lesson_no: int, work: Path, pedia_title: str, volume: dict | None = None) -> dict:
    volume = volume or get_volume(DEFAULT_VOLUME)
    if characters_override(volume):
        return load_textbook_source(work, lesson_no, volume)
    validate_src(src, volume)
    if is_kangxuan(volume):
        return run_extractors_kangxuan(src, lesson_no, work, volume)
    lay = volume["layout"]
    steps = [
        ("characters", lambda: ex_characters.extract(
            src, lesson_no, grade=volume["grade"], term=volume["term"],
            layout=lay, filename=volume["characters_file"],
            override=characters_override(volume), lesson_id=lesson_id_for(volume["code"], lesson_no))),
        ("word_meanings", lambda: ex_word_meanings.extract(src, lesson_no, layout=lay)),
        ("phrases_sentences", lambda: ex_phrases.extract(src, lesson_no, layout=lay)),
        ("sentence_patterns", lambda: ex_sentence_patterns.extract(src, lesson_no, layout=lay)),
        ("rhetoric", lambda: ex_rhetoric.extract(src, lesson_no, layout=lay)),
        ("summary", lambda: ex_summary.extract(src, lesson_no, layout=lay)),
        ("structure_map", lambda: ex_structure_map.extract(src, lesson_no, pedia_title, layout=lay)),
        ("reading_questions", lambda: ex_reading_questions.extract(src, lesson_no, layout=lay)),
        ("listening", lambda: ex_listening.extract(src, lesson_no, layout=lay)),
    ]
    raw: dict = {}
    errors: list[str] = []
    for key, fn in steps:
        try:
            raw[key] = fn()
        except SourceNotFoundError as e:
            errors.append(f"{key}: {e}")

    if errors:
        print(f"[匯入失敗] {len(errors)} 個來源資料夾找不到，全部列出（不做部分匯入）：", file=sys.stderr)
        for e in errors:
            print(f"- {e}", file=sys.stderr)
        sys.exit(2)

    related_chars = raw["characters"].get("basic_chars", []) + raw["characters"].get("extended_chars", [])
    try:
        raw["idioms"] = ex_idioms.extract(src, lesson_no, related_chars, layout=lay)
    except SourceNotFoundError as e:
        print(f"[匯入失敗] idioms: {e}", file=sys.stderr)
        sys.exit(2)

    # 05形音輕鬆學（vocab_explanations）：來源是 work/converted 的轉檔結果，不是
    # --src 大補帖原始 .doc（textutil/antiword 讀不出來，需先跑 convert_doc.py），
    # 缺檔時回傳 status:"missing" 並繼續（不中止整批匯入），由 profile 決定要不要
    # fallback 回 06字義分析。
    raw["vocab_explanations"] = ex_vocab_explanations.extract(work, lesson_no)

    lesson_dir = work / "raw" / f"lesson{lesson_no:02d}"
    for key, data in raw.items():
        write_json(lesson_dir / f"{key}.json", data)
    return raw


TEXTBOOK_SOURCE_KEYS = ("vocab_explanations", "phrases_sentences", "rhetoric", "reading_questions",
                        "summary", "structure_map", "idioms")


def load_textbook_source(work: Path, lesson_no: int, volume: dict) -> dict:
    """以 115 課本／教專為唯一來源的冊別（三下、六下，CF 2026-12-22）：完全不讀 114 大補帖。
    內容只來自 work/source-115/lessonNN.json（逐條可在 115 PDF 查到，見 check_textbook_source.py），
    缺檔或缺欄位就中止，不退回舊來源。"""
    path = work / "source-115" / f"lesson{lesson_no:02d}.json"
    if not path.exists():
        sys.exit(f"[匯入失敗] 找不到 115 來源檔：{path}")
    source = read_json(path)
    missing = [k for k in TEXTBOOK_SOURCE_KEYS if k not in source]
    if missing:
        sys.exit(f"[匯入失敗] {path} 缺欄位：{missing}")
    raw = {k: source[k] for k in TEXTBOOK_SOURCE_KEYS}
    raw["characters"] = ex_characters.extract(
        None, lesson_no, grade=volume["grade"], term=volume["term"], override=characters_override(volume),
        lesson_id=lesson_id_for(volume["code"], lesson_no))
    # 教專的補充註解（粉紅字，非生字語詞）標 extra：留在來源檔，不進學生的語詞表
    vocab = raw["vocab_explanations"]
    raw["vocab_explanations"] = {**vocab, "words": [
        # student_meaning：教專解釋容易誤會時，另寫給學生看的解釋（教師同意後才用）
        {**w, "meaning": w["student_meaning"]} if w.get("student_meaning") else w
        for w in vocab.get("words", []) if not w.get("extra")]}
    # withheld：教專有收、教師決定不給學生的成語（值寫原因）
    raw["idioms"] = {**raw["idioms"], "items": [i for i in raw["idioms"]["items"] if not i.get("withheld")]}
    raw["word_meanings"] = {"status": "missing", "records": []}  # 前端沒用到；115 教專也沒有字義分析
    raw["sentence_patterns"] = {"status": "missing", "items": []}  # 114 的教冊句型總表，不用
    raw["listening"] = {"status": "missing", "items": []}  # 聽聽看是自編題
    for it in raw["idioms"]["items"]:
        it["sentences"] = it.get("sentences") or [""]  # 教專成語沒有例句：留一個待自編的情境句位置
    return raw


PARTS_OF_SPEECH = "四字形容詞|形容詞|數量詞|量詞|動詞|名詞|副詞|時間詞|方位詞"


def pattern_head(structure: str) -> str:
    """句型結構 → 不引課文的標題：「不管（情況），（誰）總是（結果）。」→「不管……總是……」。
    短語以詞性標記的結構保留詞性：「動詞（動作）＋名詞（事物）」→「（動詞）（名詞）」。"""
    if re.search(PARTS_OF_SPEECH, structure):
        text = re.sub(rf"({PARTS_OF_SPEECH})(?:[（(︵][^）)︶]*[）)︶])?", r"<\1>", structure)
        text = re.sub(r"[（(︵][^）)︶]*[）)︶]|[\s＋+，。？、；]", "", text)
        return text.replace("<", "（").replace(">", "）")
    text = re.sub(r"^[^（(︵]*複句(?:──|：)", "", structure)
    text = re.sub(r"[（(︵][^）)︶]*[）)︶]", "…", text)
    text = re.sub(r"[\s＋+，。？、；]", "", text)
    return re.sub(r"…+", "……", text)


def generalize_heads(patterns: list[dict]) -> None:
    """句型練習的原標題是整句課文，長短語也會和課文連續 8 字相同；公開檔改用結構當標題。"""
    for p in patterns:
        if p["category"] == "句型練習" or re.search(r"[一-鿿]{8,}", p["head"]) or "，" in p["head"]:
            p["head"] = pattern_head(p["structure"]) or p["structure"]


def run_extractors_kangxuan(src: Path, lesson_no: int, work: Path, volume: dict) -> dict:
    """康軒版：全冊一份 .doc 的來源由 extractors/kangxuan.py 一次抽完（不需 Word 轉檔、不需 work/converted）。
    12 課文結構表的段落對應是人工作業：work/raw/lessonNN/structure_map.json 若標 manual: true 就原樣保留。"""
    try:
        raw = ex_kangxuan.extract_all(src, lesson_no, volume, ex_kangxuan.default_resolver())
    except SourceNotFoundError as e:
        print(f"[匯入失敗] {e}", file=sys.stderr)
        sys.exit(2)
    raw.pop("title", None)
    lesson_dir = work / "raw" / f"lesson{lesson_no:02d}"
    manual = lesson_dir / "structure_map.json"
    if manual.exists():
        try:
            kept = read_json(manual)
        except Exception:
            kept = None
        if kept and kept.get("manual"):
            raw["structure_map"] = kept
    for key, data in raw.items():
        write_json(lesson_dir / f"{key}.json", data)
    return raw


def _sentence_pattern_raw_items(raw: dict) -> list[dict]:
    """與 sentence_patterns 同序的原始項目（康軒：head／analysis 的原文只進 work/rewrite-queue）。"""
    out = []
    for items in raw["phrases_sentences"].get("sections", {}).values():
        out.extend(items)
    out.extend({} for _ in raw["sentence_patterns"].get("items", []))
    return out


def _sentence_pattern_textbook(raw: dict) -> list[list[str]]:
    """康軒 07 的「原」行（課文原句，與 _sentence_pattern_originals 同序）；只進 work/rewrite-queue。"""
    out = []
    for items in raw["phrases_sentences"].get("sections", {}).values():
        for it in items:
            out.append(it.get("originals", []))
    for _ in raw["sentence_patterns"].get("items", []):
        out.append([])
    return out


def _sentence_pattern_originals(raw: dict) -> list[list[str]]:
    """對應 merge.build_sentence_patterns 的組裝順序：先 08 各分類項目，後 09 反向歸課項目。"""
    out = []
    for items in raw["phrases_sentences"].get("sections", {}).values():
        for it in items:
            out.append(it.get("examples", []))
    for it in raw["sentence_patterns"].get("items", []):
        out.append([it.get("sentence", "")])
    return out


def keep_unapproved_listening(module: dict, existing: dict | None, items: list[dict]) -> dict:
    """聽聽看題目還有未核准（draft／rejected）的，既有 modules.listening 是 missing 就維持 missing；
    不得因匯入器重算題數就翻成 available（2026-12-10 康軒四下冪等重建）。"""
    prev = ((existing or {}).get("modules") or {}).get("listening")
    if prev and prev.get("status") == "missing" and any(it.get("status") != "approved" for it in items):
        return prev
    return module


def module_entry(label: str, activity: str, count: int, threshold: int = 3, note: str = "") -> dict:
    if count >= threshold:
        return {"label": label, "status": "available", "activity": activity}
    # missing 也保留 activity：前端與 test-sentence-practice-shared 依 activity 找共用入口
    return {"label": label, "status": "missing", "activity": activity,
            "note": note or f"教材審核中（僅 {count} 筆，未達門檻 {threshold}）"}


# 網站端另寫、大補帖沒有來源的內容：重跑匯入時原樣保留（含教師的 approved／rejected 決定）。
# typing_words：注音高手補充語詞（補足沒被語詞涵蓋的生字，2026-12-21）
SITE_AUTHORED_KEYS = ("phrase_builders", "discussion_questions", "application", "typing_words")


def carry_site_authored(lesson: dict, existing: dict | None) -> dict:
    """照樣造短語、說說看討論題、我會應用不是大補帖抽取來的，匯入器產不出來；
    不帶過去的話，重跑匯入會把它們（連同教師核准）整份洗掉（2026-12-09）。"""
    for key in SITE_AUTHORED_KEYS:
        if existing and key in existing:
            lesson[key] = existing[key]
    return lesson


def _unit_for(raw: dict, existing: dict | None, kangxuan: bool) -> dict:
    """康軒單元名稱取 11 課文導讀（事實欄位）；其他冊別沿用既有或 TODO。"""
    if kangxuan:
        unit = raw["summary"].get("unit") or {}
        if unit.get("no") and unit.get("title"):
            return {"no": unit["no"], "title": unit["title"]}
    return (existing or {}).get("unit", {"no": 1, "title": "TODO: 單元名稱待補"})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default="", help="大補帖根目錄（以 115 教專為唯一來源的冊別不需要）")
    ap.add_argument("--lesson", required=True, type=int)
    ap.add_argument("--work", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--volume", default=DEFAULT_VOLUME, help=f"冊別代碼（預設 {DEFAULT_VOLUME}），見 volumes.py")
    args = ap.parse_args()

    src = Path(args.src).expanduser()
    work = Path(args.work).expanduser()
    out_path = Path(args.out)
    lesson_no = args.lesson

    volume = get_volume(args.volume)
    pedia = load_pedia(volume)
    lesson_id = lesson_id_for(volume["code"], lesson_no)
    pedia_entry = pedia.get("lessons", {}).get(lesson_id, {})
    pedia_title = pedia_entry.get("title", "").replace("第", "", 0) if pedia_entry else ""
    # pedia title 形如「第一課：時間是什麼」，13課文結構表跳過的是課名本身（不含「第X課」）
    if pedia_title and "：" in pedia_title:
        pedia_title = pedia_title.split("：", 1)[1]
    lesson_title = pedia_title or ""
    kangxuan = is_kangxuan(volume)
    if kangxuan:  # 康軒課名以 03 課文檔檔名為準（只列目錄，不讀課文內容）
        lesson_title = ex_kangxuan.lesson_titles(src, volume["layout"]).get(lesson_no, lesson_title)

    existing = None
    if out_path.exists():
        try:
            existing = read_json(out_path)
        except Exception:
            existing = None

    raw = run_extractors(src, lesson_no, work, lesson_title, volume)

    # ---- characters ----
    characters, char_todos = merge.build_characters(raw["characters"], pedia, lesson_id, (existing or {}).get("characters"))

    # ---- pedia 生字一致性比對 ----
    pedia_chars = pedia_entry.get("習寫字", []) + pedia_entry.get("認讀字", [])
    dbt_chars = raw["characters"].get("basic_chars", []) + raw["characters"].get("extended_chars", [])
    pedia_diff = []
    if pedia_chars and dbt_chars and pedia_chars != dbt_chars:
        pedia_diff.append(f"02各冊生字（{dbt_chars}）與 pedia（{pedia_chars}）不一致")

    # ---- words（出版社 profile 決定主來源；翰林＝05語詞解釋，06只留造詞給生字卡）----
    profile = source_profiles.get_profile(volume["publisher"])
    existing_words_by_id = merge.index_existing(existing, "words")
    if profile.get("words_primary_source") == "vocab_explanations" and raw["vocab_explanations"].get("status") == "ready":
        words, word_todos = merge.build_words_from_vocab_explanations(raw["vocab_explanations"], lesson_id, existing_words_by_id)
    else:
        words, word_todos = merge.build_words(raw["word_meanings"], lesson_id, existing_words_by_id)
        word_todos.append(
            "words: 05語詞解釋不可用（" + (profile.get("note") or "來源缺檔或本課尚未轉檔") +
            "），fallback 回 06字義分析 造詞，非課本目標語詞正本"
        )
    # 生字卡造詞，維持用 06；康軒 09 字義前端沒有用到且屬一字多義備料，只留 work raw，公開檔不放
    word_meanings = [] if kangxuan else merge.build_word_meanings(raw["word_meanings"])

    # ---- idioms ----
    existing_idioms_by_id = merge.index_existing(existing, "idioms")
    existing_idiom_sentences_by_id = merge.index_existing(existing, "idiom_sentences")
    idioms, idiom_sentences = merge.build_idioms(
        raw["idioms"], lesson_id, existing_idioms_by_id, existing_idiom_sentences_by_id
    )

    # ---- sentence_patterns ----
    existing_sp_by_id = merge.index_existing(existing, "sentence_patterns")
    sentence_patterns = merge.build_sentence_patterns(
        raw["phrases_sentences"], raw["sentence_patterns"], lesson_id, existing_sp_by_id, kangxuan=kangxuan
    )

    if characters_override(volume):
        generalize_heads(sentence_patterns)

    # ---- rhetoric ----
    existing_rhetoric_by_id = merge.index_existing(existing, "rhetoric")
    rhetoric = merge.build_rhetoric(raw["rhetoric"], lesson_id, existing_rhetoric_by_id)

    # ---- paragraph_summary / main_idea ----
    existing_paragraph_by_id = merge.index_existing(existing, "paragraph_summary")
    paragraph_summary = merge.build_paragraph_summary(raw["summary"], raw["structure_map"], lesson_id, existing_paragraph_by_id,
                                                      kangxuan=kangxuan,
                                                      para_fields=kangxuan or bool(characters_override(volume)))
    main_idea = merge.build_main_idea(raw["summary"], lesson_id, (existing or {}).get("main_idea"))

    # ---- reading_questions ----
    existing_rq_by_id = merge.index_existing(existing, "reading_questions")
    reading_questions = merge.build_reading_questions(raw["reading_questions"], lesson_id, existing_rq_by_id)

    # ---- polysemy（一字多義；權威字義來源 05■字義辨正，翰林 profile）----
    existing_polysemy_by_id = merge.index_existing(existing, "polysemy")
    polysemy_authority = raw["vocab_explanations"].get("polysemy_groups", []) if profile.get("polysemy_authority_source") == "vocab_explanations" else []
    if kangxuan or characters_override(volume):  # 三下、六下比照 115 下學期其他冊
        polysemy = []  # D2：康軒四下一字多義本次不做，模組維持未開放（09 字義只留 work raw，供日後使用）
    else:
        polysemy = merge.build_polysemy(raw["word_meanings"], lesson_id, existing_polysemy_by_id, authority_records=polysemy_authority)

    # ---- polysemy_senses（05字義辨正權威字義本體）／polyphones（一字多音）／lookalikes（形似字）----
    existing_polysemy_senses_by_id = merge.index_existing(existing, "polysemy_senses")
    polysemy_senses = merge.build_polysemy_senses(raw["vocab_explanations"], lesson_id, existing_polysemy_senses_by_id)
    existing_polyphones_by_id = merge.index_existing(existing, "polyphones")
    polyphones = merge.build_polyphones(raw["vocab_explanations"], lesson_id, existing_polyphones_by_id)
    existing_lookalikes_by_id = merge.index_existing(existing, "lookalikes")
    lookalikes = merge.build_lookalikes(raw["vocab_explanations"], lesson_id, pedia, existing_lookalikes_by_id)

    # ---- listening / review_words ----
    listening = merge.build_listening(raw["listening"], lesson_id, (existing or {}).get("listening", []))
    review_words = merge.build_review_words(raw["characters"], lesson_no)

    lesson = {
        "lesson_id": lesson_id,
        "volume": {"code": volume["code"], "publisher": volume["publisher"], "grade": volume["grade"], "term": volume["term"]},
        "unit": _unit_for(raw, existing, kangxuan),
        "lesson_no": lesson_no,
        "title": lesson_title or (existing or {}).get("title", "TODO"),
        "author": (existing or {}).get("author", ""),
        "blurb": (existing or {}).get("blurb", "TODO: 課次簡介待教師撰寫"),
        "characters": characters,
        "words": words,
        "word_meanings": word_meanings,
        "sentences": (existing or {}).get("sentences", [{
            "pattern": "TODO", "examples": [], "blanks": [], "level": "basic",
            "status": "todo", "source": "missing: 沿用 v1 欄位，v2 改用 sentence_patterns[]",
        }]),
        "idioms": idioms,
        "idiom_sentences": idiom_sentences,
        "sentence_patterns": sentence_patterns,
        "rhetoric": rhetoric,
        "paragraph_summary": paragraph_summary,
        "main_idea": main_idea,
        "reading_questions": reading_questions,
        "polysemy": polysemy,
        "polysemy_senses": polysemy_senses,
        "polyphones": polyphones,
        "lookalikes": lookalikes,
        "listening": listening["items"],
        "review_words": review_words,
        # 延伸練習連結非大補帖抽取來源，由 apply_extensions.py 另外維護；
        # 重跑本匯入器時原樣保留既有內容（含教師的 approved/rejected 決定）。
        "extensions": (existing or {}).get("extensions", []),
        "modules": {
            "characters": module_entry("認識生字", "character-cards", len([c for c in characters if c["status"] == "ready"])),
            "vocabulary": module_entry("學會語詞", "vocabulary-cards", len(words)),
            "reading": module_entry("讀懂課文", "reading", len(paragraph_summary) + len(reading_questions)),
            "sentence_practice": module_entry("練習句子", "sentence-practice", len(sentence_patterns)),
            "application": (existing or {}).get("modules", {}).get("application", {
                "label": "我會應用", "status": "missing", "note": "教材待補：應用任務設計中",
            }),
            "idiom_builder": module_entry("生字變成語", "idiom-builder", len(idioms)),
            "polysemy": module_entry("一字多義", "polysemy-quiz", len(polysemy)),
            "polyphones": module_entry("一字多音", "polyphones", len(polyphones), threshold=1),
            "lookalikes": module_entry("形似字", "lookalikes", len(lookalikes), threshold=1),
            "structure_map": module_entry("課文地圖", "structure-map", len(paragraph_summary)),
            "listening": keep_unapproved_listening(
                module_entry("聽聽看", "listening-quiz", len(listening["items"]),
                             note="教材審核中：" + ("16聆聽練習無此課對應檔案（規格 §6 風險3）" if listening["status"] == "missing" else "結構未確認，待人工比對")),
                existing, listening["items"]),
            "rhetoric": module_entry("修辭小偵探", "rhetoric-quiz", len(rhetoric), threshold=1 if kangxuan else 3,
                                     note="本冊大補帖沒有修辭題。" if raw["rhetoric"].get("status") == "not_in_volume" and not rhetoric else ""),
            "review": module_entry("舊字新詞", "review-words", 0, note="教材待補：需累積跨課 review_words.by_lesson 後才可用"),
            # 照樣造短語：內容（phrase_builders）由網站端另行撰寫，模組狀態由前端依資料判斷
            "phrase_builder": {"label": "照樣造短語"},
        },
    }
    carry_site_authored(lesson, existing)

    write_json(out_path, desensitize_l0(lesson))

    # ---- rewrite-queue（原文只留 work 目錄）----
    rewrite_queue = {
        "lesson_id": lesson_id,
        "words": [
            {"id": w["id"], "word": w["word"], "original": orig.get("example_sentence")}
            for w, orig in zip(words, sorted(raw["vocab_explanations"].get("words", []), key=lambda w: w.get("no", 0)))
        ] if profile.get("words_primary_source") == "vocab_explanations" and raw["vocab_explanations"].get("status") == "ready" else [],
        "idiom_sentences": [
            {"id": s["id"], "idiom_id": s["idiom_id"], "original": orig}
            for s, orig in zip(idiom_sentences, [
                sent for it in raw["idioms"].get("items", []) for sent in it.get("sentences", [])
            ])
        ],
        "sentence_pattern_examples": [
            {"id": p["id"], "category": p["category"], "original_examples": raw_examples,
             **({"textbook_originals": tb} if tb else {}),
             **({"head_original": ri.get("head"), "analysis_original": ri.get("analysis")} if kangxuan and ri else {})}
            for p, raw_examples, tb, ri in zip(sentence_patterns, _sentence_pattern_originals(raw),
                                               _sentence_pattern_textbook(raw), _sentence_pattern_raw_items(raw))
        ],
        "paragraph_summary": [
            {"id": p["id"], "para_no": p["para_no"], "original": orig.get("summary"),
             **({"question": orig["question"], "section": orig.get("section"), "para_span": orig.get("para_span")}
                if "question" in orig else {})}
            for p, orig in zip(paragraph_summary, raw["summary"].get("paragraphs", []))
        ],
        "main_idea": {
            "gist_original": raw["summary"].get("gist"),
            "theme_original": raw["summary"].get("theme"),
        },
        "reading_questions": [
            {"id": q["id"], "stem_original": it.get("stem"), "answer_hint_original": it.get("answer_hint"),
             **({"free_response": it.get("free_response"), "table_answer": it.get("table_answer"),
                 "table_original": it.get("table")} if "free_response" in it else {})}
            for q, it in zip(reading_questions, raw["reading_questions"].get("items", []))
        ],
        "rhetoric_examples": [
            {
                "id": r["id"],
                "figure": r["figure"],
                # 一個修辭格在來源常有多句原文範例（見 build_rhetoric 去重說明），
                # 全部列出供教師改寫時參考，不只取第一句。
                "original_examples": [
                    it.get("example") for it in raw["rhetoric"].get("items", [])
                    if it.get("figure") == r["figure"]
                ],
            }
            for r in rhetoric
        ],
    }
    write_json(work / "rewrite-queue" / f"lesson{lesson_no:02d}.json", rewrite_queue)

    # ---- 匯入報告 ----
    report_lines = [
        f"# 匯入報告：{lesson_id}（{lesson_title}）",
        "",
        f"- 生字：{len(characters)}（習寫 {len(raw['characters'].get('basic_chars', []))}／認讀 {len(raw['characters'].get('extended_chars', []))}）",
        f"- 字義（06字義分析，逐字，生字卡造詞用）：{len(word_meanings)}",
        f"- 語詞（05語詞解釋，學會語詞正本，來源：{raw['vocab_explanations'].get('status')}）：{len(words)}",
        f"- 一字多義權威字義（05字義辨正）：{len(raw['vocab_explanations'].get('polysemy_groups', []))} 字",
        f"- 一字多音（05認識多音字）：{len(polyphones)} 字",
        f"- 形似字（05字形辨別）：{len(lookalikes)} 組",
        f"- 成語：{len(idioms)}（例句待改寫 {len(idiom_sentences)}）",
        f"- 短語句型（08，項目組數／例句總數）：短語 "
        f"{len(raw['phrases_sentences'].get('sections', {}).get('短語練習', []))}"
        f"（{sum(len(i['examples']) for i in raw['phrases_sentences'].get('sections', {}).get('短語練習', []))}句）／"
        f"造句 {len(raw['phrases_sentences'].get('sections', {}).get('造句練習', []))}"
        f"（{sum(len(i['examples']) for i in raw['phrases_sentences'].get('sections', {}).get('造句練習', []))}句）／"
        f"句型 {len(raw['phrases_sentences'].get('sections', {}).get('句型練習', []))}"
        f"（{sum(len(i['examples']) for i in raw['phrases_sentences'].get('sections', {}).get('句型練習', []))}句）"
        "（派工預期「4+4+4」對應各組例句數，非項目組數，見說明）",
        f"- 教冊句型總表（09，反向歸課）：{len(raw['sentence_patterns'].get('items', []))}",
        f"- 修辭（11，反向歸課）：{len(rhetoric)}",
        f"- 閱讀理解提問（15）：{len(reading_questions)}",
        f"- 段落大意（12）：{len(paragraph_summary)}",
        f"- 課文結構角色（13）：{len([p for p in paragraph_summary if p['structure_role']])} / {len(paragraph_summary)} 段有標註",
        f"- 聆聽練習（16）：{listening['status']}（{len(listening['items'])} 筆）",
        "",
        "## 與 pedia 差異",
    ]
    report_lines += (pedia_diff or ["（無差異）"])
    report_lines += ["", "## TODO"]
    todos = char_todos + word_todos + raw["vocab_explanations"].get("todos", []) + raw["characters"].get("todos", [])
    if listening["status"] == "missing":
        todos.append("16聆聽練習：第1課無對應檔案，modules.listening 標 missing（規格 §6 風險3 已預告）")
    if not sentence_patterns:
        todos.append("sentence_patterns 為空，需檢查 08/09 來源")
    todos.append("words.example_sentence/idiom_sentences/sentence_patterns.examples/paragraph_summary/main_idea/reading_questions/rhetoric.example 皆為 todo_rewrite 佔位，原文在 work/rewrite-queue/，待後續改寫並 apply_review.py 核准")
    report_lines += [f"- {t}" for t in todos] if todos else ["（無）"]

    (work / "reports").mkdir(parents=True, exist_ok=True)
    (work / "reports" / f"lesson{lesson_no:02d}.md").write_text("\n".join(report_lines) + "\n", encoding="utf-8")

    print(f"完成：{out_path}")
    print(f"報告：{work / 'reports' / f'lesson{lesson_no:02d}.md'}")


if __name__ == "__main__":
    main()
