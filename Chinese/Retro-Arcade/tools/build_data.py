#!/usr/bin/env python3
"""復古街機複習遊戲（Chinese/Retro-Arcade/）題庫產生器與檢查。

兩款遊戲，題目全部來自已上線的資料，不另外編寫題目：
- 敲冰找錯字（字音字形）：形似字跑酷已逐題看過的錯字（Chinese/Shape-Run-<代號>/index.html 的 DATA），
  加上課次資料的語詞注音。跑酷題庫改了，重跑本工具就會跟上。
- 句型搭橋（句型練習）：課次資料 sentence_patterns[] 中 category 為「句型練習」的關聯詞句型與已核准例句。

只取 status 為 ready／approved 的項目；不含課文全文。

用法（repo 根目錄）：
  python3 Chinese/Retro-Arcade/tools/build_data.py          # 重產 data/*.js
  python3 Chinese/Retro-Arcade/tools/build_data.py --check  # 只檢查，不寫檔；全部 ✅ 才能 commit
"""
import json
import random
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / 'apps/mandarin/public/data'
GAMES = ROOT / 'Chinese'
OUT = Path(__file__).resolve().parents[1] / 'data'
OK = {'ready', 'approved'}
POOL = 7          # 每題存最多 7 個干擾項候選，遊戲出題時再隨機抽，選項組合每次不同
MIN_PATTERN = 4   # 句型題少於這個數量的組不開句型搭橋

# 代號: (冊別, 年級名, 年級數字, 版本, 課次)
SETS = {
    'G1A': ('115AG1H', '一上', 1, '翰林', range(1, 8)),
    'G2A': ('115AG2H', '二上', 2, '翰林', range(1, 7)),
    'G2A2': ('115AG2H', '二上', 2, '翰林', range(7, 13)),
    'G3A': ('115AG3H', '三上', 3, '翰林', range(1, 7)),
    'G3A2': ('115AG3H', '三上', 3, '翰林', range(7, 13)),
    'G4A': ('115AG4K', '四上', 4, '康軒', range(1, 7)),
    'G4A2': ('115AG4K', '四上', 4, '康軒', range(7, 13)),
    'G6A': ('115AG6H', '六上', 6, '翰林', range(1, 7)),
    'G6A2': ('115AG6H', '六上', 6, '翰林', range(7, 13)),
    'G1B': ('115BG1H', '一下', 1, '翰林', range(1, 7)),
    'G1B2': ('115BG1H', '一下', 1, '翰林', range(7, 13)),
    'G2B': ('115BG2H', '二下', 2, '翰林', range(1, 7)),
    'G2B2': ('115BG2H', '二下', 2, '翰林', range(7, 13)),
    'G3B': ('115BG3H', '三下', 3, '翰林', range(1, 7)),
    'G3B2': ('115BG3H', '三下', 3, '翰林', range(7, 13)),
    'G4B': ('115BG4K', '四下', 4, '康軒', range(1, 7)),
    'G4B2': ('115BG4K', '四下', 4, '康軒', range(7, 13)),
    'G6B': ('115BG6H', '六下', 6, '翰林', range(1, 7)),
    'G6B2': ('115BG6H', '六下', 6, '翰林', range(7, 10)),   # 六下只有 9 課
}

# 句型題：句型名稱沒有「……」時（課文原句，或「轉折複句」這類說明），改從例句裡找關聯詞。
# 長的詞放前面，避免「還是」被拆成「還」、「也許」被拆成「也」。單字詞只收這幾個常見關聯詞。
CONNECTOR_WORDS = [
    '另一方面', '的時候', '一會兒', '一方面', '不只是', '越來越', '卻會像', '是一種',
    '一邊', '一面', '如果', '假如', '要是', '若是', '也許', '因為', '所以', '雖然', '但是', '可是',
    '為了', '只好', '只要', '只有', '不但', '不僅', '不只', '而且', '而是', '不是', '不管', '無論', '不論',
    '即使', '就算', '終於', '經過', '有的', '有時', '還是', '或是', '除了', '甚至', '其實', '竟然', '沒想到',
    '以為', '立刻', '接著', '然後', '最後', '由於', '因此', '於是', '既然', '不像', '更是', '一定',
    '卻', '就', '才', '也', '都', '還', '又', '先', '再', '既',
]
# 這些是短語結構用字，不是關聯詞（例：「在……的……」「是……不……的」），這類句型不出
NOT_CONNECTOR = {'的', '在', '是', '不', '了', '有', '讓'}
# 同一種關係的關聯詞常常可以互換（例：「就算……也……」和「不管……都……」放進同一句都通），
# 所以依「句子關係」分家族：正解用到的家族，其他句型都不能當干擾項，避免兩個答案都對。
# 寧可分得粗、干擾項少一點，也不要出現兩個都能用的選項。
FAMILIES = [
    # 條件、假設、時間條件
    {'如果', '假如', '要是', '假使', '倘若', '若是', '萬一', '只要', '只有', '一旦', '既然', '凡是', '所有', '一', '當', '直到', '等到', '但願', '若', '也許',
     '因為', '由於'},   # 「因為……所以……」和「如果……就……」放進同一句常常都通，所以也算同一家族
    # 讓步、無條件
    {'即使', '就算', '哪怕', '縱使', '即便', '不管', '無論', '不論', '儘管'},
    # 轉折、意外
    {'雖然', '固然', '但是', '可是', '不過', '然而', '卻', '但', '反而', '沒想到', '竟然', '其實', '以為', '卻能',
     '即使', '就算', '哪怕', '縱使', '即便', '儘管'},   # 「雖然……可是……」和「即使……也……」放進同一句常常都通
    # 因果、目的
    {'因為', '由於', '所以', '因此', '於是', '因而', '為了', '只好', '便'},
    # 承接結果的副詞
    {'就', '便', '才', '一定', '必定', '都', '都可以', '總是', '也', '還', '還可以', '終於'},
    # 並列、遞進
    {'不但', '不僅', '不只', '不單', '不光', '而且', '並且', '還', '更', '甚至', '連', '除了', '既', '又', '也',
     '一邊', '一面', '這是', '也是', '有的', '同時', '一會兒', '有時', '一方面', '另一方面',
     '不只是', '而是', '不是', '是一種', '更是', '不像', '卻會像'},
    # 選擇
    {'是', '還是', '或是', '或者'},
    # 比喻、比較
    {'像', '好像', '彷彿', '如同', '一樣', '似的', '般', '比'},
    # 先後順序
    {'先', '首先', '再', '然後', '接著', '最後', '經過', '終於', '立刻'},
]
# 句型種類（六下 structure 開頭「轉折複句──」）轉成白話提示；不提關聯詞本身。
KIND_HINT = {
    '轉折複句': '前後的意思不一樣，或是相反。',
    '因果複句': '前面是原因，後面是結果。',
    '條件複句': '前面是條件，後面是在這個條件下的結果。',
    '假設複句': '前面先假設一件事，後面說會怎麼樣。',
    '並列複句': '前後說的事情一樣重要，一起並排說。',
    '遞進複句': '後面比前面再多說一層、更進一步。',
    '選擇複句': '從幾種情況裡選一種。',
    '承接複句': '事情一件接著一件發生。',
    '目的複句': '前面是想做到的事，後面是為了它怎麼做。',
}
TIDY = str.maketrans({'﹁': '「', '﹂': '」', '﹃': '『', '﹄': '』', '®': None})


def ok(item):
    return isinstance(item, dict) and item.get('status') in OK


def lesson_json(volume, n):
    p = DATA / volume / f'lesson{n:02d}.json'
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else None


def pick(pool, answer, n, rng, key=lambda x: x):
    seen, out = {answer}, []
    cands = list(pool)
    rng.shuffle(cands)
    for c in cands:
        v = key(c)
        if v in seen:
            continue
        seen.add(v)
        out.append(v)
        if len(out) == n:
            break
    return out


# ---------- 字音字形：沿用形似字跑酷的已審錯字 ----------
def shape_run_data(code):
    html = (GAMES / f'Shape-Run-{code}' / 'index.html').read_text(encoding='utf-8')
    m = re.search(r'const DATA = (\[.*?\]);', html)
    if not m:
        raise SystemExit(f'❌ 讀不到 Shape-Run-{code} 的 DATA')
    return json.loads(m.group(1))


def build_shape(code, volume, lessons):
    zhuyin = {}
    for n in lessons:
        d = lesson_json(volume, n)
        for w in (d or {}).get('words', []):
            if ok(w) and w.get('zhuyin'):
                zhuyin[(n, w['word'])] = w['zhuyin']
    out = []
    for e in shape_run_data(code):
        if e['L'] not in lessons or not e.get('x'):
            continue
        # 敲冰找錯字：每個錯字詞只能跟正確語詞差一個字，學生才能「找到那一個錯字」
        wrong = [x for x in e['x'] if len(x) == len(e['w']) and sum(a != b for a, b in zip(x, e['w'])) == 1]
        if not wrong:
            continue
        out.append({'lesson': e['L'], 'type': 'shape', 'word': e['w'],
                    'zhuyin': zhuyin.get((e['L'], e['w']), ''), 'wrong': wrong})
    return out


# ---------- 句型練習 ----------
def strip_punct(s):
    return s.strip('，。、？！；：「」 　')


def pieces_of(head):
    """回傳 (關聯詞清單, 開頭是否有「……」)；名稱沒有「……」時回傳空清單，改從例句找。"""
    if '……' in head:
        parts = [strip_punct(p) for p in head.split('……')]
        return [p for p in parts if p], head.startswith('……')
    return [], False


def detect(sentence):
    """從例句依序找出關聯詞（長的詞優先）。"""
    found, i = [], 0
    while i < len(sentence):
        for c in CONNECTOR_WORDS:
            if sentence.startswith(c, i):
                found.append(c)
                i += len(c)
                break
        else:
            i += 1
    return found


def split_sentence(sentence, pieces):
    """把例句依序挖掉關聯詞，回傳片段（None 表示空格）；找不到任一詞就回傳 None。"""
    if any(len(p) == 1 and sentence.count(p) != 1 for p in pieces):
        return None   # 單字關聯詞（例：一、就）在句中出現不只一次，無法確定挖哪一個
    segs, i = [], 0
    for p in pieces:
        j = sentence.find(p, i)
        if j < 0:
            return None
        if j > i:
            segs.append(sentence[i:j])
        elif segs and segs[-1] is None:
            return None   # 兩個空格黏在一起（例：可是都），學生看不出要放幾個詞
        segs.append(None)
        i = j + len(p)
    if i < len(sentence):
        segs.append(sentence[i:])
    return segs


def families(pieces):
    fams = set()
    for p in pieces:
        for k, fam in enumerate(FAMILIES):
            if p in fam:
                fams.add(k)
    return fams


def hint_of(structure, pieces):
    kind = ''
    m = re.match(r'^(\S{2}複句)──', structure or '')
    if m:
        kind = KIND_HINT.get(m.group(1), '')
    slots = re.findall(r'（([^（）]+)）', structure or '')
    slot_text = '、'.join(f'「{s}」' for s in slots)
    parts = []
    if kind:
        parts.append(kind)
    if slot_text:
        parts.append(f'句子裡要放：{slot_text}。')
    text = ''.join(parts)
    # 提示不可以洩漏答案的關聯詞
    long = [p for p in pieces if len(p) > 1]   # 單字（就、一）太常見，只檢查兩字以上的關聯詞
    if any(p in text for p in long):
        text = kind if kind and not any(p in kind for p in long) else ''
    return text or '把每個選項放進句子裡，從頭讀一遍，哪一組讀起來最順、意思最對？'


def volume_patterns(volume):
    pats, seen = [], set()
    n = 1
    while True:
        d = lesson_json(volume, n)
        if d is None:
            break
        for p in d.get('sentence_patterns', []):
            if not ok(p) or p.get('category') != '句型練習' or p.get('examples_status', 'approved') not in OK:
                continue
            pieces, lead = pieces_of(p['head'])
            exs = p.get('examples') or []
            if '……' not in p['head']:
                # 名稱沒有「……」：每個例句各找一次關聯詞，至少兩個例句找到「同一組」才採用，
                # 找得不一致（可能把一般用字當成關聯詞）就整個句型不出
                found = [tuple(detect(ex)) for ex in exs]
                common = max(set(found), key=found.count) if found else ()
                if found.count(common) < 2:
                    continue
                pieces = list(common)
                exs = [ex for ex, f in zip(exs, found) if f == common]
                lead = bool(exs) and not exs[0].startswith(pieces[0]) if pieces else False
            # 只出成對的關聯詞（例：雖然……但是……）。只有一個關聯詞的句型（……所以……、……甚至……）
            # 放在句中，好幾個詞都讀得通，會有兩個答案都對的問題，所以不出。
            if len(pieces) < 2 or any(x in NOT_CONNECTOR for x in pieces):
                continue
            examples = []
            for ex in exs:
                segs = split_sentence(ex, pieces)
                if segs:
                    examples.append({'sentence': ex, 'segs': segs})
            if not examples:
                continue
            label = ('……' if lead else '') + '……'.join(pieces) + '……'
            if label in seen:
                continue
            seen.add(label)
            pats.append({'lesson': n, 'label': label, 'pieces': pieces, 'examples': examples,
                         'hint': hint_of(p.get('structure', ''), pieces)})
        n += 1
    return pats


def build_pattern(volume, grade, lessons, rng):
    pats = volume_patterns(volume)
    # 干擾項不夠時，借「已經學過」的其他冊句型（例：四下借四上、三下），不借還沒學到的冊
    order = lambda vol, g: g * 2 + (0 if vol[3] == 'A' else 1)   # 115AG4K：第 4 個字是 A（上）／B（下）
    mine = order(volume, grade)
    lower = []
    for code, (vol, _, g, _, _) in SETS.items():
        if vol != volume and order(vol, g) <= mine and vol not in {x['volume'] for x in lower}:
            lower += [dict(q, volume=vol) for q in volume_patterns(vol)]
    out = []
    for p in pats:
        if p['lesson'] not in lessons:
            continue
        fam = families(p['pieces'])
        def fits(q):
            return (q['label'] != p['label'] and len(q['pieces']) == len(p['pieces'])
                    and not (set(q['pieces']) & set(p['pieces'])) and not (families(q['pieces']) & fam))
        own = [q for q in pats if q is not p and fits(q)]
        borrowed = [q for q in lower if fits(q)]
        for ex in p['examples']:
            rest = ''.join(s for s in ex['segs'] if s)
            # 干擾項的關聯詞不能剛好也出現在例句其他地方，免得學生以為已經有了
            usable = lambda qs: [q['label'] for q in qs if not any(x in rest for x in q['pieces'])]
            opts = pick(usable(own), p['label'], POOL, rng)
            if len(opts) < 3:
                opts += pick([x for x in usable(borrowed) if x not in opts], p['label'], 3 - len(opts), rng)
            if len(opts) < 2:
                continue
            out.append({'lesson': p['lesson'], 'type': 'pattern', 'sentence': ex['sentence'], 'segs': ex['segs'],
                        'pieces': p['pieces'], 'answer': p['label'], 'options': opts, 'hint': p['hint']})
    return out


def build(code):
    volume, label, grade, pub, lessons = SETS[code]
    rng = random.Random(code)
    ls = []
    for n in lessons:
        d = lesson_json(volume, n)
        if d:
            ls.append({'no': n, 'title': d['title']})
    lessons = [l['no'] for l in ls]
    pattern = build_pattern(volume, grade, lessons, rng)
    return {
        'code': code, 'volume': volume, 'grade': label, 'gradeNo': grade, 'publisher': pub, 'lessons': ls,
        'shape': build_shape(code, volume, lessons),
        'pattern': pattern if len(pattern) >= MIN_PATTERN else [],
    }


def render(bank):
    body = json.dumps(bank, ensure_ascii=False, separators=(',', ':')).translate(TIDY)
    return (f'// 由 Chinese/Retro-Arcade/tools/build_data.py 產生，請勿手改。來源：apps/mandarin/public/data/{bank["volume"]}/、'
            f'Chinese/Shape-Run-{bank["code"]}/\nwindow.ARCADE_BANK = {body};\n')


def check(bank):
    """資料閘門：答案在選項外、選項重複、句型挖空還原、提示洩漏答案、課次沒題目。"""
    errs = []
    for q in bank['shape']:
        if q['word'] in q['wrong'] or len(set(q['wrong'])) != len(q['wrong']):
            errs.append(f'字形 {q["word"]}：錯字重複或等於正解')
        if any(len(x) != len(q['word']) or sum(a != b for a, b in zip(x, q['word'])) != 1 for x in q['wrong']):
            errs.append(f'字形 {q["word"]}：錯字詞不是只差一個字')
    for q in bank['pattern']:
        filled, it = '', iter(q['pieces'])
        for s in q['segs']:
            filled += next(it) if s is None else s
        if filled != q['sentence']:
            errs.append(f'句型 {q["sentence"]}：挖空後還原不回例句')
        if q['answer'] in q['options'] or len(set(q['options'])) != len(q['options']):
            errs.append(f'句型 {q["sentence"]}：干擾項含正解或重複')
        if any(len(p) > 1 and p in q['hint'] for p in q['pieces']):
            errs.append(f'句型 {q["sentence"]}：提示洩漏關聯詞')
    for kind in ('shape',):
        have = {q['lesson'] for q in bank[kind]}
        miss = [l['no'] for l in bank['lessons'] if l['no'] not in have]
        if miss:
            errs.append(f'{kind}：第 {miss} 課沒有題目')
    return errs


def main():
    check_only = '--check' in sys.argv
    OUT.mkdir(exist_ok=True)
    failed = False
    for code in SETS:
        bank = build(code)
        text = render(bank)
        errs = check(bank)
        path = OUT / f'{code}.js'
        stale = not path.exists() or path.read_text(encoding='utf-8') != text
        if check_only and stale:
            errs.append(f'data/{code}.js 不是最新（請重跑 build_data.py）')
        if not check_only:
            path.write_text(text, encoding='utf-8')
        counts = {k: len(bank[k]) for k in ('shape', 'pattern')}
        print(('✅' if not errs else '❌'), code, counts)
        for e in errs:
            print('   ', e)
        failed |= bool(errs)
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
