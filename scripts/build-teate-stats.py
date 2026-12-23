#!/usr/bin/env python3
"""福祉行政報告例（令和6年度・障児 第8表）から特別児童扶養手当の集計を data/teate-stats.json に書く。
使い方: python3 scripts/build-teate-stats.py <e-Stat 000040400391 の CSV（cp932）>
指定都市は別掲なので、所在する都道府県に足し合わせる。"""
import csv, json, sys
f = lambda v: 0 if v.strip() in ("-", "･", "・", "") else int(v)
rows = [r for r in csv.reader(open(sys.argv[1], encoding="cp932")) if len(r) > 20]
i = next(k for k, r in enumerate(rows) if r[0].strip() == "全国")
def conv(r):
    v = [f(x) for x in r[2:23]]
    return dict(jukyu=v[0], ji=v[1], k1=v[2], k2=v[3], shintai=sum(v[4:8]), chiteki=sum(v[8:10]), chitekiSeishin=sum(v[10:12]), seishin=sum(v[12:14]), chofuku=sum(v[14:16]), stopHonnin=v[16], stopFuyo=v[17], stopOther=v[18])
total = conv(rows[i])
prefs = {}
for r in rows[i + 1:]:
    c, p = conv(r), r[0].strip()
    prefs[p] = {k: prefs.get(p, {}).get(k, 0) + n for k, n in c.items()}
assert len(prefs) == 47, len(prefs)
for k, n in total.items():
    assert sum(p[k] for p in prefs.values()) == n, k
assert total["k1"] + total["k2"] == total["ji"] == total["shintai"] + total["chiteki"] + total["chitekiSeishin"] + total["seishin"] + total["chofuku"]
json.dump({"asOf": "2025年3月末", "total": total, "prefs": [{"pref": p, **c} for p, c in prefs.items()]}, open("data/teate-stats.json", "w"), ensure_ascii=False, indent=1)
print(total)
for r in sorted(prefs.items(), key=lambda x: -x[1]["k1"] / x[1]["ji"])[:5] + sorted(prefs.items(), key=lambda x: x[1]["k1"] / x[1]["ji"])[:5]:
    print(r[0], r[1]["k1"], r[1]["ji"], round(r[1]["k1"] / r[1]["ji"] * 100, 1))
