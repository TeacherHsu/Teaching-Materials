"""冊別設定（volumes.py）：每冊的大補帖資料夾對照。用合成資料夾，不依賴大補帖原文。"""
import shutil
import pytest

import import_lesson
from volumes import SOURCE_KEYS, VOLUMES, get_volume, source_folder


@pytest.mark.parametrize("code", sorted(VOLUMES))
def test_every_volume_declares_every_source(code):
    vol = get_volume(code)
    assert set(SOURCE_KEYS) <= set(vol["layout"]), "每一項來源都要明確填資料夾或 None，不可漏填"
    assert vol["code"][3] == {"上": "A", "下": "B"}[vol["term"]]
    assert vol["code"][5] == str(vol["grade"])


def test_kangxuan_volume_layout_and_profile(tmp_path):
    import source_profiles
    vol = get_volume("115BG4K")
    assert (vol["publisher"], vol["grade"], vol["term"], vol["lessons"], vol["format"]) == ("康軒", 4, "下", 12, "kangxuan")
    src = _make_flat_src(tmp_path, vol["layout"])
    import_lesson.validate_src(src, vol)
    assert source_folder(src, vol["layout"], "listening") is None  # 16 聆聽故事不是聽聽看來源
    assert source_folder(src, vol["layout"], "theme").name.startswith("11.")
    assert source_profiles.get_profile("康軒")["words_primary_source"] == "vocab_explanations"


def test_unknown_volume_fails_loudly():
    with pytest.raises(SystemExit):
        get_volume("115BG9H")


def _make_flat_src(tmp_path, layout):
    src = tmp_path / "src"
    for key in SOURCE_KEYS:
        parts = layout[key]
        if parts:
            src.joinpath(*parts).mkdir(parents=True, exist_ok=True)
    return src


@pytest.mark.parametrize("code", ["115BG1H", "115BG2H"])
def test_lower_volumes_have_no_outer_folder_and_absent_sources(tmp_path, code):
    vol = get_volume(code)
    src = _make_flat_src(tmp_path, vol["layout"])
    import_lesson.validate_src(src, vol)  # 不需要「1.備課資料」
    assert source_folder(src, vol["layout"], "vocab_explanations").parent.name.startswith("04")
    for key in ("word_meanings", "sentence_patterns", "rhetoric"):
        assert source_folder(src, vol["layout"], key) is None


def test_absent_source_returns_not_in_volume(tmp_path):
    import extractors.rhetoric as ex_rhetoric
    import extractors.word_meanings as ex_word_meanings
    vol = get_volume("115BG1H")
    src = _make_flat_src(tmp_path, vol["layout"])
    assert ex_rhetoric.extract(src, 1, layout=vol["layout"]) ["status"] == "not_in_volume"
    out = ex_word_meanings.extract(src, 1, layout=vol["layout"])
    assert out["status"] == "not_in_volume" and out["records"] == []


def test_lower_volume_empty_src_fails_loudly(tmp_path, capsys):
    bad = tmp_path / "bad"
    bad.mkdir()
    with pytest.raises(SystemExit) as exc:
        import_lesson.run_extractors(bad, 1, tmp_path / "work", "", get_volume("115BG2H"))
    assert exc.value.code != 0
    assert "02各冊生字" in capsys.readouterr().err


def test_g3_layout_unchanged_default(tmp_path):
    """沒給冊別時仍是三上行為（既有指令不受影響）。"""
    (tmp_path / "1.備課資料" / "07生字延伸成語" / "PDF").mkdir(parents=True)
    assert source_folder(tmp_path, None, "idioms").name == "PDF"


@pytest.mark.skipif(shutil.which("textutil") is None, reason="需要 macOS 的 textutil（匯入流程只在家中 Mac 執行）")
def test_characters_doc_source_reports_missing_not_crash(tmp_path):
    import extractors.characters as ex_characters
    vol = get_volume("115BG1H")
    src = _make_flat_src(tmp_path, vol["layout"])
    (src / "02各冊生字" / vol["characters_file"]).write_bytes(b"")
    out = ex_characters.extract(src, 1, grade=1, term="下", layout=vol["layout"], filename=vol["characters_file"])
    assert out["status"] == "missing"  # 空檔讀不出表格：回 missing，不崩潰
