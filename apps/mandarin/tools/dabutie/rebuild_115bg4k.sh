#!/usr/bin/env bash
# 康軒四下（115BG4K）第 1～12 課完整重建：從私有來源與改寫檔重新產出公開課次 JSON，可重複執行（冪等）。
# 只含指令，不含任何教材原文；私有資料都在 ~/mandarin-work/115BG4K/（見 docs/lesson-generation-workflow.md）。
#
# 用法（在 apps/mandarin 或任何位置皆可）：
#   tools/dabutie/rebuild_115bg4k.sh            # 重建 1～12 課
#   LESSONS="4 5" tools/dabutie/rebuild_115bg4k.sh   # 只重建指定課次
#
# 順序：匯入（保留既有改寫、注音、造詞、誘答、說說看、短語、延伸）→ 套用改寫 →
#       主旨誘答 → 我會應用 → 語詞解釋短版 → 舊字新詞索引。
# 不含（因為匯入器會原樣保留）：語詞／生字注音、造詞、延伸連結、短語、說說看。
# 不含（需要時另跑）：語詞圖、成語圖、短語圖（圖片流程見 HANDOFF.md）。
set -euo pipefail

APP="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
VOL=115BG4K
WORK="${WORK:-$HOME/mandarin-work/$VOL}"
SRC="${SRC:-$WORK/raw/大補帖}"
LESSONS="${LESSONS:-1 2 3 4 5 6 7 8 9 10 11 12}"
cd "$APP"

for n in $LESSONS; do
  nn=$(printf "%02d" "$n")
  out="public/data/$VOL/lesson$nn.json"
  python3 tools/dabutie/import_lesson.py --volume "$VOL" --src "$SRC" --lesson "$n" --work "$WORK" --out "$out"
  python3 tools/dabutie/apply_rewrites.py "$WORK/rewrites/lesson$nn.json" "$out"
done

for f in "$HOME"/mandarin-work/main-idea-distractors-$VOL-*.json; do
  node scripts/apply-main-idea-distractors.mjs --source "$f"
done
node scripts/apply-application-tasks.mjs --write
node scripts/apply-word-meaning-overrides.mjs --write
node scripts/sync-review-coverage.mjs --write
# 匯入會洗掉成語圖的 image_origin／image_layout：圖片已存在時只重新寫回，不重畫
python3 scripts/fill_vocabulary_images.py --source-root "$HOME/mandarin-work" --repo-root . --codes "$VOL" --max-kib 150 --generated-manifest "$WORK/vocab-images/manifest.json"
idiom_args=(); for n in $LESSONS; do idiom_args+=(--lesson "$VOL$(printf %02d "$n")"); done
python3 tools/dabutie/gen_idiom_images.py "${idiom_args[@]}"
echo "重建完成：$VOL（$LESSONS）"
