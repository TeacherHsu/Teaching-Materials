#!/usr/bin/env python3
"""成語理解圖：依 idiom_image_prompts.json 用 Codex OAuth（codex-ppt image_gen.py）生圖，
轉成 960×960 WebP（≤300 KiB）放 public/assets/<冊別>/lessonNN/idioms/<成語>.webp，
並在課次 JSON 標 image／image_layout。原始 PNG 留在 ~/mandarin-work/<冊別>/idiom-images/。
已存在的 WebP 不重畫（要重畫先刪檔）。規格：apps/mandarin/AGENTS.md「產圖規格」。
用法：python3 tools/dabutie/gen_idiom_images.py --lesson 115BG1H01 [--jobs 3] [--dry-run]
"""
from __future__ import annotations

import argparse, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
APP = HERE.parents[1]
GEN = Path.home() / ".claude/skills/codex-ppt/scripts/image_gen.py"
STYLE = ("Simple educational illustration explaining the meaning of a Chinese idiom for elementary school students. "
         "Scene: {subject}. Pure white background, soft low-saturation colors, clean flat style with light outlines, "
         "one clear scene centered, the WHOLE scene and every clue fully visible inside a square frame with a comfortable "
         "margin on all sides (nothing cut off at the edges), no background clutter, no text, no letters, no numbers, "
         "no Chinese characters, calm and warm, not scary.")


def jobs(lesson_id: str):
    prompts = json.loads((HERE / "idiom_image_prompts.json").read_text(encoding="utf-8"))[lesson_id]
    vol, no = lesson_id[:7], int(lesson_id[7:])
    for idiom, subject in prompts.items():
        out = APP / "public/assets" / vol / f"lesson{no:02d}" / "idioms" / f"{idiom}.webp"
        png = Path.home() / "mandarin-work" / vol / "idiom-images" / f"L{no:02d}_{idiom}.png"
        yield idiom, subject, png, out


def run(job) -> str:
    idiom, subject, png, out = job
    if not png.exists():
        r = subprocess.run([sys.executable, str(GEN), "generate", "--backend", "codex-oauth", "--size", "1024x1024",
                            "--quality", "low", "--prompt", STYLE.format(subject=subject), "--out", str(png)],
                           capture_output=True, text=True)
        if r.returncode or not png.exists():
            return f"FAIL {idiom}: {r.stderr.strip()[-300:]}"
    out.parent.mkdir(parents=True, exist_ok=True)
    for q in (82, 74, 66, 58, 50):
        r = subprocess.run(["cwebp", "-quiet", "-q", str(q), "-resize", "960", "960", str(png), "-o", str(out)],
                           capture_output=True, text=True)
        if r.returncode:
            return f"FAIL webp {idiom}"
        if out.stat().st_size <= 300 * 1024:
            return f"OK {idiom} ({out.stat().st_size // 1024} KiB, q{q})"
    out.unlink()
    return f"FAIL 超過 300 KiB {idiom}"


def mark_lesson(lesson_id: str) -> int:
    vol, no = lesson_id[:7], int(lesson_id[7:])
    path = APP / "public/data" / vol / f"lesson{no:02d}.json"
    lesson = json.loads(path.read_text(encoding="utf-8"))
    n = 0
    for it in lesson.get("idioms", []):
        asset = APP / "public/assets" / vol / f"lesson{no:02d}" / "idioms" / f"{it['idiom']}.webp"
        if asset.exists():
            it.update({"image": f"idioms/{it['idiom']}.webp", "image_origin": "generated:codex-oauth-idiom-meaning",
                       "image_layout": "square-contain", "image_layout_origin": "workflow:960x960-contain"})
            n += 1
    path.write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return n


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--lesson", required=True, action="append")
    ap.add_argument("--jobs", type=int, default=3)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--mark-only", action="store_true", help="只把已存在的圖寫進課次 JSON")
    a = ap.parse_args()
    todo = [j for lid in a.lesson for j in jobs(lid) if not j[3].exists()]
    if not a.mark_only:
        print(f"{len(todo)} 張要畫", flush=True)
        if a.dry_run:
            for j in todo: print(j[0], "|", j[1])
            sys.exit(0)
        with ThreadPoolExecutor(a.jobs) as ex:
            for line in ex.map(run, todo):
                print(line, flush=True)
    for lid in a.lesson:
        print(f"{lid}：{mark_lesson(lid)} 個成語已標圖")
