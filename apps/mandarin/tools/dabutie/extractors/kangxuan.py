"""康軒版大補帖（四下）抽取器。

康軒大補帖和翰林不同：幾乎每項來源都是「全冊一份 .doc」，檔內以「第N課　課名」分課
（04 成語用「一、課名」），讀文字用 macOS textutil（不需 Word 轉檔）。本模組把各項來源
解析成與翰林抽取器相同形狀的 raw 資料，讓 merge.py 不必知道出版社差異。

版權界線（apps/mandarin/AGENTS.md）：官方例句、提問、大意、07 的「原」行、15 的答案都只進
`~/mandarin-work/<冊別>/` 底下的 raw／rewrite-queue，不進公開 JSON；03 課文全文本模組
完全不讀（課名只從檔名取）。

注音、部首、筆畫不憑記憶：多音字／形似字的讀音只用簡編本（resolver）查，查不到就回 None
並寫明依據，由 CF 裁定。
"""
from __future__ import annotations

import json
import re
import unicodedata
from functools import lru_cache
from pathlib import Path
from typing import Callable, Optional

from common import cn_to_int, nfc, read_doc_via_textutil
from volumes import not_in_volume, source_folder

HOME = Path.home()
MOE_DIR = HOME / "mandarin-work" / "moe-dict"
LEXICON_PATH = MOE_DIR / "concised_lexicon_2014_20260929.json"
CHAR_CACHE_PATH = MOE_DIR / "concised_chars_2014_20260929.json"
DEFAULT_WORKBOOK = HOME / "mandarin-work" / "115上114下學期生字表_大腦與語言實驗室_20260723.xlsx"

LESSON_HEAD_RE = re.compile(r"^第([一二三四五六七八九十]+)課[\s　]*(.*)$")
CIRCLED_NO_RE = re.compile(r"^([⒈-⒛])\s*")
DOT_NO_RE = re.compile(r"^(\d+)[.．]\s*")
CJK = "一-鿿㐀-䶿"
PAREN_MAP = str.maketrans({"︵": "（", "︶": "）", "﹙": "（", "﹚": "）"})
TITLE_DASH_RE = re.compile(r"(?:｜｜|──|——|－－)")


# ---------------------------------------------------------------- 共用

def norm_title(s: str) -> str:
    """課名破折號統一成「——」（來源三種寫法：——／──／｜｜）。"""
    return TITLE_DASH_RE.sub("——", nfc(s)).strip()


@lru_cache(maxsize=64)
def _read_text_cached(path_str: str) -> str:
    text = read_doc_via_textutil(Path(path_str))
    return nfc(text.replace("\f", "\n").replace("\r", "\n"))


def read_text(path: Path) -> str:
    return _read_text_cached(str(path))


def _doc_files(folder: Path) -> list[Path]:
    out = [p for p in sorted(folder.iterdir())
           if p.is_file() and p.suffix.lower() in (".doc", ".docx") and not p.name.startswith(("~$", "._"))]
    return out


def single_doc(src: Path, layout: dict, key: str, name_part: str = "") -> Optional[Path]:
    """該項來源資料夾裡的 .doc（可用檔名片段挑一份）；資料夾本冊沒有時回 None。"""
    folder = source_folder(src, layout, key)
    if folder is None:
        return None
    cands = [p for p in _doc_files(folder) if name_part in p.name]
    return cands[0] if cands else None


def lesson_titles(src: Path, layout: dict) -> dict[int, str]:
    """課名以 03 課文檔的「檔名」為準（只列目錄，不讀課文內容）。"""
    folder = source_folder(src, layout, "lesson_text")
    out: dict[int, str] = {}
    if folder is None:
        return out
    for p in folder.iterdir():
        m = re.search(r"第(\d+)課[_＿](.+?)\.docx?$", nfc(p.name))
        if m:
            out[int(m.group(1))] = norm_title(m.group(2))
    return out


def split_lessons(text: str) -> dict[int, list[str]]:
    """依「第N課」標題切課，回傳 課次 → 該課各行（不含標題行、已去尾空白）。"""
    out: dict[int, list[str]] = {}
    cur: Optional[int] = None
    for raw in text.split("\n"):
        line = raw.rstrip()
        m = LESSON_HEAD_RE.match(line.strip())
        if m:
            cur = cn_to_int(m.group(1))
            out.setdefault(cur, [])
            continue
        if cur is not None:
            out[cur].append(line)
    return out


def _circled(line: str) -> Optional[int]:
    m = CIRCLED_NO_RE.match(line)
    return ord(m.group(1)) - 0x2487 if m else None


def _missing(key: str, source: str, **empty) -> dict:
    return {"status": "missing", "source": source, **empty}


# ---------------------------------------------------------------- 簡編本讀音（resolver）

class MoeResolver:
    """用《國語辭典簡編本》離線詞庫判斷「某字在某組例詞裡的讀音」。不猜：查不到回 None。"""

    def __init__(self, words: dict[str, str], ambiguous: set[str], chars: dict[str, list[dict]]):
        self.words = words
        self.ambiguous = ambiguous
        self.chars = chars

    @classmethod
    def load(cls) -> Optional["MoeResolver"]:
        if not (LEXICON_PATH.exists() and CHAR_CACHE_PATH.exists()):
            return None
        lex = json.loads(LEXICON_PATH.read_text(encoding="utf-8"))
        chars = json.loads(CHAR_CACHE_PATH.read_text(encoding="utf-8"))["chars"]
        return cls(lex["words"], set(lex.get("ambiguous") or []), chars)

    def char_readings(self, ch: str) -> list[str]:
        return sorted({e["zhuyin"] for e in self.chars.get(ch, []) if e.get("zhuyin")})

    def reading_in_word(self, word: str, ch: str) -> Optional[str]:
        """簡編本收錄的詞，ch 在其中的音節；詞不在詞庫、有歧義或 ch 重複且讀音不同則 None。"""
        if word in self.ambiguous or word not in self.words:
            return None
        syl = self.words[word].split()
        if len(syl) != len(word):
            return None
        found = {syl[i] for i, c in enumerate(word) if c == ch}
        return found.pop() if len(found) == 1 else None

    def resolve(self, ch: str, hint: str, examples: list[str]) -> tuple[Optional[str], str]:
        """回傳 (注音或 None, 依據說明)。

        1. 同音提示字：提示字的讀音與本字讀音交集只有一個 → 採用；
        2. 否則看例詞在簡編本的讀音（所有查得到的例詞必須一致）；
        3. 本字只有一個讀音 → 採用；
        4. 其餘 None（待 CF 裁定）。
        """
        own = self.char_readings(ch)
        if not own:
            return None, f"待裁定：簡編本沒有「{ch}」單字條目"
        cand = set(own)
        basis = ""
        if hint and hint != ch:
            inter = cand & set(self.char_readings(hint))
            if len(inter) == 1:
                z = inter.pop()
                return z, f"簡編本：同音提示字「{hint}」讀 {z}"
            if inter:
                cand = inter
        seen = {z for w in examples if (z := self.reading_in_word(w, ch))}
        seen &= cand
        if len(seen) == 1:
            ex = [w for w in examples if self.reading_in_word(w, ch) in seen]
            return next(iter(seen)), f"簡編本詞條「{ex[0]}」讀 {next(iter(seen))}"
        if len(own) == 1:
            return own[0], "簡編本單一讀音"
        return None, f"待裁定：簡編本讀音 {'／'.join(sorted(cand))}，提示字「{hint}」與例詞無法唯一判定"


def default_resolver() -> Optional[MoeResolver]:
    return MoeResolver.load()


# ---------------------------------------------------------------- 01 生字／xlsx

LABEL_PREFIX = "十二十一十九八七六五四三二一"  # 01 生字表文字方塊最前面的課次標籤


def parse_char_table_doc(text: str, lessons: int = 12, per_lesson: int = 15) -> Optional[dict[int, list[str]]]:
    """01 生字表（文字方塊，無表格）：課次標籤之後，第 12 課到第 1 課依序各 15 字。
    不符預期結構就回 None（呼叫端改列待核）。"""
    head = text.split("【", 1)[0]
    letters = "".join(re.findall(f"[{CJK}]", head))
    if not letters.startswith(LABEL_PREFIX):
        return None
    body = letters[len(LABEL_PREFIX):]
    if len(body) != lessons * per_lesson:
        return None
    chunks = [body[i:i + per_lesson] for i in range(0, len(body), per_lesson)]
    return {lessons - i: list(c) for i, c in enumerate(chunks)}


def workbook_chars(rows, grade: int, term: int, publisher_rows: bool = True) -> dict[int, dict[str, list[str]]]:
    """rows：xlsx 康軒工作表各列（跳過表頭）。回傳 課次 → {"習寫字": [...], "認讀字": [...]}，依列序。"""
    out: dict[int, dict[str, list[str]]] = {}
    for r in rows:
        if len(r) < 7 or r[2] != grade or r[3] != term or r[4] is None:
            continue
        ch = str(r[6] or "").strip()
        if not ch:
            continue
        kind = str(r[5] or "").strip() or "習寫字"
        out.setdefault(int(r[4]), {}).setdefault(kind, []).append(ch)
    return out


def _load_workbook_rows(path: Path, sheet: str):
    from openpyxl import load_workbook
    wb = load_workbook(path, read_only=True, data_only=True)
    try:
        return [list(r) for r in wb[sheet].iter_rows(min_row=2, values_only=True)]
    finally:
        wb.close()


def extract_characters(src: Path, lesson_no: int, grade: int = 4, term_no: int = 2, layout: dict | None = None,
                       workbook: Path | None = None, sheet: str = "康軒") -> dict:
    """生字來源：私有 xlsx 康軒工作表（正本）＋01 生字表交叉核對。兩者不一致，status 標 todo。"""
    workbook = workbook or DEFAULT_WORKBOOK
    todos: list[str] = []
    doc_chars: Optional[list[str]] = None
    doc = single_doc(src, layout, "characters") if layout else None
    if doc is not None:
        parsed = parse_char_table_doc(read_text(doc))
        if parsed is None:
            todos.append("01 生字表結構與預期不同，無法交叉核對")
        else:
            doc_chars = parsed.get(lesson_no)
    if not workbook.exists():
        return {"status": "todo", "source": f"dabutie:01生字表（xlsx 不存在：{workbook.name}）",
                "basic_chars": doc_chars or [], "extended_chars": [], "todos": todos + ["生字 xlsx 讀不到，僅 01 生字表，請人工核對"]}
    rows = _load_workbook_rows(workbook, sheet)
    by_lesson = workbook_chars(rows, grade, term_no)
    entry = by_lesson.get(lesson_no, {})
    basic, extended = entry.get("習寫字", []), entry.get("認讀字", [])
    status = "ready" if basic else "todo"
    if doc_chars is not None and doc_chars != basic + extended:
        status = "todo"
        todos.append(f"第{lesson_no}課：xlsx 生字與 01 生字表不一致（xlsx {''.join(basic + extended)}／01 {''.join(doc_chars)}）")
    return {"status": status, "source": "dabutie:生字 xlsx（康軒）＋01生字表交叉核對",
            "basic_chars": basic, "extended_chars": extended, "todos": todos}


# ---------------------------------------------------------------- 04 成語

IDIOM_HEAD_RE = re.compile(r"^[一二三四五六七八九十]+、(.+)$")


def parse_idioms(lines: list[str]) -> list[dict]:
    """04 每課：「▼字」→「成語：解釋」→「例：句」（解釋與例句可能折行）。"""
    items: list[dict] = []
    related: list[str] = []
    cur: Optional[dict] = None
    mode = ""
    for raw in lines:
        line = raw.strip()
        if not line:
            continue
        if line.startswith("▼"):
            related = [c for c in re.split(r"[、，,\s]+", line[1:]) if c]
            cur, mode = None, ""
            continue
        if line.startswith("例：") or line.startswith("例:"):
            if cur is not None:
                cur["sentences"].append(line[2:].strip())
                mode = "sentence"
            continue
        if cur is None or mode == "":
            if "：" in line and cur is None:
                idiom, definition = line.split("：", 1)
                cur = {"no": len(items) + 1, "idiom": idiom.strip(), "definition": definition.strip(),
                       "sentences": [], "related": "", "related_all": list(related)}
                items.append(cur)
                mode = "definition"
            continue
        if mode == "sentence" and cur["sentences"]:
            cur["sentences"][-1] += line
        elif mode == "definition":
            cur["definition"] += line
    for it in items:
        hits = [c for c in it["related_all"] if c in it["idiom"]]
        it["related"] = hits[0] if hits else ""
    return items


def extract_idioms(src: Path, lesson_no: int, titles: dict[int, str], layout: dict) -> dict:
    path = single_doc(src, layout, "idioms")
    if path is None:
        return not_in_volume("idioms", items=[])
    blocks: dict[int, list[str]] = {}
    cur: Optional[int] = None
    title_to_no = {v: k for k, v in titles.items()}
    for raw in read_text(path).split("\n"):
        m = IDIOM_HEAD_RE.match(raw.strip())
        if m and norm_title(m.group(1)) in title_to_no:
            cur = title_to_no[norm_title(m.group(1))]
            blocks[cur] = []
            continue
        if cur is not None:
            blocks[cur].append(raw)
    items = parse_idioms(blocks.get(lesson_no, []))
    return {"status": "ready" if items else "todo", "source": f"dabutie:04生字延伸成語（{path.name}）", "items": items}


# ---------------------------------------------------------------- 05 語詞

def _norm_meaning(s: str) -> str:
    s = s.translate(PAREN_MAP).replace("｜", "—")
    return s.strip().strip("。").strip()


def parse_word_line(line: str) -> Optional[dict]:
    """「⒈詞：解釋。例句…」；多義用 ⑴⑵ 分義，各義有自己的「例句」。回傳第⑴義為 meaning。"""
    no = _circled(line)
    if no is None:
        return None
    body = CIRCLED_NO_RE.sub("", line, count=1)
    if "：" not in body:
        return None
    word, rest = body.split("：", 1)
    rest = rest.strip()
    parts = [p for p in re.split(r"\s*[⑴⑵⑶⑷⑸⑹⑺⑻⑼]\s*", rest) if p.strip()]
    if re.match(r"^[⑴]", rest):
        senses_raw = parts
    elif re.search(r"[⑴]", rest):  # 義項標記不在開頭：首段視為通用說明
        senses_raw = parts
    else:
        senses_raw = [rest]
    senses = []
    for s in senses_raw:
        definition, _, example = s.partition("例句")
        senses.append({"meaning": _norm_meaning(definition), "example_sentence": example.strip() or None})
    return {"no": no, "word": word.strip(), "meaning": senses[0]["meaning"],
            "example_sentence": senses[0]["example_sentence"], "senses": senses,
            "multi_sense": len(senses) > 1}


def parse_words(lines: list[str]) -> list[dict]:
    words: list[dict] = []
    for raw in lines:
        line = raw.strip()
        if not line or line == "（無）" or line.startswith("PAGE"):
            continue
        w = parse_word_line(line)
        if w:
            words.append(w)
    return words


def _lesson_lines(src: Path, layout: dict, key: str, name_part: str, lesson_no: int) -> Optional[list[str]]:
    path = single_doc(src, layout, key, name_part)
    if path is None:
        return None
    return split_lessons(read_text(path)).get(lesson_no, [])


# ---------------------------------------------------------------- 06 字音字形（形似字＋多音字）

ENTRY_RE = re.compile(rf"(□|[{CJK}])([{CJK}])：(\S+)")


def parse_zixing_rows(lines: list[str]) -> list[dict]:
    """06「◎字音字形辨析」：每列 `⒈字提示：例詞、例詞 字提示：例詞`；
    字位是全形空白＝與同列前一個字相同（同字另一讀音）。回傳 [{no, entries:[{char, hint, examples, blank}]}]。"""
    rows: list[dict] = []
    for raw in lines:
        line = raw.strip(" \t")
        if not line.strip() or line.startswith("◎"):
            continue
        no = _circled(line)
        if no is not None:
            rest = CIRCLED_NO_RE.sub("", line, count=1).replace("　", "□")
            rows.append({"no": no, "raw": rest})
        elif rows and "：" in line:  # 折行：接回上一列（頁尾雜訊沒有「：」，不接）
            rows[-1]["raw"] += " " + line.replace("　", "□")
    out = []
    for r in rows:
        entries = []
        prev = ""
        for m in ENTRY_RE.finditer(r["raw"]):
            ch, hint, ex = m.groups()
            blank = ch == "□"
            if blank:
                ch = prev
            prev = ch
            entries.append({"char": ch, "hint": hint,
                            "examples": [e for e in re.split("[、，,]", ex) if e], "blank": blank})
        out.append({"no": r["no"], "entries": entries, "unparsed": ENTRY_RE.sub("", r["raw"]).strip()})
    return out


# CF 2026-12-10 裁定：這幾個罕用字不進形似字組（四年級幾乎不會遇到）；重匯時也不回來。
# 刪後該組不足兩個不同的字就整組不出題。只影響形似字，不影響一字多音。
LOOKALIKE_EXCLUDED_CHARS = frozenset("癩詛傀浹")


def build_zixing(rows: list[dict], resolver: Optional[MoeResolver], todos: list[str]) -> tuple[list[dict], list[dict]]:
    """rows → (lookalikes, polyphones)。形似字每組 char 必須出現在自己的例詞裡；
    同字在一列出現兩次以上＝一字多音，讀音用同音提示字／例詞查簡編本，查不到 zhuyin 為 None。"""
    lookalikes: list[dict] = []
    poly: dict[str, dict] = {}
    for row in rows:
        if row["unparsed"]:
            todos.append(f"06字音字形第{row['no']}列有無法解析的殘留：{row['unparsed'][:12]}")
        entries = []
        for e in row["entries"]:
            own = [w for w in e["examples"] if e["char"] and e["char"] in w]
            if not own:
                todos.append(f"06字音字形第{row['no']}列「{e['char']}」不在自己的例詞裡，整筆略過")
                continue
            entries.append({**e, "examples": own})
        by_char: dict[str, list[dict]] = {}
        for e in entries:
            by_char.setdefault(e["char"], []).append(e)
        # 一字多音
        for ch, es in by_char.items():
            if len(es) < 2:
                continue
            rec = poly.setdefault(ch, {"char": ch, "readings": []})
            for e in es:
                z, basis = (resolver.resolve(ch, e["hint"], e["examples"]) if resolver else (None, "待裁定：簡編本詞庫不可用"))
                rec["readings"].append({"senses": [{"definition": "", "examples": e["examples"]}],
                                        "zhuyin": z, "zhuyin_basis": basis, "hint": e["hint"]})
        # 形似字：同一列至少兩個不同的字
        look_chars = {ch: es for ch, es in by_char.items() if ch not in LOOKALIKE_EXCLUDED_CHARS}
        if len(look_chars) >= 2:
            chars = []
            for ch, es in look_chars.items():
                first = es[0]
                z, basis = (resolver.resolve(ch, first["hint"], first["examples"]) if resolver else (None, ""))
                chars.append({"char": ch, "zhuyin": z, "example": "、".join(first["examples"])})
            lookalikes.append({"label": str(row["no"]), "chars": chars})
    return lookalikes, list(poly.values())


def extract_vocab(src: Path, lesson_no: int, layout: dict, resolver: Optional[MoeResolver] = None,
                  titles: dict[int, str] | None = None) -> dict:
    """vocab_explanations 的康軒版：words＝05 兩份（先「生字詞語解釋」後「課文詞語解釋」），
    polyphones／lookalikes＝06；polysemy_groups 本次不做（D2）。"""
    todos: list[str] = []
    words: list[dict] = []
    src_names = []
    for part in ("生字詞語解釋", "課文詞語解釋"):
        lines = _lesson_lines(src, layout, "vocab_explanations", part, lesson_no)
        if lines is None:
            return {"status": "missing", "source": f"dabutie:05詞語解釋（缺「{part}」檔）", "words": [],
                    "polysemy_groups": [], "polyphones": [], "lookalikes": [], "todos": [f"05 缺「{part}」檔"]}
        src_names.append(part)
        words += parse_words(lines)
    for i, w in enumerate(words, 1):
        w["no"] = i
        if w["multi_sense"]:
            todos.append(f"05 語詞「{w['word']}」有 {len(w['senses'])} 個義項，只取第⑴義（其餘在 work raw）")
    seen: set[str] = set()
    for w in words:
        if w["word"] in seen:
            todos.append(f"05 語詞「{w['word']}」在本課重複")
        seen.add(w["word"])
    lookalikes: list[dict] = []
    polyphones: list[dict] = []
    zx = _lesson_lines(src, layout, "lookalikes_polyphones", "", lesson_no)
    if zx is None:
        todos.append("06 字音字形檔不存在")
    else:
        lookalikes, polyphones = build_zixing(parse_zixing_rows(zx), resolver, todos)
    return {"status": "ready" if words else "todo", "source": "dabutie:05詞語解釋（生字詞語＋課文詞語）／06字音字形",
            "words": words, "polysemy_groups": [], "polyphones": polyphones, "lookalikes": lookalikes, "todos": todos}


# ---------------------------------------------------------------- 07 語句練習

SECTION_NAMES = {"短語練習": "短語練習", "造句練習": "造句練習", "句型練習": "句型練習"}
SECTION_RE = re.compile(r"^(?:[一二三四五六七八九十]+、|●)(.+)$")  # 有些課用「●造句練習」
FIELD_TAB_RE = re.compile(r"^(說明|結構|引導|解析|例|原)[\t：:]\s*(.*)$")


def parse_phrases(lines: list[str]) -> dict:
    """07 每課：一、短語練習／二、造句練習／三、句型練習；項目「⒈標題」＋說明／結構／引導／解析／原／例。
    「原」是課文原句：只放 originals（work 專用），不是範例；「例」是官方例句（待改寫）。"""
    sections: dict[str, list[dict]] = {k: [] for k in SECTION_NAMES}
    sec: Optional[str] = None
    item: Optional[dict] = None
    last_key = ""
    mapping = {"說明": "description", "結構": "structure", "引導": "guide", "解析": "analysis"}
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("PAGE"):
            continue
        sm = SECTION_RE.match(line)
        if sm and sm.group(1).strip() in SECTION_NAMES:
            sec, item, last_key = sm.group(1).strip(), None, ""
            continue
        if sm and sm.group(1).strip().endswith("練習"):
            # 本冊另有「二、短句練習」這類不在三大段名單內的標題（L04、L11）：它是標題，不是上一項的折行，
            # 不能黏進上一個欄位；其下項目沿用目前所在的段（維持既有 id）。
            # 若它是該課第一段（L07、L09 開頭就是「一、短句練習」），還沒有所在的段：短句與短語同類，歸到短語練習，
            # 否則其下項目會因 sec 為 None 被整段丟掉。
            if sec is None and sm.group(1).strip() == "短句練習":
                sec = "短語練習"
            item, last_key = None, ""
            continue
        no = _circled(line)
        if sec and (no is not None or line.startswith("●")):
            head = re.sub(r"^(?:[⒈-⒛]|●)\s*", "", line).strip().rstrip("—─-").strip()
            item = {"head": head, "structure": "", "description": "", "guide": "", "analysis": "",
                    "examples": [], "originals": []}
            sections[sec].append(item)
            last_key = ""
            continue
        fm = FIELD_TAB_RE.match(raw.strip("\n").lstrip())
        if fm and item is not None:
            key, val = fm.groups()
            if key == "例":
                item["examples"].append(val.strip())
                last_key = "examples"
            elif key == "原":
                item["originals"].append(val.strip())
                last_key = "originals"
            else:
                item[mapping[key]] = val.strip()
                last_key = mapping[key]
            continue
        # 折行：接回上一個欄位
        if item is not None and last_key:
            if last_key in ("examples", "originals"):
                if re.match(r"^[⑴⑵⑶⑷⑸⑹⑺⑻]", line) and item[last_key]:
                    item[last_key].append(line)  # 例／原內另有分項
                else:
                    item[last_key][-1] += line
            else:
                item[last_key] += line
    return sections


def extract_phrases(src: Path, lesson_no: int, layout: dict) -> dict:
    path = single_doc(src, layout, "phrases_sentences")
    if path is None:
        return not_in_volume("phrases_sentences", sections={})
    sections = parse_phrases(split_lessons(read_text(path)).get(lesson_no, []))
    return {"status": "ready" if any(sections.values()) else "todo",
            "source": f"dabutie:07語句練習（{path.name}）", "sections": sections}


# ---------------------------------------------------------------- 08 句型總表

SP_TAG_RE = re.compile(r"[（(]第([一二三四五六七八九十]+)課[）)]\s*$")


def parse_sentence_patterns(text: str) -> list[dict]:
    """08：類別（單獨一行）→「定義」→定義文字→「例句」→若干句，句尾「（第N課）」反向歸課。"""
    results: list[dict] = []
    lines = [l.strip() for l in text.split("\n")]
    cat = ""
    definition = ""
    state = ""
    prev_nonempty = ""
    for line in lines:
        if not line:
            continue
        if line == "定義":
            cat = prev_nonempty
            state = "def"
            continue
        if line == "例句":
            state = "ex"
            continue
        if state == "def":
            definition = line
            state = ""
        elif state == "ex":
            m = SP_TAG_RE.search(line)
            if m:
                sentence = re.sub(r"^(?:\d+[.．]|●)\s*", "", SP_TAG_RE.sub("", line)).strip()
                results.append({"category": cat, "definition": definition, "sentence": sentence,
                                "lesson_no": cn_to_int(m.group(1))})
            elif line.startswith("PAGE"):
                state = ""
            elif results and results[-1]["category"] == cat and not re.match(r"^(\d+[.．]|●)", line):
                results[-1]["sentence"] += line  # 折行
            else:
                pass
        prev_nonempty = line
    return results


def extract_sentence_patterns(src: Path, lesson_no: int, layout: dict) -> dict:
    path = single_doc(src, layout, "sentence_patterns")
    if path is None:
        return not_in_volume("sentence_patterns", items=[])
    items = [it for it in parse_sentence_patterns(read_text(path)) if it["lesson_no"] == lesson_no]
    return {"status": "ready" if items else "todo",
            "source": f"dabutie:08句型總表（{path.name}，反向歸課）", "items": items}


# ---------------------------------------------------------------- 09 生字解釋（字義）

POS_RE = re.compile(r"^(形|名|動|副|連|介|助|嘆|代|量|數)")


def parse_word_meanings(lines: list[str]) -> list[dict]:
    """09 每課：「NN字」→ ⑴詞性＋解釋。例：詞、詞。raw 專用（本次不做一字多義）。"""
    records: list[dict] = []
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("PAGE"):
            continue
        m = re.match(rf"^(\d{{2}})([{CJK}])$", line)
        if m:
            records.append({"char": m.group(2), "radical": "", "strokes": "", "senses": []})
            continue
        sm = re.match(r"^[⑴⑵⑶⑷⑸⑹⑺⑻⑼]\s*(.+)$", line)
        if sm and records:
            body = sm.group(1)
            definition, _, example = body.partition("例：")
            pos = POS_RE.match(definition)
            frags = [w.strip("。") for w in re.split("[、，,]", example) if w.strip("。")]
            records[-1]["senses"].append({
                "pos": pos.group(1) if pos else "",
                "definition": (definition[1:] if pos else definition).strip().strip("。"),
                "examples": [w for w in frags if len(w) <= 6],
                "sentences": [w for w in frags if len(w) > 6],
            })
    return records


def extract_word_meanings(src: Path, lesson_no: int, layout: dict) -> dict:
    path = single_doc(src, layout, "word_meanings")
    if path is None:
        return not_in_volume("word_meanings", records=[])
    records = parse_word_meanings(split_lessons(read_text(path)).get(lesson_no, []))
    return {"status": "ready" if records else "todo",
            "source": f"dabutie:09生字解釋（{path.name}）", "records": records}


# ---------------------------------------------------------------- 10 修辭

FIG_RE = re.compile(r"^(?:[⒈-⒛]|●)\s*(.+)$")
RH_FIELD_RE = re.compile(r"^(定義|例句|解析)[\t：:]\s*(.*)$")


def parse_rhetoric(lines: list[str], lesson_no: int) -> list[dict]:
    """10 每課：修辭格（⒈或●開頭）→ 定義／例句／解析（例句、解析可多行，⑴⑵ 分項）。
    每個例句項一筆（merge.build_rhetoric 依修辭格去重）。"""
    items: list[dict] = []
    cur: Optional[dict] = None
    field = ""
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("PAGE"):
            continue
        fm = RH_FIELD_RE.match(raw.lstrip())
        if fm and cur is not None:
            field, val = fm.groups()
            if field == "定義":
                cur["definition"] = val.strip()
            elif field == "例句":
                cur["examples"] = [val.strip()] if val.strip() else []
            else:
                cur["analysis"] = [val.strip()] if val.strip() else []
            continue
        m = FIG_RE.match(line)
        if m and not line.startswith("⑴"):
            cur = {"figure": m.group(1).strip(), "definition": "", "examples": [], "analysis": []}
            items.append(cur)
            field = ""
            continue
        if cur is not None and field in ("例句", "解析"):
            key = "examples" if field == "例句" else "analysis"
            if re.match(r"^[⑴⑵⑶⑷⑸⑹]", line) or not cur[key]:
                cur[key].append(line)
            else:
                cur[key][-1] += line
    out = []
    for it in items:
        exs = it["examples"] or [""]
        for ex in exs:
            out.append({"figure": it["figure"], "definition": it["definition"],
                        "example": re.sub(r"^[⑴⑵⑶⑷⑸⑹]\s*", "", ex), "analysis": " ".join(it["analysis"]),
                        "lesson_no": lesson_no})
    return out


def extract_rhetoric(src: Path, lesson_no: int, layout: dict) -> dict:
    path = single_doc(src, layout, "rhetoric")
    if path is None:
        return not_in_volume("rhetoric", items=[])
    items = parse_rhetoric(split_lessons(read_text(path)).get(lesson_no, []), lesson_no)
    return {"status": "ready" if items else "todo",
            "source": f"dabutie:10修辭分析（{path.name}）", "items": items}


# ---------------------------------------------------------------- 11 導讀（單元、主旨）＋14 大意

def parse_guide(text: str) -> dict[int, dict]:
    """11 課文導讀：「第N單元」＋單元名＋簡介；「第N課」＋課名＋賞析…，每課最後一行是主旨。
    回傳 課次 → {unit_no, unit_title, title, theme}；單元簡介不取（自編）。"""
    out: dict[int, dict] = {}
    unit_no = unit_title = None
    lines = [l.rstrip() for l in text.split("\n")]
    i = 0
    cur: Optional[int] = None
    block: dict[int, list[str]] = {}
    while i < len(lines):
        line = lines[i].strip()
        um = re.match(r"^第([一二三四五六七八九十]+)單元$", line)
        if um:
            unit_no = cn_to_int(um.group(1))
            j = i + 1
            while j < len(lines) and not lines[j].strip():
                j += 1
            unit_title = lines[j].strip() if j < len(lines) else ""
            cur = None
            i = j + 1
            continue
        lm = re.match(r"^第([一二三四五六七八九十]+)課$", line)
        if lm:
            cur = cn_to_int(lm.group(1))
            j = i + 1
            while j < len(lines) and not lines[j].strip():
                j += 1
            out[cur] = {"unit_no": unit_no, "unit_title": unit_title, "title": norm_title(lines[j].strip()), "theme": ""}
            block[cur] = []
            i = j + 1
            continue
        if cur is not None and line and not line.startswith("PAGE"):
            block[cur].append(line)
        i += 1
    for n, ls in block.items():
        for line in reversed(ls):
            if re.match(r"^(【|\d+[.．]|　)", line):
                continue
            out[n]["theme"] = line
            break
    return out


PARA_RE = re.compile(r"^第([一二三四五六七八九十]+)(?:[～~至－-]([一二三四五六七八九十]+))?段[：:]\s*(.*)$")


def _split_trailing_paren(s: str) -> tuple[str, str]:
    """「問句？（答案）」→ (問句？, 答案)；括號可巢狀，從尾端配對。找不到成對括號回 (s, "")。"""
    s = s.strip().translate(PAREN_MAP)
    if not s.endswith("）"):
        return s, ""
    depth = 0
    for i in range(len(s) - 1, -1, -1):
        if s[i] == "）":
            depth += 1
        elif s[i] == "（":
            depth -= 1
            if depth == 0:
                return s[:i].strip(), s[i + 1:-1].strip()
    return s, ""


def parse_summary(lines: list[str]) -> dict:
    """14 每課：「大意：…」＋「第N段：問句？（答案）」。
    段號可能是範圍（「第二～四段」→ para_span）；有些課（讀書報告）分「內容簡介」「讀後心得」兩區，
    段號各自從 1 起算，區名記在 section。段落大意的答案是改寫來源，問句也留 work。"""
    gist = ""
    paras: list[dict] = []
    mode = ""
    section = ""
    for raw in lines:
        line = raw.strip()
        if not line or line.startswith("PAGE"):
            continue
        if line.startswith("大意：") or line.startswith("大意:"):
            gist = line[3:].strip()
            mode = "gist"
            continue
        pm = PARA_RE.match(line)
        if pm:
            a, b, rest = pm.groups()
            first = cn_to_int(a)
            q, ans = _split_trailing_paren(rest)
            paras.append({"para_no": first, "para_span": [first, cn_to_int(b)] if b else None,
                          "section": section, "question": q, "summary": ans, "_raw": rest.strip()})
            mode = "para"
            continue
        if "：" not in line and len(line) <= 12 and not line.startswith("第") and not re.search(r"[。？！，、）」]$", line):
            section = line  # 區名（內容簡介／讀後心得）
            mode = "section"
            continue
        if mode == "gist":
            gist += line
        elif mode == "para" and paras:
            paras[-1]["_raw"] += line
            paras[-1]["question"], paras[-1]["summary"] = _split_trailing_paren(paras[-1]["_raw"])
    for p in paras:
        p.pop("_raw", None)
    return {"gist": gist, "paragraphs": paras}


def extract_summary(src: Path, lesson_no: int, layout: dict) -> dict:
    p14 = single_doc(src, layout, "summary")
    if p14 is None:
        return not_in_volume("summary", theme="", gist="", paragraphs=[])
    data = parse_summary(split_lessons(read_text(p14)).get(lesson_no, []))
    guide = {}
    p11 = single_doc(src, layout, "theme")
    if p11 is not None:
        guide = parse_guide(read_text(p11)).get(lesson_no, {})
    data["theme"] = guide.get("theme", "")
    data["unit"] = {"no": guide.get("unit_no"), "title": guide.get("unit_title")} if guide else None
    ready = bool(data["gist"] or data["paragraphs"])
    data["status"] = "ready" if ready else "todo"
    data["source"] = f"dabutie:14課文大意、段落大意＋11課文導讀（主旨）"
    return data


# ---------------------------------------------------------------- 12 結構表

STRUCT_TOP_RE = re.compile(r"^([一二三四五六七八九十])、\s*([^：:\t—]+?)\s*(?:[：:\t—]|$)")


def parse_structure_roles(text: str) -> list[dict]:
    """12 結構表是文字方塊，textutil 輸出的順序不可靠，只取最上層「一、角色」的角色字（結構事實），
    段落對應一律人工（stage 2 寫 work/raw/lessonNN/structure_map.json 並標 manual）。"""
    roles = []
    for raw in text.split("\n"):
        m = STRUCT_TOP_RE.match(raw.strip())
        if m:
            roles.append({"no": cn_to_int(m.group(1)), "role": m.group(2).strip()})
    roles.sort(key=lambda r: r["no"] or 0)
    return roles


def extract_structure_map(src: Path, lesson_no: int, layout: dict) -> dict:
    folder = source_folder(src, layout, "structure_map")
    if folder is None:
        return not_in_volume("structure_map", items=[])
    cands = [p for p in _doc_files(folder) if re.search(rf"第0*{lesson_no}課", nfc(p.name))]
    if not cands:
        return {"status": "missing", "source": str(folder), "items": [], "roles": []}
    roles = parse_structure_roles(read_text(cands[0]))
    # items 留空：段落對應人工；人工檔（manual: true）由匯入器保留不覆蓋
    return {"status": "ready" if roles else "todo", "source": f"dabutie:12課文結構表（{cands[0].name}，只取角色）",
            "items": [], "roles": roles}


# ---------------------------------------------------------------- 15 閱讀理解

TAGS = ("提取訊息", "推論訊息", "比較評估", "詮釋整合")
TAG_RE = re.compile(r"[1-4][.．](提取訊息|推論訊息|比較評估|詮釋整合)\s*$")


def split_questions(lines: list[str]) -> list[list[str]]:
    """把一課的行依題號切成題；題號必須依序（1,2,3…），避免把「3.詮釋整合」等誤當題號。
    表格題的表格內容會和下一題黏在同一行（「…知足10.\\t如果…」），所以行中間的「N.\\t」也要切。"""
    blocks: list[list[str]] = []
    expected = 1
    for raw in lines:
        line = raw.rstrip()
        if not line.strip():
            continue
        starts = []
        for m in re.finditer(r"(\d{1,2})[.．]\t", line):
            if int(m.group(1)) == expected:
                starts.append(m.start())
                expected += 1
        if not starts:
            if blocks:
                blocks[-1].append(line)
            continue
        head = line[:starts[0]]
        if head.strip() and blocks:
            blocks[-1].append(head)
        for k, st in enumerate(starts):
            en = starts[k + 1] if k + 1 < len(starts) else len(line)
            blocks.append([line[st:en]])
    return blocks


def parse_question_block(block: list[str]) -> dict:
    first = block[0]
    m = re.match(r"^(\d{1,2})[.．]\t(.*)$", first)
    no, body = int(m.group(1)), m.group(2).strip()
    tag = ""
    tm = TAG_RE.search(body)
    if tm:
        tag = tm.group(1)
        body = body[:tm.start()].strip()
    stem, answer = _split_trailing_paren(body)
    table_rows = [l.strip() for l in block[1:] if l.strip()]
    if not tag:  # 標籤可能在後續行
        for l in table_rows:
            tm2 = TAG_RE.search(l)
            if tm2:
                tag = tm2.group(1)
                break
    free = "自由作答" in answer or "自由回答" in answer or "自由作答" in body
    table_answer = (not answer) and bool(table_rows)
    return {"no": no, "stem": stem, "strategy_tag": tag, "answer_hint": answer,
            "free_response": free, "table_answer": table_answer, "table": table_rows}


def extract_reading_questions(src: Path, lesson_no: int, layout: dict) -> dict:
    path = single_doc(src, layout, "reading_questions")
    if path is None:
        return not_in_volume("reading_questions", items=[])
    lines = split_lessons(read_text(path)).get(lesson_no, [])
    items = [parse_question_block(b) for b in split_questions(lines)]
    return {"status": "ready" if items else "todo",
            "source": f"dabutie:15閱讀理解（{path.name}）", "items": items}


# ---------------------------------------------------------------- 整合入口

def extract_all(src: Path, lesson_no: int, volume: dict, resolver: Optional[MoeResolver] = None) -> dict:
    """回傳與 import_lesson.run_extractors 同形狀的 raw 字典（含 idioms、vocab_explanations）。"""
    lay = volume["layout"]
    titles = lesson_titles(src, lay)
    raw = {
        "characters": extract_characters(src, lesson_no, grade=volume["grade"],
                                         term_no=1 if volume["term"] == "上" else 2, layout=lay,
                                         workbook=Path(volume["characters_xlsx"]).expanduser() if volume.get("characters_xlsx") else None),
        "word_meanings": extract_word_meanings(src, lesson_no, lay),
        "phrases_sentences": extract_phrases(src, lesson_no, lay),
        "sentence_patterns": extract_sentence_patterns(src, lesson_no, lay),
        "rhetoric": extract_rhetoric(src, lesson_no, lay),
        "summary": extract_summary(src, lesson_no, lay),
        "structure_map": extract_structure_map(src, lesson_no, lay),
        "reading_questions": extract_reading_questions(src, lesson_no, lay),
        "listening": not_in_volume("listening", items=[]),
        "idioms": extract_idioms(src, lesson_no, titles, lay),
        "vocab_explanations": extract_vocab(src, lesson_no, lay, resolver, titles),
    }
    raw["title"] = titles.get(lesson_no, "")
    return raw
