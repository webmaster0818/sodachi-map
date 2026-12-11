# -*- coding: utf-8 -*-
"""⑤ 金曜の週次まとめ（下書き）：reports/weekly-<日付>.md に書く。Discord には投稿しない（人が確認して出す）。

中身：この7日間に追加した個別ページ（件数・確認用URL）、個別ページの総数、撮影の除外、キュー残り、
リンク確認・WAM 差分の報告の有無、GSC（https://houday-sagashi.com/・secrets/gsc-token.json）の表示回数・クリック。
gsc-api/venv の python（3.9）で動かす。
"""
import os, json, glob, datetime, collections
from common import WS, W, REPORTS, QUEUE, PUBLOG, jload, page_ids

today = datetime.date.today()
start = today - datetime.timedelta(days=6)
pub = [json.loads(l) for l in open(PUBLOG, encoding='utf-8')] if os.path.exists(PUBLOG) else []
week = [p for p in pub if p['date'] >= start.isoformat()]
q = jload(QUEUE, [])
ready = [e for e in q if e['status'] == 'ready']
ready_ids = {k.split(':')[0] for e in ready for k in e['matched']}
total = len(page_ids())

# 撮影（補充）の除外：この週に作ったバッチ
shot = collections.Counter(); excl = collections.Counter()
for f in glob.glob(os.path.join(W, 'batches', 'r*', 'final.json')):
    b = os.path.basename(os.path.dirname(f))[1:]
    if b >= start.strftime('%Y%m%d'):
        for r in jload(f, []):
            shot['urls'] += 1
            if r['verdict'] == 'accepted': shot['accepted'] += 1
            else: excl[r['verdict']] += 1

# GSC
gsc = None; gsc_err = ''
try:
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    c = Credentials.from_authorized_user_file(os.path.join(WS, 'secrets', 'gsc-token.json'))
    s = build('searchconsole', 'v1', credentials=c, cache_discovery=False)
    def q_(a, b, dims=None, limit=10):
        body = {'startDate': a.isoformat(), 'endDate': b.isoformat()}
        if dims: body.update({'dimensions': dims, 'rowLimit': limit})
        return s.searchanalytics().query(siteUrl='https://houday-sagashi.com/', body=body).execute().get('rows', [])
    # GSC は 2〜3 日遅れ。直近7日（3日前まで）と、その前の7日
    e1 = today - datetime.timedelta(days=3); s1 = e1 - datetime.timedelta(days=6)
    e0 = s1 - datetime.timedelta(days=1); s0 = e0 - datetime.timedelta(days=6)
    cur = (q_(s1, e1) or [{}])[0]; prev = (q_(s0, e0) or [{}])[0]
    fac = q_(s1, e1, ['page'], 25000)
    facp = [r for r in fac if '/facility/' in r['keys'][0]]
    top = q_(s1, e1, ['query'], 10)
    gsc = dict(s1=s1, e1=e1, s0=s0, e0=e0, cur=cur, prev=prev, facp=facp, top=top)
except Exception as ex:
    gsc_err = str(ex)[:200]

L = ['# 放デイさがし 週次まとめ（下書き）%s' % today.isoformat(), '',
     '※ 下書きです。Discord には投稿していません。確認してから報告してください。', '',
     '## 個別ページの追加（%s〜%s）' % (start.strftime('%-m/%-d'), today.strftime('%-m/%-d')), '',
     '- 追加：%d 件（%d 回）' % (sum(p['pages'] for p in week), len(week)),
     '- 個別ページの総数：%s 件' % format(total, ','),
     '- 公開待ち（判定済み）：%d URL・事業所 約 %d 件' % (len(ready), len(ready_ids))]
for p in week:
    L.append('  - %s：%d 件（%s）確認用 %s' % (p['date'], p['pages'], '・'.join(p['prefs']), ' '.join('https://houday-sagashi.com/facility/%s/' % i for i in p['samples'][:2])))
L += ['', '## 撮影・除外（この週の補充分）', '']
if shot:
    L.append('- 撮影 %d URL／採用 %d／除外 %d' % (shot['urls'], shot['accepted'], sum(excl.values())))
    L.append('- 除外の内訳：' + '、'.join('%s %d' % (k, v) for k, v in excl.most_common()))
else:
    L.append('- この週の新規撮影なし（12/11 撮影分の公開待ちから追加）')
L += ['', '## 報告ファイル（今週）', '']
for f in sorted(glob.glob(os.path.join(REPORTS, '*'))):
    try: d = datetime.date.fromtimestamp(os.path.getmtime(f))
    except Exception: continue
    if d >= start and not os.path.basename(f).startswith('weekly-'):
        L.append('- ' + f)
L += ['', '## Search Console（https://houday-sagashi.com/）', '']
if gsc:
    def v(r, k): return r.get(k, 0)
    L.append('- %s〜%s：表示 %s・クリック %s（前の7日 表示 %s・クリック %s）' % (
        gsc['s1'].strftime('%-m/%-d'), gsc['e1'].strftime('%-m/%-d'), format(int(v(gsc['cur'], 'impressions')), ','), format(int(v(gsc['cur'], 'clicks')), ','),
        format(int(v(gsc['prev'], 'impressions')), ','), format(int(v(gsc['prev'], 'clicks')), ',')))
    L.append('- うち個別ページ（/facility/）：表示のあったページ %d・表示 %s・クリック %s' % (
        len(gsc['facp']), format(int(sum(r['impressions'] for r in gsc['facp'])), ','), format(int(sum(r['clicks'] for r in gsc['facp'])), ',')))
    L.append('- クリックの多い検索語（表示回数）：' + '、'.join('%s（%d）' % (r['keys'][0], r['impressions']) for r in gsc['top'][:5]))
    L.append('- 注：検索語別の合計は匿名化で少なく出る。総数はページ・日付の集計を正とする')
else:
    L.append('- 取得できず：' + gsc_err)
os.makedirs(REPORTS, exist_ok=True)
p = os.path.join(REPORTS, 'weekly-%s.md' % today.isoformat())
open(p, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print(p)
