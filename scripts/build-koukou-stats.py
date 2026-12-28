#!/usr/bin/env python3
"""高校の通級と特別支援学校高等部の卒業後の状況（data/koukou-stats.json）。
使い方: python3 scripts/build-koukou-stats.py <令和6年度通級による指導実施状況調査結果.pdf> <特別支援教育資料(令和6年度) 第一部データ編.pdf>
通級＝公立の高等学校（2025年3月31日時点・調査結果 p.17〜の③高等学校の表）。指定都市の市立高校は所在する道府県に足す。
卒業後の状況＝国・公・私立計（2024年3月卒業者・データ編 5(3)(4)）。"""
import json, re, subprocess, sys
from collections import OrderedDict
P = "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県".split()
CITY = {"札幌市": "北海道", "仙台市": "宮城県", "さいたま市": "埼玉県", "千葉市": "千葉県", "横浜市": "神奈川県", "川崎市": "神奈川県", "相模原市": "神奈川県", "新潟市": "新潟県", "静岡市": "静岡県", "浜松市": "静岡県", "名古屋市": "愛知県", "京都市": "京都府", "大阪市": "大阪府", "堺市": "大阪府", "神戸市": "兵庫県", "岡山市": "岡山県", "広島市": "広島県", "北九州市": "福岡県", "福岡市": "福岡県", "熊本市": "熊本県"}
text = lambda f: subprocess.run(["pdftotext", "-layout", f, "-"], capture_output=True, text=True).stdout
num = lambda s: 0 if s in ("－", "-") else int(s.replace(",", ""))
t = text(sys.argv[1])
t = t[t.rindex("（単位：名）", 0, t.index("通級による指導の担当教員数（国公私立計）")):]
t = t[:t.index("通級による指導の担当教員数（国公私立計）")]
prefs = OrderedDict((p, {"pref": p, "ari": 0, "gakko": 0, "nin": 0}) for p in P)
seen = 0
for line in t.splitlines():
    m = re.match(r"\s*(\d{1,2})\s+([^\d\s]+)\s+(.*)$", line)
    if not m: continue
    v = [num(x) for x in m[3].split()]
    assert len(v) == 15 and v[2] == sum(v[3:6]) == sum(v[6:]), line
    p = CITY.get(m[2], m[2]); r = prefs[p]; seen += 1
    r["ari"] += v[0]; r["gakko"] += v[1]; r["nin"] += v[2]
assert seen == 67
S = lambda k: sum(r[k] for r in prefs.values())
assert (S("ari"), S("gakko"), S("nin")) == (473, 3473, 2864), (S("ari"), S("gakko"), S("nin"))
tsukyu = {"at": "2025年3月31日", "nin": 2864, "shiritsu": 66, "ari": 473, "gakko": 3473, "r5nin": 2327, "r5ari": 423,
          "jiko": 2326, "tako": 101, "junkai": 437,
          "shougai": {"自閉症": 1187, "注意欠陥多動性障害（ADHD）": 771, "情緒障害": 499, "学習障害（LD）": 299, "言語障害": 42, "病弱・身体虚弱": 27, "肢体不自由": 17, "難聴": 16, "弱視": 6},
          "prefs": list(prefs.values())}
assert tsukyu["jiko"] + tsukyu["tako"] + tsukyu["junkai"] == sum(tsukyu["shougai"].values()) == 2864
# 卒業者・進学者・教育訓練機関等入学者・就職者等・（別掲の）臨時労働者・社会福祉施設等入所通所者・その他（データ編の表から転記し、合計で照合）
K = ["sotsu", "shingaku", "kunren", "shushoku", "rinji", "fukushi", "other"]
R = {"計": [20641, 375, 264, 6090, 25, 12809, 1078], "知的障害": [18217, 86, 203, 5831, 23, 11120, 954], "肢体不自由": [1537, 32, 15, 62, 1, 1358, 69],
     "聴覚障害": [375, 164, 20, 118, 0, 60, 13], "病弱・身体虚弱": [293, 12, 22, 49, 1, 179, 30], "視覚障害": [219, 81, 4, 30, 0, 92, 12]}
d = text(sys.argv[2]); d = d[d.index("特別支援学校高等部（本科）卒業者の状況"):]; d = d[:d.index("特別支援学校高等部（本科）卒業者の就職率の推移") + 4000]
for k, v in R.items():
    assert v[0] == sum(v[1:]), k
    for x in v:
        assert x == 0 or f"{x:,}" in d, (k, x)
for i in range(7): assert R["計"][i] == sum(v[i] for k, v in R.items() if k != "計"), i
J = {"生産工程": 1043, "運搬・清掃・包装等": 939, "サービス": 717, "事務": 460, "販売": 411, "その他": 167, "農林業": 120, "建設・採掘": 61, "専門的・技術的": 53, "輸送・機械運転": 26, "保安": 11, "漁業": 3}
assert sum(J.values()) == 4011 and "4,011" in d
out = {"tsukyu": tsukyu, "sotsugyo": {"at": "2024年3月", "rows": [dict(name=k, **dict(zip(K, v))) for k, v in R.items()], "jobs": J, "jobsTotal": 4011}}
json.dump(out, open("data/koukou-stats.json", "w"), ensure_ascii=False, indent=1)
r = sorted(prefs.values(), key=lambda r: r["ari"] / r["gakko"], reverse=True)
print([(x["pref"], x["ari"], x["gakko"], round(x["ari"] / x["gakko"] * 100, 1), x["nin"]) for x in r[:6] + r[-6:]])
