# -*- coding: utf-8 -*-
"""
制度解説ページ（/guide/ryouiku-shurui/・/guide/natsuyasumi/）用の集計を data/guide-stats.json に追記する。
build-guide-stats.py が書いた既存のキー（soudan・houmon・houdayStart）は変えない。

出所: WAM NET 障害福祉サービス等情報公表システム オープンデータ（2026年3月末時点）
  放デイ・児発は build-data.py が作った data/pref-*.json を使う。
  sfkopendata_202603_64.zip（医療型児童発達支援）→ csvdownload064.csv
  sfkopendata_202603_66.zip（居宅訪問型児童発達支援）→ csvdownload066.csv
  保育所等訪問支援・障害児相談支援は guide-stats.json の houmon・soudan を使う。

使い方: python3 scripts/build-guide-stats-extra.py <csvdownload064.csv と 066.csv を置いたディレクトリ>
方針: CSV・JSON に書かれている値だけを数える。空欄は「記載なし」として数えない。
"""
import csv, io, json, os, re, sys, glob, collections

SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
OUTF = os.path.join(DATA, "guide-stats.json")

idx = json.load(open(os.path.join(DATA, "index.json")))
order = [p["pref"] for p in idx["prefs"]]
base = {p["pref"]: p for p in idx["prefs"]}
out = json.load(open(OUTF))

items = []
for f in sorted(glob.glob(os.path.join(DATA, "pref-*.json"))):
    d = json.load(open(f))
    for x in d["items"]:
        x["_pref"] = d["pref"]
        items.append(x)


def pref_of(a):
    m = re.match(r"(.{2,3}?[都道府県])", a or "")
    return m.group(1) if m else ""


def load(name):
    s = open(os.path.join(SRC, name), "rb").read().decode("utf-8-sig")
    return list(csv.reader(io.StringIO(s)))[1:]


# 療育の種類（障害児通所支援の種類別の事業所数）
iryo = load("csvdownload064.csv")
kyotaku = load("csvdownload066.csv")
kc = collections.Counter(pref_of(r[15]) for r in kyotaku)
hc = {p["pref"]: p["houmon"] for p in out["houmon"]["prefs"]}
out["ryouiku"] = {
    "jihatsu": sum(p["jihatsu"] for p in idx["prefs"]),
    "houday": sum(p["houday"] for p in idx["prefs"]),
    "kyotaku": len(kyotaku),
    "houmon": out["houmon"]["total"],
    "iryo": len(iryo),
    "soudan": out["soudan"]["total"],
    "prefs": [
        {"pref": p, "slug": base[p]["slug"], "jihatsu": base[p]["jihatsu"], "houday": base[p]["houday"],
         "kyotaku": kc.get(p, 0), "houmon": hc.get(p, 0)}
        for p in order
    ],
}

# 放デイの学校休業日（夏休みなど）の記載
KW = re.compile(r"学校休業日|休業日|長期休|夏休|春休|冬休|学休日|学校休み|学校が休み|休校日")
BON = re.compile(r"お盆|盆休|盆期間|旧盆|8月1[3-6]|８月１[３-６]|8/1[3-6]")
SUMMER = re.compile(r"夏季|夏期|夏休")


def first_hour_after_kw(s):
    m = KW.search(s)
    t = re.search(r"(\d{1,2})\s*[:：]\s*(\d{2})", s[m.start():])
    return int(t.group(1)) if t else None


hd = [x for x in items if x["svc"] == "houday"]
pp = collections.defaultdict(lambda: [0, 0, 0])
memo_kw = with_time = by10 = bon = summer = hol = sat = 0
for x in hd:
    p = pp[x["_pref"]]
    p[0] += 1
    if KW.search(x["memo"]):
        memo_kw += 1
        p[1] += 1
        h = first_hour_after_kw(x["memo"])
        if h is not None:
            with_time += 1
            if h <= 10:
                by10 += 1
    if BON.search(x["off"]):
        bon += 1
        p[2] += 1
    if SUMMER.search(x["off"]):
        summer += 1
    if x["hol"]:
        hol += 1
    if x["sat"]:
        sat += 1
out["houdayHoliday"] = {
    "total": len(hd),
    "memoKw": memo_kw,
    "withTime": with_time,
    "by10": by10,
    "bonOff": bon,
    "summerOff": summer,
    "holOpen": hol,
    "satOpen": sat,
    "prefs": [{"pref": p, "slug": base[p]["slug"], "total": pp[p][0], "memoKw": pp[p][1], "bonOff": pp[p][2]} for p in order],
}

json.dump(out, open(OUTF, "w"), ensure_ascii=False, indent=1)
print("ryouiku", {k: v for k, v in out["ryouiku"].items() if k != "prefs"})
print("houdayHoliday", {k: v for k, v in out["houdayHoliday"].items() if k != "prefs"})
