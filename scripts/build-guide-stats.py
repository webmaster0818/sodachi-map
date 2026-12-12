# -*- coding: utf-8 -*-
"""
制度解説ページ（/guide/<slug>/）で使う集計を data/guide-stats.json に書き出す。

出所: WAM NET 障害福祉サービス等情報公表システム オープンデータ（2026年3月末時点）
  sfkopendata_202603_70.zip（障害児相談支援）→ csvdownload070.csv
  sfkopendata_202603_67.zip（保育所等訪問支援）→ csvdownload067.csv
  放デイ・児発は build-data.py が作った data/pref-*.json を使う。

使い方: python3 scripts/build-guide-stats.py <csv を置いたディレクトリ>
方針: CSV に書かれている値だけを数える。空欄は「記載なし」として数えない。
"""
import csv, io, json, os, re, sys, glob, collections

SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")

idx = json.load(open(os.path.join(DATA, "index.json")))
order = [p["pref"] for p in idx["prefs"]]
base = {p["pref"]: p for p in idx["prefs"]}

items = []
for f in sorted(glob.glob(os.path.join(DATA, "pref-*.json"))):
    d = json.load(open(f))
    for x in d["items"]:
        x["_pref"] = d["pref"]
        items.append(x)
hd_ids = {x["id"] for x in items}


def pref_of(a):
    m = re.match(r"(.{2,3}?[都道府県])", a or "")
    return m.group(1) if m else ""


def load(name):
    s = open(os.path.join(SRC, name), "rb").read().decode("utf-8-sig")
    return list(csv.reader(io.StringIO(s)))[1:]


def has_time(t):
    return bool(re.search(r"\d{1,2}:\d{2}", t or ""))


out = {"surveyedAt": idx["surveyedAt"]}

# 障害児相談支援
rows = load("csvdownload070.csv")
pc = collections.Counter(pref_of(r[15]) for r in rows)
out["soudan"] = {
    "total": len(rows),
    "satOpen": sum(1 for r in rows if has_time(r[23])),
    "prefs": [
        {"pref": p, "slug": base[p]["slug"], "soudan": pc.get(p, 0),
         "tsusho": base[p]["houday"] + base[p]["jihatsu"]}
        for p in order
    ],
}

# 保育所等訪問支援
rows = load("csvdownload067.csv")
pc = collections.Counter(pref_of(r[15]) for r in rows)
out["houmon"] = {
    "total": len(rows),
    "sameAsTsusho": sum(1 for r in rows if r[14] in hd_ids),
    "satOpen": sum(1 for r in rows if has_time(r[23])),
    "prefs": [{"pref": p, "slug": base[p]["slug"], "houmon": pc.get(p, 0)} for p in order],
}

# 放デイの平日の開始時刻（不登校の解説ページ用）
hd = [x for x in items if x["svc"] == "houday" and x["start"] is not None]
pp = collections.defaultdict(lambda: [0, 0])
for x in hd:
    pp[x["_pref"]][0] += 1
    if x["start"] < 12:
        pp[x["_pref"]][1] += 1
out["houdayStart"] = {
    "published": len(hd),
    "by10": sum(1 for x in hd if x["start"] <= 10),
    "before12": sum(1 for x in hd if x["start"] < 12),
    "from14": sum(1 for x in hd if x["start"] >= 14),
    "prefs": [{"pref": p, "slug": base[p]["slug"], "published": pp[p][0], "before12": pp[p][1]} for p in order],
}

json.dump(out, open(os.path.join(DATA, "guide-stats.json"), "w"), ensure_ascii=False, indent=1)
print("soudan", out["soudan"]["total"], "houmon", out["houmon"]["total"], out["houmon"]["sameAsTsusho"],
      "houdayStart", out["houdayStart"]["published"], out["houdayStart"]["before12"])
