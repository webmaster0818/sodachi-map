# -*- coding: utf-8 -*-
"""④ WAM NET オープンデータの更新確認：新しい公表ファイル（YYYYMM）が出たら、または毎月1日（--force でも）、
取得して scripts/build-data.py と同じ変換をリポの外で行い、今の data/ との差分（追加・廃止・変更）を reports/ に書く。

・data/ は書き換えない（反映は施主の確認後に人が行う）。
・ダウンロードしたファイルは信頼しないデータとして、専用の空フォルダに置き、変換は python3 -I で行う。
usage: wam_check.py [--force]
"""
import os, sys, re, json, glob, shutil, hashlib, zipfile, datetime, subprocess, collections, urllib.request
sys.path.insert(0, os.path.expanduser('~/.openclaw/workspace/kw-expansion'))
import safe_fetch; safe_fetch.install()  # noqa: E402  2026-12-30 tomomi-2：ブラウザを名乗らない・開く前に robots.txt
from common import REPO, W, REPORTS, PN, jload, jsave, load_items, page_ids

BASE = 'https://www.wam.go.jp/content/files/pcpub/top/sfkopendata/{ym}/sfkopendata_{ym}_{n}.zip'
ST = os.path.join(W, 'wam', 'state.json')
FIELDS = ['name', 'corp', 'city', 'addr', 'tel', 'url', 'wd', 'sat', 'sun', 'hol', 'off', 'cap']
FL = {'name': '名称', 'corp': '法人', 'city': '市区町村', 'addr': '所在地', 'tel': '電話', 'url': '公式URL', 'wd': '平日の時間帯',
      'sat': '土曜', 'sun': '日曜', 'hol': '祝日', 'off': '定休日', 'cap': '定員'}


class Unverified(Exception):
    pass


def exists(url):
    why = safe_fetch.check(url)
    if why: raise Unverified(why)  # 開かなかった＝「新しいデータなし」とは数えない
    try:
        req = urllib.request.Request(url, method='HEAD')  # UA は付けない（既定の Python-urllib）
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status == 200 and 'zip' in (r.headers.get('Content-Type') or 'zip')
    except Exception:
        return False


def current_ym():
    s = jload(os.path.join(REPO, 'data', 'index.json'))['surveyedAt']   # 例 2026年3月末
    m = re.match(r'(\d{4})年(\d{1,2})月', s)
    return '%s%02d' % (m.group(1), int(m.group(2)))


def next_yms(ym):
    """公表は 3月末・9月末時点の年2回。今のデータより後で、今日までに出うる版"""
    y, m = int(ym[:4]), int(ym[4:])
    out = []
    today = datetime.date.today()
    while True:
        y, m = (y, 9) if m == 3 else (y + 1, 3)
        if datetime.date(y, m, 28) > today: break
        out.append('%d%02d' % (y, m))
    return out


def download(ym):
    d = os.path.join(W, 'wam', ym)
    dl = os.path.join(d, 'dl')
    if os.path.exists(d): shutil.rmtree(d)
    os.makedirs(dl)
    sums = {}
    for n in ('65', '63'):
        p = os.path.join(d, 't%s.zip' % n)
        req = urllib.request.Request(BASE.format(ym=ym, n=n))
        with urllib.request.urlopen(req, timeout=300) as r, open(p, 'wb') as f:
            shutil.copyfileobj(r, f)
        sums[n] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
        with zipfile.ZipFile(p) as z:
            for nm in z.namelist():
                base = os.path.basename(nm)
                if base.lower().endswith('.csv') and '/' not in base and '..' not in nm:
                    with z.open(nm) as src, open(os.path.join(dl, base), 'wb') as dst:
                        shutil.copyfileobj(src, dst)
    # build-data.py は出力先を「スクリプトの1つ上の data/」にするので、リポの外にコピーして実行する（リポの data/ は触らない）
    tool = os.path.join(d, 'tool')
    os.makedirs(os.path.join(tool, 'scripts')); os.makedirs(os.path.join(tool, 'data'))
    shutil.copy(os.path.join(REPO, 'scripts', 'build-data.py'), os.path.join(tool, 'scripts', 'build-data.py'))
    r = subprocess.run(['python3', '-I', os.path.join(tool, 'scripts', 'build-data.py'), dl], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('build-data.py failed: ' + r.stderr[-800:] + ' csv=' + str(os.listdir(dl)))
    return d, sums, os.path.join(tool, 'data')


def items_from(ddir):
    idx = jload(os.path.join(ddir, 'index.json'))
    return {p['slug']: jload(os.path.join(ddir, 'pref-%s.json' % p['slug']))['items'] for p in idx['prefs']}


def diff(ym, newdir):
    old, new = load_items(), items_from(newdir)
    def keyed(its):
        m = {}
        for pref, xs in its.items():
            for x in xs:
                m.setdefault((x['id'], x['svc']), []).append((pref, x))
        return m
    O, N = keyed(old), keyed(new)
    pages = page_ids()
    add = [N[k][0] for k in N if k not in O]
    gone = [O[k][0] for k in O if k not in N]
    chg = []
    for k in O:
        if k in N and len(O[k]) == 1 and len(N[k]) == 1:
            a, b = O[k][0][1], N[k][0][1]
            fs = [f for f in FIELDS if str(a.get(f, '')).strip() != str(b.get(f, '')).strip()]
            if fs: chg.append((N[k][0][0], a, b, fs))
    today = datetime.date.today().isoformat()
    tsv = os.path.join(REPORTS, 'wam-diff-%s-%s.tsv' % (ym, today))
    with open(tsv, 'w', encoding='utf-8') as f:
        f.write('kind\tpref\tid\tsvc\tname\thas_page\tfield\told\tnew\n')
        for p, x in add: f.write('add\t%s\t%s\t%s\t%s\t\t\t\t%s\n' % (PN[p], x['id'], x['svc'], x['name'], x['url']))
        for p, x in gone: f.write('gone\t%s\t%s\t%s\t%s\t%s\t\t\t\n' % (PN[p], x['id'], x['svc'], x['name'], 'Y' if x['id'] in pages else ''))
        for p, a, b, fs in chg:
            for fl in fs: f.write('change\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' % (PN[p], a['id'], a['svc'], b['name'], 'Y' if a['id'] in pages else '', fl, str(a.get(fl, '')).replace('\t', ' '), str(b.get(fl, '')).replace('\t', ' ')))
    fc = collections.Counter(fl for _, _, _, fs in chg for fl in fs)
    _seen = set()
    pg_gone = [(p, x) for p, x in gone if x['id'] in pages and not (x['id'] in _seen or _seen.add(x['id']))]   # ページ単位（種別2行を1つに）
    pg_url = [(p, a, b) for p, a, b, fs in chg if a['id'] in pages and 'url' in fs]
    pg_other = [(p, a, b, fs) for p, a, b, fs in chg if a['id'] in pages and 'url' not in fs]
    def cl(s): return str(s).replace('|', '／').replace('\n', ' ')[:70]
    L = ['# WAM NET オープンデータの差分 %s版（確認 %s）' % (ym, today), '',
         '今サイトに載っているデータ（%s）と、WAM NET の %s 版を比べた結果。**data/ はまだ書き換えていない**（反映は施主確認後）。' % (jload(os.path.join(REPO, 'data', 'index.json'))['surveyedAt'], ym),
         '全件の一覧：%s' % tsv, '',
         '| 区分 | 件数（事業所番号×種別） |', '|---|---:|',
         '| 追加（新しく公表された） | %d |' % len(add), '| 公表データから消えた（廃止・休止・番号変更の可能性） | %d |' % len(gone),
         '| 項目が変わった | %d |' % len(chg), '', '変わった項目：' + '、'.join('%s %d' % (FL.get(k, k), v) for k, v in fc.most_common()), '',
         '件数（新版）：' + '、'.join('%s %d' % (k, v) for k, v in collections.Counter(x['svc'] for xs in new.values() for x in xs).items()), '',
         '## 個別ページのある事業所への影響（要確認）', '',
         '### 公表データから消えた（%d）' % len(pg_gone), '', '| 都道府県 | 事業所 | ページ |', '|---|---|---|']
    L += ['| %s | %s | https://houday-sagashi.com/facility/%s/ |' % (PN[p], cl(x['name']), x['id']) for p, x in pg_gone]
    L += ['', '### 公式URLが変わった（撮影した画面が今の公式サイトと違う可能性・%d）' % len(pg_url), '', '| 都道府県 | 事業所 | 旧URL | 新URL |', '|---|---|---|---|']
    L += ['| %s | %s | %s | %s |' % (PN[p], cl(b['name']), cl(a['url']), cl(b['url'])) for p, a, b in pg_url]
    L += ['', '### そのほかの項目が変わった（%d・反映すればページも自動で変わる）' % len(pg_other), '']
    L += ['- %s %s：%s' % (PN[p], cl(b['name']), '、'.join(FL.get(f, f) for f in fs)) for p, a, b, fs in pg_other[:80]]
    if len(pg_other) > 80: L.append('- ……ほか %d 件（TSV 参照）' % (len(pg_other) - 80))
    L += ['', '## 追加の都道府県別（上位）', ''] + ['- %s %d' % (PN[p], n) for p, n in collections.Counter(p for p, _ in add).most_common(15)]
    L += ['', '## 反映するときの手順（施主の了承後）', '', '1. scripts/build-data.py の SURVEY を「%s年%d月末」に直す' % (ym[:4], int(ym[4:])),
          '2. `python3 scripts/build-data.py %s/wam/%s/dl`' % (W, ym), '3. build → precheck → 消えた事業所のページ・URL が変わった事業所の画面の扱いを決めてから push', '']
    p = os.path.join(REPORTS, 'wam-diff-%s-%s.md' % (ym, today))
    open(p, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print(p, 'add', len(add), 'gone', len(gone), 'chg', len(chg), 'pages gone', len(pg_gone), 'pages url', len(pg_url))


def main():
    force = '--force' in sys.argv
    os.makedirs(os.path.join(W, 'wam'), exist_ok=True); os.makedirs(REPORTS, exist_ok=True)
    st = jload(ST, {'processed': {}})
    cur = current_ym()
    try:
        new = [ym for ym in next_yms(cur) if exists(BASE.format(ym=ym, n='65'))]
    except Unverified as e:
        print('未確認：WAM を開かなかった（%s）。新しいデータの有無は分からない' % e); sys.exit(4)
    todo = [ym for ym in new if ym not in st['processed']]
    if not todo and (force or datetime.date.today().day == 1):
        todo = [new[-1] if new else cur]          # 毎月1日：最新版を取り直し、中身が変わっていれば差分を出す
    if not todo:
        print('WAM: 新しいファイルなし（現在 %s・公開済みの新版 %s）' % (cur, new or 'なし')); return
    for ym in todo:
        d, sums, ndir = download(ym)
        if st['processed'].get(ym) == sums and not force:
            print('WAM %s: 前回から変わっていない' % ym); continue
        diff(ym, ndir)
        st['processed'][ym] = sums
        jsave(ST, st)


if __name__ == '__main__':
    main()
