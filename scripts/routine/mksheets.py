# 目視用の一覧画像（4列×4行）。usage: (cd <batch_dir> && python3 mksheets.py <prefix>) → review-<prefix>/*.png と index.json
import json,os,sys,glob
from PIL import Image, ImageDraw, ImageFont
P=sys.argv[1]
J=[r for r in json.load(open('judge.json')) if r['verdict']=='accepted']
done={h for f in glob.glob('review-*/index.json') for v in json.load(open(f)).values() for h in v}
new=[r for r in J if r['hash'] not in done]
font=ImageFont.truetype('/System/Library/Fonts/ヒラギノ角ゴシック W3.ttc',16)
os.makedirs(f'review-{P}',exist_ok=True)
W,H=480,300; C=4; per=16; idx={}
for s in range(0,len(new),per):
    chunk=new[s:s+per]; rows=(len(chunk)+C-1)//C
    sh=Image.new('RGB',(W*C,(H+24)*rows),'white'); d=ImageDraw.Draw(sh)
    for i,r in enumerate(chunk):
        x=(i%C)*W; y=(i//C)*(H+24)
        sh.paste(Image.open(f"raw/{r['hash']}.png").convert('RGB').resize((W-6,H-4)),(x+3,y+24))
        d.text((x+4,y+2),f"#{i} {r['hash'][:6]} {r['facs'][0]['name'][:18]}",fill='red',font=font)
    n=f"review-{P}/{P}{s//per:03d}.png"; sh.save(n); idx[n]=[r['hash'] for r in chunk]
json.dump(idx,open(f'review-{P}/index.json','w'))
print(len(new),'new',len(idx),'sheets')
