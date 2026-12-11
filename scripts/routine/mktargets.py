# -*- coding: utf-8 -*-
"""補充用の撮影対象を作る（12/11 バッチの mktargets.py を一般化）。

usage: mktargets.py <batch_dir> [max_urls=300]
対象：公式URLがあり、個別ページがまだ無く、これまでに一度も撮影していない URL（docs/ss-excluded-*.md・houday-shots/*-excluded.tsv・
過去のバッチ・キューに載った URL は除く）。事業所数の多い道府県 → 市区町村の順。lib/data.ts の EXCLUDED・BAD_URL_HOSTS、
ASP計測リンク・ポータル/SNS・自治体トップは除く。
"""
import json, hashlib, collections, re, glob, csv, os, sys, datetime
from urllib.parse import urlparse
from common import REPO, WS, W, QUEUE, AFF, jload, data_ts, load_items, shots, shot_dates

bdir = sys.argv[1]; MAXU = int(sys.argv[2]) if len(sys.argv) > 2 else 300
tag = os.path.basename(bdir.rstrip('/'))
ex, bad = data_ts()
shotids = {k.split('|')[0] for k in shots()}
tried, triedpfx = set(), set()
for f in glob.glob(os.path.join(WS, 'growth', 'mi26rock', 'houday-shots', '*-excluded.tsv')):
    for row in csv.reader(open(f, encoding='utf-8', errors='ignore'), delimiter='\t'):
        if len(row) > 1 and row[1].startswith('http'):
            tried.add(row[1].strip())
for f in glob.glob(os.path.join(REPO, 'docs', 'ss-excluded-*.md')):
    for l in open(f, encoding='utf-8'):
        for cell in l.split(' | '):
            c = cell.strip(' |\n')
            if c.startswith('http'):
                triedpfx.add(c[:60])        # 文書の URL は 60 字で切ってある
for f in glob.glob(os.path.join(W, 'batches', '*', 'targets.json')) + glob.glob(os.path.join(W, 'batches', '*', 'final.json')):
    for t in jload(f, []):
        tried.add(t['url'])
for e in jload(QUEUE, []):
    tried.add(e['url'])
PORTAL = re.compile(r'(^|\.)(h-navi\.jp|facebook\.com|instagram\.com|ameblo\.jp|navida\.ne\.jp|x\.com|twitter\.com|line\.me|lit\.link|youtube\.com|tiktok\.com|note\.com|wam\.go\.jp)$')
items = load_items()
prefs = sorted(items, key=lambda p: -len({x['id'] for x in items[p]}))
g = collections.OrderedDict(); skip = collections.Counter()
for pref in prefs:
    d = list(items[pref])
    cityn = collections.Counter(x['city'] for x in d if x['url'].strip() and x['id'] not in shotids)
    d.sort(key=lambda x: (-cityn[x['city']], x['city'], x['id']))
    for x in d:
        u = x['url'].strip()
        if not u: continue
        if (pref, x['id']) in ex: skip['excluded'] += 1; continue
        if x['id'] in shotids: skip['id_has_shot'] += 1; continue
        if not re.match(r'https?://', u): skip['nonhttp'] += 1; continue
        try: h = (urlparse(u).hostname or '').lower()
        except Exception: skip['badparse'] += 1; continue
        h = h[4:] if h.startswith('www.') else h
        if not h: skip['badparse'] += 1; continue
        if h in bad: skip['bad_host'] += 1; continue
        if AFF.search(u): skip['aff'] += 1; continue
        if PORTAL.search(h): skip['portal_sns'] += 1; continue
        if u in tried or u[:60] in triedpfx: skip['tried_before'] += 1; continue
        pth = urlparse(u).path.strip('/')
        if (h.endswith('.lg.jp') or h.startswith('city.')) and not pth: skip['municipal_top'] += 1; continue
        if u not in g and len(g) >= MAXU: skip['over_batch_size'] += 1; continue
        g.setdefault(u, {'pref': pref, 'city': x['city'], 'facs': []})['facs'].append(
            {'key': x['id'] + ':' + x['svc'], 'id': x['id'], 'name': x['name'], 'corp': x['corp'], 'pref': pref, 'city': x['city']})
T = [{'url': u, 'hash': hashlib.sha1((tag + ':' + u).encode()).hexdigest()[:12], **v} for u, v in g.items()]
old = set(shot_dates()) | {e['hash'] for e in jload(QUEUE, [])}
assert not any(t['hash'] in old for t in T)
assert len({t['hash'] for t in T}) == len(T)
os.makedirs(bdir, exist_ok=True)
json.dump(T, open(os.path.join(bdir, 'targets.json'), 'w'), ensure_ascii=False, indent=0)
print(dict(skip))
print('urls', len(T), 'ids', len({f['id'] for t in T for f in t['facs']}))
