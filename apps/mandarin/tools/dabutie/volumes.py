"""冊別設定：每一冊的基本資料，以及大補帖各項來源放在哪個資料夾。

不同年級的大補帖資料夾編號不一樣（例：形音輕鬆學在三上是 05、一下二下是 04），
一下二下也沒有字義分析、句型總表、修辭總表。所以來源位置一律從這裡查，
抽取器不自己寫死資料夾名稱。

layout 的值：
- tuple：相對於 root 的資料夾路徑（逐層以 NFC 比對，見 common.resolve_path）。
- None：這一冊的大補帖本來就沒有這項來源。抽取器回傳 status "not_in_volume"
  與空資料，不當成缺檔錯誤。

新增冊別：在 VOLUMES 加一筆，layout 依實際資料夾逐項核對後填寫，不確定就填 None，
不要猜。
"""
from __future__ import annotations

from pathlib import Path
from typing import Optional

from common import resolve_path

SOURCE_KEYS = (
    "characters",          # 各冊生字（每課習寫字、認讀字）
    "vocab_explanations",  # 形音輕鬆學 WORD（.doc → convert_doc.py 轉 .docx）
    "word_meanings",       # 字義分析
    "idioms",              # 生字延伸成語
    "phrases_sentences",   # 各課短語句型練習
    "sentence_patterns",   # 教冊句型總表
    "rhetoric",            # 修辭總表
    "summary",             # 主旨、課文大意、段落大意
    "structure_map",       # 課文結構表
    "reading_questions",   # 閱讀理解提問
    "listening",           # 聆聽練習
    "lookalikes_polyphones",  # 字音字形（康軒 06；翰林在 05 形音輕鬆學裡，故填 None）
    "theme",               # 課文導讀含主旨、單元名稱（康軒 11；翰林填 None）
    "lesson_text",         # 課文 Word 檔（康軒 03）：只用檔名取課名，檔內容不讀進公開資料
)

# 三上（115AG3H）：大補帖解壓後外層多一層「1.備課資料」。
LAYOUT_G3_UPPER = {
    "root": ("1.備課資料",),
    "characters": ("02各冊生字",),
    "vocab_explanations": ("05形音輕鬆學(含語詞解釋)", "WORD"),
    "word_meanings": ("06字義分析", "WORD"),
    "idioms": ("07生字延伸成語", "PDF"),
    "phrases_sentences": ("08各課短語句型練習", "PDF"),
    "sentence_patterns": ("09教冊句型總表",),
    "rhetoric": ("11修辭總表",),
    "summary": ("12主旨、課文大意、段落大意",),
    "structure_map": ("13課文結構表", "PDF"),
    "reading_questions": ("15閱讀理解提問",),
    "listening": ("16聆聽練習",),
    "lookalikes_polyphones": None,
    "theme": None,
    "lesson_text": None,
}

# 一下、二下（低年級版大補帖）：01～15 直接放在大補帖根目錄。
# 2026-12-09 依 ~/mandarin-work/115BG1H、115BG2H 實際資料夾逐項核對。
_LAYOUT_LOW_COMMON = {
    "root": (),
    "characters": ("02各冊生字",),
    "vocab_explanations": ("04形音輕鬆學(含語詞解釋)", "WORD"),
    "word_meanings": None,
    "idioms": ("05生字延伸成語", "WORD"),  # PDF 雙欄會把兩條成語交錯，讀 WORD 版
    "phrases_sentences": ("06各課短語句型練習",),  # 只有 .doc，沒有 PDF 子資料夾
    "sentence_patterns": None,
    "rhetoric": None,
    "summary": ("07主旨、課文大意、段落大意",),
    "reading_questions": ("10閱讀理解提問",),
    "lookalikes_polyphones": None,
    "theme": None,
    "lesson_text": None,
}
LAYOUT_G1_LOWER = {
    **_LAYOUT_LOW_COMMON,
    "structure_map": ("08課文結構表", "PDF"),
    "listening": ("11聆聽文字檔",),  # 依統整活動分檔，不是每課一檔
}
LAYOUT_G2_LOWER = {
    **_LAYOUT_LOW_COMMON,
    "structure_map": ("08課文結構表", "PDF檔"),
    "listening": ("11聆聽練習",),  # 依統整活動／課次分檔
}

# 康軒四下（115BG4K）：每項來源幾乎都是「全冊一份 .doc」，檔內依「第N課」分課。
# 2026-12-10 依 ~/mandarin-work/115BG4K/raw/大補帖 實際資料夾逐項核對。
# 注意 11 資料夾名「11.國語4課文導讀(含主旨)」少「下」字，是來源原樣。
LAYOUT_KANGXUAN_LOWER = {
    "root": (),
    "characters": ("01.國語4下生字表",),
    "vocab_explanations": ("05.國語4下詞語解釋及例句",),  # 01 生字詞語＋02 課文詞語兩份
    "word_meanings": ("09.國語4下生字解釋",),
    "idioms": ("04.國語4下生字延伸成語",),
    "phrases_sentences": ("07.國語4下語句練習",),
    "sentence_patterns": ("08.國語4下句型總表",),
    "rhetoric": ("10.國語4下修辭分析",),
    "summary": ("14.國語4下課文大意、段落大意",),
    "structure_map": ("12.國語4下課文結構表",),
    "reading_questions": ("15.國語4下閱讀理解",),
    "listening": None,  # 16 是聆聽故事，非可公開的聽聽看來源
    "lookalikes_polyphones": ("06.國語4下字音字形",),
    "theme": ("11.國語4課文導讀(含主旨)",),
    "lesson_text": ("03.國語4下課文word檔",),
}

# 三下（115BG3H）、六下（115BG6H）：外層同三上有「1.備課資料」，但子資料夾命名不同。
# 2026-12-22 依 ~/mandarin-work/<冊別>/raw/大補帖-114 實際資料夾逐項核對。
LAYOUT_G3_LOWER = {
    **LAYOUT_G3_UPPER,
    "word_meanings": ("06字義分析",),
    "structure_map": ("13課文結構表", "PDF檔"),
}
LAYOUT_G6_LOWER = {
    **LAYOUT_G3_UPPER,
    "word_meanings": ("06字義分析",),
    "phrases_sentences": ("08各課短語句型練習",),  # 只有 .doc，沒有 PDF 子資料夾
    "sentence_patterns": ("09句型總表",),
    "listening": None,  # 六下大補帖沒有聆聽練習
}

VOLUMES: dict[str, dict] = {
    "115AG3H": {
        "publisher": "翰林", "grade": 3, "term": "上", "label": "翰林三上",
        "lessons": 12, "layout": LAYOUT_G3_UPPER,
        "characters_file": "115上翰林版生字.docx",
        "pedia": "115AG3H-pedia.json",  # sped-os reference（教育百科）
    },
    # 115 學年下學期沿用 114 下學期教材（CF 2026-12-09 確認內容完全一致），
    # 大補帖檔名帶 114 字樣屬正常。
    "115BG1H": {
        "publisher": "翰林", "grade": 1, "term": "下", "label": "翰林一下",
        "lessons": 12, "layout": LAYOUT_G1_LOWER,
        "characters_file": "114上下翰林版生字.doc",
        "pedia": "~/mandarin-work/115BG1H/char-reference.json",  # build_char_reference.py 產生
    },
    "115BG2H": {
        "publisher": "翰林", "grade": 2, "term": "下", "label": "翰林二下",
        "lessons": 12, "layout": LAYOUT_G2_LOWER,
        "characters_file": "114上下翰林版生字.doc",
        "pedia": "~/mandarin-work/115BG2H/char-reference.json",  # build_char_reference.py 產生
    },
    "115BG3H": {
        "publisher": "翰林", "grade": 3, "term": "下", "label": "翰林三下",
        "lessons": 12, "layout": LAYOUT_G3_LOWER,
        "characters_file": "114上下翰林版生字.doc",
        "characters_textbook": "~/mandarin-work/115BG3H/characters-115.json",  # 115 課本生字，優先於 114 大補帖
        "pedia": "~/mandarin-work/115BG3H/char-reference.json",  # build_char_reference.py 產生
    },
    "115BG6H": {
        "publisher": "翰林", "grade": 6, "term": "下", "label": "翰林六下",
        "lessons": 9, "layout": LAYOUT_G6_LOWER,
        "characters_file": "114上下翰林版生字.doc",
        "characters_textbook": "~/mandarin-work/115BG6H/characters-115.json",  # 115 課本生字，優先於 114 大補帖
        "pedia": "~/mandarin-work/115BG6H/char-reference.json",  # build_char_reference.py 產生
    },
    "115BG4K": {
        "publisher": "康軒", "grade": 4, "term": "下", "label": "康軒四下",
        "lessons": 12, "layout": LAYOUT_KANGXUAN_LOWER, "format": "kangxuan",
        "characters_file": "國小國語4下生字表.doc",  # 01 生字表（只做交叉核對）
        "characters_xlsx": "~/mandarin-work/115上114下學期生字表_大腦與語言實驗室_20260723.xlsx",  # 康軒工作表為正本
        "pedia": "~/mandarin-work/115BG4K/char-reference.json",  # build_char_reference.py 產生
    },
}

DEFAULT_VOLUME = "115AG3H"
PEDIA_DIR = Path.home() / "sped-os/30-materials/interactive/lesson-park/reference"


def pedia_path(volume: dict) -> Optional[Path]:
    """生字參考檔（注音／部首／筆畫）。「~」開頭是私有工作區路徑，其餘相對於 sped-os reference。"""
    name = volume.get("pedia")
    if not name:
        return None
    return Path(name).expanduser() if name.startswith("~") else PEDIA_DIR / name


def characters_override(volume: dict) -> Optional[Path]:
    """當年度課本生字正本的路徑；沒有登記課本生字正本的冊別回傳 None。"""
    name = volume.get("characters_textbook")
    return Path(name).expanduser() if name else None


def is_kangxuan(volume: dict) -> bool:
    return volume.get("format") == "kangxuan"


def get_volume(code: str) -> dict:
    if code not in VOLUMES:
        raise SystemExit(f"[冊別錯誤] 未登記的冊別 {code}；已登記：{', '.join(VOLUMES)}（見 tools/dabutie/volumes.py）")
    return {"code": code, **VOLUMES[code]}


def source_root(src: Path, layout: dict) -> Path:
    """大補帖根目錄＋該冊的外層資料夾；找不到就丟 SourceNotFoundError。"""
    return resolve_path(src, *layout["root"]) if layout["root"] else resolve_path(src)


def source_folder(src: Path, layout: Optional[dict], key: str) -> Optional[Path]:
    """回傳該項來源的資料夾；這一冊沒有這項來源時回傳 None；
    應該有卻找不到時丟 SourceNotFoundError（大聲失敗）。"""
    layout = layout or LAYOUT_G3_UPPER
    if key not in SOURCE_KEYS:
        raise KeyError(f"未知的來源項目 {key}")
    parts = layout.get(key)
    if parts is None:
        return None
    return resolve_path(src, *layout["root"], *parts)


def not_in_volume(key: str, **empty) -> dict:
    return {"status": "not_in_volume", "source": f"dabutie:本冊大補帖沒有「{key}」來源", **empty}
