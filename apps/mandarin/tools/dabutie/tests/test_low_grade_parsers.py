"""一下二下版大補帖的解析（自編假資料，不含官方原文）。"""
import zipfile

from extractors.characters import parse_table, pick_table_with_offset
from extractors.phrases_sentences import parse_lines
from extractors.reading_questions import parse_text, parse_text_low_grade
from extractors.vocab_explanations import _parse_low_grade_word_tables


def test_side_by_side_character_table_picks_lower_term_block():
    table = [
        ["114一上(第一冊)", "114一下(第二冊)"],
        ["課次", "習寫字", "認讀字", "課次", "習寫字", "認讀字"],
        ["一", "甲乙", "", "一", "丙丁", "戊"],
        ["114二上(第三冊)", "114二下(第四冊)"],
        ["課次", "習寫字", "認讀字", "課次", "習寫字", "認讀字"],
        ["一", "己庚", "", "一", "辛 壬", "癸"],
    ]
    block, offset = pick_table_with_offset([table], 1, "下")
    assert offset == 3
    assert parse_table(block, 1, offset)["basic_chars"] == ["丙", "丁"]
    block, offset = pick_table_with_offset([table], 2, "下")
    out = parse_table(block, 1, offset)
    assert out["basic_chars"] == ["辛", "壬"] and out["extended_chars"] == ["癸"]


def _tc(text, span=1):
    pr = f'<w:tcPr><w:gridSpan w:val="{span}"/></w:tcPr>' if span > 1 else ""
    return f"<w:tc>{pr}<w:p><w:r><w:t>{text}</w:t></w:r></w:p></w:tc>"


def test_low_grade_word_table_handles_two_char_words(tmp_path):
    rows = [
        [_tc("3."), _tc("2."), _tc("1."), _tc("生字")],
        [_tc("丙"), _tc("乙"), _tc("甲"), _tc("")],
        [_tc("丙丙"), _tc("甲乙", 2), _tc("本課語詞")],
        [_tc("解釋三。"), _tc("解釋一。", 2), _tc("語詞解釋")],
        [_tc("例句三"), _tc("例句一", 2), _tc("例句")],
    ]
    body = "".join("<w:tr>" + "".join(r) + "</w:tr>" for r in rows)
    xml = ('<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
           f"<w:body><w:tbl>{body}</w:tbl></w:body></w:document>")
    path = tmp_path / "L01-形音輕鬆學.docx"
    with zipfile.ZipFile(path, "w") as z:
        z.writestr("word/document.xml", xml)
    words = _parse_low_grade_word_tables(path)
    assert [(w["no"], w["word"], w["char"], w["meaning"]) for w in words] == [
        (1, "甲乙", "甲乙", "解釋一"), (3, "丙丙", "丙", "解釋三")]


def test_low_grade_reading_questions():
    text = "第一課  假課名\n　 １甲乙丙？提取訊息\n　 ︵丁。）\n   ２戊己？\n（庚辛。︶\n   ３壬癸？︵子丑。）\n"
    assert parse_text(text) == []
    items = parse_text_low_grade(text)
    assert [(i["no"], i["strategy_tag"], i["answer_hint"]) for i in items] == [
        (1, "提取訊息", "丁。"), (2, "", "庚辛。"), (3, "", "子丑。")]


def test_low_grade_phrases_short_sentence_section_and_plain_numbers():
    lines = ["一、短句練習", "◎甲乙了。", "結構：名詞＋了", "說明：假說明", "１丙丁了。", "　2.戊己了。",
             "二、句型練習", "◎如果甲，就乙。", "1.如果丙，就丁。"]
    s = parse_lines(lines, low_grade=True)
    assert [i["examples"] for i in s["短句練習"]] == [["丙丁了。", "戊己了。"]]
    assert s["句型練習"][0]["examples"] == ["如果丙，就丁。"]
    # 三上版不吃無括號編號，避免誤抓
    assert parse_lines(lines)["短句練習"][0]["examples"] == []
