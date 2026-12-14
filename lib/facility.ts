import { INDEX, loadPref, type Facility } from "@/lib/data";
import SHOTS from "@/lib/shots.json";
import SHOT_DATES from "@/lib/shot-dates.json";

// 事業所の個別ページ（試作・2026-12-02）。
// 対象は「公式サイトの画面を撮影できた事業所」（lib/shots.json にキーがあり、URL が使えるもの）だけ。
// 画面と撮影日が、公表データの転記ではない当サイト独自の確認事項になるため（writing-standards §9.1）。

const shots = SHOTS as Record<string, string>;
const shotDates = SHOT_DATES as Record<string, string>;

/**
 * 一覧と同じ条件で、その行に画面があるか（URL が乗っ取り等で消されていれば出さない）。
 * keepShot＝新しい版の公式URLを確認できずリンクだけ外した行（撮影済みの画面と個別ページは残す）。
 */
export function shotOf(f: Facility): string | undefined {
  return f.url || f.keepShot ? shots[`${f.id}|${f.svc}|${f.name}`] : undefined;
}
export function shotDate(hash: string) {
  return shotDates[hash] || "";
}

export type FacilityPage = {
  id: string;
  prefSlug: string;
  pref: string;
  city: string;
  /** その事業所番号の行（放課後等デイ・児童発達支援。放デイを先に並べる） */
  rows: Facility[];
  shot: string;
  /** 同じ市区町村に同名で番号違いの事業所がある */
  sameName?: boolean;
  /** 同じ事業所番号で公表されている、名前か所在地の違う行（別の拠点の可能性がある） */
  branches: Facility[];
};

let cache: Map<string, FacilityPage> | null = null;

/** 個別ページを作る事業所（事業所番号→内容） */
export function facilityPages(): Map<string, FacilityPage> {
  if (cache) return cache;
  const m = new Map<string, FacilityPage>();
  for (const p of INDEX.prefs) {
    const items = loadPref(p.slug);
    const byId = new Map<string, Facility[]>();
    for (const f of items) {
      if (!byId.has(f.id)) byId.set(f.id, []);
      byId.get(f.id)!.push(f);
    }
    for (const [id, all] of byId) {
      // 1つの事業所番号に、同じ種別の行が複数ある場合がある（従たる事業所など、名前・所在地の違う拠点を同じ番号で公表しているもの。全国で312行）。
      // 画面を撮影した行（番号|種別|名前が一致する行）を軸にし、もう一方の種別は同じ名前（全角半角を同一視）か同じ所在地の行だけを同じ事業所として扱う。
      const base = all.find((f) => shotOf(f));
      if (!base) continue;
      const norm = (x: string) => x.normalize("NFKC").replace(/\s+/g, "");
      const rows: Facility[] = [];
      for (const svc of ["houday", "jihatsu"] as const) {
        const cand = all.filter((f) => f.svc === svc);
        const pick =
          cand.find((f) => f === base) ||
          cand.find((f) => shotOf(f) && norm(f.name) === norm(base.name)) ||
          cand.find((f) => norm(f.name) === norm(base.name)) ||
          cand.find((f) => f.addr && norm(f.addr) === norm(base.addr) && f.city === base.city);
        if (pick) rows.push(pick);
      }
      const others = all.filter((f) => !rows.includes(f) && !rows.some((r) => norm(r.name) === norm(f.name) && norm(r.addr) === norm(f.addr)));
      const seenO = new Set<string>();
      const branches = others.filter((f) => {
        const k = norm(f.name) + "|" + norm(f.addr);
        if (seenO.has(k)) return false;
        seenO.add(k);
        return true;
      });
      m.set(id, { id, prefSlug: p.slug, pref: p.pref, city: base.city, rows, shot: shotOf(base)!, branches });
    }
  }
  // 同じ市区町村に同名の事業所（番号違い）がある場合は、title を区別できるよう印を付ける
  const seen = new Map<string, FacilityPage[]>();
  for (const fp of m.values()) {
    const k = `${fp.prefSlug}|${fp.city}|${fp.rows[0].name}`;
    if (!seen.has(k)) seen.set(k, []);
    seen.get(k)!.push(fp);
  }
  for (const list of seen.values()) if (list.length > 1) list.forEach((fp) => (fp.sameName = true));
  cache = m;
  return m;
}

/** 同じ市区町村で個別ページのある事業所（名前順ではなく公表データの並び） */
export function pagesInCity(prefSlug: string, city: string) {
  return [...facilityPages().values()].filter((fp) => fp.prefSlug === prefSlug && fp.city === city);
}

const normName = (x: string) => x.normalize("NFKC").replace(/\s+/g, "");

/** その行（事業所）の個別ページがあるか。同じ番号でも別の拠点の行には付けない */
export function hasFacilityPage(f: Facility) {
  const fp = facilityPages().get(f.id);
  return !!fp && fp.rows.some((r) => r === f || (r.svc === f.svc && normName(r.name) === normName(f.name) && normName(r.addr) === normName(f.addr)));
}

/** 市区町村ページのカードに付ける id。同じ番号・種別の行が同じ市区町村に複数ある場合は2件目から連番を付ける */
export function anchorId(f: Facility, list: Facility[]) {
  const same = list.filter((x) => x.id === f.id && x.svc === f.svc);
  const n = same.indexOf(f);
  return n > 0 ? `f-${f.id}-${f.svc}-${n + 1}` : `f-${f.id}-${f.svc}`;
}

/** 直線距離（km）。緯度経度が無ければ null */
export function distanceKm(a: Facility, b: Facility): number | null {
  const la1 = parseFloat(a.lat), ln1 = parseFloat(a.lng), la2 = parseFloat(b.lat), ln2 = parseFloat(b.lng);
  if (![la1, ln1, la2, ln2].every(Number.isFinite)) return null;
  const R = 6371;
  const r = Math.PI / 180;
  const dLa = (la2 - la1) * r, dLn = (ln2 - ln1) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(dLn / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

let backCache: Map<string, FacilityPage[]> | null = null;
/**
 * 市区町村内に個別ページのある事業所がほかに無い事業所を、同じ都道府県で最も近い個別ページから案内する（相手側→自分）。
 * 市区町村ページからしかリンクされない孤立ページを作らないため（公開前チェック 14）。
 */
export function nearbyLoners(id: string): FacilityPage[] {
  if (!backCache) {
    backCache = new Map();
    const all = [...facilityPages().values()];
    for (const s of all) {
      if (all.some((x) => x.id !== s.id && x.prefSlug === s.prefSlug && x.city === s.city)) continue;
      let best: FacilityPage | null = null;
      let bd = Infinity;
      for (const t of all) {
        if (t.prefSlug !== s.prefSlug || t.city === s.city) continue;
        const d = distanceKm(s.rows[0], t.rows[0]);
        if (d !== null && d < bd) { bd = d; best = t; }
      }
      if (best) {
        if (!backCache.has(best.id)) backCache.set(best.id, []);
        backCache.get(best.id)!.push(s);
      }
    }
  }
  return backCache.get(id) || [];
}
