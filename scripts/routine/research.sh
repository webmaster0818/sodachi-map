#!/bin/bash
# 事業所ページ「送迎・対象・活動内容（公式サイトで確認）」の拡大（施主 mi26rock 2026-12-21「進めて良いです！」msg 1584569999077670985）。
# launchd com.mediax.job-houday-research から毎日 13:10 に `research.sh [N]`（既定100件）。検索に出している1,337件が埋まったら何もしない。
# research.py → build → 見本ページに欄があるか → precheck → commit(data/research.json だけ) → push を && でつなぐ → origin/main 着弾確認 → 本番200確認。
# Discord には投稿しない（報告は常駐セッション）。git add -A は使わない。
set -uo pipefail
export PATH=/opt/homebrew/bin:$HOME/.bun/bin:/usr/bin:/bin:/usr/local/bin:/usr/sbin:/sbin:$PATH
HERE="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$HERE/../.." && pwd)"; WS="$(cd "$REPO/.." && pwd)"
W="${HOUDAY_ROUTINE_DIR:-$WS/growth/mi26rock/houday-routine}"; export HOUDAY_ROUTINE_DIR="$W"
N="${1:-100}"; ORIGIN=https://houday-sagashi.com
TOKEN_FILE="$WS/secrets/claude-oauth-token.txt"
if [ -z "${CLAUDE_CODE_OAUTH_TOKEN:-}" ] && [ -r "$TOKEN_FILE" ]; then _t="$(tr -d ' \t\r\n' < "$TOKEN_FILE")"; [ -n "$_t" ] && export CLAUDE_CODE_OAUTH_TOKEN="$_t"; fi
mkdir -p "$W/logs"; exec >> "$W/logs/research-$(date +%F).log" 2>&1
log() { echo "[$(date '+%F %T')] $*"; }
status() { echo "$(date '+%F %T')	research	$1" >> "$W/status.tsv"; notify "$1"; }
# 結果を施主のチャンネルへ報告（12/22 に報告が無く nightwatch 指摘 → 12/23 追加）。SKIP は報告しない
notify() {
  case "$1" in SKIP*) return 0;; esac
  python3 - "$1" <<'PYEOF' || true
import sys, json, os, re, urllib.request
st = sys.argv[1]
env = open(os.path.expanduser("~/.claude/channels/discord/.env")).read()
tok = re.search(r"DISCORD_BOT_TOKEN=(\S+)", env).group(1).strip('"')
m = re.match(r"OK \+(\d+)/(\d+) left=(\d+) (\w+)", st)
if m:
    msg = (f"<@837853430738452480> 【事業所の公式サイト調べ・毎日13時】✅ 調べた{m.group(2)}件のうち{m.group(1)}事業所に「送迎・対象・活動内容（公式サイトで確認）」を追加しました（commit {m.group(4)}・本番反映を確認済み）。"
           f"残り{m.group(3)}件。公式の記載を引用できなかった事業所は載せていません。")
else:
    msg = f"<@837853430738452480> 【事業所の公式サイト調べ・毎日13時】⚠️ 今日の回は完了していません（{st}）。原因を確認して、このチャンネルで報告します。"
req = urllib.request.Request("https://discord.com/api/v10/channels/1552707598871171276/messages",
    data=json.dumps({"content": msg, "allowed_mentions": {"users": ["837853430738452480"]}}).encode(), method="POST")
req.add_header("Authorization", "Bot " + tok); req.add_header("Content-Type", "application/json")
req.add_header("User-Agent", "DiscordBot (local, 1.0)")
urllib.request.urlopen(req, timeout=30)
PYEOF
}
# run.sh と同じロック（同時に commit しない）
if ! mkdir "$W/.lock" 2>/dev/null; then
  if [ -n "$(find "$W/.lock" -maxdepth 0 -mmin +360 2>/dev/null)" ]; then rmdir "$W/.lock"; mkdir "$W/.lock" || exit 1; else log "run.sh 実行中のため終了"; status "SKIP locked"; exit 0; fi
fi
trap 'rmdir "$W/.lock" 2>/dev/null' EXIT
cd "$REPO" || exit 1
[ "$(git rev-parse --abbrev-ref HEAD)" = main ] || { log "main 以外"; status "ABORT branch"; exit 1; }
git diff --quiet && git diff --cached --quiet || { log "未commitの変更あり → 中止"; git status --short | head; status "ABORT dirty"; exit 1; }
git pull -q --ff-only origin main || { status "ABORT pull"; exit 1; }
python3 "$HERE/research.py" run "$N" || { git checkout -- data/research.json; status "FAIL research.py"; exit 1; }
P="$W/research-pending.json"
DONE=$(python3 -c "import json;print(len(json.load(open('$P'))['done']))")
OKN=$(python3 -c "import json;print(len(json.load(open('$P'))['ok']))")
LEFT=$(python3 -c "import json;print(json.load(open('$P'))['left'])")
SAMPLES=$(python3 -c "import json;print(' '.join(json.load(open('$P'))['ok'][:3]))")
if [ "$DONE" = 0 ]; then log "対象なし（残り $LEFT）"; status "NONE left=$LEFT"; exit 0; fi
if git diff --quiet -- data/research.json; then status "NONE nochange"; exit 0; fi
if ! bash "$WS/precheck-tools/buildlock.sh" npm run build > "$W/logs/research-build-$(date +%F).log" 2>&1; then
  log "build 失敗 → 戻す"; git checkout -- data/research.json; status "FAIL build"; exit 1; fi
for i in $SAMPLES; do grep -q "公式サイトで確認" "out/facility/$i/index.html" || { log "out/facility/$i に欄が無い → 戻す"; git checkout -- data/research.json; status "FAIL out-check $i"; exit 1; }; done
BEFORE=$(git rev-parse HEAD); rm -rf /tmp/houday-research-mirror
git add -- data/research.json && \
  python3 "$WS/precheck-tools/mirror_flat.py" out /tmp/houday-research-mirror > "$W/logs/research-precheck-$(date +%F).log" 2>&1 && \
  python3 "$WS/site-precheck.py" /tmp/houday-research-mirror --origin "$ORIGIN" >> "$W/logs/research-precheck-$(date +%F).log" 2>&1 && \
  git commit -q -m "事業所ページの「送迎・対象・活動内容（公式サイトで確認）」を${OKN}事業所に追加（$(date +%-m/%-d)確認・調べた${DONE}件のうち公式の記載を引用できたもの）

- 公式サイトの本文にそのまま有る文だけを引用・出典URL・確認日つきで掲載。書かれていない項目は「公式サイトでは確認できませんでした」
- 同じ事業所か確かめられないもの・記載のないものは載せない（data/research.json に status を記録）
- 施主 mi26rock 12/21「進めて良いです！」・検索に出している事業所の残り ${LEFT} 件
- 確認用: $(echo $SAMPLES | sed "s#\([0-9][0-9]*\)#$ORIGIN/facility/\1/#g")

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && \
  git push -q origin main
rc=$?
if [ $rc != 0 ]; then log "precheck/commit/push 失敗 (code $rc)"; tail -20 "$W/logs/research-precheck-$(date +%F).log"
  [ "$(git rev-parse HEAD)" != "$BEFORE" ] && git reset -q --mixed "$BEFORE"; git checkout -- data/research.json; status "FAIL precheck/push"; exit 1; fi
git fetch -q origin main
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { status "FAIL not-on-origin"; exit 1; }
log "origin/main 着弾 $(git rev-parse --short HEAD) ok=$OKN done=$DONE left=$LEFT"
ok=0
for t in $(seq 1 45); do
  ok=0; for i in $SAMPLES; do curl -s --max-time 20 "$ORIGIN/facility/$i/" | grep -q "公式サイトで確認" && ok=$((ok+1)); done
  [ "$ok" = "$(echo $SAMPLES | wc -w | tr -d ' ')" ] && break; sleep 60
done
if [ "$ok" = "$(echo $SAMPLES | wc -w | tr -d ' ')" ]; then status "OK +$OKN/$DONE left=$LEFT $(git rev-parse --short HEAD) $SAMPLES"
else status "WARN prod-not-reflected +$OKN/$DONE $(git rev-parse --short HEAD)"; fi
