# -*- coding: utf-8 -*-
"""補充：自動判定（judge.json）で採用、かつ目視（review-drops.txt）で外さなかった画面をキューに入れる。除外一覧の文書も書く。

usage: enqueue.py <batch_dir> <shot_date YYYY-MM-DD>
前提：<batch_dir>/review-done があること（目視の担当が全シートを見終えた印）。採用候補が1件でも目視シートに載っていなければ止まる。
review-drops.txt の形式は 12/11 と同じ「<sheet> #<n> <hash6> <理由>」。理由は child_photo / blank / overlay / not_facility /
generic_page / municipal_page / closure_check。
除外の一覧は docs/ss-excluded-<バッチ名 r日付-時刻>.md（12/4・12/11 の手作業分の文書は上書きしない）（次の公開と一緒に commit される）。乗っ取り・閉所の疑いは reports/ に施主確認用として出す。
"""
import json, glob, os, sys, subprocess, collections
from common import REPO, W, QUEUE, BACKLOG, REPORTS, PN, jload, jsave

bdir, DATE = sys.argv[1], sys.argv[2]
os.chdir(bdir)
if not os.path.exists('review-done'):
    sys.exit('review-done が無い：目視が済んでいないのでキューに入れない')
J = jload('judge.json')
acc = [r for r in J if r['verdict'] == 'accepted']
reviewed = {h for f in glob.glob('review-*/index.json') for v in jload(f).values() for h in v}
missing = [r['hash'] for r in acc if r['hash'] not in reviewed]
if missing:
    sys.exit('目視シートに載っていない採用候補 %d 件：%s' % (len(missing), missing[:5]))
drops = {}
if os.path.exists('review-drops.txt'):
    for l in open('review-drops.txt', encoding='utf-8'):
        p = l.split()
        if len(p) >= 4: drops[p[2]] = p[3]
assert max(collections.Counter(r['hash'][:6] for r in acc).values() or [1]) == 1
for r in J:
    if r['verdict'] == 'accepted' and r['hash'][:6] in drops:
        r['verdict'] = 'visual_' + drops[r['hash'][:6]]
q = jload(QUEUE, []); have = {e['hash'] for e in q}; n = 0
for r in J:
    if r['verdict'] != 'accepted' or r['hash'] in have: continue
    out = os.path.join(BACKLOG, r['hash'] + '.webp')
    subprocess.run(['cwebp', '-quiet', '-q', '68', '-m', '6', '-resize', '640', '400', 'raw/%s.png' % r['hash'], '-o', out], check=True)
    q.append({'hash': r['hash'], 'url': r['url'], 'pref': r['pref'], 'city': r['city'], 'facs': r['facs'], 'matched': r['matched'],
              'title': r.get('title', ''), 'final': r.get('final', ''), 'shot_date': DATE, 'source': os.path.basename(bdir.rstrip('/')),
              'status': 'ready'})
    n += 1
jsave(QUEUE, q)
jsave('final.json', J)

LABEL = {'child_photo_auto':'子どもの写真（自動検出）','visual_child_photo':'子どもの写真（目視）','name_mismatch_corp_only':'事業所名が画面に無い（法人名のみ）','name_mismatch':'事業所名も法人名も画面に無い','open_failed':'開けない（DNS・TLS・タイムアウト等）','http_error':'HTTPエラー（403/404等）','cookie_overlay':'Cookie同意バナーが画面を覆う','visual_blank':'空白・読み込み途中・スプラッシュ（目視）','visual_overlay':'ポップアップ・広告等が画面を覆う（目視）','visual_not_facility':'別業種・移転告知・地域ポータル等（目視）','visual_generic_page':'事業所でなく法人・病院・社協等の総合ページ（目視）','visual_municipal_page':'自治体のページ（目視）','municipal_page':'自治体のページ','municipal_top':'自治体のページ','empty_title':'title が空','blank':'空白画面','parking_or_closed':'ドメイン期限切れ・閉所等の告知','small_image':'画像30KB未満（7秒待ち再撮影後も）','park_title':'title がエラー・サーバー既定等','short_text':'本文がほぼ無い','bad_title':'title が指定パターンに一致（403/404/準備中/ドメイン等）','adult_gambling_or_unrelated':'ギャンブル・アダルト等の語（乗っ取り含む）','visual_closure_check':'閉所・廃止の確認が要る（目視）','portal_sns':'ポータル・SNS'}
rej = [r for r in J if r['verdict'] != 'accepted']
acc = [r for r in J if r['verdict'] == 'accepted']
ids = {k.split(':')[0] for r in acc for k in r['matched']}
c = collections.Counter(LABEL.get(r['verdict'], r['verdict']) for r in rej)
def cl(s): return (s or '').replace('|', '／').replace('\n', ' ')[:60]
ymd = DATE.replace('-', '')
L = ['# 公式サイト画面の撮影で外したURL（%s 撮影分・日次ルーチンの補充）' % DATE, '',
     '対象：公式URLがあり、画面も個別ページもまだ無く、これまでに撮影していない事業所の URL %s 件（同じURLはまとめた）。' % format(len(J), ','), '',
     '採用 %s URL（個別ページを作る候補の事業所 %s 件。日次の上限に合わせて順に公開する）／除外 %s URL。除外したURLの事業所は、これまでどおりイメージ画像のまま表示する。'
     % (format(len(acc), ','), format(len(ids), ','), format(len(rej), ',')), '',
     '子どもの写真（顔・姿・手など）が写る画面は 2026-11-30 の方針どおり外した（自動検出のあと、採用候補を全件目視）。', '',
     '## 理由別の件数', '', '| 理由 | 件数 |', '|---|---:|']
for v, k in c.most_common(): L.append('| %s | %s |' % (v, format(k, ',')))
L += ['', '## 一覧', '', '| 理由 | 都道府県 | URL | 事業所 | title / エラー |', '|---|---|---|---|---|']
for r in sorted(rej, key=lambda r: (LABEL.get(r['verdict'], r['verdict']), r['pref'], r['url'])):
    names = ' / '.join(dict.fromkeys(f['name'] for f in r['facs']))
    L.append('| %s | %s | %s | %s | %s |' % (LABEL.get(r['verdict'], r['verdict']), PN[r['pref']], cl(r['url']), cl(names),
             cl(r.get('err') or r.get('title') or (str(r.get('status')) if r.get('status') else ''))))
open(os.path.join(REPO, 'docs', 'ss-excluded-%s.md' % os.path.basename(bdir.rstrip('/'))), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
# 施主確認用：乗っ取り・期限切れ・閉所の疑い（リンクは自動では外さない）
sus = [r for r in J if r['verdict'] in ('adult_gambling_or_unrelated', 'parking_or_closed', 'visual_closure_check', 'visual_not_facility')]
R = ['# 撮影 %s：乗っ取り・期限切れ・閉所の疑い（施主確認用・未対応）' % DATE, '',
     'lib/data.ts のリンク削除・掲載除外は自動ではしていない。画面は %s/raw/<hash>.png で確認できる。' % bdir, '',
     '| 理由 | 都道府県 | 事業所 | URL | title | hash |', '|---|---|---|---|---|---|']
for r in sus:
    R.append('| %s | %s | %s | %s | %s | %s |' % (LABEL.get(r['verdict'], r['verdict']), PN[r['pref']], cl(' / '.join(f['name'] for f in r['facs'])), r['url'], cl(r.get('title')), r['hash']))
os.makedirs(REPORTS, exist_ok=True)
open(os.path.join(REPORTS, 'shoot-suspects-%s.md' % DATE), 'w', encoding='utf-8').write('\n'.join(R) + '\n')
print('enqueued', n, 'accepted urls', len(acc), 'ids', len(ids), 'rejected', len(rej), 'suspects', len(sus))
