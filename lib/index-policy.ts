// 検索に出すページの絞り込み（2026-12-16 施主 mi26rock 承認 A＋B・基準は data/index-policy.json と scripts/index-policy.py）。
// noindex のページも公開は続け、サイト内リンクはたどれる（follow）。sitemap からは外す。
import POLICY from "@/data/index-policy.json";

const FAC = new Set<string>(POLICY.facilityIndex);
const CITY_NO = new Set<string>(POLICY.cityNoindex);

export const NOINDEX = { index: false, follow: true } as const;

export function facilityIndexed(id: string) {
  return FAC.has(id);
}

export function cityIndexed(prefSlug: string, city: string) {
  return !CITY_NO.has(`${prefSlug}/${city}`);
}
