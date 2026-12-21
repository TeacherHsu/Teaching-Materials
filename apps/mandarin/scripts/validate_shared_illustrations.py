#!/usr/bin/env python3
"""Validate the shared illustration indexes and their canonical files."""

import hashlib
import json
import re
from pathlib import Path

from PIL import Image


PUBLIC = Path(__file__).resolve().parents[1] / "public"
INDEX_ROOT = PUBLIC / "illustration-index"
KINDS = ("vocabulary", "idioms", "story")


def validate_index(index_path):
    index = json.loads(index_path.read_text(encoding="utf-8"))
    volume = index_path.stem
    if not re.fullmatch(r"\d{3}[AB]G[1-6][HK]", volume):
        raise ValueError(f"Invalid volume: {volume}")
    if (index["schema_version"], index["volume"], index["image_format"],
            index["width"], index["height"]) != (1, volume, "WebP", 960, 960):
        raise ValueError(f"{index_path}: invalid index header")
    lessons = set()
    paths = set()
    for lesson in index["lessons"]:
        lesson_id = lesson["lesson"]
        if not re.fullmatch(r"lesson\d{2}", lesson_id) or lesson_id in lessons:
            raise ValueError(f"{volume}: invalid or repeated lesson {lesson_id}")
        lessons.add(lesson_id)
        for kind in KINDS:
            prefix = f"assets/{volume}/{lesson_id}/{kind}/"
            for label, entry in lesson[kind].items():
                rel = entry["image"]
                filename = rel.removeprefix(prefix)
                if kind == "vocabulary":
                    name_ok = re.fullmatch(rf"l{lesson_id[-2:]}-\d{{2,}}\.webp", filename)
                elif kind == "idioms":
                    name_ok = filename == f"{label}.webp"
                else:
                    name_ok = re.fullmatch(r"scene-\d{2,}\.webp", filename) and entry.get("description")
                if (not label.strip() or not rel.startswith(prefix) or "/" in filename
                        or "\\" in filename or not name_ok or rel in paths):
                    raise ValueError(f"{volume}: invalid or repeated mapping {label}: {rel}")
                paths.add(rel)
                path = PUBLIC / rel
                if path.stat().st_size > 300 * 1024:
                    raise ValueError(f"{rel}: exceeds 300 KiB")
                if hashlib.sha256(path.read_bytes()).hexdigest() != entry["sha256"]:
                    raise ValueError(f"{rel}: SHA-256 mismatch")
                with Image.open(path) as image:
                    image.load()
                    if image.format != "WEBP" or image.size != (960, 960) or image.n_frames != 1:
                        raise ValueError(f"{rel}: expected one 960×960 WebP image")
                    if set(image.info) & {"exif", "xmp", "comment"}:
                        raise ValueError(f"{rel}: unexpected metadata")
    print(f"PASS {volume}: {len(paths)} shared images in {len(lessons)} lessons")
    return len(paths)


if __name__ == "__main__":
    indexes = sorted(INDEX_ROOT.glob("*.json"))
    if not indexes:
        raise SystemExit("No shared illustration indexes found")
    total = sum(validate_index(index) for index in indexes)
    print(f"PASS: {total} indexed shared images")
