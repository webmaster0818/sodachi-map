# -*- coding: utf-8 -*-
"""③ 週次リンク確認（月曜）：個別ページのある事業所の公式URLを開き直し、開けない・乗っ取り・閉所の告知を reports/linkcheck-<日付>.md に書く。

・何も直さない・消さない（lib/data.ts・shots.json は読むだけ）。判断は施主。
・ASP の計測リンクは開かない。同じホストへは 1.5 秒あけて順に開く。
・前回の結果（linkcheck-state.json）と比べ、2週続けて同じ問題のものに印を付ける（一時的な障害と分けるため）。
・取得の決まり（2026-12-30 tomomi-2 1587806059811053640）：ブラウザを名乗らない（既定の Python-urllib）。開く前に毎回 safe_fetch で robots.txt を確認
  （403・5xx・読めない・つながらない・拒否＝開かない／404・410＝制限なし）。断られたらその回では開き直さない。
  開かなかったもの・本文が 401/403/429/5xx のものは「未確認」とし、「開けない」「閉所」には数えない。規約で禁止のサイト（DENY）は開かない。
"""
import os, re, ssl, json, time, socket, datetime, collections, unicodedata, urllib.request, urllib.error
from urllib.parse import urlparse
from concurrent.futures import ThreadPoolExecutor
import sys; sys.path.insert(0, os.path.expanduser('~/.openclaw/workspace/kw-expansion'))
import safe_fetch; safe_fetch.install()  # noqa: E402
from common import W, REPORTS, AFF, PN, jload, jsave, load_items, shots, data_ts

STATE = os.path.join(W, 'linkcheck-state.json')
ADULT = re.compile(r'カジノ|スロット|パチンコ|パチスロ|バカラ|ブックメーカー|casino|slot gacor|judi|togel|アダルト|出会い系|風俗|パパ活|porn|xxx', re.I)
CARE = re.compile(r'放課後|児童|療育|発達|デイサービス|障害|障がい')
PARK = re.compile(r'このドメインは|ドメインを購入|domain is for sale|buy this domain|ドメインパーキング|登録期限を超過|account suspended|このサイトは.{0,10}(閉鎖|移転)', re.I)
CLOSE = re.compile(r'.{0,30}(閉所のお知らせ|閉所いたしま|閉所しま|閉所することとな|事業所を廃止|廃止いたしま|事業を終了|運営を休止|休止しております|サービスを終了).{0,30}')


def norm(s): return re.sub(r'\s+', '', unicodedata.normalize('NFKC', s)).lower()


def targets():
    s = shots(); ex, bad = data_ts()
    g = collections.OrderedDict()
    for pref, items in load_items().items():
        for x in items:
            u = x['url'].strip()
            if not u or '%s|%s|%s' % (x['id'], x['svc'], x['name']) not in s or (pref, x['id']) in ex:
                continue
            h = (urlparse(u).hostname or '').lower(); h = h[4:] if h.startswith('www.') else h
            if h in bad:
                continue
            e = g.setdefault(u, {'url': u, 'pref': pref, 'facs': []})
            if x['id'] not in [f['id'] for f in e['facs']]:
                e['facs'].append({'id': x['id'], 'name': x['name'], 'city': x['city']})
    return list(g.values())


def decode(b, ctype):
    m = re.search(r'charset=([\w-]+)', ctype or '', re.I) or re.search(rb'charset=["\']?([\w-]+)', b[:4000], re.I)
    enc = (m.group(1).decode() if isinstance(m.group(1), bytes) else m.group(1)) if m else 'utf-8'
    for e in (enc, 'utf-8', 'cp932', 'euc-jp'):
        try: return b.decode(e)
        except Exception: pass
    return b.decode('utf-8', 'ignore')


def fetch(u):
    r = {'url': u}
    why = safe_fetch.check(u)
    if why:
        r['unverified'] = why; return r
    for verify in (True, False):
        ctx = ssl.create_default_context() if verify else ssl._create_unverified_context()
        try:
            req = urllib.request.Request(u, headers={'Accept-Language': 'ja-JP,ja;q=0.9'})  # UA は付けない
            with urllib.request.urlopen(req, timeout=25, context=ctx) as resp:
                r['status'] = resp.status; r['final'] = resp.geturl()
                if (urlparse(r['final']).hostname or '') != (urlparse(u).hostname or ''):
                    w2 = safe_fetch.check(r['final'])  # 別ホストへの転送は転送先の robots.txt も確かめる
                    if w2:
                        r['unverified'] = '転送先 ' + w2; return r
                body = resp.read(600000); r['text'] = decode(body, resp.headers.get('Content-Type'))
            if not verify: r['tls_invalid'] = True
            return r
        except safe_fetch.BlockedError as e:
            r['unverified'] = str(e)[:120]; return r
        except urllib.error.HTTPError as e:
            r['status'] = e.code; r['final'] = e.geturl(); return r
        except (ssl.SSLError, urllib.error.URLError) as e:
            reason = getattr(e, 'reason', e)
            if verify and isinstance(reason, ssl.SSLError):
                continue
            r['unverified'] = 'つながらない ' + str(reason)[:100]; return r
        except (socket.timeout, TimeoutError, ConnectionError, OSError) as e:
            r['unverified'] = 'つながらない ' + (type(e).__name__ + ' ' + str(e))[:100]; return r
        except Exception as e:
            r['err'] = (type(e).__name__ + ' ' + str(e))[:120]; return r
    return r


def classify(t, r):
    if AFF.search(t['url']):
        return 'skip_aff', ''
    if r.get('unverified'):
        return 'blocked', '未確認：' + r['unverified']
    if r.get('err'):
        return 'blocked', '未確認：' + r['err']
    st = r.get('status') or 0
    if st in (404, 410):
        return 'dead', 'HTTP %d' % st
    if st >= 400:
        return 'blocked', '未確認：HTTP %d（断られた・サーバーの不調。開き直していない）' % st
    txt = r.get('text', '')
    title = (re.search(r'<title[^>]*>(.*?)</title>', txt, re.I | re.S) or [None, ''])[1].strip()[:80]
    vis = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', txt, flags=re.I | re.S)
    vis = re.sub(r'<[^>]+>', ' ', vis)
    oh = (urlparse(t['url']).hostname or '').lower().replace('www.', '', 1)
    fh = (urlparse(r.get('final') or t['url']).hostname or '').lower().replace('www.', '', 1)
    am = ADULT.search(title + ' ' + vis[:20000])
    if am and not CARE.search(title + vis[:5000]):
        return 'hijacked', '「%s」 title: %s' % (am.group(0), title)
    pm = PARK.search(vis[:20000])
    if pm:
        return 'hijacked', '期限切れ・パーキングの文言「%s」 title: %s' % (pm.group(0), title)
    cm = CLOSE.search(norm(vis))
    if cm:
        names = [norm(f['name']) for f in t['facs']]
        return 'closure', '「%s」%s' % (cm.group(0)[:70], '（事業所名あり）' if any(n[-6:] in norm(vis) for n in names) else '（同じ法人の別事業所の告知かもしれない）')
    if oh and fh and oh != fh and not CARE.search(title + vis[:5000]):
        return 'hijacked', '別ドメイン %s へ転送・福祉の語なし title: %s' % (fh, title)
    return 'ok', ''


def main():
    T = targets()
    byhost = collections.defaultdict(list)
    for t in T:
        byhost[(urlparse(t['url']).hostname or '').lower()].append(t)
    res = {}
    def run(ts):
        for t in ts:
            if AFF.search(t['url']):
                res[t['url']] = ('skip_aff', ''); continue
            r = fetch(t['url']); res[t['url']] = classify(t, r) + ((r.get('final') or ''),)
            time.sleep(1.5)
    with ThreadPoolExecutor(12) as ex:
        list(ex.map(run, byhost.values()))
    prev = jload(STATE, {})
    today = datetime.date.today().isoformat()
    state = {u: v[0] for u, v in res.items() if v[0] not in ('ok', 'skip_aff')}
    jsave(STATE, state)
    c = collections.Counter(v[0] for v in res.values())
    LAB = {'dead': '開けない（HTTP 404/410）', 'hijacked': '乗っ取り・期限切れの疑い', 'closure': '閉所・休止・廃止の告知',
           'blocked': '未確認（robots.txt・断られた・つながらない。開けない・閉所には数えない）'}
    L = ['# 公式URLの週次確認 %s（houday-sagashi.com・個別ページのある事業所）' % today, '',
         '確認した URL %d 件（事業所 %d 件）。何も直していない・消していない。リンクを外す・掲載をやめるかは施主判断。' % (len(T), sum(len(t['facs']) for t in T)), '',
         '| 結果 | 件数 |', '|---|---:|']
    for k in ('ok', 'dead', 'hijacked', 'closure', 'blocked', 'skip_aff'):
        L.append('| %s | %d |' % ({'ok': '問題なし', 'skip_aff': 'ASP計測リンクのため開かず'}.get(k, LAB.get(k, k)), c[k]))
    L += ['', '「2週連続」＝前回（%s）の確認でも同じ結果だったもの。一時的な障害を除くため、判断は2週連続のものから。' % (prev and 'linkcheck-state.json' or '前回なし'), '']
    tmap = {t['url']: t for t in T}
    for k in ('hijacked', 'closure', 'dead', 'blocked'):
        rows = [(u, v) for u, v in res.items() if v[0] == k]
        if not rows: continue
        L += ['## %s（%d）' % (LAB[k], len(rows)), '', '| 2週連続 | 都道府県 | 事業所（個別ページ） | 登録URL | 内容 |', '|---|---|---|---|---|']
        for u, v in sorted(rows, key=lambda x: (prev.get(x[0]) != k, tmap[x[0]]['pref'])):
            t = tmap[u]
            fac = ' / '.join('%s（%s %s/facility/%s/）' % (f['name'], f['city'], 'https://houday-sagashi.com', f['id']) for f in t['facs'][:3])
            L.append('| %s | %s | %s | %s | %s |' % ('●' if prev.get(u) == k else '', PN[t['pref']], fac.replace('|', '／'), u, (v[1] or '').replace('|', '／').replace('\n', ' ')))
        L.append('')
    os.makedirs(REPORTS, exist_ok=True)
    p = os.path.join(REPORTS, 'linkcheck-%s.md' % today)
    open(p, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print(p, dict(c))


if __name__ == '__main__':
    main()
