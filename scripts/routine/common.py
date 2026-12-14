# -*- coding: utf-8 -*-
"""houday-sagashi.com 日次ルーチンの共通設定（2026-12-11 施主 mi26rock 承認の①③④⑤）。

作業ファイル（撮影画像・キュー・報告）はリポの外 W に置く。リポに入れるのは公開する webp と lib/*.json だけ。
"""
import json, os, re, collections

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
WS = os.path.dirname(REPO)                       # ~/.openclaw/workspace
W = os.environ.get('HOUDAY_ROUTINE_DIR', os.path.join(WS, 'growth', 'mi26rock', 'houday-routine'))
QUEUE = os.path.join(W, 'queue.json')            # 判定済み（自動判定＋目視）で公開待ちの画面
BACKLOG = os.path.join(W, 'backlog')             # 公開待ちの webp（640x400）
PUBLOG = os.path.join(W, 'publish-log.jsonl')    # 公開した日・件数・URL
REPORTS = os.path.join(W, 'reports')
ORIGIN = 'https://houday-sagashi.com'
OUT_FILE_LIMIT = 19000                           # Cloudflare Pages の上限 20,000 に余裕を持たせる

# ASP の計測リンクは開かない（全ジョブ共通の禁止事項）
AFF = re.compile(r'felmat|a8\.net|moshimo|rentracks|afi-b|accesstrade', re.I)

PN = {'hokkaido':'北海道','aomori':'青森県','iwate':'岩手県','miyagi':'宮城県','akita':'秋田県','yamagata':'山形県','fukushima':'福島県',
'ibaraki':'茨城県','tochigi':'栃木県','gunma':'群馬県','saitama':'埼玉県','chiba':'千葉県','tokyo':'東京都','kanagawa':'神奈川県',
'niigata':'新潟県','toyama':'富山県','ishikawa':'石川県','fukui':'福井県','yamanashi':'山梨県','nagano':'長野県','gifu':'岐阜県',
'shizuoka':'静岡県','aichi':'愛知県','mie':'三重県','shiga':'滋賀県','kyoto':'京都府','osaka':'大阪府','hyogo':'兵庫県','nara':'奈良県',
'wakayama':'和歌山県','tottori':'鳥取県','shimane':'島根県','okayama':'岡山県','hiroshima':'広島県','yamaguchi':'山口県',
'tokushima':'徳島県','kagawa':'香川県','ehime':'愛媛県','kochi':'高知県','fukuoka':'福岡県','saga':'佐賀県','nagasaki':'長崎県',
'kumamoto':'熊本県','oita':'大分県','miyazaki':'宮崎県','kagoshima':'鹿児島県','okinawa':'沖縄県'}


def jload(p, default=None):
    if not os.path.exists(p):
        return default
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def jsave(p, obj, indent=1):
    tmp = p + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, indent=indent)
    os.replace(tmp, p)


def overrides():
    """data/overrides.json（乗っ取りホスト badUrlHosts・リンクだけ外す hiddenLinks・最新の版から消えたが残す notInLatest）。読むだけ。"""
    return jload(os.path.join(REPO, 'data', 'overrides.json'), {'badUrlHosts': [], 'hiddenLinks': [], 'notInLatest': {'items': []}})


def data_ts():
    """lib/data.ts の掲載除外（EXCLUDED）と、リンクを外したホスト（data/overrides.json の badUrlHosts）。読むだけで書き換えない。
    2026-12-14：BAD_URL_HOSTS は lib/data.ts から data/overrides.json に移した（公表データを作り直しても戻らないように）。"""
    ts = open(os.path.join(REPO, 'lib', 'data.ts'), encoding='utf-8').read()
    exblock = ts.split('const SUSPENDED')[0]
    ex = set(re.findall(r'pref: "(\w+)",\s*id: "(\d+)"', exblock))
    bad = {b['host'] for b in overrides()['badUrlHosts']}
    return ex, bad


def has_bad_host(u, bad):
    """公式URLの欄（URL が2つ以上書かれている場合がある）に乗っ取りのホストが含まれるか。lib/data.ts の badUrl と同じ判定"""
    from urllib.parse import urlparse
    for t in re.split(r'[\s\u3000]+', u.strip()):
        if not t:
            continue
        try:
            h = (urlparse(t).hostname or '').lower()
        except Exception:
            h = ''
        if h:
            if (h[4:] if h.startswith('www.') else h) in bad:
                return True
        elif any(b in t.lower() for b in bad):
            return True
    return False


def load_items():
    """{pref: items} 公表データ（リポの data/）"""
    idx = jload(os.path.join(REPO, 'data', 'index.json'))
    return {p['slug']: jload(os.path.join(REPO, 'data', 'pref-%s.json' % p['slug']))['items'] for p in idx['prefs']}


def shots():
    return jload(os.path.join(REPO, 'lib', 'shots.json'), {})


def shot_dates():
    return jload(os.path.join(REPO, 'lib', 'shot-dates.json'), {})


def page_ids():
    """個別ページのある事業所番号（lib/shots.json にキーがあり、その行に URL が残っているもの）。
    lib/facility.ts と同じ条件：data/overrides.json の notInLatest（前の版から残す行）も含め、hiddenLinks（リンクだけ外した行）は画面を残す。"""
    s = shots()
    ex, bad = data_ts()
    ov = overrides()
    hidden = {(h['pref'], h['id'], h['svc'], h['url']) for h in ov['hiddenLinks']}
    items = load_items()
    for k in ov['notInLatest']['items']:
        items.setdefault(k['pref'], []).append(k)
    ids = set()
    for pref, xs in items.items():
        for x in xs:
            k = '%s|%s|%s' % (x['id'], x['svc'], x['name'])
            if k not in s or (pref, x['id']) in ex:
                continue
            u = x['url'].strip()
            if (pref, x['id'], x['svc'], u) in hidden or (u and not has_bad_host(u, bad)):
                ids.add(x['id'])
    return ids


def out_file_count():
    n = 0
    for _, _, fs in os.walk(os.path.join(REPO, 'out')):
        n += len(fs)
    return n
