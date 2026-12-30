#!/usr/bin/env python3
"""事業所ページの「送迎・対象・活動内容（公式サイトで確認）」を広げる（施主 mi26rock 2026-12-21「進めて良いです！」msg 1584569999077670985）。

対象：data/index-policy.json の facilityIndex（検索に出している1,337件）のうち data/research.json に未登録のもの。
1件ごと：公表データの公式URL → トップ＋関係しそうな同一ホストのページ（最大5）を取得（robots.txt 遵守・2秒間隔）
        → 同じ事業所か（市区町村名と、事業所名か法人名がサイトに出てくるか）を確かめる → claude -p で項目を抜き出す
        → 引用（quote）が出典ページの本文にそのまま有るものだけ残す（無ければその項目は null＝「公式サイトでは確認できませんでした」）。
status：ok（1項目以上）／empty（項目0＝ページに出さない）／id_ng（同じ事業所か確かめられない）／url_ng（URLなし・除外ホスト・404/410・HTMLでない）
        ／unverified（未確認＝robots.txt が拒否・403/5xx/読めない/つながらない、本文が401/403/429/5xx、つながらない。閉鎖・リンク切れには数えない）
取得の決まり（2026-12-30 tomomi-2 1587806059811053640）：ブラウザを名乗らない（既定の Python-urllib）。開く前に毎回 safe_fetch で robots.txt を確認。
断られたらその回では開き直さない。規約で自動取得を禁止しているサイト（safe_fetch の DENY）は開かない。
ok 以外は FacilityResearch が何も出さない。記録は残し、同じ事業所を毎日やり直さない。

usage: research.py run N        N 件調べて data/research.json に書く（書いた id を $W/research-pending.json に）
"""
import html, json, os, re, subprocess, sys, time, unicodedata
import urllib.parse, urllib.request, urllib.robotparser, urllib.error
from html.parser import HTMLParser
from pathlib import Path
sys.path.insert(0, str(Path.home() / ".openclaw/workspace/kw-expansion"))
import safe_fetch  # noqa: E402
safe_fetch.install()

REPO = Path(__file__).resolve().parents[2]
W = Path(os.environ.get("HOUDAY_ROUTINE_DIR", REPO.parent / "growth/mi26rock/houday-routine"))
RES = REPO / "data/research.json"
KEYS = ["sougei", "sougeiArea", "sougeiTime", "target", "program", "vacancy", "visit", "cost"]
LINK_WORDS = ["送迎", "料金", "利用", "見学", "体験", "概要", "案内", "施設", "教室", "事業所", "よくある", "faq", "一日", "1日", "スケジュール",
              "流れ", "about", "service", "guide", "flow", "price", "fee", "schedule", "access", "サービス", "空き", "募集", "放課後", "児童発達"]
TODAY = time.strftime("%Y-%m-%d")


def nz(s):
    s = unicodedata.normalize("NFKC", s or "")
    return re.sub(r"[\s　・\-－ー−‐（）()「」『』、。,.:：]", "", s)


class Text(HTMLParser):
    def __init__(self):
        super().__init__(); self.out = []; self.links = []; self.skip = 0; self._a = None
    def handle_starttag(self, t, a):
        if t in ("script", "style", "noscript", "svg"): self.skip += 1
        if t == "a":
            self._a = [dict(a).get("href") or "", ""]
        if t in ("br", "p", "div", "li", "tr", "h1", "h2", "h3", "h4", "dt", "dd", "td", "th"): self.out.append("\n")
    def handle_endtag(self, t):
        if t in ("script", "style", "noscript", "svg") and self.skip: self.skip -= 1
        if t == "a" and self._a: self.links.append(tuple(self._a)); self._a = None
    def handle_data(self, d):
        if self.skip: return
        self.out.append(d)
        if self._a is not None: self._a[1] += d
    def handle_startendtag(self, t, a):
        if t == "img" and self._a is not None: self._a[1] += dict(a).get("alt") or ""


class Unverified(Exception):
    """開かなかった・断られた（未確認）"""


def allowed(url):
    """開いてよければ True。safe_fetch の決まり（DENY・robots.txt の 403/5xx/つながらない＝開かない、404/410＝制限なし）に加えて、
    robots.txt が ClaudeBot を拒否しているサイトも開かない。"""
    why = safe_fetch.check(url)
    if why: raise Unverified(why)
    rp = safe_fetch._robots.get((urllib.parse.urlsplit(url).hostname or "").lower())
    if rp is not None and not isinstance(rp, str) and not rp.can_fetch("ClaudeBot", url):
        raise Unverified("robots.txt で ClaudeBot を拒否")
    return True


def fetch(url):
    time.sleep(2)
    req = urllib.request.Request(url, headers={"Accept-Language": "ja"})  # UA は付けない（既定の Python-urllib）
    try:
        r = urllib.request.urlopen(req, timeout=25)
    except urllib.error.HTTPError as e:
        if e.code in (404, 410): raise
        safe_fetch._bad_host[(urllib.parse.urlsplit(url).hostname or "").lower()] = f"本文 {e.code}"  # この回では開き直さない
        raise Unverified(f"本文 {e.code}")
    except safe_fetch.BlockedError as e:
        raise Unverified(str(e))
    except (urllib.error.URLError, OSError) as e:
        raise Unverified(f"つながらない（{type(e).__name__}）")
    with r:
        if urllib.parse.urlsplit(r.geturl()).hostname != urllib.parse.urlsplit(url).hostname:
            why = safe_fetch.check(r.geturl())  # 別のホストへ転送されたら、転送先の robots.txt も確かめる
            if why: raise Unverified(f"転送先 {why}")
        if "html" not in (r.headers.get("Content-Type") or "html"): return None, None
        raw = r.read(3_000_000); final = r.geturl()
        cs = r.headers.get_content_charset()
    if not cs:
        m = re.search(rb'charset=["\']?([\w-]+)', raw[:3000]); cs = m.group(1).decode() if m else "utf-8"
    try: doc = raw.decode(cs, "replace")
    except LookupError: doc = raw.decode("utf-8", "replace")
    p = Text(); p.feed(doc)
    txt = re.sub(r"[ \t\u3000]+", " ", html.unescape("".join(p.out)))
    txt = re.sub(r"\n\s*\n+", "\n", txt).strip()
    return final, (txt, p.links)


def facilities():
    out = {}
    for f in sorted((REPO / "data").glob("pref-*.json")):
        d = json.load(open(f))
        for it in d["items"]:
            out.setdefault(it["id"], it)
    return out


def bad_url(url, ovr):
    host = urllib.parse.urlsplit(url).hostname or ""
    if any(host == b["host"] or host.endswith("." + b["host"]) for b in ovr.get("badUrlHosts", [])): return True
    return any(h.get("url") == url for h in ovr.get("hiddenLinks", []))


PROMPT = """放課後等デイサービス・児童発達支援の比較サイト「放デイさがし」の事業所ページに載せる情報を、公式サイトの本文から抜き出します。
事業所：{name}（{corp}・{city}{addr}）

下の各ページ本文（URLごと）だけを根拠に、次の8項目を JSON で返してください。
sougei=送迎の有無／sougeiArea=送迎の範囲／sougeiTime=送迎の時間・条件／target=対象（年齢・学年・障害など）／program=活動の内容／vacancy=空き状況／visit=見学・体験の可否と申込方法／cost=おやつ代などの実費

規則：
- 本文にはっきり書かれていることだけ。推測・一般論・他の事業所（同じ法人の別教室）の情報は使わない。別教室の記載しか無ければ null。
- quote は本文からの「そのままの抜き出し」（1文以内・80字以内・1字も変えない）。source はその quote が載っているページのURL（下に示したURLのどれか）。
- value は quote を読みやすくまとめた日本語（60字以内・本文に無いことを足さない）。送迎は「あり（…）」「なし（…）」の形。
- 書かれていない項目は null。
- 出力は JSON 1つだけ：{{"same": true/false, "fields": {{"sougei": {{"value": "...", "quote": "...", "source": "..."}} または null, ...8項目}}}}
  same は、このサイトが上の事業所（同じ住所・同じ事業所）のものと本文から言えるなら true。

{pages}
"""


def extract(it, pages):
    body = "\n\n".join(f"=== URL: {u}\n{t[:7000]}" for u, t in pages)
    prompt = PROMPT.format(name=it["name"], corp=it.get("corp", ""), city=it.get("city", ""), addr=it.get("addr", ""), pages=body)
    r = subprocess.run(["claude", "-p", "--model", "sonnet", "--output-format", "text"], input=prompt,
                       capture_output=True, text=True, timeout=300)
    m = re.search(r"\{.*\}", r.stdout, re.S)
    if not m: raise RuntimeError("no json: " + r.stdout[-300:] + r.stderr[-300:])
    return json.loads(m.group(0))


def research_one(it, ovr):
    url = (it.get("url") or "").strip()
    if not url or bad_url(url, ovr): return {"checked": TODAY, "status": "url_ng", "fields": {}, "note": "公式URLなし／除外ホスト"}
    if not url.startswith("http"): url = "http://" + url
    try:
        allowed(url)
        final, got = fetch(url)
    except Unverified as e:
        return {"checked": TODAY, "status": "unverified", "fields": {}, "note": f"未確認：{e}"}
    except Exception as e:
        return {"checked": TODAY, "status": "url_ng", "fields": {}, "note": f"取得失敗 {type(e).__name__}"}
    if not got: return {"checked": TODAY, "status": "url_ng", "fields": {}, "note": "HTMLでない"}
    txt, links = got
    pages = [(final, txt)]
    host = urllib.parse.urlsplit(final).netloc
    cand = []
    for href, label in links:
        try:  # 全角「＃」など壊れた href で落ちないように（12/23 13:12 FAIL の原因）
            u = urllib.parse.urljoin(final, href or "").split("#")[0]
            if urllib.parse.urlsplit(u).netloc != host: continue
        except ValueError:
            continue
        if urllib.parse.urlsplit(u).netloc != host or u in [p[0] for p in pages] or u in cand: continue
        if re.search(r"\.(pdf|jpe?g|png|gif|zip|docx?|xlsx?)$", u, re.I): continue
        s = (label + " " + urllib.parse.unquote(u)).lower()
        if any(w.lower() in s for w in LINK_WORDS): cand.append(u)
    for u in cand[:5]:
        try:
            allowed(u)
            f2, g2 = fetch(u)
            if g2 and f2 not in [p[0] for p in pages]: pages.append((f2, g2[0]))
        except Exception:
            pass
    alltxt = nz("\n".join(t for _, t in pages))
    city = nz(re.sub(r"^.*?郡", "", it.get("city", "")))
    name_core = nz(re.sub(r"(放課後等デイサービス|児童発達支援(事業所)?|多機能型|事業所|教室|ルーム)", "", it["name"]))[:8]
    corp_core = nz(re.sub(r"(株式会社|合同会社|有限会社|一般社団法人|特定非営利活動法人|社会福祉法人|医療法人|NPO法人)", "", it.get("corp", "")))
    if not (city and city in alltxt and ((name_core and name_core in alltxt) or (corp_core and corp_core in alltxt))):
        return {"checked": TODAY, "status": "id_ng", "fields": {}, "note": "市区町村名と事業所名/法人名がサイト本文で確認できない"}
    try:
        res = extract(it, pages)
    except Exception as e:
        return None  # claude が落ちた → 記録せず翌日やり直し
    if not res.get("same"):
        return {"checked": TODAY, "status": "id_ng", "fields": {}, "note": "同じ事業所と本文から言えない（抽出時の判定）"}
    bysrc = {u: nz(t) for u, t in pages}
    fields = {}
    for k in KEYS:
        f = (res.get("fields") or {}).get(k)
        ok = isinstance(f, dict) and f.get("quote") and f.get("value") and f.get("source") in bysrc and nz(f["quote"]) in bysrc[f["source"]] and len(nz(f["quote"])) >= 6
        # 同じ引用を別の項目に使い回したもの（例：送迎の有無の文を「送迎の時間」にも）は先の項目だけ残す
        if ok and any(v and nz(v["quote"]) == nz(f["quote"]) for v in fields.values()): ok = False
        fields[k] = {"value": f["value"].strip(), "quote": re.sub(r"\s*\n\s*", " ", f["quote"].strip()), "source": f["source"]} if ok else None
    n = sum(1 for v in fields.values() if v)
    return {"checked": TODAY, "status": "ok" if n else "empty", "fields": fields}


def main():
    if len(sys.argv) < 3 or sys.argv[1] != "run": print(__doc__); sys.exit(2)
    N = int(sys.argv[2])
    pol = json.load(open(REPO / "data/index-policy.json"))
    ovr = json.load(open(REPO / "data/overrides.json"))
    res = json.load(open(RES))
    fac = facilities()
    todo = [i for i in pol["facilityIndex"] if i not in res and i in fac][:N]
    done = []
    for n, i in enumerate(todo, 1):
        r = research_one(fac[i], ovr)
        if r is None: print(f"[{n}/{len(todo)}] {i} claude 失敗 → 翌日"); continue
        res[i] = r; done.append(i)
        print(f"[{n}/{len(todo)}] {i} {r['status']} {sum(1 for v in r['fields'].values() if v)} {fac[i]['name']}", flush=True)
        if n % 10 == 0: json.dump(res, open(RES, "w"), ensure_ascii=False, indent=2)
    json.dump(res, open(RES, "w"), ensure_ascii=False, indent=2)
    ok = [i for i in done if res[i]["status"] == "ok"]
    json.dump({"done": done, "ok": ok, "left": len([i for i in pol["facilityIndex"] if i not in res])}, open(W / "research-pending.json", "w"), ensure_ascii=False)
    print(f"done {len(done)} ok {len(ok)}")


if __name__ == "__main__":
    main()
