import fs from "node:fs";
import path from "node:path";

// 障害福祉サービス等情報公表システム(WAM NET)のオープンデータを読む層。
// CSVに書かれている値だけを扱い、欠けている項目は欠けたまま返す(推測で埋めない)。

export type Facility = {
  id: string;
  svc: "houday" | "jihatsu";
  name: string;
  corp: string;
  city: string;
  addr: string;
  tel: string;
  url: string;
  lat: string;
  lng: string;
  /** 利用可能な時間帯(平日) */
  wd: string;
  sat: string;
  sun: string;
  hol: string;
  /** 定休日 */
  off: string;
  memo: string;
  cap: number | null;
  /** 平日の終了時刻(時・小数)。CSVから読めた場合のみ */
  end: number | null;
  start: number | null;
  /** 休止の告知を確認した日（SUSPENDED に載っている事業所だけ） */
  suspended?: string;
};

export type PrefStat = {
  pref: string; slug: string; total: number; houday: number; jihatsu: number;
  sat: number; late18: number; cities: number;
};

export type Index = {
  surveyedAt: string;
  source: string;
  sourceUrl: string;
  counts: { houday: number; jihatsu: number };
  prefs: PrefStat[];
};

const DIR = path.join(process.cwd(), "data");

/**
 * 公表データ（data/*.json）には残っているが、掲載しない事業所。data/ は scripts/build-data.py の出力のまま触らず、ここで外す。
 * キー＝都道府県スラッグ・事業所番号（その番号の放課後等デイ・児童発達支援の両方を外す）。
 */
const EXCLUDED: { pref: string; id: string; name: string; reason: string }[] = [
  {
    // 施主 mi26rock「さらに進めて」2026-11-30（Discord msg 1576618959493398641）で一覧から外すことに決定。
    // 公式サイト https://bloom.445.co.jp/ に「運営終了（2025-12-25）」の告知（2026-11-27 撮影時に確認）。
    pref: "kanagawa",
    id: "1453801167",
    name: "Ｂｌｏｏｍ　Ｐｅｔｉｔ　＆　Ｇｒａｎｄ センター北教室",
    reason: "公式サイトに運営終了（2025-12-25）の告知",
  },  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "tokyo",
    id: "1351100407",
    name: "放課後デイ　レインボースター",
    reason: "① 閉所の告知",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "tokyo",
    id: "1351800311",
    name: "ラルゴＫＩＤＳ　荒川",
    reason: "② 閉所の告知",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "tokyo",
    id: "1351800147",
    name: "療養通所それいゆ",
    reason: "③ 閉所の告知",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "tokyo",
    id: "1350300206",
    name: "KOKOZO　南青山",
    reason: "④ 閉所の告知",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "osaka",
    id: "2755220064",
    name: "都島児童デイサービス",
    reason: "⑤ 閉所の告知",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "aichi",
    id: "2357600135",
    name: "ぬくもり小幡",
    reason: "⑥ 閉所の告知",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "fukuoka",
    id: "4050202870",
    name: "しんがくどう　八田",
    reason: "⑦ 閉所の告知",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "kyoto",
    id: "2650900182",
    name: "あっとわと",
    reason: "⑪ 公式サイト「2026年3月31日をもちまして閉所いたします。」",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "kyoto",
    id: "2650100049",
    name: "ひばり学園",
    reason: "⑫ 運営法人の文書「閉園につきましては、令和6年3月末を予定しております。」",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "kyoto",
    id: "2650900307",
    name: "JOJOLABO",
    reason: "⑬ 運営会社の沿革「2026年6月30日 JOJOLABO 閉所」（JOJO TRANSFORM は事業所として残るため掲載継続）",
  },
  {
    // // 施主 mi26rock 2026-12-02「進めてください。判断についてはAIでお願いします！」(msg 1577478482529878168)で推奨案 A（閉所は外す）。告知は 2026-11-27〜30 の撮影時に確認（報告 1576703101530931361）
    pref: "kumamoto",
    id: "4350100410",
    name: "パッソン熊本サテライトスペース",
    reason: "⑮ 運営会社のお知らせ「8月末をもってパッソン熊本サテライトスペースを廃止いたします。」（2026-08-18）",
  },
  {
    // // 2026-12-02 画面撮影（鹿児島市）で見つけた閉所。施主 mi26rock 12/2 判断一任（msg 1577478482529878168）→ 閉所は外す。https://l-act.jp/ に「2026年3月31日に閉所しました」（12/2 確認）
    pref: "kagoshima",
    id: "4650003611",
    name: "発達支援センター　コメット",
    reason: "運営法人サイトに「2026年3月31日に閉所しました」・事業は株式会社テトラが引き継ぎ",
  },
  {
    // // 2026-12-02 画面撮影（鹿児島市）で見つけた閉所。施主 mi26rock 12/2 判断一任（msg 1577478482529878168）→ 閉所は外す。https://l-act.jp/ に「2026年3月31日に閉所しました」（12/2 確認）
    pref: "kagoshima",
    id: "4650101324",
    name: "発達支援センター　コメット３",
    reason: "運営法人サイトに「2026年3月31日に閉所しました」・事業は株式会社テトラが引き継ぎ",
  },
  {
    // // 2026-12-02 画面撮影（鹿児島市）で見つけた閉所。施主 mi26rock 12/2 判断一任（msg 1577478482529878168）→ 閉所は外す。https://l-act.jp/ に「2026年3月31日に閉所しました」（12/2 確認）
    pref: "kagoshima",
    id: "4651500045",
    name: "発達支援センター　コメット2",
    reason: "運営法人サイトに「2026年3月31日に閉所しました」・事業は株式会社テトラが引き継ぎ",
  },
  {
    // 2026-12-02 画面撮影（西宮市）で見つけた閉所。施主 mi26rock 12/2 判断一任（msg 1577478482529878168）→ 閉所は外す。https://rits-edison.com/ に「リッツエジソンスクールは 7 月末日をもちまして閉所することとなりました」（令和８年７月・12/2 確認）
    pref: "hyogo",
    id: "2850902020",
    name: "リッツエジソンスクール",
    reason: "公式サイトに「7 月末日をもちまして閉所」（令和８年７月）",
  },
  {
    // 2026-12-02 画面撮影（尼崎市）で見つけた閉所。施主 mi26rock 12/2 判断一任（msg 1577478482529878168）→ 閉所は外す。https://tomonowa.sub.jp/tk-top.html に「とものわ杭瀬は平成6年３月末終了致しました。」（年は原文のまま・12/2 確認）
    pref: "hyogo",
    id: "2853002026",
    name: "重症心身障がい児童発達支援とものわ杭瀬",
    reason: "公式サイトに「とものわ杭瀬は平成6年３月末終了致しました。」",
  },
];
/**
 * 公式サイト等に「休止」の告知がある事業所。掲載は続け、カードに「運営休止中」と出す（施主 mi26rock 2026-12-02 判断を一任→推奨案 C・msg 1577478482529878168）。
 * svc を省くと、その番号の両方の種別に付ける。checked は告知を確認した日（2026-11-27〜30 の撮影時・報告 1576703101530931361）。
 */
const SUSPENDED: { pref: string; id: string; svc?: Facility["svc"]; name: string; note: string; checked: string }[] = [
  { pref: "hokkaido", id: "0150901395", name: "グラン・シード 北野ルーム", note: "⑧ 公式サイトに休止の告知", checked: "2026-11-30" },
  { pref: "kanagawa", id: "1455500098", svc: "jihatsu", name: "パオ", note: "⑨ 公式サイト「2025.5まで営業。6月から休止となります。」", checked: "2026-11-30" },
  { pref: "hyogo", id: "2850200748", name: "放課後等デイサービス　ホーリービンゴ", note: "⑩ 運営法人のページに「（現在休止中）」", checked: "2026-11-30" },
  { pref: "kyoto", id: "2650500164", svc: "jihatsu", name: "モンキーポッド輪", note: "⑭ 公式サイト「リニューアルに向けて臨時閉園中です。」", checked: "2026-11-30" },
  { pref: "niigata", id: "1550101370", name: "ちくたく白山", note: "⑯ 系列のちくたく大野のサイトに「ちくたく白山（休止中）」", checked: "2026-11-30" },
  { pref: "kanagawa", id: "1452601154", name: "リリーベル（矢部）", note: "⑰ 公式サイト「令和8年3月末日をもちまして、事業を一時休止」", checked: "2026-11-30" },
  { pref: "nagasaki", id: "4250101856", name: "けこたまな　柳谷", note: "系列の けこたまな のサイトに「けこたまな 柳谷 ※現在営業休止中」（12/2 画面撮影 長崎市で発見）", checked: "2026-12-02" },
];

/**
 * 公表データの URL が、事業所と関係のないサイトへ転送されている（ドメインの乗っ取り）もの。リンクと画面を出さない。
 * 2026-11-30 copainsakurahk.com → 海外のギャンブル系サイトへ 301（2026-12-02 再確認）。施主判断一任→推奨案 A（msg 1577478482529878168）。
 */
// 2026-12-02 追加：tsubomi2024.com（鹿児島市 あさがお→美容の記事）・k-ikusei.jp（福山市 神辺育成会→貸別荘の案内）
// 2026-12-02 追加：amiesmile.com（西宮市 Amie Smile→ピンズの記事）
// 2026-12-02 追加：期限切れ・売り出し中で事業所と関係のない画面に飛ぶもの＝hajimete-hiroba.net（松山市 みのり・期限切れ→広告へ転送）・nakayoshi.co（川口市 なかよしサークル・ドメイン売り出しページ）
// 2026-12-02 追加：syahuku-niraikanai.com（那覇市 のびっと4事業所→スロットの記事へ転送）・chiisaiouchi.net（長崎市 のいちごのいえ・期限切れ）
const BAD_URL_HOSTS = ["copainsakurahk.com", "tsubomi2024.com", "k-ikusei.jp", "amiesmile.com", "hajimete-hiroba.net", "nakayoshi.co", "syahuku-niraikanai.com", "chiisaiouchi.net"];
const badUrl = (u: string) => {
  try {
    const h = new URL(u).hostname.replace(/^www\./, "");
    return BAD_URL_HOSTS.includes(h);
  } catch {
    return false;
  }
};

const excludedIds = (slug: string) => new Set(EXCLUDED.filter((e) => e.pref === slug).map((e) => e.id));

const cache = new Map<string, Facility[]>();

export function loadPref(slug: string): Facility[] {
  if (cache.has(slug)) return cache.get(slug)!;
  const p = path.join(DIR, `pref-${slug}.json`);
  if (!fs.existsSync(p)) return [];
  const ex = excludedIds(slug);
  const items: Facility[] = (JSON.parse(fs.readFileSync(p, "utf-8")).items as Facility[])
    .filter((f) => !ex.has(f.id))
    .map((f) => {
      const s = SUSPENDED.find((x) => x.pref === slug && x.id === f.id && (!x.svc || x.svc === f.svc));
      return { ...f, url: f.url && badUrl(f.url) ? "" : f.url, ...(s ? { suspended: s.checked } : {}) };
    });
  cache.set(slug, items);
  return items;
}

/** index.json の件数から、外した事業所の分を引く（市区町村ページの件数と全国・都道府県の件数を一致させる） */
function loadIndex(): Index {
  const idx: Index = JSON.parse(fs.readFileSync(path.join(DIR, "index.json"), "utf-8"));
  for (const slug of new Set(EXCLUDED.map((e) => e.pref))) {
    const ps = idx.prefs.find((x) => x.slug === slug);
    if (!ps) continue;
    const ex = excludedIds(slug);
    const p = path.join(DIR, `pref-${slug}.json`);
    const all: Facility[] = JSON.parse(fs.readFileSync(p, "utf-8")).items;
    for (const f of all.filter((x) => ex.has(x.id))) {
      ps.total--;
      ps[f.svc]--;
      idx.counts[f.svc]--;
      if (f.sat) ps.sat--;
      if (f.end !== null && f.end >= 18) ps.late18--;
    }
    ps.cities = new Set(loadPref(slug).map((f) => f.city)).size;
  }
  return idx;
}

export const INDEX: Index = loadIndex();

export function prefBySlug(slug: string) {
  return INDEX.prefs.find((p) => p.slug === slug) || null;
}

export const SVC_LABEL: Record<Facility["svc"], string> = {
  houday: "放課後等デイサービス",
  jihatsu: "児童発達支援",
};

/** 市区町村スラッグ。日本語をそのままURLに使う(他サイトと同じ方式) */
export function citySlug(city: string) {
  return city;
}

export function cityList(items: Facility[]) {
  const m = new Map<string, Facility[]>();
  for (const f of items) {
    if (!f.city) continue;
    if (!m.has(f.city)) m.set(f.city, []);
    m.get(f.city)!.push(f);
  }
  return [...m.entries()]
    .map(([city, list]) => ({
      city,
      total: list.length,
      houday: list.filter((f) => f.svc === "houday").length,
      jihatsu: list.filter((f) => f.svc === "jihatsu").length,
      sat: list.filter((f) => f.sat).length,
      late18: list.filter((f) => f.end !== null && f.end >= 18).length,
      list,
    }))
    .sort((a, b) => b.total - a.total);
}

export function fmtHour(h: number | null) {
  if (h === null) return "—";
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${hh}:${String(mm).padStart(2, "0")}`;
}

/** 市区町村の位置（事業所の緯度経度の中央値）。緯度経度が1件も無ければ null */
function cityCenter(list: Facility[]): [number, number] | null {
  const la = list.map((f) => parseFloat(f.lat)).filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  const ln = list.map((f) => parseFloat(f.lng)).filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (!la.length || !ln.length) return null;
  return [la[Math.floor(la.length / 2)], ln[Math.floor(ln.length / 2)]];
}

/**
 * 同じ都道府県の中で、地理的に近い市区町村を n 件返す。
 * 位置は公表データの事業所の緯度経度の中央値で決める（当サイトの推計ではなく、近さの並べ替えにだけ使う）。
 * 以前は「事業所の多い順の上位12件」を出していたため、小さな市町村には一覧からしかリンクが無かった（2026-11-21）。
 */
function nearestRaw(prefSlug: string, city: string, n: number) {
  const all = cityList(loadPref(prefSlug));
  const me = all.find((x) => x.city === city);
  const c0 = me ? cityCenter(me.list) : null;
  const rest = all.filter((x) => x.city !== city);
  if (!c0) return rest.slice(0, n);
  const k = Math.cos((c0[0] * Math.PI) / 180);
  return rest
    .map((x) => {
      const c = cityCenter(x.list);
      const d = c ? Math.hypot(c[0] - c0[0], (c[1] - c0[1]) * k) : Infinity;
      return { x, d };
    })
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map((v) => v.x);
}

export function nearestCities(prefSlug: string, city: string, n = 12) {
  const near = nearestRaw(prefSlug, city, n);
  // 離島など、どの市区町村から見ても上位 n 件に入らない所が孤立しないよう、
  // 「相手の近隣一覧に自分が入っている」市区町村も足す（リンクを双方向にする）。
  const have = new Set(near.map((x) => x.city));
  const back = cityList(loadPref(prefSlug)).filter(
    (y) => y.city !== city && !have.has(y.city) && nearestRaw(prefSlug, y.city, n).some((z) => z.city === city),
  );
  return [...near, ...back];
}
