#!/usr/bin/env python3
"""障害児入所施設の数を都道府県別に数えて data/nyusho-stats.json に書く（/guide/nyusho-shisetsu/ 用）。
出所: WAM NET 障害福祉サービス等情報公表システム オープンデータ sfkopendata_202609_68.zip（福祉型）・_69.zip（医療型）
使い方: python3 scripts/build-nyusho-stats.py <csvdownload068.csv> <csvdownload069.csv>
同じ所在地の市区町村で、名称または事業所番号が同じ行は1か所として数える（番号が 0000000000 の行は名称だけで判定）。"""
import collections, csv, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
order = [p["pref"] for p in json.load(open(os.path.join(ROOT, "data/index.json")))["prefs"]]

def count(path, svc):
    rows = list(csv.DictReader(open(path, encoding="utf-8-sig")))
    names, nums, c = set(), set(), collections.Counter()
    for r in rows:
        assert r["サービス種別"] == svc
        city, no = r["事業所住所（市区町村）"], r["事業所番号"]
        a, b = (r["事業所の名称"].replace("\u3000", " "), city), (no, city)
        dup = a in names or (no.strip("0") and b in nums)
        names.add(a); nums.add(b)
        if not dup:
            c[next(p for p in order if city.startswith(p))] += 1
    return c

f, m = count(sys.argv[1], "福祉型障害児入所施設"), count(sys.argv[2], "医療型障害児入所施設")
out = {"surveyedAt": "2026年9月末", "fukushi": sum(f.values()), "iryo": sum(m.values()),
       "prefs": [{"pref": p, "fukushi": f[p], "iryo": m[p]} for p in order]}
assert len(order) == 47 and all(f[p] and m[p] for p in order)
json.dump(out, open(os.path.join(ROOT, "data/nyusho-stats.json"), "w"), ensure_ascii=False, indent=1)
print(out["fukushi"], out["iryo"])
