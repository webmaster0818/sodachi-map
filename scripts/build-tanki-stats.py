#!/usr/bin/env python3
"""短期入所の事業所数を都道府県別に数えて data/tanki-stats.json に書く（/guide/tanki-nyusho/ 用）。
出所: WAM NET 障害福祉サービス等情報公表システム オープンデータ sfkopendata_202609_24.zip → csvdownload024.csv
使い方: python3 scripts/build-tanki-stats.py <csvdownload024.csv>
事業所番号と名称・所在地が同じ行は1か所として数える。定員は記載のある事業所だけを集計する。"""
import collections, csv, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8-sig")))
pick = lambda r, k: next(v for c, v in r.items() if c.startswith(k)).strip()
seen = {}
for r in rows:
    assert r["サービス種別"] == "短期入所"
    seen.setdefault((r["事業所番号"], r["事業所の名称"], r["事業所住所（市区町村）"], r["事業所住所（番地以降）"]), r)
order = [p["pref"] for p in json.load(open(os.path.join(ROOT, "data/index.json")))["prefs"]]
cnt = collections.Counter(next(p for p in order if k[2].startswith(p)) for k in seen)
caps = [int(c) for c in (pick(r, "定員") for r in seen.values()) if c.isdigit() and int(c) > 0]
out = {
    "surveyedAt": "2026年9月末", "total": len(seen), "capKnown": len(caps),
    "cap1to2": sum(c <= 2 for c in caps), "cap3to5": sum(3 <= c <= 5 for c in caps),
    "cap6to10": sum(6 <= c <= 10 for c in caps), "cap11": sum(c > 10 for c in caps),
    "prefs": [{"pref": p, "n": cnt[p]} for p in order],
}
assert len(order) == 47 and sum(cnt.values()) == len(seen)
assert out["cap1to2"] + out["cap3to5"] + out["cap6to10"] + out["cap11"] == len(caps)
json.dump(out, open(os.path.join(ROOT, "data/tanki-stats.json"), "w"), ensure_ascii=False, indent=1)
print(len(rows), {k: v for k, v in out.items() if k != "prefs"})
