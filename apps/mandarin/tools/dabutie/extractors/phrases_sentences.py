"""08各課短語句型練習（每課1檔 PDF，單欄）：一/二/三大類＝短語練習／造句練習／句型練習。
「結構」「說明」可公開；「引導」為教學提示（可公開，教師用）；範例句（⑴⑵⑶⑷／◎主句）
需改寫，落地為 examples[](draft)。
"""
from __future__ import annotations

import re
from pathlib import Path

from common import find_lesson_file, read_doc_via_textutil, read_pdf_text
from volumes import not_in_volume, source_folder

SECTION_RE = re.compile(r"^[一二三]、")
HEAD_RE = re.compile(r"^[◎⒈⒉⒊⒋⒌]\s*(.+)$")
NUM_HEAD_RE = re.compile(r"^[⒈⒉⒊⒋⒌⒍⒎⒏⒐]\s*(.+)$")
EXAMPLE_RE = re.compile(r"^[⑴⑵⑶⑷⑸⑹⑺⑻]\s*(.+)$")
# 一下二下版範例句編號為「１」「1.」
LOW_EXAMPLE_RE = re.compile(r"^[0-9０-９]+[.．、]?\s*(.+)$")
FIELD_RE = re.compile(r"^(結構|說明|引導|解析)[：:]\s*(.*)$")


def parse_lines(lines: list[str], low_grade: bool = False, dotted_heads: bool = False) -> dict:
    sections = {"短語練習": [], "造句練習": [], "句型練習": []}
    section_names = ["短語練習", "造句練習", "句型練習", "短句練習"]  # 短句練習：一下二下版
    cur_section = None
    cur_item = None

    def flush():
        if cur_item and cur_section:
            sections[cur_section].append(cur_item)

    for raw in lines:
        line = raw.strip()
        if dotted_heads:  # 六下 .doc：標題「1.」、例句「(1)」，換成三上的 ◎／⑴ 再走同一套規則
            line = re.sub(r"^[0-9]+[.．]\s*", "◎", line)
            line = re.sub(r"^[(（][0-9]+[)）]\s*", "⑴", line)
        if not line:
            continue
        if SECTION_RE.match(line):
            flush()
            cur_item = None
            for name in section_names:
                if name in line:
                    cur_section = name
                    sections.setdefault(name, [])
                    break
            continue
        if line.startswith("◎") or NUM_HEAD_RE.match(line):
            flush()
            head = line.lstrip("◎⒈⒉⒊⒋⒌⒍⒎⒏⒐").strip()
            cur_item = {"head": head, "structure": "", "description": "", "guide": "", "analysis": "", "examples": []}
            continue
        fm = FIELD_RE.match(line)
        if fm and cur_item is not None:
            key, val = fm.groups()
            mapping = {"結構": "structure", "說明": "description", "引導": "guide", "解析": "analysis"}
            cur_item[mapping[key]] = val
            continue
        em = EXAMPLE_RE.match(line) or (low_grade and LOW_EXAMPLE_RE.match(line))
        if em and cur_item is not None:
            cur_item["examples"].append(em.group(1).strip())
            continue
        # 課名列或頁碼列等雜訊行，忽略
    flush()
    return sections


def extract(src_dir: Path, lesson_no: int, layout: dict | None = None) -> dict:
    folder = source_folder(src_dir, layout, "phrases_sentences")
    if folder is None:
        return not_in_volume("phrases_sentences", sections={})
    path = find_lesson_file(folder, lesson_no, exts=(".pdf", ".doc"))
    if path is None:
        return {"status": "missing", "source": str(folder), "sections": {}}
    if path.suffix.lower() == ".doc":  # 一下二下版只有 .doc
        # 來源有直書括號「︵︶」（一下第 2 課），橫書網站統一成全形括號
        text = read_doc_via_textutil(path).translate(str.maketrans({"︵": "（", "︶": "）", "﹙": "（", "﹚": "）"}))
        sections = parse_lines(text.split("\n"), low_grade=True, dotted_heads=bool(re.search(r"(?m)^\s*[(（]1[)）]", text)))
    else:
        sections = parse_lines(read_pdf_text(path, layout=True).split("\n"))
    has_any = any(sections.values())
    return {
        "status": "ready" if has_any else "todo",
        "source": f"dabutie:08各課短語句型練習（{path.name}）",
        "sections": sections,
    }
