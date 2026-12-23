#!/usr/bin/env python3
"""一下、二下「一字多音」：例詞由本檔指定，注音一律從教育部《國語辭典簡編本》離線詞庫查出來。

為什麼要有這支：大補帖「認識多音字」的注音是圖形，匯入後讀音全空，學生只看到「教材審核中」；
部分字頭還被轉成同音別字（中→忠／重、都→督、切→竊、便→變、重→蟲、呀→壓）。
這裡只列「字＋同讀音的例詞」，不寫注音：每個例詞都要在詞庫查得到，同一組的讀音必須一致，否則中止。
匯入器重建課次後重跑本檔即可補回。

用法：python3 tools/polyphone_sets.py            # 只檢查
      python3 tools/polyphone_sets.py --write    # 寫入課次 JSON
"""
import json
import sys
from pathlib import Path

APP = Path(__file__).resolve().parent.parent
LEXICON = Path.home() / 'mandarin-work/moe-dict/concised_lexicon_2014_20260929.json'

# 冊別 → 課次 → 字 → 各讀音的例詞（同一格的例詞讀音相同；每課至少一字兩讀才會出題）
SETS = {
    '115BG1H': {
        1: {'還': ['還是', '歸還'], '著': ['睡著', '著急 著涼']},
        2: {'樂': ['快樂 歡樂', '音樂'], '興': ['高興 興趣', '興奮']},
        3: {'會': ['機會', '會計']},
        4: {'什': ['什麼', '什錦'], '要': ['重要', '要求']},
        6: {'中': ['中間', '中獎']},
        7: {'背': ['背面', '背包']},
        8: {'教': ['教室', '教書']},
        10: {'長': ['長大 校長', '長短 長跑']},
        11: {'漂': ['漂亮', '漂流 漂浮'], '正': ['正在 正好', '正月']},
        12: {'間': ['房間', '間隔']},
    },
    '115BG2H': {
        1: {'行': ['行走', '銀行 排行']},
        2: {'落': ['降落', '丟三落四'], '荷': ['荷花', '負荷'], '圈': ['圓圈 花圈', '豬圈'], '轉': ['轉彎 轉告', '轉圈']},
        3: {'擔': ['擔心 擔任', '重擔'], '膀': ['翅膀 肩膀', '膀胱']},
        4: {'喝': ['吃喝玩樂', '喝采'], '答': ['回答 解答', '答應']},
        5: {'露': ['露出 露臉', '露水 露營']},
        6: {'從': ['從前 從來', '從容'], '校': ['學校 校長', '校對']},
        7: {'調': ['調味 調皮', '調查 對調'], '將': ['將來', '將領']},
        8: {'傳': ['傳染 宣傳', '自傳 傳記']},
        11: {'處': ['好處 到處', '處理 相處'], '吐': ['吐氣', '嘔吐']},
        12: {'重': ['體重 重要', '重新 重複'], '嚇': ['驚嚇', '恐嚇']},
    },
}


def main() -> int:
    write = '--write' in sys.argv
    lexicon = json.loads(LEXICON.read_text(encoding='utf-8'))['words']
    errors, changed = [], 0
    for volume, lessons in SETS.items():
        for no in range(1, 13):
            path = APP / f'public/data/{volume}/lesson{no:02d}.json'
            lesson = json.loads(path.read_text(encoding='utf-8'))
            entries = []
            for char, groups in lessons.get(no, {}).items():
                readings = []
                for group in groups:
                    words = group.split()
                    found = set()
                    for word in words:
                        syllables = (lexicon.get(word) or '').split()
                        if len(syllables) != len(word):
                            errors.append(f'{volume}{no:02d} {word}：簡編本詞庫查不到')
                            continue
                        found.add(syllables[word.index(char)])
                    if len(found) != 1:
                        errors.append(f'{volume}{no:02d} {char} {words}：讀音不一致 {found}')
                        continue
                    readings.append({'zhuyin': found.pop(), 'dabutie_zhuyin': None,
                                     'zhuyin_basis': '簡編本詞目' + ''.join(f'「{w}」' for w in words),
                                     'senses': [{'definition': '', 'examples': words}]})
                if len({r['zhuyin'] for r in readings}) < 2:
                    errors.append(f'{volume}{no:02d} {char}：不到兩個讀音')
                entries.append({'id': f'polyphone:{volume}{no:02d}:{char}', 'char': char, 'readings': readings,
                                'status': 'ready', 'source': '例詞由本站挑選，注音查教育部《國語辭典簡編本》開放資料'})
            module = ({'label': '一字多音', 'status': 'available', 'activity': 'polyphones'} if entries else
                      {'label': '一字多音', 'status': 'missing', 'activity': 'polyphones', 'note': '本課沒有適合的多音字'})
            if lesson.get('polyphones') != entries or lesson['modules'].get('polyphones') != module:
                lesson['polyphones'] = entries
                lesson['modules']['polyphones'] = module
                changed += 1
                if write and not errors:
                    path.write_text(json.dumps(lesson, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    for error in errors:
        print('✗', error)
    print(f"{'已改寫' if write and not errors else '需要改寫'} {changed} 課；問題 {len(errors)} 筆")
    return 1 if errors else 0


if __name__ == '__main__':
    raise SystemExit(main())
