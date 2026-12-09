#!/usr/bin/env python3
"""把匯入器產出的課次登記到 public/data/course-index.json（依 volumes.py 的冊別設定）。

- 掃 public/data/<冊別>/lessonNN.json，整冊重寫該冊的 volume 項目，人工維護的 reviews 保留。
- 同年級上下冊並存時，上學期在前；年級標題寫「翰林一上、翰林一下」（CF 2026-12-09）。

用法：python3 tools/dabutie/register_course_index.py --volume 115BG1H
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from volumes import get_volume  # noqa: E402

APP = HERE.parents[1]
INDEX = APP / "public" / "data" / "course-index.json"
GRADE_CN = {1: "一", 2: "二", 3: "三", 4: "四", 5: "五", 6: "六"}
TERM_ORDER = {"上": 0, "下": 1}


def volume_label(publisher: str, grade: int, term: str) -> str:
    return f"{publisher}{GRADE_CN.get(int(grade), grade)}{term}"


def register(code: str, index_path: Path = INDEX) -> dict:
    vol = get_volume(code)
    lessons = []
    for path in sorted((index_path.parent / code).glob("lesson[0-9][0-9].json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        lessons.append({"lesson_id": data["lesson_id"], "lesson_no": data["lesson_no"],
                        "title": data["title"], "data": f"data/{code}/{path.name}"})
    if not lessons:
        raise SystemExit(f"[登記失敗] public/data/{code}/ 沒有課次 JSON")
    index = json.loads(index_path.read_text(encoding="utf-8"))
    grades = index.setdefault("grades", [])
    grade = next((g for g in grades if int(g["grade"]) == vol["grade"]), None)
    if grade is None:
        grade = {"grade": vol["grade"], "label": vol["label"], "volumes": []}
        grades.append(grade)
    entry = {
        "code": code, "publisher": vol["publisher"], "term": vol["term"],
        "label": f"115 學年{vol['term']}學期",
        "units": [{"no": 1, "title": f"{GRADE_CN[vol['grade']]}{vol['term']}國語課程", "lessons": lessons}],
    }
    existing = next((v for v in grade["volumes"] if v["code"] == code), None)
    if existing is None:
        grade["volumes"].append(entry)
    else:
        reviews = existing.get("reviews")
        existing.clear()
        existing.update(entry)
        if reviews is not None:
            existing["reviews"] = reviews
    grade["volumes"].sort(key=lambda v: TERM_ORDER.get(v.get("term"), 9))
    grade["label"] = "、".join(volume_label(v["publisher"], vol["grade"], v["term"]) for v in grade["volumes"])
    grades.sort(key=lambda g: int(g["grade"]))
    index_path.write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return grade


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--volume", required=True)
    args = ap.parse_args()
    grade = register(args.volume)
    print(f"已登記 {args.volume}：年級標題「{grade['label']}」，"
          f"冊別 {[v['code'] for v in grade['volumes']]}")


if __name__ == "__main__":
    main()
