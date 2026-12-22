"""02各冊生字：全冊1檔，row=課次，欄=課次｜習寫字(未分隔字串)｜認讀字。
三上版（.docx）一冊一張表；一下二下版（.doc）同年級上下冊並排在同一張表，
每冊佔 3 欄，表頭第一列標冊名。"""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

from common import lesson_cn, read_doc_tables_via_textutil, read_docx_tables
from volumes import not_in_volume, source_folder

GRADE_CN = {1: "一", 2: "二", 3: "三", 4: "四", 5: "五", 6: "六"}


def _chars(cell: str) -> list[str]:
    return [c for c in cell if not c.isspace()]


def parse_table(table: list[list[str]], lesson_no: int, offset: int = 0) -> dict:
    """table：含表頭列與課次列的表格；offset：並排表時該冊的起始欄（每冊 3 欄）。"""
    target = lesson_cn(lesson_no)
    for row in table[2:]:  # row0=冊名, row1=欄名(課次/習寫字/認讀字)
        cells = row[offset:offset + 3]
        if not cells:
            continue
        if cells[0].strip() == target:
            basic = _chars(cells[1]) if len(cells) > 1 else []
            extended = _chars(cells[2]) if len(cells) > 2 else []
            return {"basic_chars": basic, "extended_chars": extended, "row": cells}
    return {"basic_chars": [], "extended_chars": [], "row": None}


def pick_table(tables: list, grade: int, term: str) -> list | None:
    picked = pick_table_with_offset(tables, grade, term)
    return picked[0] if picked else None


def pick_table_with_offset(tables: list, grade: int, term: str) -> tuple[list, int] | None:
    """找出冊名列含「一下」這類字樣的區塊與欄位起點。
    冊名列每格一冊，第 i 格對應第 i*3 欄。一張表可能接連放兩個年級
    （一下二下版的一、二年級同表），所以區塊只到下一個冊名列為止。"""
    label = f"{GRADE_CN.get(grade, '')}{term}"
    for t in tables:
        for r, row in enumerate(t):
            hit = next((i for i, cell in enumerate(row) if label in cell and "冊" in cell), None)
            if hit is None and r == 0:
                hit = next((i for i, cell in enumerate(row) if label in cell), None)
            if hit is None:
                continue
            end = next((k for k in range(r + 1, len(t)) if any("冊" in c for c in t[k])), len(t))
            return t[r:end], hit * 3
    return None


def extract(src_dir: Path, lesson_no: int, grade: int = 3, term: str = "上",
            layout: dict | None = None, filename: str = "115上翰林版生字.docx",
            override: Path | None = None, lesson_id: str = "") -> dict:
    """override：以當年度課本「本冊生字」核對過的生字正本（JSON），有登記就只用它；
    缺檔或缺課直接報錯，不退回大補帖舊版（三下、六下 115 版生字與 114 大補帖不同）。"""
    if override is not None:
        entry = json.loads(override.read_text(encoding="utf-8"))["lessons"][lesson_id]
        return {"status": "ready", "source": f"115 課本本冊生字（{override.name}）",
                "basic_chars": entry["習寫字"], "extended_chars": entry["認讀字"], "row": None,
                "title": entry.get("title", "")}  # 課本換課名時填（六下第 6 課）
    folder = source_folder(src_dir, layout, "characters")
    if folder is None:
        return not_in_volume("characters", basic_chars=[], extended_chars=[])
    path = folder / filename
    if not path.exists():
        # 容錯：檔名可能因版本不同微調，退而求其次掃一層找唯一 docx
        # （folder 本身已由 resolve_path 保證存在，找不到 docx 才是真的沒資料）
        cands = list(folder.glob("*.docx"))
        if not cands:
            return {"status": "missing", "source": str(path), "basic_chars": [], "extended_chars": []}
        path = cands[0]
    try:
        tables = read_doc_tables_via_textutil(path) if path.suffix.lower() == ".doc" else read_docx_tables(path)
    except subprocess.CalledProcessError:
        return {"status": "missing", "source": f"{path}（textutil 讀不出來）", "basic_chars": [], "extended_chars": []}
    picked = pick_table_with_offset(tables, grade, term)
    if picked is None:
        return {"status": "missing", "source": str(path), "basic_chars": [], "extended_chars": []}
    table, offset = picked
    result = parse_table(table, lesson_no, offset)
    result["status"] = "ready" if result["basic_chars"] else "todo"
    result["source"] = f"dabutie:02各冊生字（{path.name}）"
    return result
