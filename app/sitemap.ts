import type { MetadataRoute } from "next";
import { INDEX, loadPref, cityList } from "@/lib/data";
import { facilityPages } from "@/lib/facility";

export const dynamic = "force-static";

const BASE = "https://houday-sagashi.com";
const LASTMOD = "2026-10-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: string[] = [
    "",
    "/area",
    "/saturday",
    "/late",
    "/guide",
    "/service/houkago-day",
    "/service/jidou-hattatsu",
    "/about",
    "/terms",
    "/privacy",
  ];
  for (const p of INDEX.prefs) {
    routes.push(`/area/${p.slug}`);
    for (const c of cityList(loadPref(p.slug))) {
      routes.push(`/area/${p.slug}/${encodeURIComponent(c.city)}`);
    }
  }
  const out: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${BASE}${r}/`.replace(/\/\/$/, "/"),
    lastModified: LASTMOD,
  }));
  // 事業所の個別ページ（公式サイトの画面がある事業所・施主 mi26rock 12/3 A 承認）
  for (const id of facilityPages().keys()) {
    out.push({ url: `${BASE}/facility/${id}/`, lastModified: "2026-12-03" });
  }
  return out;
}
