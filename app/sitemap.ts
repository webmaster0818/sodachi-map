import type { MetadataRoute } from "next";
import { INDEX, loadPref, cityList } from "@/lib/data";
import { facilityPages, shotDate } from "@/lib/facility";
import { facilityIndexed, cityIndexed } from "@/lib/index-policy";

export const dynamic = "force-static";

const BASE = "https://houday-sagashi.com";
const LASTMOD = "2026-10-01";
// 制度解説ページ（kwexp・公開日）
const ROUTE_LASTMOD: Record<string, string> = {
  "/guide": "2027-01-01",
  "/guide/soudan-shien": "2026-12-13",
  "/guide/hoikusho-houmon": "2026-12-13",
  "/guide/futoko": "2026-12-13",
  "/guide/ryouiku-shurui": "2026-12-14",
  "/guide/natsuyasumi": "2026-12-14",
  "/guide/koukousei": "2026-12-14",
  "/guide/self-plan": "2026-12-15",
  "/guide/gray-zone": "2026-12-16",
  "/guide/sougei": "2026-12-16",
  "/guide/center": "2026-12-16",
  "/guide/shien-program": "2026-12-16",
  "/guide/itsukara": "2026-12-16",
  "/guide/teiin": "2026-12-24",
  "/guide/kobetsu-shien-keikaku": "2026-12-24",
  "/guide/jukyushasho-koushin": "2026-12-24",
  "/guide/teate": "2026-12-24",
  "/guide/nissuu": "2026-12-24",
  "/guide/jougen-kanri": "2026-12-24",
  "/guide/tsukyu": "2026-12-25",
  "/guide/shugaku-soudan": "2026-12-25",
  "/guide/shien-gakkou-gakkyu": "2026-12-25",
  "/guide/ryoiku-techo": "2026-12-26",
  "/guide/iryoteki-care": "2026-12-26",
  "/guide/jushin": "2026-12-26",
  "/guide/nicchu-ichiji": "2026-12-27",
  "/guide/gakudo": "2026-12-27",
  "/guide/kahai": "2026-12-27",
  "/guide/ryoiku-center": "2026-12-28",
  "/guide/jukyushasho-saihakko": "2026-12-28",
  "/guide/techo-demerit": "2026-12-28",
  "/guide/jukyushasho-shurui": "2026-12-29",
  "/guide/koukou-tsukyu": "2026-12-29",
  "/guide/sotsugyo-shinro": "2026-12-29",
  "/guide/ikusei-iryo": "2026-12-30",
  "/guide/tanki-nyusho": "2026-12-30",
  "/guide/gouriteki-hairyo": "2026-12-30",
  "/guide/hoikuen-heiyo": "2026-12-31",
  "/guide/nyusho-shisetsu": "2026-12-31",
  "/guide/kougaku-tsusho": "2026-12-31",
  "/guide/jikohyouka": "2027-01-01",
  "/guide/kujou": "2027-01-01",
  "/guide/heisa": "2027-01-01",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: string[] = [
    "",
    "/area",
    "/saturday",
    "/late",
    "/guide",
    "/guide/soudan-shien",
    "/guide/hoikusho-houmon",
    "/guide/futoko",
    "/guide/ryouiku-shurui",
    "/guide/natsuyasumi",
    "/guide/koukousei",
    "/guide/self-plan",
    "/guide/gray-zone",
    "/guide/sougei",
    "/guide/center",
    "/guide/shien-program",
    "/guide/itsukara",
    "/guide/teiin",
    "/guide/kobetsu-shien-keikaku",
    "/guide/jukyushasho-koushin",
    "/guide/teate",
    "/guide/nissuu",
    "/guide/jougen-kanri",
    "/guide/tsukyu",
    "/guide/shugaku-soudan",
    "/guide/shien-gakkou-gakkyu",
    "/guide/ryoiku-techo",
    "/guide/iryoteki-care",
    "/guide/jushin",
    "/guide/nicchu-ichiji",
    "/guide/gakudo",
    "/guide/kahai",
    "/guide/ryoiku-center",
    "/guide/jukyushasho-saihakko",
    "/guide/techo-demerit",
    "/guide/jukyushasho-shurui",
    "/guide/koukou-tsukyu",
    "/guide/sotsugyo-shinro",
    "/guide/ikusei-iryo",
    "/guide/tanki-nyusho",
    "/guide/gouriteki-hairyo",
    "/guide/hoikuen-heiyo",
    "/guide/nyusho-shisetsu",
    "/guide/kougaku-tsusho",
    "/guide/jikohyouka",
    "/guide/kujou",
    "/guide/heisa",
    "/service/houkago-day",
    "/service/jidou-hattatsu",
    "/about",
    "/terms",
    "/privacy",
  ];
  for (const p of INDEX.prefs) {
    routes.push(`/area/${p.slug}`);
    for (const c of cityList(loadPref(p.slug))) {
      if (!cityIndexed(p.slug, c.city)) continue; // noindex（12/16 B）
      routes.push(`/area/${p.slug}/${encodeURIComponent(c.city)}`);
    }
  }
  const out: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${BASE}${r}/`.replace(/\/\/$/, "/"),
    lastModified: ROUTE_LASTMOD[r] || LASTMOD,
  }));
  // 事業所の個別ページ（公式サイトの画面がある事業所・施主 mi26rock 12/3 A 承認）
  // lastmod は公開日（12/3）か、それより後に撮影した画面ならその撮影日
  for (const [id, fp] of facilityPages()) {
    if (!facilityIndexed(id)) continue; // noindex（12/16 A）
    const d = shotDate(fp.shot);
    out.push({ url: `${BASE}/facility/${id}/`, lastModified: d > "2026-12-03" ? d : "2026-12-03" });
  }
  return out;
}
