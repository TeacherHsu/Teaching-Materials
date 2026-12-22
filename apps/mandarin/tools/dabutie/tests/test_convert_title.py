"""轉檔後的課名核對：標點、空白差異放行，別課內容要擋下並刪檔。"""
import sys
import zipfile
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from convert_doc import verify_title  # noqa: E402


def _docx(path, text):
    with zipfile.ZipFile(path, "w") as z:
        z.writestr("word/document.xml", f"<w:t>{text}</w:t>")
    return path


@pytest.mark.parametrize("name,inner,official", [
    ("X-甲．乙．丙.doc", "五 甲•乙•丙", ""),
    ("X- 甲乙丙.doc", "八 甲乙丙", ""),
    ("X-甲乙錯.doc", "一 甲乙丙", "甲乙丙"),
])
def test_same_lesson_passes(tmp_path, name, inner, official):
    out = _docx(tmp_path / "o.docx", inner)
    verify_title(Path(name), out, official)
    assert out.exists()


def test_other_lesson_rejected_and_removed(tmp_path):
    out = _docx(tmp_path / "o.docx", "九 丁戊己")
    with pytest.raises(RuntimeError):
        verify_title(Path("X-甲乙丙.doc"), out, "甲乙丙")
    assert not out.exists()
