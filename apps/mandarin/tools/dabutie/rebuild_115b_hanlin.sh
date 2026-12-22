#!/usr/bin/env bash
# 翰林三下（115BG3H）、六下（115BG6H）重建：重新產出公開課次 JSON，可重複執行（冪等）。
# 唯一來源是 115 課本／教專（CF 2026-12-22：114 大補帖不用）：~/mandarin-work/<冊別>/ 的
# characters-115.json 與 source-115/（見 docs/lesson-generation-workflow.md）。只含指令，不含教材原文。
#
# 用法：tools/dabutie/rebuild_115b_hanlin.sh 115BG3H            # 整冊
#       LESSONS="4 5" tools/dabutie/rebuild_115b_hanlin.sh 115BG6H   # 只重建部分課次
# 只動指定課次的 JSON；跨冊共用的索引（course-index、hanzi、char-index、review）另跑。
set -euo pipefail
APP="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
VOL="${1:?請給冊別：115BG3H 或 115BG6H}"
case "$VOL" in 115BG3H) ALL="1 2 3 4 5 6 7 8 9 10 11 12";; 115BG6H) ALL="1 2 3 4 5 6 7 8 9";; *) echo "不支援 $VOL" >&2; exit 2;; esac
WORK="${WORK:-$HOME/mandarin-work/$VOL}"
cd "$APP"
python3 tools/dabutie/check_textbook_source.py --volume "$VOL" --lessons ${LESSONS:-$ALL}  # 有一條查不到 115 依據就中止
for n in ${LESSONS:-$ALL}; do
  nn=$(printf "%02d" "$n")
  out="public/data/$VOL/lesson$nn.json"
  python3 tools/dabutie/import_lesson.py --volume "$VOL" --lesson "$n" --work "$WORK" --out "$out"
  if [ -f "$WORK/rewrites/lesson$nn.json" ]; then
    python3 tools/dabutie/apply_rewrites.py "$WORK/rewrites/lesson$nn.json" "$out"
  fi
done
if [ "$VOL" = 115BG3H ] && [ -z "${SKIP_LINK:-}" ]; then python3 tools/dabutie/link_shared_illustrations.py --volume "$VOL"; fi  # 重建會清掉成語共用插圖欄位
python3 tools/dabutie/mark_pending_images.py --volume "$VOL"  # 沒有圖檔的位置標待補圖；圖檔補上後重跑就接回
echo "重建完成：$VOL（${LESSONS:-$ALL}）"
echo "接著跑：node scripts/sync-review-coverage.mjs --write（重建會清掉舊字新詞索引）"
