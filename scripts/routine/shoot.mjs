// 公式サイト画面の撮影（12/11 バッチの shoot.mjs と同じ設定。UA は上書きしない＝11/30 の決まり）。
// usage: (cd <batch_dir> && node shoot.mjs <part> <nparts> [waitMs=2500] [targets.json] [tag])  → meta-<tag>.jsonl, html/, raw/
// ASP の計測リンクへの遷移は止める。
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(process.env.PUPPETEER_FROM || (process.env.HOME + '/.openclaw/workspace/pet-funeral-navi-src/'));
const puppeteer = require('puppeteer');
const EXE = process.env.CHROME_SHELL || (process.env.HOME + '/.cache/puppeteer/chrome-headless-shell/mac_arm-148.0.7778.167/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const [,, part, nparts, waitMs='2500', tfile='targets.json', tag=''] = process.argv;
fs.mkdirSync('html',{recursive:true}); fs.mkdirSync('raw',{recursive:true});
const targets = JSON.parse(fs.readFileSync(tfile,'utf8')).filter(t=>{let h;try{h=new URL(t.url).hostname}catch{return false};let x=0;for(const c of h)x=(x*31+c.charCodeAt(0))>>>0;return x % +nparts === +part;});
const AFF = /felmat|a8\.net|moshimo|rentracks|afi-b|accesstrade/;
const metaFile = `meta-${tag||part}.jsonl`;
const done = new Set(fs.existsSync(metaFile) ? fs.readFileSync(metaFile,'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l).hash) : []);
let browser;
async function launch(){ browser = await puppeteer.launch({ executablePath: EXE, headless: 'shell', acceptInsecureCerts: true,
  args: ['--ignore-certificate-errors','--no-first-run','--disable-notifications'] }); }
await launch();
const out = fs.createWriteStream(metaFile, { flags: 'a' });
let n=0;
for (const t of targets) {
  if (done.has(t.hash)) continue;
  if (++n % 150 === 0) { await browser.close().catch(()=>{}); await launch(); }
  let page;
  const rec = { hash: t.hash, url: t.url, wait: +waitMs };
  try {
    page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.setExtraHTTPHeaders({ 'Accept-Language': 'ja-JP,ja;q=0.9' });
    await page.setRequestInterception(true);
    page.on('request', r => { if (r.isNavigationRequest() && AFF.test(r.url())) r.abort(); else r.continue(); });
    page.on('dialog', d => d.dismiss().catch(()=>{}));
    const resp = await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 20000 });
    rec.status = resp ? resp.status() : null;
    await new Promise(r => setTimeout(r, +waitMs));
    try { await page.waitForNetworkIdle({ idleTime: 500, timeout: 4000 }); } catch {}
    rec.final = page.url();
    rec.title = await page.title();
    const txt = await page.evaluate(() => (document.body ? document.body.innerText : ''));
    const html = await page.content();
    rec.textLen = txt.length;
    fs.writeFileSync(`html/${t.hash}.txt`, rec.title + '\n' + txt + '\n' + html);
    await page.screenshot({ path: `raw/${t.hash}.png`, clip: { x: 0, y: 0, width: 1280, height: 800 } });
    rec.png = fs.statSync(`raw/${t.hash}.png`).size;
    rec.ok = true;
  } catch (e) { rec.ok = false; rec.err = String(e.message).slice(0, 200); }
  out.write(JSON.stringify(rec) + '\n');
  console.log(t.hash, rec.ok, rec.status, (rec.title||rec.err||'').slice(0,60));
  if (page) await Promise.race([page.close().catch(()=>{}), new Promise(r=>setTimeout(r,5000))]);
  await new Promise(r => setTimeout(r, 800));
}
await browser.close();
