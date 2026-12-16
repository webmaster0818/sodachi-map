# -*- coding: utf-8 -*-
"""index-policy.json を作る（2026-12-16 施主 mi26rock「組み合わせて進めてください」A＋B）。
12/14〜のサイト全体の順位下落（December 2026 spam update 後）を受けて、検索に出す（index）ページを絞る。
  A 事業所の個別ページ：GSC 表示回数（2026-11-18〜12-16）が 5 以上のものだけ index。それ以外は noindex,follow＋sitemap から除外
  B 市区町村ページ：掲載件数（種別ごとの行数）が 5 未満は noindex,follow＋sitemap から除外。ただし表示回数 5 以上は残す
usage: gsc-api/venv/bin/python scripts/index-policy.py <date_page.json>（GSC searchanalytics dimensions=[date,page] の rows）
"""
import json, sys, glob, collections, urllib.parse, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TH_FAC, TH_CITY_TOTAL, TH_CITY_IMP = 5, 5, 5
imp = collections.Counter()
for r in json.load(open(sys.argv[1])):
    imp[r['keys'][1]] += r['impressions']
fac = sorted(u.rstrip('/').split('/')[-1] for u, n in imp.items() if '/facility/' in u and n >= TH_FAC)
cimp = collections.Counter()
for u, n in imp.items():
    p = u.replace('https://houday-sagashi.com', '').strip('/').split('/')
    if len(p) == 3 and p[0] == 'area':
        cimp[(p[1], urllib.parse.unquote(p[2]))] += n
noidx = []
for f in sorted(glob.glob(os.path.join(R, 'data/pref-*.json'))):
    slug = os.path.basename(f)[5:-5]
    j = json.load(open(f)); items = j if isinstance(j, list) else j.get('items', j)
    cnt = collections.Counter(x.get('city') for x in items if x.get('city'))
    for c, n in cnt.items():
        if n < TH_CITY_TOTAL and cimp[(slug, c)] < TH_CITY_IMP:
            noidx.append(f'{slug}/{c}')
out = {
    'decided': '2026-12-16 施主 mi26rock（ch 1552707598871171276 msg 1582598208834510889）',
    'gscWindow': '2026-11-18〜2026-12-16',
    'rule': f'facility: 表示{TH_FAC}以上のみ index ／ city: 件数{TH_CITY_TOTAL}未満かつ表示{TH_CITY_IMP}未満は noindex',
    'facilityIndex': fac,
    'cityNoindex': sorted(noidx),
}
json.dump(out, open(os.path.join(R, 'data/index-policy.json'), 'w'), ensure_ascii=False, indent=0)
print('facilityIndex', len(fac), 'cityNoindex', len(noidx))
