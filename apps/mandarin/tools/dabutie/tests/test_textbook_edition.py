"""當年度課本優先：生字正本、覆寫層、舊成語過濾（自造假資料）。"""
import json
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import merge  # noqa: E402
from extractors import characters  # noqa: E402
from import_lesson import TEXTBOOK_SOURCE_KEYS, generalize_heads, load_textbook_source, pattern_head  # noqa: E402


def test_override_wins_and_missing_lesson_fails(tmp_path):
    p = tmp_path / "c.json"
    p.write_text(json.dumps({"lessons": {"X01": {"習寫字": ["甲"], "認讀字": ["乙"]}}}), encoding="utf-8")
    r = characters.extract(tmp_path, 1, override=p, lesson_id="X01")
    assert (r["basic_chars"], r["extended_chars"]) == (["甲"], ["乙"])
    with pytest.raises(KeyError):
        characters.extract(tmp_path, 2, override=p, lesson_id="X02")


def _volume(tmp_path):
    chars = tmp_path / "characters.json"
    chars.write_text(json.dumps({"lessons": {"115BG3H01": {"習寫字": ["甲"], "認讀字": []}}}), encoding="utf-8")
    return {"code": "115BG3H", "grade": 3, "term": "下", "characters_textbook": str(chars)}


def _write(tmp_path, data):
    (tmp_path / "source-115").mkdir()
    (tmp_path / "source-115" / "lesson01.json").write_text(json.dumps(data), encoding="utf-8")


def test_only_reads_115_source_file(tmp_path):
    data = {k: {"items": []} for k in TEXTBOOK_SOURCE_KEYS}
    data["idioms"] = {"items": [{"idiom": "甲乙丙丁", "sentences": []}]}
    data["vocab_explanations"] = {"words": [{"word": "甲子", "meaning": "原", "student_meaning": "淺"}, {"word": "註解", "extra": True}]}
    _write(tmp_path, data)
    raw = load_textbook_source(tmp_path, 1, _volume(tmp_path))
    assert raw["characters"]["basic_chars"] == ["甲"]
    assert raw["idioms"]["items"][0]["sentences"] == [""]
    assert [(w["word"], w["meaning"]) for w in raw["vocab_explanations"]["words"]] == [("甲子", "淺")]
    assert raw["word_meanings"]["records"] == [] and raw["sentence_patterns"]["items"] == []


def test_withheld_idiom_is_not_published(tmp_path):
    data = {k: {"items": []} for k in TEXTBOOK_SOURCE_KEYS}
    data["vocab_explanations"] = {"words": []}
    data["idioms"] = {"items": [{"idiom": "甲乙丙丁"}, {"idiom": "不出題啊", "withheld": "教師決定"}]}
    _write(tmp_path, data)
    raw = load_textbook_source(tmp_path, 1, _volume(tmp_path))
    assert [i["idiom"] for i in raw["idioms"]["items"]] == ["甲乙丙丁"]


def test_missing_115_source_or_key_stops(tmp_path):
    with pytest.raises(SystemExit):
        load_textbook_source(tmp_path, 1, _volume(tmp_path))
    _write(tmp_path, {"idioms": {"items": []}})
    with pytest.raises(SystemExit):
        load_textbook_source(tmp_path, 1, _volume(tmp_path))


@pytest.mark.parametrize("structure,head", [
    ("不管（什麼），（誰）總是（怎樣）。", "不管……總是……"),
    ("條件複句──只要（條件），就（結果）。", "只要……就……"),
    ("既然＋︵事情︶＋就＋︵反應︶", "既然……就……"),
    ("一＋量詞＋一＋量詞＋四字形容詞（怎麼樣）＋的＋名詞（事物）", "一（量詞）一（量詞）（四字形容詞）的（名詞）"),
])
def test_pattern_head(structure, head):
    assert pattern_head(structure) == head


def test_generalize_heads_keeps_short_phrases():
    ps = [{"category": "句型練習", "head": "整句課文", "structure": "先（甲），再（乙）。"},
          {"category": "短語練習", "head": "甲乙丙", "structure": "（甲）＋（乙）"}]
    generalize_heads(ps)
    assert [p["head"] for p in ps] == ["先……再……", "甲乙丙"]


def test_paragraph_span_kept_with_stable_id():
    import merge
    s = {"paragraphs": [{"para_no": 2, "para_span": [2, 3]}]}
    m = {"items": [{"para_no": 2, "structure_role": "經過"}]}
    a = merge.build_paragraph_summary(s, m, "X01", para_fields=True)[0]
    b = merge.build_paragraph_summary(s, m, "X01")[0]
    assert (a["paragraph_no"], a["paragraph_span"], a["structure_block"]) == (2, [2, 3], "經過")
    assert a["id"] == b["id"] and "paragraph_span" not in b


def test_parts_have_no_paragraph_number():
    import merge
    s = {"parts": True, "paragraphs": [{"para_no": 1}]}
    a = merge.build_paragraph_summary(s, {"items": [{"para_no": 1, "structure_role": "前言"}]}, "X01", para_fields=True)[0]
    assert a["is_part"] and "paragraph_no" not in a and a["structure_block"] == "前言"


def test_student_description_and_public_head_win():
    item = {"head": "課文句", "public_head": "短標題", "structure": "（甲）為了（乙）", "description": "目的複句：術語",
            "student_description": "先說想做到的事。"}
    p = merge.build_sentence_patterns({"sections": {"句型練習": [item]}}, {}, "X01", {})[0]
    assert (p["head"], p["description"]) == ("短標題", "先說想做到的事。")


def test_approved_analysis_survives_reimport():
    raw = {"sections": {"句型練習": [{"head": "甲", "structure": "（甲）為了（乙）", "description": "說明"}]}}
    first = merge.build_sentence_patterns(raw, {}, "X01", {})[0]
    old = {first["id"]: {**first, "analysis": "解析", "analysis_status": "approved"}}
    again = merge.build_sentence_patterns(raw, {}, "X01", old)[0]
    assert (again["analysis"], again["analysis_status"]) == ("解析", "approved")
