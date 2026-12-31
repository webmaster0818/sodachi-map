#!/usr/bin/env python3
"""放課後等デイサービスの事業所番号を、公表データの2026年3月末版と9月末版で比べて data/version-diff.json に書く（/guide/heisa/ 用）。
3月末版は git の 9b6b4a1~1、9月末版は 9b6b4a1（WAM NET オープンデータ 202603・202609 を取り込んだ時点の data/pref-*.json）。
番号が載らなくなる理由には、閉鎖のほか、運営法人の変更・移転・掲載の取りやめなどがあるため、閉鎖の件数ではない。"""
import json, os, subprocess, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
g = lambda c, s: json.loads(subprocess.check_output(["git", "-C", ROOT, "show", f"{c}:data/{s}.json"]))
A, B = "9b6b4a1~1", "9b6b4a1"
assert g(A, "index")["surveyedAt"] == "2026年3月末" and g(B, "index")["surveyedAt"] == "2026年9月末"
nm = lambda s: "".join(unicodedata.normalize("NFKC", s).split()).lower()
prefs = g(B, "index")["prefs"]
old = {p["pref"]: [x for x in g(A, "pref-" + p["slug"])["items"] if x["svc"] == "houday"] for p in prefs}
new = {p["pref"]: [x for x in g(B, "pref-" + p["slug"])["items"] if x["svc"] == "houday"] for p in prefs}
O = {x["id"] for L in old.values() for x in L}; N = {x["id"] for L in new.values() for x in L}
names = {(p, x["city"], nm(x["name"])) for p, L in new.items() for x in L}
tels = {x["tel"] for L in new.values() for x in L if x["tel"]}
rows, cont, zero = [], 0, []
for p in prefs:
    k = p["pref"]; o = {x["id"] for x in old[k]}; n = {x["id"] for x in new[k]}
    gone = o - N
    for i in gone:
        xs = [x for x in old[k] if x["id"] == i]
        cont += any((k, x["city"], nm(x["name"])) in names or x["tel"] in tels for x in xs)
    zero += [k + c for c in sorted({x["city"] for x in old[k]} - {x["city"] for x in new[k]})]
    rows.append({"pref": k, "slug": p["slug"], "old": len(o), "gone": len(gone), "added": len(n - O), "now": len(n)})
out = {"from": "2026年3月末", "to": "2026年9月末", "old": len(O), "now": len(N), "gone": len(O - N), "added": len(N - O), "goneSameNameOrTel": cont, "citiesToZero": zero, "prefs": rows}
assert sum(r["gone"] for r in rows) == out["gone"] and out["old"] - out["gone"] + out["added"] == out["now"]
json.dump(out, open(os.path.join(ROOT, "data/version-diff.json"), "w"), ensure_ascii=False, indent=1)
print({k: v for k, v in out.items() if k != "prefs"})
for r in sorted(rows, key=lambda r: -r["gone"] / r["old"])[:5] + sorted(rows, key=lambda r: r["gone"] / r["old"])[:5]: print(r, round(r["gone"] / r["old"] * 100, 1))
