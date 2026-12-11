# 自動判定（12/11 バッチの judge.py と同じ基準）。usage: (cd <batch_dir> && python3 judge.py) → judge.json
#  - task rejection list (title regex / empty title / png<30KB after 7s retry / municipal top / parked, adult, gambling)
#  - automated people detector (people2: Vision faces/humans/hands on 3x3 tiles + classification labels) -> child_photo_auto
import json,glob,re,unicodedata,os,collections,sys
from urllib.parse import urlparse
from PIL import Image, ImageStat
T=json.load(open('targets.json'))
meta={}
for p in sorted(glob.glob('meta-*.jsonl')):   # meta-r*.jsonl (retries) sort after meta-0..2 -> override
    for l in open(p):
        r=json.loads(l)
        if r['hash'] in meta and meta[r['hash']].get('ok') and not r.get('ok'): continue  # keep earlier success
        meta[r['hash']]=r
people={}
if os.path.exists('people.tsv'):
    for l in open('people.tsv'):
        p,*v=l.rstrip('\n').split('\t')
        if v and v[0]!='ERR':
            labs=dict((a.rsplit(':',1)[0],float(a.rsplit(':',1)[1])) for a in v[3].split(',') if a) if len(v)>3 else {}
            people[os.path.basename(p)[:-4]]=(int(v[0]),int(v[1]),int(v[2]),labs)
PEOPLE={'people','child','baby','adult','crowd','portrait','selfie','toddler','teen','hand','finger','human_face','girl','boy','kid','smile','face','clothing','jeans','hoodie','jacket','headgear','hat','classroom','sportswear','uniform','shirt','dress','footwear','shoes'}
def norm(s): return re.sub(r'\s+','',unicodedata.normalize('NFKC',s)).lower()
def norm2(s):
    s=norm(s); s=s.replace('ヶ','ケ').replace('ヵ','カ')
    s=re.sub(r'[〜～~∼〰]','~',s); s=re.sub(r'[‐‑‒–—―−－-]','-',s)
    return re.sub(r'[~\-・·･「」『』【】()\[\]!?。、,.:;\'"’”“]','',s)
SVCPRE=re.compile(r'^(?:(?:多機能型|重症心身障がい児|重症心身障害児|主たる対象とする障害を)?(?:放課後等デイサービス|放課後デイサービス|児童発達支援事業所|児童発達支援事業|児童発達支援センター|児童発達支援|児童デイサービス|障害児通所支援事業所|事業所)(?:事業所)?)+')
def strictname(name):
    a=norm2(name); b=SVCPRE.sub('',a)
    return b if len(b)>=2 else a
LEGAL=['株式会社','有限会社','合同会社','合資会社','一般社団法人','一般財団法人','公益社団法人','公益財団法人','社会福祉法人','特定非営利活動法人','npo法人','医療法人社団','医療法人財団','医療法人','学校法人','宗教法人','(株)','(有)','(同)','(一社)','(福)','(特非)']
def core(c):
    c=norm(c)
    for l in sorted(LEGAL,key=len,reverse=True): c=c.replace(l,'')
    return c
# task-mandated title rejection
TASKTITLE=re.compile(r'403|404|forbidden|not found|無効なURL|さくらのレンタルサーバ|phpinfo|Reconnect Your Domain|このページは現在閲覧できません|プロバイダ|インターリンク|準備中|ドメイン',re.I)
PARK=re.compile(r'domain|for sale|parking|parked|account suspended|サイトが見つかりません|ページが見つかりません|apache2|it works|coming soon|メンテナンス|error|エラー|お探しのページ|access denied|just a moment|attention required|ロリポップ|お名前\.com|ムームー|xserver|エックスサーバー|heteml|サーバー|閉鎖|移転しました|lorem ipsum|hello world|wordpress', re.I)
ADULT=re.compile(r'カジノ|スロット|パチンコ|パチスロ|バカラ|ブックメーカー|オンラインカジノ|casino|slot gacor|judi|togel|アダルト|出会い系|風俗|エロ|av女優|porn|xxx|bitcoin|仮想通貨|ローン審査|借入|キャッシング|脱毛|美容整形|ダイエット', re.I)
PARKBODY=re.compile(r'このドメインは|ドメインを購入|domain is for sale|buy this domain|このドメインはお名前|ドメインパーキング|thisdomainmaybeforsale|このサイトは.{0,10}(閉鎖|移転)|サービスを終了|事業所を廃止|閉所のお知らせ|閉所いたしま|閉所しま|閉所することとな|休止しております|運営を休止', re.I)
COOKIE=re.compile(r'(cookie|クッキー).{0,120}(同意|accept|許可|承諾|agree|使用して|利用して)|(同意|accept|agree).{0,60}(cookie|クッキー)', re.I|re.S)
def blank(path):
    im=Image.open(path).convert('L').resize((320,200))
    st=ImageStat.Stat(im)
    px=list(im.getdata()); white=sum(1 for v in px if v>=245)/len(px); dark=sum(1 for v in px if v<=20)/len(px)
    return st.stddev[0], white, dark
res=[]
for t in T:
    m=meta.get(t['hash'])
    if m is None: continue   # not run yet
    r={'hash':t['hash'],'url':t['url'],'pref':t['pref'],'city':t['city'],'facs':t['facs'],'title':m.get('title',''),'final':m.get('final',''),'status':m.get('status'),'textLen':m.get('textLen'),'png':m.get('png'),'flags':[]}
    def rej(v): r['verdict']=v; res.append(r)
    if not m.get('ok'): r['err']=m.get('err'); rej('open_failed'); continue
    if m.get('status') and m['status']>=400: rej('http_error'); continue
    host=(urlparse(t['url']).hostname or '').lower()
    fh=(urlparse(m.get('final','')).hostname or '').lower()
    if re.search(r'(^|\.)(h-navi\.jp|facebook\.com|instagram\.com|ameblo\.jp|navida\.ne\.jp|x\.com|twitter\.com|line\.me|lit\.link|youtube\.com|note\.com)$',fh or host): rej('portal_sns'); continue
    if (fh.endswith('.lg.jp') or fh.startswith('www.city.') or fh.startswith('city.')) and not urlparse(m.get('final','')).path.strip('/'): rej('municipal_top'); continue
    # 自治体のサイト（トップ以外も）は事業所自身のサイトの画面ではないため外す（目視検品で上尾市・市原市等が混入していた）
    if re.search(r'(\.lg\.jp$|^(www\.)?(city|town|vill|pref)\.|\.(city|town|vill|pref)\.[a-z]+\.jp$|\.go\.jp$)',fh or host): rej('municipal_page'); continue
    title=m.get('title','') or ''
    if not title.strip(): rej('empty_title'); continue
    if TASKTITLE.search(title): rej('bad_title'); continue
    if PARK.search(title): rej('park_title'); continue
    if (m.get('png') or 0) < 30000: rej('small_image'); continue
    if (m.get('textLen') or 0) < 40: rej('short_text'); continue
    sd,wh,dk=blank(f"raw/{t['hash']}.png"); r['sd']=round(sd,1); r['white']=round(wh,3); r['dark']=round(dk,3)
    if sd<10 or wh>0.97 or dk>0.6: rej('blank'); continue
    txt=open(f"html/{t['hash']}.txt",errors='ignore').read()
    vis=txt[:len(title)+1+(m.get('textLen') or 0)]   # title + innerText only
    if ADULT.search(norm(vis)) and not re.search(r'放課後|児童|療育|発達',vis[:3000]): rej('adult_gambling_or_unrelated'); continue
    if re.search(r'カジノ|スロット|バカラ|casino|アダルト|出会い系|porn',vis,re.I): rej('adult_gambling_or_unrelated'); continue
    if PARKBODY.search(norm(vis)): rej('parking_or_closed'); continue
    n2=norm2(vis)
    matched=[]; corp_only=[]
    for f in t['facs']:
        nm=strictname(f['name'])
        if nm and nm in n2: matched.append(f['key']); continue
        # 括弧書きの別名（例「花ごころ（花キッズ）」→ 花ごころ / 花キッズ）のどちらかが画面にあれば一致（3文字以上のときだけ）
        alts=[strictname(a) for a in re.split(r'[（）()]',unicodedata.normalize('NFKC',f['name'])) if a.strip()]
        if len(alts)>1 and any(len(a)>=3 and a in n2 for a in alts): matched.append(f['key']); r.setdefault('alt',[]).append(f['key']); continue
        if any(len(nm[:i])>=3 and len(nm[i:])>=2 and nm[:i] in n2 and nm[i:] in n2 for i in range(3,len(nm)-1)): matched.append(f['key']); r.setdefault('split',[]).append(f['key']); continue
        cc=core(f['corp'])
        if len(cc)>=2 and norm2(cc) in n2: corp_only.append(f['key'])
    r['matched']=matched
    if not matched: rej('name_mismatch_corp_only' if corp_only else 'name_mismatch'); continue
    if COOKIE.search(vis[:6000]) or COOKIE.search(vis[-3000:]): rej('cookie_overlay'); continue
    pp=people.get(t['hash'])
    if pp is None: r['verdict']='need_people'; res.append(r); continue
    F,H,HA,labs=pp
    if F+H+HA>0 or any(labs.get(k,0)>0.15 for k in PEOPLE): r['people']=[F,H,HA,{k:v for k,v in labs.items() if k in PEOPLE}]; rej('child_photo_auto'); continue
    oh=host.removeprefix('www.')
    if oh!=fh.removeprefix('www.'): r['flags'].append('host_changed')
    if sd<25 or wh>0.9 or dk>0.4: r['flags'].append('lowcontent')
    r['verdict']='accepted'
    res.append(r)
json.dump(res,open('judge.json','w'),ensure_ascii=False,indent=1)
print(collections.Counter(r['verdict'] for r in res))
print(collections.Counter(f for r in res for f in r['flags']))
