#!/usr/bin/env python3
"""福祉行政報告例（令和6年度）統計表2「療育手帳交付台帳登載数」を data/techo-stats.json に書く。
使い方: python3 scripts/build-techo-stats.py <厚生労働省 toukei_itiran.pdf を pdftotext -layout した txt>
指定都市は別掲なので、所在する都道府県に足し合わせる。"""
import json, re, sys
CITY = {"札幌市": "北海道", "仙台市": "宮城県", "さいたま市": "埼玉県", "千葉市": "千葉県", "横浜市": "神奈川県", "川崎市": "神奈川県",
        "相模原市": "神奈川県", "新潟市": "新潟県", "静岡市": "静岡県", "浜松市": "静岡県", "名古屋市": "愛知県", "京都市": "京都府",
        "大阪市": "大阪府", "堺市": "大阪府", "神戸市": "兵庫県", "岡山市": "岡山県", "広島市": "広島県", "北九州市": "福岡県",
        "福岡市": "福岡県", "熊本市": "熊本県"}
t = open(sys.argv[1], encoding="utf-8").read()
i = t.rindex("統計表２ 療育手帳交付台帳登載数")
t = t[i:t.index("統計表３", i)]
prefs, total, cities = {}, None, 0
for l in t.split("\n"):
    m = re.match(r"^\s*(\D+?)\s+(\d[\d ]*?)\s{2,}(\d[\d ]*?)\s{2,}(\d[\d ]*)\s*$", l)
    if not m:
        continue
    name = re.sub(r"\s", "", m[1])
    a, u, o = (int(x.replace(" ", "")) for x in m.groups()[1:])
    assert a == u + o, l
    if name == "全国":
        total = dict(all=a, u18=u, o18=o)
        continue
    if name in CITY:
        cities += 1
    p = prefs.setdefault(CITY.get(name, name), dict(all=0, u18=0, o18=0))
    p["all"] += a; p["u18"] += u; p["o18"] += o
assert len(prefs) == 47 and cities == 20, (len(prefs), cities)
for k in total:
    assert sum(p[k] for p in prefs.values()) == total[k], k
# 表2の年次推移（令和6年度 結果の概要）
years = [["令和2年度", 290975, 887942], ["令和3年度", 299010, 914048], ["令和4年度", 309618, 932987], ["令和5年度", 325224, 956245], ["令和6年度", 340316, 981034]]
assert years[-1][1:] == [total["u18"], total["o18"]]
json.dump({"asOf": "2025年3月末", "total": total, "years": years, "prefs": [{"pref": p, **v} for p, v in prefs.items()]},
          open("data/techo-stats.json", "w"), ensure_ascii=False, indent=1)
r = sorted(prefs.items(), key=lambda x: -x[1]["u18"] / x[1]["all"])
for p, v in r[:5] + r[-5:]:
    print(p, v, round(v["u18"] / v["all"] * 100, 1))
