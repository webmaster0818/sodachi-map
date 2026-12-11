#!/bin/bash
# 補充：キューが減ったら、まだ撮影していない公式URLを 12/11 と同じ手順で撮影・判定してキューに足す。
#   mktargets → 撮影（3並行・2.5秒待ち）→ 失敗/30KB未満を7秒待ちで撮り直し → 人物検出 → 自動判定 → 目視（claude -p）→ キューへ
# 目視が済まなかった（claude が落ちた・review-done が無い）ときはキューに入れない＝何も公開されない側に倒す。
# usage: refill.sh [max_urls=300]
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
W="${HOUDAY_ROUTINE_DIR:-$(cd "$HERE/../../.." && pwd)/growth/mi26rock/houday-routine}"
MAXU="${1:-300}"
D=$(date +%F); B="$W/batches/r$(date +%Y%m%d-%H%M)"   # 同じ日に2回動いても前のバッチを上書きしない
mkdir -p "$B"
cp "$HERE/shoot.mjs" "$HERE/judge.py" "$HERE/mksheets.py" "$B/"
echo "== refill $D → $B"
python3 "$HERE/mktargets.py" "$B" "$MAXU" || exit 1
N=$(python3 -c "import json;print(len(json.load(open('$B/targets.json'))))")
if [ "$N" = 0 ]; then echo "REFILL_POOL_EMPTY: まだ撮影していない公式URLが無い（WAM データ更新の反映待ち）"; exit 5; fi
cd "$B"
for p in 0 1 2; do node shoot.mjs $p 3 2500 targets.json $p > log$p.txt 2>&1 & done; wait
# 撮り直し：開けなかったもの・30KB未満のもの（12/11 の retry と同じ 7 秒待ち）
python3 - <<'PY'
import json,glob
m={}
for p in sorted(glob.glob('meta-*.jsonl')):
    for l in open(p):
        r=json.loads(l); m[r['hash']]=r
T=json.load(open('targets.json'))
R=[t for t in T if t['hash'] in m and (not m[t['hash']].get('ok') or (m[t['hash']].get('png') or 0)<30000)]
json.dump(R,open('retry.json','w'),ensure_ascii=False)
print('retry',len(R))
PY
node shoot.mjs 0 1 7000 retry.json r1 > logr1.txt 2>&1
[ -x "$W/bin/people2" ] || swiftc -O "$HERE/people2.swift" -o "$W/bin/people2"
bash "$HERE/people_run.sh" "$B" "$W/bin/people2"
python3 judge.py
python3 mksheets.py a
NS=$(python3 -c "import json;print(len(json.load(open('review-a/index.json'))))")
if [ "$NS" != 0 ]; then
  claude -p "放デイさがし（houday-sagashi.com）の公式サイト画面の目視検品です。$B/review-a/ にある一覧画像（*.png、1枚に最大16画面、各画面の左上に赤字で「#番号 hash先頭6桁 事業所名」）を全部 Read で見てください。対応表は $B/review-a/index.json。

外す基準（2026-11-30・12/11 と同じ）：
- child_photo：子ども（または人）の写真が写っている。顔・後ろ姿・手・小さく写った人影も含む。イラストは可。迷ったら外す（最優先・見落とし厳禁）
- blank：空白・読み込み途中・スプラッシュ
- overlay：ポップアップ・広告・Cookie 同意などが画面を覆う
- not_facility：別業種・移転告知・地域ポータル・ドメイン販売など、その事業所のサイトでない
- generic_page：事業所ではなく法人・病院・社協などの総合ページ
- municipal_page：自治体のページ
- closure_check：閉所・休止・廃止の告知が見える
小さくて判断できない画面は python3 で $B/raw/<hash>.png（hash は index.json で引ける）を切り出して拡大して確認してよい（出力は $B/zoom/ に）。

結果：外すものだけを $B/review-drops.txt に1行ずつ「<シート名(拡張子なし)> #<番号> <hash6> <理由>」で書く（例：a001 #7 97dbfc child_photo）。外すものが無くても空のファイルを作る。
全シートを見終えたら最後に $B/review-done を作る（中身は見たシート数）。見終えていなければ作らない。
ほかのファイル・リポは触らない。Discord には投稿しない。URL は開かない。" \
    --allowedTools "Read Write Bash(python3:*) Bash(mkdir:*)" > review-claude.log 2>&1
  echo "review exit $?"
else
  : > review-drops.txt; echo 0 > review-done
fi
python3 "$HERE/enqueue.py" "$B" "$D"
