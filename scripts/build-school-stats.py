#!/usr/bin/env python3
"""学校の学びの場の集計（data/school-stats.json）。
使い方: python3 scripts/build-school-stats.py <令和6年度通級による指導実施状況調査結果.pdf> <特別支援教育資料(令和6年度) 第一部データ編.pdf>
通級＝国公私立計（2025年3月31日時点）／特別支援学級＝公立の小・中・義務教育学校／特別支援学校＝公立（2024年5月1日時点）。
通級と在籍者数は調査の時点が違うため、足し合わせたり比べたりしない。"""
import json, re, subprocess, sys
P = "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県".split()
def page(f, p):
    return subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), "-layout", f, "-"], capture_output=True, text=True).stdout.splitlines()
def rows(f, pages):
    """行頭の番号＋県名を手がかりに {番号: 数値列} を返す（県名の中の空白は詰める）"""
    out = {}
    for p in pages:
        for line in page(f, p):
            s = re.sub(r"\s+", " ", line).strip()
            m = re.match(r"(\d{1,2}) ?([^\d\s(-](?: ?[^\d\s(-]){1,4}) (.*)$", s)
            if not m: continue
            i, name = int(m[1]), m[2].replace(" ", "")
            if not (1 <= i <= 47) or name[:2] != P[i - 1][:2]: continue
            body = re.sub(r"\([^)]*\)", " ", m[3])
            v = [0 if t == "-" else int(t.replace(",", "")) for t in re.findall(r"(?:\d[\d,]*|-)(?= |$)", body)]
            assert i not in out, (p, i)
            out[i] = v
    assert len(out) == 47, (pages, sorted(set(range(1, 48)) - set(out)))
    return out
t, d = sys.argv[1], sys.argv[2]
tk = rows(t, [16])
el, jh, gi = rows(d, [25]), rows(d, [26]), rows(d, [27])
sc = rows(d, [20])
prefs = []
for i in range(1, 48):
    a = tk[i]; assert len(a) >= 13 and a[0] == sum(a[1:4]) == sum(a[4:13]), (i, a)
    g = [0] * 8
    for src in (el, jh, gi):
        v = src[i]; assert v[8] == sum(v[9:16]), (i, v)
        g = [x + y for x, y in zip(g, v[8:16])]
    # 特別支援学校：学校数（計・国・都道府県・市町村・私・幼稚部・高等部）7列 → 学級数5列 → 在籍者数 計・幼・小・中・高
    s = sc[i][12:17]; assert s[0] == sum(s[1:]), (i, sc[i])
    prefs.append({"pref": P[i - 1], "tsukyu": a[0], "jiko": a[1], "tako": a[2], "junkai": a[3],
                  "gakkyu": g[0], "gakkoShoChu": s[2] + s[3], "gakkoKou": s[4]})
S = lambda k: sum(p[k] for p in prefs)
assert (S("tsukyu"), S("jiko"), S("tako"), S("junkai")) == (230405, 151335, 46300, 32770)
assert S("gakkyu") == 277930 + 111969 + 4419
assert S("gakkoShoChu") == 52040 + 33370 and S("gakkoKou") == 64957
# 全国計（国公私立計）。通級＝調査結果 p.15／特別支援学級・特別支援学校＝データ編 p.2〜4
nation = {"tsukyu": 230405, "sho": 186758, "chu": 40717, "kou": 2930, "h29": 108946, "r5": 203376,
          "jiko": 151335, "tako": 46300, "junkai": 32770,
          "shougai": {"注意欠陥多動性障害（ADHD）": 50872, "言語障害": 50864, "自閉症": 48116, "学習障害（LD）": 45593, "情緒障害": 32495,
                      "難聴": 1893, "弱視": 255, "肢体不自由": 166, "病弱・身体虚弱": 151},
          "gakkyuNin": 394785, "gakkyuKumi": 81651, "gakkyuKou": 24539, "gakkyuJiheiJocho": 210707, "gakkyuChiteki": 172519,
          "gakkoShoChuNin": 53052 + 34290, "gakkoShoChuKumi": 15097 + 9413, "gakkoNin": 155140, "gakkoKou": 1191}
assert nation["sho"] + nation["chu"] + nation["kou"] == nation["tsukyu"] == nation["jiko"] + nation["tako"] + nation["junkai"] == sum(nation["shougai"].values())
json.dump({"nation": nation, "tsukyuAt": "2025年3月31日", "zaisekiAt": "2024年5月1日", "prefs": prefs}, open("data/school-stats.json", "w"), ensure_ascii=False, indent=1)
key = lambda p: p["gakkyu"] / (p["gakkyu"] + p["gakkoShoChu"])
for n, f in (("他校通級の割合", lambda p: p["tako"] / p["tsukyu"]), ("自校", lambda p: p["jiko"] / p["tsukyu"]), ("巡回", lambda p: p["junkai"] / p["tsukyu"]), ("学級の割合", key)):
    r = sorted(prefs, key=f, reverse=True)
    print(n, [(p["pref"], round(f(p) * 100, 1)) for p in r[:5]], [(p["pref"], round(f(p) * 100, 1)) for p in r[-5:]])
