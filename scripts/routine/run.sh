#!/bin/bash
# houday-sagashi.com の定時ルーチン（2026-12-11 施主 mi26rock 承認）。launchd com.mediax.job-houday-routine から毎朝 06:30 に `run.sh auto`。
#   ① daily      キュー（判定済みの画面）から最大 N 事業所（既定 25・12/14 に 50 から変更）の個別ページを追加 → build → precheck → push → origin/main 着弾確認 → 本番 200 確認
#                キューが少なくなったら refill.sh で撮影・判定・目視（claude -p）してキューに足す
#   ③ linkcheck  月曜：個別ページのある事業所の公式URLを再確認し reports/linkcheck-<日付>.md に書く（何も直さない・消さない）
#   ④ wam        毎日：WAM NET の新しいファイルが出ていないか確認。出たら（または毎月1日）取得して差分を reports/wam-diff-*.md に書く（反映は施主確認後）
#   ⑤ weekly     金曜：週次まとめの下書きを reports/weekly-<日付>.md に書く（Discord には投稿しない）
# 作業フォルダ：~/.openclaw/workspace/growth/mi26rock/houday-routine（queue.json・backlog/・batches/・reports/・logs/）
# 守ること：git add -A は使わない（明示 add）／build → precheck → push は && でつなぐ／lib/data.ts は触らない／Discord に投稿しない／
#           ASP の計測リンクは開かない／out/ は 19,000 ファイル未満。
# usage: run.sh auto | daily [N] | linkcheck | wam [--force] | weekly | refill [max_urls]
set -uo pipefail
export PATH=/opt/homebrew/bin:$HOME/.bun/bin:/usr/bin:/bin:/usr/local/bin:/usr/sbin:/sbin:$PATH
export CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=2700000
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$HERE/../.." && pwd)"
WS="$(cd "$REPO/.." && pwd)"
W="${HOUDAY_ROUTINE_DIR:-$WS/growth/mi26rock/houday-routine}"
export HOUDAY_ROUTINE_DIR="$W"
N_DEFAULT="${HOUDAY_DAILY_N:-25}"   # 2026-12-14 施主 mi26rock「含んでます 進めて」で 50→25
ORIGIN=https://houday-sagashi.com
mkdir -p "$W/logs" "$W/reports"
LOG="$W/logs/$(date +%F).log"
# 長期トークンがあれば使う（run-scheduled-job.sh と同じ）
TOKEN_FILE="$WS/secrets/claude-oauth-token.txt"
if [ -z "${CLAUDE_CODE_OAUTH_TOKEN:-}" ] && [ -r "$TOKEN_FILE" ]; then
  _tok="$(tr -d ' \t\r\n' < "$TOKEN_FILE")"; [ -n "$_tok" ] && export CLAUDE_CODE_OAUTH_TOKEN="$_tok"; unset _tok
fi

log() { echo "[$(date '+%F %T')] $*"; }
status() { echo "$(date '+%F %T')	$1	$2" >> "$W/status.tsv"; }   # 週次まとめ・人の確認用（1行1結果）

lock() {
  if ! mkdir "$W/.lock" 2>/dev/null; then
    # 6時間より古いロックは前回の異常終了とみなして外す
    if [ -n "$(find "$W/.lock" -maxdepth 0 -mmin +360 2>/dev/null)" ]; then rmdir "$W/.lock"; mkdir "$W/.lock" || exit 1
    else log "別の run.sh が実行中のため終了"; exit 0; fi
  fi
  trap 'rmdir "$W/.lock" 2>/dev/null' EXIT
}

ready_count() { python3 -c "import json;print(sum(1 for e in json.load(open('$W/queue.json')) if e['status']=='ready'))" 2>/dev/null || echo 0; }

daily() {
  local N="${1:-$N_DEFAULT}" rc
  cd "$REPO" || return 1
  if [ "$(git rev-parse --abbrev-ref HEAD)" != main ]; then log "main 以外のブランチ（$(git rev-parse --abbrev-ref HEAD)）のため中止"; status daily "ABORT branch"; return 1; fi
  if ! git diff --quiet || ! git diff --cached --quiet; then log "未commitの変更があるため中止（他の作業中の可能性）"; git status --short | head; status daily "ABORT dirty"; return 1; fi
  git pull -q --ff-only origin main || { log "pull 失敗"; status daily "ABORT pull"; return 1; }
  [ -d out ] || bash "$WS/precheck-tools/buildlock.sh" npm run build > "$W/logs/build-pre.log" 2>&1
  python3 "$HERE/publish.py" apply "$N"; rc=$?
  if [ $rc = 4 ]; then log "キューが空 → 補充"; bash "$HERE/refill.sh"; python3 "$HERE/publish.py" apply "$N"; rc=$?; fi
  if [ $rc = 3 ]; then log "STOP: out/ のファイル数上限"; status daily "STOP out-limit"; return 0; fi
  if [ $rc != 0 ]; then log "追加なし (code $rc)"; status daily "NONE code=$rc"; return 0; fi
  local P="$W/pending.json"
  local NEWN SAMPLES PREFS SDATES
  NEWN=$(python3 -c "import json;print(len(json.load(open('$P'))['newids']))")
  SAMPLES=$(python3 -c "import json;print(' '.join(json.load(open('$P'))['samples']))")
  PREFS=$(python3 -c "import json;print('・'.join(json.load(open('$P'))['prefs']))")
  SDATES=$(python3 -c "import json;print('・'.join(d[5:].replace('-','/').lstrip('0') for d in json.load(open('$P'))['shot_dates']))")
  # build（同時ビルド制限つき）
  if ! bash "$WS/precheck-tools/buildlock.sh" npm run build > "$W/logs/build-$(date +%F).log" 2>&1; then
    log "build 失敗 → 元に戻す"; python3 "$HERE/publish.py" rollback; status daily "FAIL build"; return 1; fi
  local NF; NF=$(find out -type f | wc -l | tr -d ' ')
  log "out files $NF"
  if [ "$NF" -ge 19000 ]; then log "out/ が 19,000 ファイル以上 → 元に戻す"; python3 "$HERE/publish.py" rollback; status daily "STOP out=$NF"; return 1; fi
  for i in $SAMPLES; do
    [ -f "out/facility/$i/index.html" ] && grep -q "/facility/$i/</loc>" out/sitemap.xml || { log "out に $i が無い/sitemap に無い → 元に戻す"; python3 "$HERE/publish.py" rollback; status daily "FAIL out-check $i"; return 1; }
  done
  # 明示 add（git add -A は使わない）
  local FILES=(lib/shots.json lib/shot-dates.json)
  while IFS= read -r f; do FILES+=("$f"); done < <(python3 -c "import json;[print(w) for w in json.load(open('$P'))['webps']]")
  while IFS= read -r f; do FILES+=("$f"); done < <(git status --porcelain -- 'docs/ss-excluded-*.md' | awk '{print $2}')
  local MSG="事業所の個別ページを${NEWN}件追加（${PREFS}・公式サイト画面は ${SDATES} 撮影・日次ルーチン①）

- 判定済み（自動判定＋子どもの写真の目視）で公開待ちだった画面から、上限 ${N} 件ぶんを追加
- sitemap の個別ページ lastmod は撮影日
- 確認用: $(echo $SAMPLES | sed "s#\([0-9][0-9]*\)#$ORIGIN/facility/\1/#g")

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
  local BEFORE; BEFORE=$(git rev-parse HEAD)
  rm -rf /tmp/houday-routine-mirror
  # precheck と push は && で1本につなぐ（途中で落ちたら push しない）
  git add -- "${FILES[@]}" && \
    python3 "$WS/precheck-tools/mirror_flat.py" out /tmp/houday-routine-mirror > "$W/logs/precheck-$(date +%F).log" 2>&1 && \
    python3 "$WS/site-precheck.py" /tmp/houday-routine-mirror --origin "$ORIGIN" >> "$W/logs/precheck-$(date +%F).log" 2>&1 && \
    git commit -q -m "$MSG" && \
    git push -q origin main
  rc=$?
  if [ $rc != 0 ]; then
    log "precheck / commit / push のどこかで失敗 (code $rc) → 元に戻す。$W/logs/precheck-$(date +%F).log を確認"
    tail -20 "$W/logs/precheck-$(date +%F).log"
    [ "$(git rev-parse HEAD)" != "$BEFORE" ] && git reset -q --mixed "$BEFORE"
    git reset -q -- "${FILES[@]}"
    python3 "$HERE/publish.py" rollback; status daily "FAIL precheck/push"; return 1
  fi
  git fetch -q origin main
  if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then log "origin/main に着いていない"; status daily "FAIL not-on-origin"; return 1; fi
  log "origin/main に着弾: $(git rev-parse --short HEAD)"
  python3 "$HERE/publish.py" commit
  # 本番確認：Cloudflare Pages のビルドを待って4件が 200・noindex なしになるまで（最大30分）
  local ok=0 t
  for t in $(seq 1 30); do
    ok=0
    for i in $SAMPLES; do
      h=$(curl -sI -L --max-time 20 "$ORIGIN/facility/$i/")
      code=$(echo "$h" | awk 'toupper($1) ~ /^HTTP/{c=$2} END{print c}')
      if [ "$code" = 200 ] && ! echo "$h" | grep -qi '^x-robots-tag:.*noindex'; then ok=$((ok+1)); fi
    done
    [ "$ok" = "$(echo $SAMPLES | wc -w | tr -d ' ')" ] && break
    sleep 60
  done
  for i in $SAMPLES; do log "prod $(curl -s -o /dev/null -w '%{http_code}' "$ORIGIN/facility/$i/") $ORIGIN/facility/$i/"; done
  if [ "$ok" = "$(echo $SAMPLES | wc -w | tr -d ' ')" ]; then status daily "OK +$NEWN pages $(git rev-parse --short HEAD)"
  else log "本番で 200 にならない（CF Pages のビルドが発火していない可能性）"; status daily "WARN prod-not-200 +$NEWN $(git rev-parse --short HEAD)"; fi
  # 明日以降の分が少なければ補充（撮影→判定→目視。公開は翌日以降）
  if [ "$(ready_count)" -lt 30 ]; then log "キュー残り $(ready_count) URL → 補充"; bash "$HERE/refill.sh"; status refill "code=$? ready=$(ready_count)"; fi
}

linkcheck() { if [ -e "$HOME/.openclaw/STOP-houday-linkcheck" ]; then log "linkcheck skipped (STOP flag・取得の決まり確認中 12/30 tomomi-2)"; status linkcheck "STOP flag"; return 0; fi; python3 "$HERE/linkcheck.py"; status linkcheck "code=$?"; }
wam() { if [ -e "$HOME/.openclaw/STOP-houday-wam" ]; then log "wam skipped (STOP flag・WAM の利用条件確認中 12/30 tomomi-2)"; status wam "STOP flag"; return 0; fi; python3 "$HERE/wam_check.py" "$@"; status wam "code=$?"; }
weekly() { "$WS/gsc-api/venv/bin/python" -W ignore "$HERE/weekly_report.py"; status weekly "code=$?"; }

CMD="${1:-auto}"; shift || true
lock
{
  log "=== $CMD start"
  case "$CMD" in
    auto)
      wam
      daily
      [ "$(date +%u)" = 1 ] && linkcheck
      [ "$(date +%u)" = 5 ] && weekly
      ;;
    daily) daily "$@" ;;
    linkcheck) linkcheck ;;
    wam) wam "$@" ;;
    weekly) weekly ;;
    refill) bash "$HERE/refill.sh" "$@" ;;
    *) echo "usage: $0 auto|daily [N]|linkcheck|wam [--force]|weekly|refill [max]"; exit 2 ;;
  esac
  log "=== $CMD end"
} >> "$LOG" 2>&1
