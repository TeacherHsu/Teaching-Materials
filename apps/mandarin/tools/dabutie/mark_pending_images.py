#!/usr/bin/env python3
"""文字題先上線、圖片後補：把還沒有圖檔的位置標成「待補圖」；圖檔補上後重跑就會接回。

- 語詞 words[]：沒有 image → image_pending: true（語詞卡保留圖框）
- 成語 idioms[]：圖檔不存在 → image: null、image_pending: true；圖檔在 → 接回 idioms/<成語>.webp；
  /assets/ 開頭的是沿用別冊的圖，照原路徑檢查
- 照樣造短語 rounds[].image：圖檔不存在 → src: null、slot: <檔名>（畫面改顯示圖片描述）；圖檔在 → 接回 src
可重複執行。用法：python3 tools/dabutie/mark_pending_images.py --volume 115BG3H [--list]
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

PUBLIC = Path(__file__).resolve().parents[2] / "public"


def mark(lesson: dict, public: Path) -> dict[str, list[str]]:
    base = public / "assets" / lesson["volume"]["code"] / f"lesson{lesson['lesson_no']:02d}"
    pending: dict[str, list[str]] = {"語詞": [], "成語": [], "短語": []}
    for w in lesson.get("words") or []:
        w.pop("image_pending", None)
        if not w.get("image"):
            w["image_pending"] = True
            pending["語詞"].append(w["word"])
    for it in lesson.get("idioms") or []:
        it.pop("image_pending", None)
        ref = it.get("image") or f"idioms/{it['idiom']}.webp"
        if (public / ref.lstrip("/") if ref.startswith("/") else base / ref).exists():
            it["image"] = ref
            it.setdefault("image_layout", "square-contain")
        else:
            it["image"], it["image_pending"] = None, True
            pending["成語"].append(it["idiom"])
    for spec in lesson.get("phrase_builders") or []:
        for r in spec["rounds"]:
            img = r["image"]
            slot = img.pop("slot", None) or Path(img["src"]).stem
            src = f"/assets/phrases/{slot}.webp"
            if (public / src.lstrip("/")).exists():
                img["src"] = src
            else:
                img["src"], img["slot"] = None, slot
                pending["短語"].append(slot)
    return pending


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--volume", required=True)
    ap.add_argument("--list", action="store_true", help="列出每課待補圖的名稱")
    args = ap.parse_args()
    total = {"語詞": 0, "成語": 0, "短語": 0}
    for path in sorted((PUBLIC / "data" / args.volume).glob("lesson*.json")):
        lesson = json.loads(path.read_text(encoding="utf-8"))
        pending = mark(lesson, PUBLIC)
        path.write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        for k, names in pending.items():
            total[k] += len(names)
            if args.list and names:
                print(f"{path.stem} {k} {len(names)}：{'、'.join(names)}")
    print(f"{args.volume} 待補圖：" + "、".join(f"{k} {n}" for k, n in total.items()))


if __name__ == "__main__":
    main()
