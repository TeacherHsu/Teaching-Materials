"""康軒版大補帖的解析（全部是自造假資料，不含官方原文；格式照真實來源的樣子）。"""
import merge
from extractors import kangxuan as K


# ---- 共用 ----

def test_norm_title_unifies_dashes():
    assert K.norm_title("甲乙｜｜丙丁") == "甲乙——丙丁"
    assert K.norm_title("甲乙──丙丁") == "甲乙——丙丁"
    assert K.norm_title("甲乙——丙丁") == "甲乙——丙丁"


def test_split_lessons_by_heading():
    text = "封面\n第一課　甲乙\n行一\n行二\n第十二課　丙丁\n行三\n"
    out = K.split_lessons(text)
    assert out[1] == ["行一", "行二"] and out[12] == ["行三", ""]


# ---- 01 / xlsx 生字 ----

def test_char_table_doc_reversed_lessons():
    body = "".join(chr(0x4E00 + i) for i in range(180))  # 180 個不重複字
    text = K.LABEL_PREFIX + body + "\n【年級】"
    # 這個假字表一開始是第 12 課
    parsed = K.parse_char_table_doc(text)
    assert parsed[12] == list(body[:15]) and parsed[1] == list(body[-15:])
    assert K.parse_char_table_doc("沒有標籤的內容【") is None


def test_workbook_chars_filters_grade_term_and_keeps_kind():
    rows = [
        ["冊", 114, 4, 2, 1, "習寫字", "甲"],
        ["冊", 114, 4, 2, 1, "認讀字", "乙"],
        ["冊", 114, 4, 1, 1, "習寫字", "丙"],  # 上學期，不收
        ["冊", 114, 4, 2, 2, "習寫字", "丁"],
    ]
    out = K.workbook_chars(rows, 4, 2)
    assert out == {1: {"習寫字": ["甲"], "認讀字": ["乙"]}, 2: {"習寫字": ["丁"]}}


# ---- 04 成語 ----

def test_parse_idioms_multi_related_and_wrapped_lines():
    lines = ["▼甲", "甲乙丙丁：解釋第一行", "接續第二行。", "例：造句一", "接續造句。", "▼乙、戊", "乙某戊某：另一解釋。", "例：造句二。"]
    items = K.parse_idioms(lines)
    assert [i["idiom"] for i in items] == ["甲乙丙丁", "乙某戊某"]
    assert items[0]["definition"] == "解釋第一行接續第二行。"
    assert items[0]["sentences"] == ["造句一接續造句。"]
    assert items[1]["related"] == "乙" and items[1]["related_all"] == ["乙", "戊"]


# ---- 05 語詞 ----

def test_parse_word_line_first_sense_and_paren_normalized():
    w = K.parse_word_line("⒍甲乙： ⑴義一。例句句子一。 ⑵義二。例句句子二。")
    assert w["word"] == "甲乙" and w["meaning"] == "義一" and w["example_sentence"] == "句子一。"
    assert w["multi_sense"] and len(w["senses"]) == 2
    w2 = K.parse_word_line("⒉某人：人名。︵西元一九○○｜二○○○年︶美國人。例句他很有名。")
    assert "（" in w2["meaning"] and "—" in w2["meaning"] and "︵" not in w2["meaning"]
    assert K.parse_word_line("⒈相稱：配合恰當。")["example_sentence"] is None
    assert K.parse_word_line("沒有編號的行：xx") is None


def test_parse_words_skips_none_marker_and_page_lines():
    words = K.parse_words(["（無）", "PAGE  3", "⒈甲：解釋。例句句子。", ""])
    assert [w["word"] for w in words] == ["甲"]


# ---- 06 字音字形 ----

class FakeMoe(K.MoeResolver):
    def __init__(self):
        super().__init__(
            words={"甲乙": "ㄅ ㄆ", "丙丁": "ㄇ ㄈ", "戊己": "ㄉ ㄊ"},
            ambiguous=set(),
            chars={
                "甲": [{"zhuyin": "ㄅ"}, {"zhuyin": "ㄅㄅˋ"}],
                "乙": [{"zhuyin": "ㄅㄅˋ"}],
                "丙": [{"zhuyin": "ㄇ"}],
                "丁": [{"zhuyin": "ㄈ"}],
                "戊": [{"zhuyin": "ㄉ"}, {"zhuyin": "ㄊ"}],
                "己": [{"zhuyin": "ㄊ"}],
            })


def test_parse_zixing_rows_blank_char_means_same_char_again():
    rows = K.parse_zixing_rows(["◎字音字形辨析", "⒈甲甲：甲乙、甲子 乙乙：乙丑、乙卯", "⒉戊戊：戊己 　己：戊庚"])
    assert [e["char"] for e in rows[0]["entries"]] == ["甲", "乙"]
    e2 = rows[1]["entries"]
    assert [e["char"] for e in e2] == ["戊", "戊"] and e2[1]["blank"] and e2[1]["hint"] == "己"


def test_build_zixing_lookalike_and_polyphone_with_resolver():
    todos = []
    rows = K.parse_zixing_rows(["⒈甲甲：甲乙 丙丁：丁丙", "⒉戊戊：戊己 　己：戊庚"])
    look, poly = K.build_zixing(rows, FakeMoe(), todos)
    # 第一列：「丙丁：丁丙」的字是「丙」，例詞「丁丙」含丙 → 保留；甲、丙兩個不同字成組
    assert [c["char"] for c in look[0]["chars"]] == ["甲", "丙"]
    assert all(c["char"] in c["example"] for c in look[0]["chars"])
    # 第二列同一個字出現兩次 → 一字多音，不成形似字組
    assert len(look) == 1 and poly[0]["char"] == "戊"
    assert [r["zhuyin"] for r in poly[0]["readings"]] == ["ㄉ", "ㄊ"]
    assert all(r["zhuyin_basis"] for r in poly[0]["readings"])


def test_build_zixing_drops_entry_whose_char_not_in_own_examples():
    todos = []
    rows = K.parse_zixing_rows(["⒈甲甲：甲乙 丙丁：戊己"])
    look, _ = K.build_zixing(rows, None, todos)
    assert look == []  # 丙不在自己的例詞裡 → 整筆略過，只剩一個字不成組
    assert any("丙" in t for t in todos)


def test_resolver_returns_none_when_ambiguous_not_guess():
    r = FakeMoe()
    z, basis = r.resolve("甲", "甲", ["子子"])  # 甲有兩讀音，例詞查不到，提示字就是自己
    assert z is None and basis.startswith("待裁定")
    z, basis = r.resolve("乙", "乙", [])  # 單一讀音
    assert z == "ㄅㄅˋ"


# ---- 07 語句練習 ----

def test_parse_phrases_sections_and_original_lines_kept_apart():
    lines = [
        "一、短語練習", "⒈甲乙丙", "說明\t描述甲。", "結構\t（名詞）（動詞）", "例\t例句一", "例\t例句二",
        "●造句練習", "⒈某詞—", "說明\t某詞的意思。", "引導\t教師引導。", "原\t這是課文原句。", "例\t造句一", "例\t造句二",
        "三、句型練習", "●……便……—", "說明\t承接。", "解析\t用便。", "原\t課文原句二。", "例\t句一",
    ]
    s = K.parse_phrases(lines)
    assert [i["head"] for i in s["短語練習"]] == ["甲乙丙"]
    sent = s["造句練習"][0]
    assert sent["head"] == "某詞" and sent["originals"] == ["這是課文原句。"] and len(sent["examples"]) == 2
    assert s["句型練習"][0]["head"] == "……便……" and s["句型練習"][0]["analysis"] == "用便。"


def test_parse_phrases_extra_section_heading_not_glued_to_previous_field():
    """07 有些課多一段「二、短句練習」：標題不得黏到上一項最後一個欄位（L04、L11 實例）。"""
    lines = [
        "一、短語練習", "⒈甲乙丙", "說明\t描述甲。", "原\t這是課文原句。",
        "二、短句練習", "⒈乙句子很長", "說明\t說明乙。",
        "三、造句練習", "⒈某詞—", "說明\t某詞的意思。",
    ]
    s = K.parse_phrases(lines)
    first = s["短語練習"][0]
    assert first["originals"] == ["這是課文原句。"]
    assert not any("短句練習" in v for v in (first["description"], first["guide"], first["analysis"], *first["originals"], *first["examples"]))
    assert [i["head"] for i in s["短語練習"]] == ["甲乙丙", "乙句子很長"]
    assert [i["head"] for i in s["造句練習"]] == ["某詞"]


def test_parse_phrases_short_sentence_section_first_is_kept_as_phrase_section():
    """L07、L09：「一、短句練習」是該課第一段時，其下項目不得被丟掉（歸短語練習，與 L04、L11 一致）。"""
    lines = [
        "一、短句練習", "⒈甲短句，乙短句。", "說明\t說明甲。", "結構\t（名詞）（動詞）。", "例\t例子一。", "例\t例子二。",
        "⒉丙短句", "說明\t說明丙。",
        "二、造句練習", "⒈某詞—", "說明\t某詞的意思。",
    ]
    s = K.parse_phrases(lines)
    assert [i["head"] for i in s["短語練習"]] == ["甲短句，乙短句。", "丙短句"]
    assert s["短語練習"][0]["examples"] == ["例子一。", "例子二。"]
    assert [i["head"] for i in s["造句練習"]] == ["某詞"]


# ---- 08 句型總表 ----

def test_parse_sentence_patterns_definition_on_next_line_and_lesson_tags():
    text = "\n並列複句\n定義\n由兩個分句並列。\n例句\n1.甲句子。（第二課）\n2.乙句子。（第十課）\n\n因果複句\n定義\n因為所以。\n例句\n●丙句子。（第二課）\n"
    items = K.parse_sentence_patterns(text)
    assert [(i["category"], i["lesson_no"]) for i in items] == [("並列複句", 2), ("並列複句", 10), ("因果複句", 2)]
    assert items[0]["definition"] == "由兩個分句並列。" and items[2]["sentence"] == "丙句子。"


# ---- 10 修辭 ----

def test_parse_rhetoric_multi_examples_and_bullet_marker():
    lines = ["⒈類疊", "定義\t反覆使用。", "例句\t⑴甲句。", "⑵乙句。", "解析\t⑴說明甲。", "⑵說明乙。", "●設問", "定義\t自問自答。", "例句\t丙句？", "解析\t說明。"]
    items = K.parse_rhetoric(lines, 3)
    assert [(i["figure"], i["example"]) for i in items] == [("類疊", "甲句。"), ("類疊", "乙句。"), ("設問", "丙句？")]
    assert items[0]["definition"] == "反覆使用。" and items[0]["lesson_no"] == 3


# ---- 11 / 14 ----

def test_parse_guide_unit_and_theme_is_last_line():
    text = "\n".join(["第一單元", "單元名稱甲", "單元簡介", "第一課", "課名乙", "【課文賞析】", "賞析內容", "1.特色：說明", "主旨一句。",
                      "第二單元", "單元名稱丙", "簡介二", "第二課", "課名丁", "【寫作特色】", "主旨第二句。"])
    g = K.parse_guide(text)
    assert g[1] == {"unit_no": 1, "unit_title": "單元名稱甲", "title": "課名乙", "theme": "主旨一句。"}
    assert g[2]["unit_no"] == 2 and g[2]["theme"] == "主旨第二句。"


def test_parse_summary_ranges_sections_and_nested_parens():
    lines = ["大意：\t大意第一行", "接續行。", "第一～二段：\t問句甲？（答案甲。）", "第三段：問句乙？（答案（含括號）乙。）",
             "內容簡介", "第一段：問句丙？（答案丙）", "第二段：問句丁？（答案丁第一行", "接續。）"]
    s = K.parse_summary(lines)
    assert s["gist"] == "大意第一行接續行。"
    p = s["paragraphs"]
    assert p[0]["para_no"] == 1 and p[0]["para_span"] == [1, 2] and p[0]["summary"] == "答案甲。"
    assert p[1]["summary"] == "答案（含括號）乙。" and p[1]["question"] == "問句乙？"
    assert p[2]["section"] == "內容簡介" and p[2]["para_no"] == 1 and p[3]["summary"] == "答案丁第一行接續。"


def test_paragraph_ids_unique_when_numbers_restart_by_section():
    raw = {"paragraphs": [
        {"para_no": 1, "para_span": None, "section": "甲區", "question": "q", "summary": "a"},
        {"para_no": 1, "para_span": None, "section": "乙區", "question": "q", "summary": "a"},
        {"para_no": 2, "para_span": [2, 4], "section": "乙區", "question": "q", "summary": "a"},
    ], "source": "x"}
    out = merge.build_paragraph_summary(raw, {"items": []}, "115BG4K99", kangxuan=True)
    assert len({p["id"] for p in out}) == 3
    assert all(isinstance(p["paragraph_no"], int) for p in out)
    assert out[2]["paragraph_span"] == [2, 4] and out[0]["section"] == "甲區" and out[0]["structure_block"] == ""
    # 非康軒：維持舊 id 與欄位（不得動到一下、二下既有資料）
    old = merge.build_paragraph_summary({"paragraphs": [{"para_no": 1}], "source": "x"}, {"items": []}, "115BG1H99")
    assert "paragraph_no" not in old[0]


# ---- 15 閱讀理解 ----

def test_split_questions_handles_table_glued_to_next_question():
    lines = ["1.\t題目一？（答案一。）1.提取訊息", "2.\t題目二？3.詮釋整合", "表格格一", "表格格二3.\t題目三？（學生自由作答。）4.比較評估", "3.詮釋整合"]
    blocks = K.split_questions(lines)
    assert len(blocks) == 3
    qs = [K.parse_question_block(b) for b in blocks]
    assert qs[0]["answer_hint"] == "答案一。" and qs[0]["strategy_tag"] == "提取訊息"
    assert qs[1]["table_answer"] and qs[1]["table"] == ["表格格一", "表格格二"] and qs[1]["strategy_tag"] == "詮釋整合"
    assert qs[2]["free_response"] and qs[2]["strategy_tag"] == "比較評估" and qs[2]["no"] == 3


def test_reading_flags_flow_into_lesson_entries():
    raw = {"items": [{"no": 1, "stem": "s", "strategy_tag": "提取訊息", "free_response": True, "table_answer": False}], "source": "x"}
    out = merge.build_reading_questions(raw, "115BG4K99")
    assert out[0]["free_response"] is True and "table_answer" not in out[0] and out[0]["stem"] is None


# ---- 12 結構表 ----

def test_structure_roles_only_top_level():
    text = "課名\n一、結果：\t內容甲\n二、背景\n㈠細項\n四、經過\n"
    assert [r["role"] for r in K.parse_structure_roles(text)] == ["結果", "背景", "經過"]


# ---- 簡編本詞庫輸出的 polyphone 欄位 ----

def test_build_polyphones_draft_when_a_reading_is_unresolved():
    vocab = {"polyphones": [{"char": "甲", "readings": [
        {"senses": [{"definition": "", "examples": ["甲乙"]}], "zhuyin": "ㄅ", "zhuyin_basis": "簡編本"},
        {"senses": [{"definition": "", "examples": ["甲子"]}], "zhuyin": None, "zhuyin_basis": "待裁定"}]}], "source": "x"}
    out = merge.build_polyphones(vocab, "115BG4K99")
    assert out[0]["status"] == "draft" and out[0]["readings"][0]["zhuyin"] == "ㄅ"


def test_sentence_pattern_ids_stay_unique_when_structure_repeats():
    phrase = {"sections": {"短語練習": [
        {"head": "甲", "structure": "（名詞）（動詞）", "examples": []},
        {"head": "乙", "structure": "（名詞）（動詞）", "examples": []}]}}
    sp = {"items": [{"category": "因果複句", "sentence": "x"}, {"category": "因果複句", "sentence": "y"}]}
    out = merge.build_sentence_patterns(phrase, sp, "115BG4K99", {})
    assert len({p["id"] for p in out}) == 4


# ---- check_source_overlap（自造假課文）----

def test_overlap_checker_reports_ids_not_text_and_skips_fact_fields():
    import check_source_overlap as C
    text = "這是一段假的課文內容用來測試連續八個字相同，另一段完全不同的文字在這裡。"
    lesson = {
        "lesson_id": "X01",
        "words": [{"id": "word:X01:1", "word": "假的課文內容用來測試連續", "example_sentence": "他說假的課文內容用來測試連續八個字"}],
        "reading_questions": [{"id": "rq:1", "stem": "完全不同的題目", "answer_hint": None}],
    }
    hits = C.check_lesson(lesson, text, 8)
    assert hits == [("word:X01:1", "words[0].example_sentence")]  # 語詞本身（事實欄位）不算，例句算
    assert C.check_lesson(lesson, text, 20) == []
    assert C.ngrams("甲乙，丙丁", 2) == {"甲乙", "丙丁"}  # 標點切斷：不跨標點比對
