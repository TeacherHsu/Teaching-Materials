#!/usr/bin/env python3
"""檢查公開課次 JSON 的文字欄位有沒有和官方課文連續 N 字（預設 8）相同。

課文（03 課文 Word 檔）只在記憶體內讀取、比對，不寫檔、不印內容；只印命中的「條目 id」與欄位路徑。
漢字以外（標點、空白、注音）一律當分隔：命中必須是同一段連續漢字裡的 N 個字。
語詞、成語、修辭格等「事實性欄位」本身可以和課文相同（不檢查）；其餘欄位一律檢查。

翰林三下、六下沒有 03 課文 Word 檔：改讀 ~/mandarin-work/<冊別>/raw/課本PDF 的 115 課本、教專，並加比
rewrite-queue 裡的大補帖原句（例句、大意、提問）；辭典式解釋本來就照登，這個模式不檢查解釋欄位。

用法：python3 tools/dabutie/check_source_overlap.py --volume 115BG4K [--min 8] [--src <大補帖根目錄>]
結束碼：0＝沒有命中；1＝有命中。
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from common import nfc, read_doc_via_textutil  # noqa: E402
from volumes import get_volume, source_folder  # noqa: E402

APP = HERE.parents[1]
HAN_RUN = re.compile(r"[一-鿿㐀-䶿]+")

# 事實性欄位（語詞、成語、修辭格名稱、字、例詞、結構與標題等）：和課文相同是正常的
FACT_KEYS = {
    "id", "idiom_id", "source", "status", "image", "word", "idiom", "figure", "char", "chars", "related_char",
    "title", "unit", "lesson_id", "volume", "strategy_tag", "structure_role", "structure_block", "section",
    "category", "level", "activity", "label", "audio_override", "pedia_url", "type", "examples_source",
    "zhuyin", "zhuyin_basis", "dabutie_zhuyin", "hint", "group_no", "stroke_count", "radical", "modules",
    "review_words", "example",  # lookalikes[].chars[].example 是辭典例詞；rhetoric.example 另在 DRAFT_KEYS 檢查
}


# 課本 PDF 模式：教專也印了語詞解釋、成語解釋與修辭說明，這些是可公開的事實欄位
PDF_FACT_KEYS = {"meaning", "definition", "note", "description", "guide", "structure", "examples_source"}


def pdf_text(work: Path, lesson_no: int) -> str:
    """115 課本＋教專（pdftotext，只在記憶體）加上 rewrite-queue 的大補帖原句。"""
    parts = []
    for p in sorted((work / "raw" / "課本PDF").rglob("*.pdf")):
        if re.search(rf"L{lesson_no:02d}(?!\d)", p.name):
            out = subprocess.run(["pdftotext", "-raw", str(p), "-"], capture_output=True, text=True, check=True).stdout
            # 直排課文每行是一欄，接起來才是連續句子
            parts.append(re.sub(r"[ \u200c\n]", "", nfc(out)))
    queue = work / "rewrite-queue" / f"lesson{lesson_no:02d}.json"
    if parts and queue.exists():
        data = json.loads(queue.read_text(encoding="utf-8"))
        parts.append("\n".join(_originals(data)))
    return "\n".join(parts)


def _originals(obj, take: bool = False) -> list[str]:
    if isinstance(obj, str):
        return [obj] if take else []
    if isinstance(obj, list):
        return [t for v in obj for t in _originals(v, take)]
    if isinstance(obj, dict):
        return [t for k, v in obj.items() for t in _originals(v, take or "original" in k)]
    return []


def ngrams(text: str, n: int) -> set[str]:
    out: set[str] = set()
    for run in HAN_RUN.findall(text):
        for i in range(len(run) - n + 1):
            out.add(run[i:i + n])
    return out


def lesson_text(src: Path, layout: dict, lesson_no: int) -> str:
    """03 課文檔（只在記憶體內使用）。檔名「…_第NN課_課名.doc」。"""
    folder = source_folder(src, layout, "lesson_text")
    if folder is None:
        return ""
    for p in sorted(folder.iterdir()):
        if re.search(rf"第0*{lesson_no}課", nfc(p.name)) and p.suffix.lower() in (".doc", ".docx"):
            return nfc(read_doc_via_textutil(p))
    return ""


def find_hits(obj, grams: set[str], n: int, path: str = "", item_id: str = "", in_fact: bool = False):
    """遞迴走訪，回傳 [(item_id, 欄位路徑)]；一個欄位只回報一次，不含命中的文字。"""
    hits: list[tuple[str, str]] = []
    if isinstance(obj, str):
        if not in_fact and grams & ngrams(obj, n):
            hits.append((item_id, path))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            hits += find_hits(v, grams, n, f"{path}[{i}]", item_id, in_fact)
    elif isinstance(obj, dict):
        item_id = obj.get("id", item_id) if isinstance(obj.get("id"), str) else item_id
        for k, v in obj.items():
            fact = in_fact or (k in FACT_KEYS and k != "example") or (k == "example" and "chars" in path)
            hits += find_hits(v, grams, n, f"{path}.{k}" if path else k, item_id, fact)
    return hits


def check_lesson(lesson: dict, text: str, n: int = 8) -> list[tuple[str, str]]:
    return find_hits(lesson, ngrams(text, n), n, "", lesson.get("lesson_id", ""))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--volume", required=True)
    ap.add_argument("--min", type=int, default=8, help="連續相同字數門檻")
    ap.add_argument("--src", help="大補帖根目錄（預設 ~/mandarin-work/<冊別>/raw/大補帖）")
    ap.add_argument("--data", help="課次 JSON 資料夾（預設 public/data/<冊別>）")
    args = ap.parse_args()
    volume = get_volume(args.volume)
    src = Path(args.src).expanduser() if args.src else Path.home() / "mandarin-work" / volume["code"] / "raw" / "大補帖"
    data_dir = Path(args.data) if args.data else APP / "public" / "data" / volume["code"]
    total = checked = 0
    for path in sorted(data_dir.glob("lesson[0-9][0-9].json")):
        lesson = json.loads(path.read_text(encoding="utf-8"))
        text = lesson_text(src, volume["layout"], lesson["lesson_no"])
        if not text:
            text = pdf_text(Path.home() / "mandarin-work" / volume["code"], lesson["lesson_no"])
            if text:
                FACT_KEYS.update(PDF_FACT_KEYS)
        if not text:
            print(f"[略過] {path.name}：讀不到課文檔，無法比對", file=sys.stderr)
            continue
        checked += 1
        for item_id, field in check_lesson(lesson, text, args.min):
            total += 1
            print(f"{lesson['lesson_id']}\t{item_id}\t{field}")
    print(f"檢查 {checked} 課，連續 {args.min} 字以上與課文相同：{total} 筆")
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
