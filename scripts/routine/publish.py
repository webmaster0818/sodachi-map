# -*- coding: utf-8 -*-
"""① 日次追加：キュー（判定済み・公開待ち）から最大 N 事業所ぶんの画面を lib/shots.json・lib/shot-dates.json・public/shots/ に入れる。

usage:
  publish.py plan  [N]   何が入るかを表示するだけ（書き換えない）
  publish.py apply [N]   リポのファイルを書き換え、pending.json に記録（push はしない。run.sh が build → precheck → push する）
  publish.py commit      push が origin/main に着いたあと：キューの状態を published にし、publish-log.jsonl に追記
  publish.py rollback    build・precheck・push のどこかで落ちたとき：書き換えを元に戻す

・個別ページは lib/facility.ts が shots.json から作る。sitemap も app/sitemap.ts が自動で足す（lastmod = 撮影日）。
・撮影日は実際に撮った日（キューの shot_date）。公開日では上書きしない。
・lib/data.ts は読むだけ（EXCLUDED・BAD_URL_HOSTS の事業所は入れない）。リンクの削除はしない。
・out/ のファイル数が OUT_FILE_LIMIT を超えそうなら入れない。
"""
import sys, os, json, shutil, subprocess, datetime, collections
from urllib.parse import urlparse
from common import REPO, W, QUEUE, BACKLOG, PUBLOG, AFF, OUT_FILE_LIMIT, PN, jload, jsave, data_ts, load_items, shots, shot_dates, out_file_count

PENDING = os.path.join(W, 'pending.json')
SHOTS = os.path.join(REPO, 'lib', 'shots.json')
DATES = os.path.join(REPO, 'lib', 'shot-dates.json')


def host(u):
    h = (urlparse(u).hostname or '').lower()
    return h[4:] if h.startswith('www.') else h


def select(n):
    q = jload(QUEUE, [])
    s = shots()
    ex, bad = data_ts()
    items = load_items()
    rows = {}
    for pref, its in items.items():
        for x in its:
            rows.setdefault((x['id'], x['svc'], x['name']), []).append((pref, x))
    have_ids = {k.split('|')[0] for k in s}
    newids, picks, skipped = set(), [], []
    for e in q:
        if e['status'] != 'ready':
            continue
        if host(e['url']) in bad or AFF.search(e['url']):
            skipped.append((e, 'bad_host_or_aff')); continue
        keys = []
        for f in e['facs']:
            if f['key'] not in e['matched']:
                continue
            i, sv = f['key'].split(':')
            cand = rows.get((i, sv, f['name']), [])
            # 公表データが更新されて URL が変わった・行が消えた事業所は入れない（撮影した画面と一致しなくなるため）
            ok = [p for p, x in cand if x['url'].strip() == e['url'] and (p, i) not in ex]
            k = '%s|%s|%s' % (i, sv, f['name'])
            if ok and k not in s:
                keys.append(k)
        if not keys:
            skipped.append((e, 'no_valid_row')); continue
        ids = {k.split('|')[0] for k in keys} - have_ids
        if len(newids | ids) > n:
            continue        # この URL を入れると N を超える。次の URL で埋まるか試す
        newids |= ids
        picks.append((e, keys, ids))
    return picks, newids, skipped


def plan(n):
    picks, newids, skipped = select(n)
    est = out_file_count() + len(newids) + len(picks) + 5
    return picks, newids, skipped, est


def main():
    cmd = sys.argv[1]
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 25   # 2026-12-14 施主 mi26rock：1日 50→25（run.sh の既定と同じ）
    if cmd in ('plan', 'apply'):
        if cmd == 'apply' and os.path.exists(PENDING):
            sys.exit('pending.json が残っています（前回の commit/rollback が済んでいない）。手で確認してください')
        picks, newids, skipped, est = plan(n)
        ready = sum(1 for e in jload(QUEUE, []) if e['status'] == 'ready')
        print('queue ready URLs', ready, '| this batch URLs', len(picks), 'new facility pages', len(newids),
              '| out files est', est, '/ limit', OUT_FILE_LIMIT)
        for e, why in skipped:
            print('  skip', why, e['url'])
        if est >= OUT_FILE_LIMIT:
            print('STOP: out/ のファイル数が上限を超える見込みのため追加しない'); sys.exit(3)
        if not picks:
            print('NOTHING: 公開できる画面がキューに無い'); sys.exit(4)
        if cmd == 'plan':
            for e, keys, ids in picks:
                print(' ', e['pref'], e['url'], sorted(ids))
            return
        s = shots(); d = shot_dates()
        copied = []
        for e, keys, ids in picks:
            for k in keys:
                s[k] = e['hash']
            d[e['hash']] = e['shot_date']
            dst = os.path.join(REPO, 'public', 'shots', e['hash'] + '.webp')
            if not os.path.exists(dst):
                shutil.copy(os.path.join(BACKLOG, e['hash'] + '.webp'), dst); copied.append(dst)
        # 12/11 の finalize.py と同じ書式（キー順・indent=0）
        json.dump(dict(sorted(s.items())), open(SHOTS, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
        json.dump(dict(sorted(d.items())), open(DATES, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
        # 確認用の4件：違う県から
        samples, seenp = [], set()
        for e, keys, ids in picks:
            if ids and e['pref'] not in seenp:
                samples.append(sorted(ids)[0]); seenp.add(e['pref'])
        for e, keys, ids in picks:
            for i in sorted(ids):
                if len(samples) < 4 and i not in samples:
                    samples.append(i)
        prefs = collections.Counter(e['pref'] for e, _, ids in picks for _ in ids)
        jsave(PENDING, {'date': datetime.date.today().isoformat(), 'hashes': [e['hash'] for e, _, _ in picks],
                        'keys': [k for _, keys, _ in picks for k in keys], 'newids': sorted(newids),
                        'webps': [os.path.relpath(p, REPO) for p in copied], 'samples': samples[:4],
                        'prefs': [PN[p] for p, _ in prefs.most_common()],
                        'shot_dates': sorted({e['shot_date'] for e, _, _ in picks}),
                        'sources': sorted({e['source'] for e, _, _ in picks})})
        print('APPLIED urls', len(picks), 'new pages', len(newids), 'samples', samples[:4])
    elif cmd == 'commit':
        p = jload(PENDING)
        q = jload(QUEUE, [])
        hs = set(p['hashes'])
        sha = subprocess.run(['git', '-C', REPO, 'rev-parse', 'HEAD'], capture_output=True, text=True).stdout.strip()
        for e in q:
            if e['hash'] in hs:
                e['status'] = 'published'; e['published'] = p['date']
        jsave(QUEUE, q)
        with open(PUBLOG, 'a', encoding='utf-8') as f:
            f.write(json.dumps({'date': p['date'], 'commit': sha, 'urls': len(hs), 'pages': len(p['newids']),
                                'ids': p['newids'], 'samples': p['samples'], 'prefs': p['prefs']}, ensure_ascii=False) + '\n')
        os.remove(PENDING)
        print('committed', len(hs), 'urls', len(p['newids']), 'pages')
    elif cmd == 'rollback':
        p = jload(PENDING)
        subprocess.run(['git', '-C', REPO, 'checkout', '--', 'lib/shots.json', 'lib/shot-dates.json'], check=True)
        for w in (p or {}).get('webps', []):
            fp = os.path.join(REPO, w)
            tracked = subprocess.run(['git', '-C', REPO, 'ls-files', '--error-unmatch', w], capture_output=True).returncode == 0
            if os.path.exists(fp) and not tracked:
                os.remove(fp)
        if p:
            os.remove(PENDING)
        print('rolled back')


if __name__ == '__main__':
    main()
