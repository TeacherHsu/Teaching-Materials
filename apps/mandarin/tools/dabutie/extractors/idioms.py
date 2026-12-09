"""07生字延伸成語（每課1檔，PDF雙欄版面；.doc 原檔中文以 antiword 讀出為亂碼，
改用 PDF + pdftotext，依前導空白切雙欄後照原序解析）。
成語與定義可公開（status:"ready"）；例句（★開頭）需改寫，落地為
idiom_sentences[]（status:"draft"），原文只留 work 目錄。
"""
from __future__ import annotations

import re
from pathlib import Path

from common import find_lesson_file, read_doc_via_textutil, read_pdf_text, split_two_columns
from volumes import not_in_volume, source_folder

ITEM_RE = re.compile(r"^(\d+)[.．]\s*(.+)$")


def parse_lines(lines: list[str], related_chars: list[str] | None = None, low_grade: bool = False) -> list[dict]:
    """low_grade：一下二下 WORD 版，例句以「例：」開頭（三上 PDF 版用 ★）。"""
    related_chars = related_chars or []
    items = []
    cur = None
    for line in lines:
        m = ITEM_RE.match(line)
        if m:
            if cur:
                items.append(cur)
            no, rest = m.groups()
            if "：" in rest:
                idiom, definition = rest.split("：", 1)
            else:
                idiom, definition = rest, ""
            cur = {"no": int(no), "idiom": idiom.strip(), "definition": definition.strip(), "sentences": [], "related": ""}
            # 一下第 2、6、9 課等 WORD 檔把「例：」接在解釋同一行（中間只隔空白）
            if low_grade and "例：" in cur["definition"]:
                definition, example = cur["definition"].split("例：", 1)
                cur["definition"] = definition.strip()
                cur["sentences"].append(example.strip())
            continue
        if line.startswith("近義"):
            continue  # 近義詞非本規格欄位，暫不落地
        if low_grade:
            line = re.sub(r"^[^\w]+", "", line)  # 一下第 9 課例句行首有「⎢」等符號
        if line.startswith("★") or (low_grade and line.strip().startswith("例：")):
            if cur:
                cur["sentences"].append(line.strip().lstrip("★").removeprefix("例：").strip())
            continue
        if low_grade and line.strip().startswith("PAGE"):
            continue
        # 續行：續接上一筆定義或例句
        if cur is None:
            continue
        if cur["sentences"]:
            cur["sentences"][-1] += line.strip()
        else:
            cur["definition"] += line.strip()
    if cur:
        items.append(cur)
    items.sort(key=lambda x: x["no"])
    for it in items:
        for ch in related_chars:
            if ch and ch in it["idiom"]:
                it["related"] = ch
                break
    return items


def extract(src_dir: Path, lesson_no: int, related_chars: list[str] | None = None, layout: dict | None = None) -> dict:
    folder = source_folder(src_dir, layout, "idioms")
    if folder is None:
        return not_in_volume("idioms", items=[])
    path = find_lesson_file(folder, lesson_no, exts=(".pdf", ".doc"))
    if path is None:
        return {"status": "missing", "source": str(folder), "items": []}
    if path.suffix.lower() == ".doc":
        # 一下二下：PDF 是雙欄且兩條成語交錯，改讀 WORD 版（單欄）
        lines = [ln for ln in read_doc_via_textutil(path).split("\n") if ln.strip()]
        items = parse_lines(lines[1:], related_chars, low_grade=True)  # 第一行是課名
        how = "WORD"
    else:
        lines = split_two_columns(read_pdf_text(path, layout=True))
        items = parse_lines(lines, related_chars)
        how = "PDF雙欄解析"
    return {
        "status": "ready" if items else "todo",
        "source": f"dabutie:生字延伸成語（{path.name}，{how}）",
        "items": items,
    }
