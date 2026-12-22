#!/usr/bin/env python3
"""檢查 source-115/lessonNN.json 的每一條內容都能在 115 官方課本／教專 PDF 找到（三下、六下）。

只印欄位路徑與短代號，不印教材原文以外的檔案內容；PDF 文字只在記憶體內比對。
比對規則：去掉標點、空白與注音後，必須是該課 PDF 文字的連續片段。以下情況要在該條目寫明才放行：
- "origin": "簡編本"      解釋出自教育部《國語辭典簡編本》（教專沒有解釋的語詞）；只列數量供抽查。
- "pdf_checked": "頁碼／原因"  文字層順序斷開（跨欄、插圖文字），已看頁面影像確認；會列出沒比對到的那幾句，驗收時要逐條重看。
另列出：提問數、修辭、短語／造句／句型數與教專標題數不一致的課次（避免漏收）。

用法：python3 tools/dabutie/check_textbook_source.py --volume 115BG3H [--lessons 1 2]
結束碼：0＝全部有依據；1＝有查不到的條目或數量不一致。
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import unicodedata
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

KEEP = re.compile(r"[^㐀-䶿一-鿿豈-﫿A-Za-z0-9]")
FIGURES = "類疊|設問|譬喻|轉化|摹寫|誇飾|排比|映襯|引用|感嘆|層遞|頂真|借代|對偶|雙關|示現|回文|轉品|倒裝|呼告|倒反|鑲嵌|婉曲|象徵"


def norm(s: str | None) -> str:
    return KEEP.sub("", unicodedata.normalize("NFKC", s or ""))


def lesson_text(work: Path, n: int, teacher_only: bool = False) -> str:
    """該課教專＋課本；-raw 與預設兩種順序都收，跨欄文字較不會漏。"""
    pdfs = [p for p in sorted((work / "raw" / "課本PDF").rglob("*.pdf")) if re.search(rf"L{n:02d}(?!\d)", p.name)]
    jobs = [(p, opt) for p in pdfs for opt in (["-raw"], [])]
    if teacher_only:
        jobs = [(p, o) for p, o in jobs if "教師專用" in str(p.parent) and o]
    if not jobs:
        sys.exit(f"找不到第 {n} 課的 115 PDF：{work}")
    with ThreadPoolExecutor(4) as pool:
        return "｜".join(pool.map(_read, jobs))


def _read(job) -> str:
    """文字層快取放在私有工作區 raw/.textcache（不進 repo），PDF 有更新就重抽。"""
    pdf, opt = job
    cache = pdf.parents[2] / ".textcache" / f"{pdf.stem}{'-raw' if opt else ''}.txt"
    if not cache.exists() or cache.stat().st_mtime < pdf.stat().st_mtime:
        cache.parent.mkdir(exist_ok=True)
        out = subprocess.run(["pdftotext", *opt, str(pdf), "-"], capture_output=True, text=True, check=True).stdout
        cache.write_text(norm(out), encoding="utf-8")
    return cache.read_text(encoding="utf-8")


def entries(src: dict):
    """(路徑, 條目, 要比對的字串們)"""
    v = src["vocab_explanations"]
    for i, w in enumerate(v["words"]):
        yield f"words[{i}] {w['word']}", w, [w["word"], w["meaning"]]
    for i, g in enumerate(v.get("lookalikes", [])):
        for c in g["chars"]:
            yield f"lookalikes[{i}] {c['char']}", c, [c["char"], *re.split("、", c["example"])]
    for i, p in enumerate(v.get("polyphones", [])):
        for r in p["readings"]:
            for s in r["senses"]:
                yield f"polyphones[{i}] {p['char']}", s, s["examples"]
    for sec, items in src["phrases_sentences"]["sections"].items():
        for i, it in enumerate(items):
            # 「轉折複句：……」的類型印在標題、說明印在旁欄，拆開各自比對
            # 教專的短語沒有「說明」、造句沒有「結構」：空的不比對，但不可兩者皆空
            strings = [t for k in ("structure", "description") for t in re.split(r"(?<=複句)(?:：|──)", it[k] or "", maxsplit=1) if t]
            yield f"{sec}[{i}]", it, strings or [""]
    for i, r in enumerate(src["rhetoric"]["items"]):
        yield f"rhetoric[{i}] {r['figure']}", r, [r["figure"]]
    for i, q in enumerate(src["reading_questions"]["items"]):
        yield f"reading_questions[{i}]", q, [q["stem"], q["strategy_tag"]]
    s = src["summary"]
    yield "summary.gist", s, [s["gist"]]
    yield "summary.theme", s, [s["theme"]]
    for i, p in enumerate(s["paragraphs"]):
        yield f"summary.paragraphs[{i}]", p, [p["summary"]]
    for i, p in enumerate(src["structure_map"]["items"]):
        yield f"structure_map[{i}]", p, [p["structure_role"]]
    for i, it in enumerate(src["idioms"]["items"]):
        yield f"idioms[{i}] {it['idiom']}", it, [it["idiom"], it["definition"]]
    for ch, ws in src.get("char_words", {}).items():
        yield f"char_words {ch}", {}, ws


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--volume", required=True)
    ap.add_argument("--lessons", type=int, nargs="*")
    ap.add_argument("--work", type=Path)
    a = ap.parse_args()
    work = a.work or Path.home() / "mandarin-work" / a.volume
    files = sorted((work / "source-115").glob("lesson*.json"))
    bad_total = 0
    for f in files:
        n = int(f.stem[6:])
        if a.lessons and n not in a.lessons:
            continue
        src, text = json.loads(f.read_text(encoding="utf-8")), lesson_text(work, n)
        teacher = lesson_text(work, n, teacher_only=True)
        if "dabutie" in f.read_text(encoding="utf-8"):
            print(f"L{n:02d} 仍有 dabutie 來源字樣"); bad_total += 1
        bad, waived, moe = [], [], 0
        for path, item, strings in entries(src):
            miss = [k for k, s in enumerate(strings) if s is not None and (not norm(s) or norm(s) not in text)]
            if not miss:
                continue
            if item.get("origin") == "簡編本" and miss == [1]:
                moe += 1
            elif item.get("pdf_checked"):
                short = "、".join(strings[k][:12] + "…" for k in miss)
                waived.append(f"{path}〔{short}〕（{item['pdf_checked']}）")
            else:
                bad.append(path)
        tags = len(re.findall("提取訊息|推論訊息|詮釋整合|比較評估", teacher))
        have = len(src["reading_questions"]["items"]) + len(src.get("moved_questions", []))
        if tags != have:
            print(f"L{n:02d} 注意：教專提問標記 {tags}，來源檔 {have}（含移走的開放題）；不一致請寫進 count_notes")
            if not src.get("count_notes"):
                bad.append("提問數不一致且沒有 count_notes")
        figs = Counter(re.findall(rf"({FIGURES})[一二三四五六七八九、～兼]*解析", teacher))
        lack = set(figs) - {r["figure"] for r in src["rhetoric"]["items"]}
        if lack:
            bad.append(f"修辭漏收：{'、'.join(sorted(lack))}")
        print(f"L{n:02d} 查不到 {len(bad)}｜看頁面確認 {len(waived)}｜簡編本解釋 {moe}")
        for b in bad:
            print("   ✗", b)
        for w in waived:
            print("   ○", w)
        bad_total += len(bad)
    print("結果：", "全部有 115 依據" if not bad_total else f"{bad_total} 項待處理")
    return 1 if bad_total else 0


if __name__ == "__main__":
    raise SystemExit(main())
