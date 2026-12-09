"""15閱讀理解提問（每課1檔 .doc，textutil 轉純文字）：
題號＋題幹＋策略標籤(推論訊息/提取訊息/比較評估/詮釋整合)＋答案（全形浪紋括號 ︵ ︶ 內）。
策略標籤為教師用分類詞可公開；題幹與答案提示需改寫。
"""
from __future__ import annotations

import re
from pathlib import Path

from common import find_lesson_file, read_doc_via_textutil
from volumes import not_in_volume, source_folder

Q_RE = re.compile(r"^(\d+)[.．]\s*(.+?)([推論提取比較詮釋][^\d]{2,4})\s*$")
ANS_RE = re.compile(r"^︵(.+)︶\s*$")


def parse_text(text: str) -> list[dict]:
    items = []
    cur = None
    for raw in text.split("\n"):
        line = raw.strip()
        if not line or line == "SHAPE  \\* MERGEFORMAT":
            continue
        m = Q_RE.match(line)
        if m:
            if cur:
                items.append(cur)
            no, stem, tag = m.groups()
            cur = {"no": int(no), "stem": stem.strip(), "strategy_tag": tag.strip(), "answer_hint": ""}
            continue
        am = ANS_RE.match(line)
        if am and cur:
            cur["answer_hint"] = am.group(1).strip()
            continue
    if cur:
        items.append(cur)
    return items


TAGS = ("提取訊息", "推論訊息", "比較評估", "詮釋整合")
LOW_Q_RE = re.compile(r"^([0-9０-９]+)[.．、]?\s*(.+)$")
LOW_ANS_RE = re.compile(r"^[︵（(](.+?)[︶）)]?\s*$")


def parse_text_low_grade(text: str) -> list[dict]:
    """一下二下版：題號為全形數字且無句點；策略標籤可能缺或不在行尾；
    答案以 ︵ 或（ 開頭、︶ 或 ）結尾，偶爾和題目寫在同一行。"""
    items: list[dict] = []
    cur = None
    for raw in text.split("\n"):
        line = raw.strip().strip("\u3000").strip()
        if not line or line.startswith("SHAPE"):
            continue
        m = LOW_Q_RE.match(line)
        if m and not LOW_ANS_RE.match(line):
            no = int(m.group(1).translate(str.maketrans("０１２３４５６７８９", "0123456789")))
            body, answer = m.group(2), ""
            for opener in ("︵", "（"):
                if opener in body and body.rstrip().endswith(("︶", "）")):
                    body, answer = body.split(opener, 1)
                    answer = answer.rstrip().rstrip("︶）").strip()
                    break
            tag = next((tg for tg in TAGS if tg in body), "")
            stem = body.replace(tag, "").strip() if tag else body.strip()
            cur = {"no": no, "stem": stem, "strategy_tag": tag, "answer_hint": answer}
            items.append(cur)
            continue
        am = LOW_ANS_RE.match(line)
        if am and cur and not cur["answer_hint"]:
            cur["answer_hint"] = am.group(1).strip()
    return items


def extract(src_dir: Path, lesson_no: int, layout: dict | None = None) -> dict:
    folder = source_folder(src_dir, layout, "reading_questions")
    if folder is None:
        return not_in_volume("reading_questions", items=[])
    path = find_lesson_file(folder, lesson_no, exts=(".doc", ".docx"))
    if path is None:
        return {"status": "missing", "source": str(folder), "items": []}
    text = read_doc_via_textutil(path)
    items = parse_text(text) or parse_text_low_grade(text)
    return {
        "status": "ready" if items else "todo",
        "source": f"dabutie:15閱讀理解提問（{path.name}）",
        "items": items,
    }
