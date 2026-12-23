#!/usr/bin/env python3
"""把 public/illustration-index/<冊別>.json 登記的共用插圖連到課次 JSON，不重畫、不搬檔。

tools/dabutie/reused_illustrations.json 另記「別冊已有同詞同義的圖」，直接指到那張圖，不複製。
語詞：寫 words[].image；成語：寫 idioms[].image 與 image_layout／image_origin。
圖檔不存在、雜湊不符，或登記的詞不在課次裡，一律報錯並且不寫檔。

用法：python3 tools/dabutie/link_shared_illustrations.py --volume 115BG3H [--check]
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from pathlib import Path

APP = Path(__file__).resolve().parents[2]
REUSED = Path(__file__).with_name("reused_illustrations.json")


def link(volume: str, public: Path, write: bool, reused: dict | None = None) -> tuple[int, list[str]]:
    index = json.loads((public / "illustration-index" / f"{volume}.json").read_text(encoding="utf-8"))
    own = {entry["lesson"]: entry for entry in index["lessons"]}
    other = (reused or {}).get(volume, {})
    errors: list[str] = []
    outputs: list[tuple[Path, dict]] = []
    linked = 0
    for lesson_id in sorted(own.keys() | other.keys()):
        entry = own.get(lesson_id, {})
        path = public / "data" / volume / f"{lesson_id}.json"
        lesson = json.loads(path.read_text(encoding="utf-8"))
        base = f"assets/{volume}/{lesson_id}/"
        for group, items, key in (("vocabulary", lesson["words"], "word"), ("idioms", lesson["idioms"], "idiom")):
            by_name = {it[key]: it for it in items}
            for name, img in entry.get(group, {}).items():
                file = public / img["image"]
                if name not in by_name:
                    errors.append(f"{lesson_id} {group}「{name}」不在課次裡")
                elif not file.exists() or hashlib.sha256(file.read_bytes()).hexdigest() != img["sha256"]:
                    errors.append(f"{lesson_id} {group}「{name}」圖檔不存在或雜湊不符")
                else:
                    item = by_name[name]
                    item["image"] = img["image"].removeprefix(base) if group == "idioms" else "/" + img["image"]
                    if group == "idioms":
                        item["image_layout"] = "square-contain"
                        item["image_origin"] = "shared-illustration-index"
                    linked += 1
            for name, image in other.get(lesson_id, {}).get(group, {}).items():
                if name not in by_name:
                    errors.append(f"{lesson_id} {group}「{name}」（沿用）不在課次裡")
                elif name in entry.get(group, {}):
                    errors.append(f"{lesson_id} {group}「{name}」本課已有圖，請從 reused_illustrations.json 移除")
                elif not (public / image).exists():
                    errors.append(f"{lesson_id} {group}「{name}」沿用的圖檔不存在：{image}")
                else:
                    by_name[name]["image"] = "/" + image
                    if group == "idioms":
                        by_name[name]["image_layout"] = "square-contain"
                        by_name[name]["image_origin"] = "reused-illustration"
                    linked += 1
        outputs.append((path, lesson))
    if write and not errors:
        for path, lesson in outputs:
            path.write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return linked, errors


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--volume", required=True)
    ap.add_argument("--check", action="store_true", help="只檢查，不寫檔")
    args = ap.parse_args()
    reused = json.loads(REUSED.read_text(encoding="utf-8"))
    linked, errors = link(args.volume, APP / "public", not args.check, reused)
    for e in errors:
        print(f"- {e}", file=sys.stderr)
    print(f"{'可連結' if args.check else '已連結'} {linked} 張，問題 {len(errors)} 筆")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
