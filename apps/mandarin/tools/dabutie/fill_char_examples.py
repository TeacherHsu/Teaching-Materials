#!/usr/bin/env python3
"""補生字的常用造詞（characters[].examples），用在匯入後 examples 是空的課次。

來源與上學期相同：私有《生字表_大腦與語言實驗室》依常用度取前三項，不足時用本課語詞補足，
不自行創詞。另加一條：造詞裡這個字的讀音必須和本課生字讀音相同（只差輕聲也算相同），
查不到讀音的詞只在「這個字只有一個讀音」時才收。

用法：
    python3 tools/dabutie/fill_char_examples.py --volume 115BG1H --lessons 1-12 \
        --grade 1 --term 2 [--force]

--force 會重填已經有 examples 的生字；預設只補空的。公開 JSON 只寫入詞語本身與來源說明。
"""
import argparse
import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
WORK = Path.home() / 'mandarin-work'
WORKBOOK = WORK / '115上114下學期生字表_大腦與語言實驗室_20260723.xlsx'
LEXICON = WORK / 'moe-dict/concised_lexicon_2014_20260929.json'
CHARS = WORK / 'moe-dict/concised_chars_2014_20260929.json'
SOURCE = '大腦與語言實驗室生字表（依常用度取前三項，限與本課讀音相同；不足時以本課語詞補足）'
TERM_RE = re.compile(r'(.+?)\((\d+)\)')

# 教師角度排除（2026-12-09 逐詞看過一下、二下）：不當或負面、地名國名、對低年級太難或太抽象、
# 語料庫斷詞造成的非詞。排除後由下一個常用詞或本課語詞遞補。
MIN_SCORE = 5   # 常見程度 0～6；4 以下多是冷僻詞（束脩、宅第、淹留），寧缺勿濫
EXCLUDE = set("""
色狼 砍殺 餓死 淹死 愛情 伴侶 酒吧 吧檯 吧唧 醜聞 貴族 腹瀉 役男 啄傷 吹捧 諷刺 漠視 法令 尖兵 地雷 雷射
美國 日本 北韓 爪哇 昭和 桂林 蘆洲 永康
大快朵頤 狼狽 借鏡 拿捏 把關 式微 斑駁 激盪 動盪 呼籲 驗證 束縛 類推 優游 竟敢 果敢 一己 每每 每逢
兩岸 落實 次長 等第 及第 鉛字 蹲踞 翅脈 夠味 葦鶯 赤蛙 金剛 甩餅 粉絲 色素
弟子 筆者 會考 國教 室友 住民 健保 字號 日前 要點 奶爸 招生 招收 老爺 王爺 少爺
努力學 努力型 她們倆 枴杖糖 枴杖頭
每況愈下 宗教 吧嗒 沙拉吧 吧臺 狼人 狼藉 爪哇島 昭儀 次第 門第 甩脫 漠然 魚翅 震盪 淹滅 夠格 捧讀 果腹 啄起
醜惡 餓鬼 大爺 師爺 虎爺 膽敢 敢言 浮游 乾爸 拘束 假借 捉拿 把玩 利己 拄枴杖 鉛管 昭示 每下愈況 束脩 鞘翅 鴿笭 幾何 異己 咖啡吧 吧嗒聲 敢當 豈敢 狼煙 昭然 昭和草 落第 夠勁
麥加 丹麥 芬蘭 瑞芳 天津 螽斯 阿姆斯特丹 克里姆林宮 交趾陶 交趾 葫蘆墩 吳越 東吳 吳郭魚 玉山 愛玉 爬梳 頻仍 臭氧 芬多精 褶皺 芬普尼 芬蘭人 吳哥窟 波斯 吳國
勾引 勾結 催眠 箍棒 津貼 壓抑 公署
""".split())  # 2026-12-10 康軒四下逐詞看過，補排除地名、專名與冷僻詞；2026-12-21 第 7～12 課造詞被清空後重補，再排除不當或非詞

# CF 指定的造詞（教師裁定，優先於工具挑選；2026-12-09，自動挑不到讀音相符的破音字）
TEACHER = {
    ('115BG1H', '著'): ['看著'],
    ('115BG1H', '呢'): ['為什麼呢'],
    ('115BG1H', '都'): ['都是'],
    ('115BG1H', '吧'): ['好吧'],
    ('115BG2H', '喝'): ['喝水', '喝湯'],
    ('115BG2H', '呵'): ['好呵'],
    # 2026-12-21：詞表挑不到常用詞，CF 照建議指定
    ('115BG4K', '艘'): ['一艘船'],
    ('115BG4K', '蹼'): ['腳蹼'],
    ('115BG4K', '盞'): ['一盞燈'],
}
TEACHER_SOURCE = '教師指定（CF 2026-12-09）'
TEACHER_DATES = {('115BG4K', '艘'): '2026-12-21', ('115BG4K', '蹼'): '2026-12-21', ('115BG4K', '盞'): '2026-12-21'}


def parse_range(s):
    a, _, b = s.partition('-')
    return range(int(a), int(b or a) + 1)


def same_reading(a, b):
    return a.lstrip('˙') == b.lstrip('˙')


def load_workbook_terms(publisher, grade, term):
    from openpyxl import load_workbook
    wb = load_workbook(WORKBOOK, read_only=True, data_only=True)
    out = {}
    for row in wb[publisher].iter_rows(min_row=2, values_only=True):
        if len(row) < 17 or row[2] != grade or row[3] != term:
            continue
        ch = str(row[6] or '').strip()
        if not ch:
            continue
        bucket = out.setdefault(ch, {})
        # 第 11～16 欄依序是字首、字尾、三字以上，各分辭典有收（in_EDU）與沒收；
        # 每一格裡已依常用程度排好。排序：辭典有收優先 → 常見程度高 → 格內順序（字首字尾交錯）。
        for col, cell in enumerate(row[11:17]):
            not_edu = col % 2
            for idx, raw in enumerate(re.split(r'[、,，;；\s]+', str(cell or ''))):
                m = TERM_RE.fullmatch(raw.strip())
                if m and len(m.group(1)) >= 2 and ch in m.group(1) and int(m.group(2)) >= MIN_SCORE:
                    key = (not_edu, -int(m.group(2)), idx, col)
                    bucket[m.group(1)] = min(key, bucket.get(m.group(1), key))
    wb.close()
    return {ch: [t for t, _ in sorted(v.items(), key=lambda kv: kv[1])] for ch, v in out.items()}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--volume', required=True)
    ap.add_argument('--lessons', default='1-12')
    ap.add_argument('--grade', type=int, required=True)
    ap.add_argument('--term', type=int, required=True, help='1＝上學期、2＝下學期')
    ap.add_argument('--publisher', default='翰林')
    ap.add_argument('--force', action='store_true')
    args = ap.parse_args()

    terms = load_workbook_terms(args.publisher, args.grade, args.term)
    lex = json.loads(LEXICON.read_text(encoding='utf-8'))
    words, ambiguous = lex['words'], set(lex.get('ambiguous') or [])
    char_readings = json.loads(CHARS.read_text(encoding='utf-8'))['chars']

    def fits(word, ch, z, own=None):
        """這個詞裡的 ch 是否讀 z。own：本課語詞自帶的注音。"""
        zy = own or (words.get(word) if word not in ambiguous else None)
        if zy:
            syl = zy.split()
            return len(syl) == len(word) and all(same_reading(syl[i], z) for i, c in enumerate(word) if c == ch)
        readings = {r['zhuyin'].lstrip('˙') for r in char_readings.get(ch) or []}
        return readings == {z.lstrip('˙')}

    total = filled = short = 0
    for n in parse_range(args.lessons):
        path = REPO / 'public/data' / args.volume / f'lesson{n:02d}.json'
        lesson = json.loads(path.read_text(encoding='utf-8'))
        lesson_words = [(w['word'], w.get('zhuyin')) for w in lesson['words']]
        changed = False
        for c in lesson['characters']:
            total += 1
            if c.get('examples') and not args.force:
                continue
            ch, z = c['char'], (c.get('zhuyin') or '').strip()
            if (args.volume, ch) in TEACHER:
                c['examples'] = TEACHER[(args.volume, ch)]
                c['examples_source'] = f"教師指定（CF {TEACHER_DATES.get((args.volume, ch), '2026-12-09')}）"
                filled += 1
                changed = True
                continue
            picked = [t for t in terms.get(ch, []) if t not in EXCLUDE and fits(t, ch, z)][:3]
            for w, own in lesson_words:
                if len(picked) >= 3:
                    break
                if len(w) >= 2 and ch in w and w not in picked and w not in EXCLUDE and fits(w, ch, z, own):
                    picked.append(w)
            c['examples'] = picked or None
            c['examples_source'] = SOURCE if picked else None
            filled += bool(picked)
            short += len(picked) < 3
            changed = True
        if changed:
            path.write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{args.volume}：{total} 個生字，補上造詞 {filled} 個，不足三個 {short} 個')


if __name__ == '__main__':
    main()
