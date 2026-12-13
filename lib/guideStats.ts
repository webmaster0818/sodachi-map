import fs from "node:fs";
import path from "node:path";

// 制度解説ページ（/guide/<slug>/）用の集計。scripts/build-guide-stats.py が WAM NET オープンデータから作る。
export type GuideStats = {
  surveyedAt: string;
  soudan: { total: number; satOpen: number; prefs: { pref: string; slug: string; soudan: number; tsusho: number }[] };
  houmon: { total: number; sameAsTsusho: number; satOpen: number; prefs: { pref: string; slug: string; houmon: number }[] };
  houdayStart: {
    published: number;
    by10: number;
    before12: number;
    from14: number;
    prefs: { pref: string; slug: string; published: number; before12: number }[];
  };
  ryouiku: {
    jihatsu: number;
    houday: number;
    kyotaku: number;
    houmon: number;
    iryo: number;
    soudan: number;
    prefs: { pref: string; slug: string; jihatsu: number; houday: number; kyotaku: number; houmon: number }[];
  };
  houdayHoliday: {
    total: number;
    memoKw: number;
    withTime: number;
    by10: number;
    bonOff: number;
    summerOff: number;
    holOpen: number;
    satOpen: number;
    prefs: { pref: string; slug: string; total: number; memoKw: number; bonOff: number }[];
  };
};

export const GSTATS: GuideStats = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "data", "guide-stats.json"), "utf-8"),
);

export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
