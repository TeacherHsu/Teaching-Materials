#!/usr/bin/env python3
"""用《國語辭典簡編本》離線詞庫補課次語詞注音（教育百科線上查詢會回 HTTP 429 時的正本替代）。

只補 words[].zhuyin 為空的語詞，順序：
0. ~/mandarin-work/<冊別>/word-zhuyin-overrides.json（{"語詞": {"zhuyin", "basis"}}；教師裁定或義項判讀）→ 優先採用；
1. 整詞在簡編本詞庫（~/mandarin-work/moe-dict/concised_lexicon_*.json 的 words）→ 直接採用；
   詞目在 ambiguous（同詞多讀音）→ 不寫，列入待裁定。
2. 單字語詞 → 採用本課生字的已判定讀音（characters[].zhuyin，來源見 char-reference）。
3. 簡編本沒有整詞條目 → 逐字組合：本課生字用已判定讀音，其他字只在簡編本「只有一種讀音」時採用；
   任一字是多音字又不在本課生字裡 → 不寫，列入待裁定。組合出的讀音不含輕聲／變調，報告會列出供複核。

用法：python3 tools/dabutie/apply_word_zhuyin_concised.py --volume 115BG1H [--lessons 2-12] [--dry-run]
報告：~/mandarin-work/<冊別>/reports/word-zhuyin-concised.md
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
APP = HERE.parents[1]
MOE = Path.home() / "mandarin-work" / "moe-dict"
LEXICON = MOE / "concised_lexicon_2014_20260929.json"
CHARS = MOE / "concised_chars_2014_20260929.json"
SOURCE = "教育部《國語辭典簡編本》開放資料（2014_20260929）"


def parse_lessons(spec: str) -> list[int]:
    out: list[int] = []
    for part in spec.split(","):
        a, _, b = part.partition("-")
        out.extend(range(int(a), int(b or a) + 1))
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--volume", required=True)
    ap.add_argument("--lessons", default="1-12")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    lex = json.loads(LEXICON.read_text(encoding="utf-8"))
    words_lex, ambiguous = lex["words"], lex.get("ambiguous", {})
    char_readings = {
        ch: sorted({r["zhuyin"] for r in rs})
        for ch, rs in json.loads(CHARS.read_text(encoding="utf-8"))["chars"].items()
    }

    ov_path = Path.home() / "mandarin-work" / a.volume / "word-zhuyin-overrides.json"
    overrides = json.loads(ov_path.read_text(encoding="utf-8")) if ov_path.exists() else {}
    rows = {"覆寫檔": [], "詞庫整詞": [], "單字取生字讀音": [], "逐字組合": [], "待裁定": []}
    for no in parse_lessons(a.lessons):
        path = APP / "public/data" / a.volume / f"lesson{no:02d}.json"
        if not path.exists():
            continue
        lesson = json.loads(path.read_text(encoding="utf-8"))
        lesson_chars = {c["char"]: c["zhuyin"] for c in lesson.get("characters", []) if c.get("zhuyin")}
        changed = False
        for w in lesson.get("words", []):
            if w.get("zhuyin"):
                continue
            word = w["word"]
            tag = f"{lesson['lesson_id']} {word}"
            if word in overrides:
                o = overrides[word]
                zy, src = (o, "教師裁定") if isinstance(o, str) else (o["zhuyin"], o["basis"])
                w["zhuyin"], w["zhuyin_source"] = zy, src
                rows["覆寫檔"].append(f"{tag}＝{zy}（{src}）")
                changed = True
                continue
            if word in ambiguous:
                rows["待裁定"].append(f"{tag}：簡編本同詞多讀音 {ambiguous[word]}")
                continue
            if word in words_lex:
                zy, kind, src = words_lex[word], "詞庫整詞", SOURCE
            elif len(word) == 1 and word in lesson_chars:
                zy, kind, src = lesson_chars[word], "單字取生字讀音", f"本課生字讀音（{SOURCE}）"
            else:
                parts, missing = [], []
                for ch in word:
                    if ch in lesson_chars:
                        parts.append(lesson_chars[ch])
                    elif len(char_readings.get(ch, [])) == 1:
                        parts.append(char_readings[ch][0])
                    else:
                        missing.append(f"{ch}{char_readings.get(ch, '無資料')}")
                if missing:
                    rows["待裁定"].append(f"{tag}：多音字不在本課生字 {'、'.join(missing)}")
                    continue
                zy, kind, src = " ".join(parts), "逐字組合", f"簡編本逐字組合，整詞無條目，待 CF 複核（{SOURCE}）"
            w["zhuyin"], w["zhuyin_source"] = zy, src
            rows[kind].append(f"{tag}＝{zy}")
            changed = True
        if changed and not a.dry_run:
            path.write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    report = [f"# {a.volume} 語詞注音（簡編本離線詞庫）", ""]
    for k, v in rows.items():
        report += [f"## {k}（{len(v)}）", "", *[f"- {x}" for x in v], ""]
    out = Path.home() / "mandarin-work" / a.volume / "reports" / "word-zhuyin-concised.md"
    if not a.dry_run:
        out.write_text("\n".join(report), encoding="utf-8")
    print(f"{a.volume}：" + "、".join(f"{k} {len(v)}" for k, v in rows.items()) + f"；報告 {out}")


if __name__ == "__main__":
    main()
