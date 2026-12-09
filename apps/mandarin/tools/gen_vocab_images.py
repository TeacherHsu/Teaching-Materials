#!/usr/bin/env python3
"""下學期語詞卡插圖：讀私有畫面說明清單，用 Codex OAuth 生圖，存成 960×960 PNG（私有），
並寫出給 scripts/fill_vocabulary_images.py 用的生成圖 manifest。原圖與 manifest 都不進 repo。

畫面說明：~/mandarin-work/<冊別>/vocab-image-prompts.json
  [{"id", "lesson_id", "word", "subject": 英文畫面說明或 null, "skip_reason": 不畫的理由或 null}]
輸出：~/mandarin-work/<冊別>/vocab-images/<lesson_id>-<id末碼>.png 與 manifest.json
  manifest 每筆 {"lesson_id", "word", "source"} 或 {"lesson_id", "word", "skip": true}

用法：python3 tools/gen_vocab_images.py --volume 115BG1H [--jobs 4] [--only 115BG1H03] [--dry-run]
已存在的 PNG 不重畫（要重畫先刪檔）。風格與短語圖相同（tools/gen_phrase_images.py 的 STYLE）。
接著：python3 scripts/fill_vocabulary_images.py --source-root ~/mandarin-work --repo-root . \\
        --codes 115BG1H,115BG2H --max-kib 150 \\
        --generated-manifest ~/mandarin-work/115BG1H/vocab-images/manifest.json \\
        --generated-manifest ~/mandarin-work/115BG2H/vocab-images/manifest.json
"""
import argparse, json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_phrase_images import GEN, STYLE  # noqa: E402

WORK = Path.home() / 'mandarin-work'


def run(job):
    out, subject = job
    with tempfile.TemporaryDirectory() as tmp:
        png = os.path.join(tmp, 'x.png')
        r = subprocess.run([sys.executable, GEN, 'generate', '--backend', 'codex-oauth', '--size', '1024x1024',
                            '--quality', 'low', '--prompt', STYLE.format(subject=subject), '--out', png],
                           capture_output=True, text=True)
        if r.returncode or not os.path.exists(png):
            return f'FAIL {out.name}: {r.stderr.strip()[-200:]}'
        from PIL import Image
        with Image.open(png) as im:
            im = im.convert('RGB')
            im.thumbnail((960, 960), Image.Resampling.LANCZOS)          # 完整容納，不裁切
            canvas = Image.new('RGB', (960, 960), 'white')
            canvas.paste(im, ((960 - im.width) // 2, (960 - im.height) // 2))
            canvas.save(out, 'PNG')
    return f'OK {out.name}'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--volume', required=True)
    ap.add_argument('--only')
    ap.add_argument('--jobs', type=int, default=4)
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    prompts = json.loads((WORK / a.volume / 'vocab-image-prompts.json').read_text(encoding='utf-8'))
    out_dir = WORK / a.volume / 'vocab-images'
    out_dir.mkdir(exist_ok=True)
    manifest, todo = [], []
    for p in prompts:
        if a.only and not p['lesson_id'].startswith(a.only):
            continue
        if not p.get('subject'):
            manifest.append({'lesson_id': p['lesson_id'], 'word': p['word'], 'skip': True, 'reason': p.get('skip_reason')})
            continue
        out = out_dir / f"{p['lesson_id']}-{p['id'].rsplit(':', 1)[-1]}.png"
        manifest.append({'lesson_id': p['lesson_id'], 'word': p['word'], 'source': str(out)})
        if not out.exists():
            todo.append((out, p['subject']))
    (out_dir / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{a.volume}：{len(manifest)} 個語詞、跳過 {sum(1 for m in manifest if m.get("skip"))}、要畫 {len(todo)} 張')
    if a.dry_run:
        for o, s in todo[:5]:
            print(o.name, '|', s)
        return
    with ThreadPoolExecutor(a.jobs) as ex:
        for msg in ex.map(run, todo):
            print(msg, flush=True)


if __name__ == '__main__':
    main()
