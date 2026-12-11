# -*- coding: utf-8 -*-
"""一度だけ使う：12/11 撮影分で「判定は採用・上限超えで見送り」（final.json の verdict=over_cap）の 157 URL をキューに入れる。

usage: python3 seed_b1211.py <12/11 の作業フォルダ（final.json と raw/ がある所）>
撮影画像は 12/11 と同じ設定（cwebp -q 68 -m 6 -resize 640 400）で webp にして backlog/ に置く。撮影日は 2026-12-11 のまま。
"""
import sys, os, json, shutil, subprocess
from common import W, QUEUE, BACKLOG, jload, jsave

src = sys.argv[1]
F = jload(os.path.join(src, 'final.json'))
cap = [r for r in F if r['verdict'] == 'over_cap']
q = jload(QUEUE, [])
have = {e['hash'] for e in q}
os.makedirs(os.path.join(W, 'batches', 'b1211'), exist_ok=True)
shutil.copy(os.path.join(src, 'final.json'), os.path.join(W, 'batches', 'b1211', 'final.json'))
n = 0
for r in cap:
    if r['hash'] in have:
        continue
    out = os.path.join(BACKLOG, r['hash'] + '.webp')
    if not os.path.exists(out):
        subprocess.run(['cwebp', '-quiet', '-q', '68', '-m', '6', '-resize', '640', '400',
                        os.path.join(src, 'raw', r['hash'] + '.png'), '-o', out], check=True)
    q.append({'hash': r['hash'], 'url': r['url'], 'pref': r['pref'], 'city': r['city'], 'facs': r['facs'],
              'matched': r['matched'], 'title': r.get('title', ''), 'final': r.get('final', ''),
              'shot_date': '2026-12-11', 'source': 'b1211', 'status': 'ready'})
    n += 1
jsave(QUEUE, q)
print('seeded', n, 'queue', len(q))
