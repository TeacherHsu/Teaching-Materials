"""待補圖標記：缺圖留位置，圖檔補上後接回（自造假資料）。"""
import copy
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from mark_pending_images import mark  # noqa: E402

LESSON = {
    "volume": {"code": "X"}, "lesson_no": 1,
    "words": [{"word": "甲", "image": None}, {"word": "乙", "image": "/assets/x.webp"}],
    "idioms": [{"idiom": "甲乙丙丁", "image": "idioms/甲乙丙丁.webp"}],
    "phrase_builders": [{"rounds": [{"image": {"src": "/assets/phrases/X01-a.webp", "alt": "描述"}}]}],
}


def test_missing_then_restored(tmp_path):
    lesson = copy.deepcopy(LESSON)
    assert mark(lesson, tmp_path) == {"語詞": ["甲"], "成語": ["甲乙丙丁"], "短語": ["X01-a"]}
    img = lesson["phrase_builders"][0]["rounds"][0]["image"]
    assert lesson["idioms"][0]["image"] is None and img["src"] is None and img["alt"] == "描述"
    once = copy.deepcopy(lesson)
    mark(lesson, tmp_path)
    assert lesson == once  # 重跑結果相同
    for p in ("assets/X/lesson01/idioms/甲乙丙丁.webp", "assets/phrases/X01-a.webp"):
        (tmp_path / p).parent.mkdir(parents=True, exist_ok=True)
        (tmp_path / p).write_bytes(b"x")
    assert mark(lesson, tmp_path)["成語"] == []
    assert lesson["idioms"][0]["image"] == "idioms/甲乙丙丁.webp" and "image_pending" not in lesson["idioms"][0]
    assert img["src"] == "/assets/phrases/X01-a.webp" and "slot" not in img


def test_keeps_idiom_image_reused_from_another_volume(tmp_path):
    lesson = copy.deepcopy(LESSON)
    ref = "/assets/Y/lesson02/idioms/甲乙丙丁.webp"
    lesson["idioms"][0]["image"] = ref
    (tmp_path / ref[1:]).parent.mkdir(parents=True)
    (tmp_path / ref[1:]).write_bytes(b"x")
    assert mark(lesson, tmp_path)["成語"] == []
    assert lesson["idioms"][0]["image"] == ref
