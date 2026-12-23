"""共用插圖連結：全部對得上才寫檔；雜湊不符或詞不在課次裡要報錯。"""
import hashlib
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from link_shared_illustrations import link  # noqa: E402


def _public(tmp_path, sha=None, name="甲"):
    img = tmp_path / "assets/V/lesson01/vocabulary/a.webp"
    img.parent.mkdir(parents=True)
    img.write_bytes(b"x")
    idm = tmp_path / "assets/V/lesson01/idioms/乙.webp"
    idm.parent.mkdir(parents=True)
    idm.write_bytes(b"y")
    h = lambda f: hashlib.sha256(f.read_bytes()).hexdigest()  # noqa: E731
    (tmp_path / "illustration-index").mkdir()
    (tmp_path / "illustration-index/V.json").write_text(json.dumps({"lessons": [{
        "lesson": "lesson01",
        "vocabulary": {name: {"image": "assets/V/lesson01/vocabulary/a.webp", "sha256": sha or h(img)}},
        "idioms": {"乙": {"image": "assets/V/lesson01/idioms/乙.webp", "sha256": h(idm)}}}]}), encoding="utf-8")
    data = tmp_path / "data/V/lesson01.json"
    data.parent.mkdir(parents=True)
    data.write_text(json.dumps({"words": [{"word": "甲", "image": None}], "idioms": [{"idiom": "乙"}]}), encoding="utf-8")
    return data


def test_links_and_uses_site_paths(tmp_path):
    data = _public(tmp_path)
    assert link("V", tmp_path, True) == (2, [])
    d = json.loads(data.read_text(encoding="utf-8"))
    assert d["words"][0]["image"] == "/assets/V/lesson01/vocabulary/a.webp"
    assert d["idioms"][0]["image"] == "idioms/乙.webp"


def test_errors_leave_files_untouched(tmp_path):
    data = _public(tmp_path, sha="0" * 64)
    before = data.read_text(encoding="utf-8")
    assert len(link("V", tmp_path, True)[1]) == 1
    assert data.read_text(encoding="utf-8") == before


def test_unknown_word_is_an_error(tmp_path):
    _public(tmp_path, name="丙")
    assert "不在課次裡" in link("V", tmp_path, True)[1][0]


def test_reuses_image_from_another_volume(tmp_path):
    data = _public(tmp_path)
    lesson = json.loads(data.read_text(encoding="utf-8"))
    lesson["words"].append({"word": "丁", "image": None})
    lesson["idioms"].append({"idiom": "戊"})
    data.write_text(json.dumps(lesson), encoding="utf-8")
    old = "assets/V/lesson01/idioms/乙.webp"
    reused = {"V": {"lesson01": {"vocabulary": {"丁": old}, "idioms": {"戊": old}}}}
    assert link("V", tmp_path, True, reused) == (4, [])
    d = json.loads(data.read_text(encoding="utf-8"))
    assert d["words"][1]["image"] == d["idioms"][1]["image"] == "/" + old
    for bad in ({"丁": "assets/none.webp"}, {"丙": old}, {"甲": old}):
        assert len(link("V", tmp_path, True, {"V": {"lesson01": {"vocabulary": bad}}})[1]) == 1
