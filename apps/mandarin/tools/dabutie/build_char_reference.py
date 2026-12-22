#!/usr/bin/env python3
"""產生冊別的生字參考檔（注音、部首、筆畫），給 import_lesson.py 當 pedia 用。

來源：教育部《國語辭典簡編本》官方開放資料（~/mandarin-work/moe-dict/raw-*/x/*.xlsx），
CC BY-ND 3.0 TW，只轉存欄位不改內容。不使用 moedict.tw，不憑記憶。

多音字：用本課「形音輕鬆學」的語詞在簡編本查到的讀音決定；查不到或語詞就是單字
（例：「著」「呀」），不猜，注音留空並列入待 CF 裁定清單。CF 的裁定寫在
<work>/char-reference-overrides.json：{"字": "˙ㄓㄜ"}，優先於辭典；
有出處但尚待確認的比對寫成 {"字": {"zhuyin": "˙ㄓㄜ", "basis": "依據說明"}}。

用法：
  python3 tools/dabutie/build_char_reference.py --volume 115BG1H --lessons 1
輸出：volumes.py 該冊 "pedia" 指定的路徑（私有工作區，不進 repo）。
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from extractors import characters as ex_characters  # noqa: E402
from extractors import kangxuan as ex_kangxuan  # noqa: E402
from extractors import vocab_explanations as ex_vocab  # noqa: E402
from volumes import characters_override, get_volume, is_kangxuan, pedia_path, source_folder  # noqa: E402

MOE_DIR = Path.home() / "mandarin-work" / "moe-dict"
LEXICON = MOE_DIR / "concised_lexicon_2014_20260929.json"
CHAR_CACHE = MOE_DIR / "concised_chars_2014_20260929.json"
SOURCE_NOTE = ("中華民國教育部（Ministry of Education, R.O.C.）。《國語辭典簡編本》"
               "（版本編號：2014_20260929）網址：http://dict.concised.moe.edu.tw/ "
               "採「創用CC－姓名標示－禁止改作 臺灣3.0版」授權。")


def load_char_index() -> dict[str, list[dict]]:
    """單字條目：字 → 各讀音（多音排序、注音、部首、總筆畫、部首外筆畫）。第一次從 xlsx 建快取。"""
    if CHAR_CACHE.exists():
        return json.loads(CHAR_CACHE.read_text(encoding="utf-8"))["chars"]
    import openpyxl
    xlsx = next(MOE_DIR.glob("raw-*/x/dict_concised_*.xlsx"))
    ws = openpyxl.load_workbook(xlsx, read_only=True).active
    rows = ws.iter_rows(values_only=True)
    header = list(next(rows))
    col = {name: header.index(name) for name in ("字詞名", "部首字", "總筆畫數", "部首外筆畫數", "多音排序", "注音一式")}
    chars: dict[str, list[dict]] = {}
    for r in rows:
        name = (r[col["字詞名"]] or "").strip()
        if len(name) != 1:
            continue
        chars.setdefault(name, []).append({
            "order": int(r[col["多音排序"]] or 0),
            "zhuyin": (r[col["注音一式"]] or "").replace("　", " ").strip(),
            "radical": (r[col["部首字"]] or "").strip(),
            "stroke_count": r[col["總筆畫數"]],
            "radical_stroke_count": r[col["部首外筆畫數"]],
        })
    CHAR_CACHE.write_text(json.dumps({"_來源": SOURCE_NOTE, "source_file": xlsx.name, "chars": chars},
                                     ensure_ascii=False), encoding="utf-8")
    return chars


def reading_from_words(ch: str, words: list[str], lexicon: dict[str, str]) -> set[str]:
    """本課語詞（兩字以上）在簡編本的讀音中，ch 所在位置的音節。"""
    found = set()
    for w in words:
        if len(w) < 2 or ch not in w or w not in lexicon:
            continue
        syllables = lexicon[w].split()
        if len(syllables) == len(w):
            found.add(syllables[w.index(ch)])
    return found


def lesson_title(src: Path, layout: dict, lesson_no: int) -> str:
    folder = source_folder(src, layout, "reading_questions")
    for p in sorted(folder.iterdir()) if folder else []:
        if f"L{lesson_no:02d}" in p.name and "-" in p.stem:
            return p.stem.split("-", 1)[1]
    return ""


def build(volume: dict, src: Path, work: Path, lessons: list[int]) -> tuple[dict, list[str]]:
    char_index = load_char_index()
    lexicon = json.loads(LEXICON.read_text(encoding="utf-8"))["words"]
    overrides_path = work / "char-reference-overrides.json"
    overrides = json.loads(overrides_path.read_text(encoding="utf-8")) if overrides_path.exists() else {}
    out_path = pedia_path(volume)
    ref = json.loads(out_path.read_text(encoding="utf-8")) if out_path.exists() else {"lessons": {}, "characters": {}}
    ref["_來源"] = SOURCE_NOTE
    todos: list[str] = []
    kangxuan = is_kangxuan(volume)
    titles = ex_kangxuan.lesson_titles(src, volume["layout"]) if kangxuan else {}
    for n in lessons:
        if kangxuan:  # 康軒：xlsx 為正本、01 生字表交叉核對；語詞取 05 兩份詞語解釋
            raw = ex_kangxuan.extract_characters(
                src, n, grade=volume["grade"], term_no=1 if volume["term"] == "上" else 2, layout=volume["layout"],
                workbook=Path(volume["characters_xlsx"]).expanduser() if volume.get("characters_xlsx") else None)
            todos.extend(raw.get("todos", []))
        else:
            raw = ex_characters.extract(src, n, grade=volume["grade"], term=volume["term"],
                                        layout=volume["layout"], filename=volume["characters_file"],
                                        override=characters_override(volume), lesson_id=f"{volume['code']}{n:02d}")
        if raw.get("status") != "ready":
            todos.append(f"第{n}課：生字表抽不到或與核對來源不一致（{raw.get('source')}）")
            continue
        if kangxuan:
            vocab = ex_kangxuan.extract_vocab(src, n, volume["layout"], None)
        else:
            vocab = ex_vocab.extract(work, n)
        words = [w["word"] for w in vocab.get("words", [])]
        lesson_id = f"{volume['code']}{n:02d}"
        ref["lessons"][lesson_id] = {"title": titles.get(n, "") if kangxuan else raw.get("title") or lesson_title(src, volume["layout"], n),
                                     "習寫字": raw["basic_chars"], "認讀字": raw["extended_chars"]}
        for ch in raw["basic_chars"] + raw["extended_chars"]:
            entries = char_index.get(ch)
            if not entries:
                todos.append(f"第{n}課「{ch}」：簡編本沒有單字條目")
                continue
            base = entries[0]
            info = {"radical": base["radical"], "radical_stroke_count": base["radical_stroke_count"],
                    "stroke_count": base["stroke_count"]}
            readings = sorted({e["zhuyin"] for e in entries})
            if ch in overrides:
                ov = overrides[ch]
                # 字串＝教師裁定；物件 {"zhuyin", "basis"}＝有出處的比對結果（例：官方語詞解釋對簡編本義項），待教師確認
                info["zhuyin"], info["zhuyin_basis"] = (ov, "教師裁定") if isinstance(ov, str) else (ov["zhuyin"], ov["basis"])
            elif len(readings) == 1:
                info["zhuyin"], info["zhuyin_basis"] = readings[0], "簡編本單一讀音"
            else:
                picked = reading_from_words(ch, words, lexicon) & set(readings)
                if len(picked) == 1:
                    info["zhuyin"] = picked.pop()
                    info["zhuyin_basis"] = "簡編本多音字，依本課語詞讀音"
                else:
                    info["zhuyin"] = None
                    info["zhuyin_basis"] = "待教師裁定"
                    todos.append(f"第{n}課「{ch}」多音字待裁定：簡編本讀音 {'／'.join(readings)}；"
                                 f"本課語詞 {[w for w in words if ch in w] or '無'}")
            ref["characters"][ch] = info
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(ref, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return ref, todos


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--volume", required=True)
    ap.add_argument("--lessons", required=True, help="例：1 或 1-12")
    ap.add_argument("--src", help="大補帖根目錄（預設 ~/mandarin-work/<冊別>/raw/大補帖）")
    ap.add_argument("--work", help="工作目錄（預設 ~/mandarin-work/<冊別>）")
    args = ap.parse_args()
    volume = get_volume(args.volume)
    src = Path(args.src).expanduser() if args.src else Path.home() / "mandarin-work" / volume["code"] / "raw" / "大補帖"
    work = Path(args.work).expanduser() if args.work else Path.home() / "mandarin-work" / volume["code"]
    a, _, b = args.lessons.partition("-")
    lessons = list(range(int(a), int(b or a) + 1))
    ref, todos = build(volume, src, work, lessons)
    print(f"已寫入 {pedia_path(volume)}：{len(ref['characters'])} 字")
    for t in todos:
        print(f"- {t}")


if __name__ == "__main__":
    main()
