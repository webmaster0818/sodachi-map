import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { GSTATS, pct } from "@/lib/guideStats";

const H = GSTATS.houdayHoliday;
const n = (v: number) => v.toLocaleString();
const rate = (a: number, b: number) => (b ? a / b : 0);
const byMemo = [...H.prefs].sort((a, b) => rate(b.memoKw, b.total) - rate(a.memoKw, a.total));

export const metadata: Metadata = {
  title: "放課後等デイサービスの夏休み｜学校休業日の利用時間とお盆休みを公表データで集計",
  description: `放課後等デイサービスは、法律上、授業の終了後だけでなく学校の休業日（夏休みなど）にも利用できるサービスです。学校休業日の利用時間やお盆の休みを公表している事業所の数を、公表データ（${GSTATS.surveyedAt}時点）から集計しました。`,
  alternates: { canonical: "/guide/natsuyasumi/" },
};

const LAW = "https://laws.e-gov.go.jp/law/322AC0000000164";
const GUIDELINE =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf";
const WAM = "https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/";

const faqs = [
  {
    q: "放課後等デイサービスは夏休みも利用できますか？",
    a: "児童福祉法は、放課後等デイサービスを「授業の終了後又は休業日」に施設に通って支援を受けるサービスと定めています。夏休みなどの学校の休業日も対象です。ただし、開所日・時間は事業所ごとに異なり、お盆などに休む事業所もあります。",
  },
  {
    q: "夏休み中は朝から利用できますか？",
    a: `事業所によります。公表データの備考欄に学校休業日などの時間を書いている放課後等デイサービス${n(H.withTime)}事業所のうち、最初に書かれた時刻が10時台までのものは${n(H.by10)}事業所（${pct(H.by10, H.withTime)}%）でした（${GSTATS.surveyedAt}時点）。備考欄に書いていない事業所も多いため、利用を考えている事業所に直接ご確認ください。`,
  },
  {
    q: "夏休みに利用する日数を増やせますか？",
    a: "利用できる日数（支給量）は、市区町村が通所給付決定で決めます。長期休みに利用日数を増やしたい場合は、お住まいの市区町村の窓口や、障害児相談支援事業所にご相談ください。",
  },
  {
    q: "夏休み中の昼食はどうなりますか？",
    a: "こども家庭庁の放課後等デイサービスガイドラインは、事業所の設備について、おやつや学校休業日に昼食がとれるスペースを確保することを挙げています。お弁当の持参か、事業所で用意するか、その費用は事業所ごとに異なるため、各事業所にご確認ください。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <p className="text-xs text-[var(--ink-soft)]">
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 放課後等デイサービスの夏休み
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスの夏休み（学校休業日）の利用</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>放課後等デイサービスは、夏休みなどの学校の休業日にも利用できるサービスです。</strong>
        児童福祉法は、放課後等デイサービスを「授業の終了後又は休業日」に施設に通うサービスと定めています。
        ただし、休業日の利用時間は公表データの決まった項目になく、備考欄に学校休業日などの時間を書いている放課後等デイサービスは全国{n(H.total)}事業所のうち{n(H.memoKw)}事業所（{pct(H.memoKw, H.total)}%）でした。
        また、定休日の欄にお盆の休みを書いている事業所は{n(H.bonOff)}事業所（{pct(H.bonOff, H.total)}%）です（{GSTATS.surveyedAt}時点）。
      </p>

      <h2 className="mt-10 text-xl font-bold">法律とガイドラインでの位置づけ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・児童福祉法第6条の2の2第3項は、放課後等デイサービスを、学校に就学している障害児について「授業の終了後又は休業日」に施設に通わせ、生活能力の向上のために必要な支援、社会との交流の促進などを行うものと定めています。</li>
        <li>・こども家庭庁の放課後等デイサービスガイドライン（令和6年7月）は、こどもが生活する空間について、発達支援室のほか、おやつや学校休業日に昼食がとれるスペースを確保することを挙げています。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">公表データで見る学校休業日の時間とお盆休み</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        WAM NET の公表データ（{GSTATS.surveyedAt}時点）の放課後等デイサービス{n(H.total)}事業所について、備考欄と定休日の欄の記載を数えました。
        備考欄は「学校休業日」「休業日」「長期休み」「夏休み」「春休み」「冬休み」などの語を含むもの、お盆は定休日の欄に「お盆」「盆休み」や8月13〜16日の日付があるものを数えています。記載のない事業所が休業日に開いていない、という意味ではありません。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">公表データの記載</th>
              <th className="border-b border-[var(--line)] px-3 py-2">事業所数</th>
              <th className="border-b border-[var(--line)] px-3 py-2">割合</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">備考欄に学校休業日などの記載がある</th><td className="px-3 py-2">{n(H.memoKw)}</td><td className="px-3 py-2">{pct(H.memoKw, H.total)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">　うち時刻を書いている</th><td className="px-3 py-2">{n(H.withTime)}</td><td className="px-3 py-2">{pct(H.withTime, H.total)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">　　うち最初の時刻が10時台まで</th><td className="px-3 py-2">{n(H.by10)}</td><td className="px-3 py-2">{pct(H.by10, H.total)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">定休日の欄にお盆の休みがある</th><td className="px-3 py-2">{n(H.bonOff)}</td><td className="px-3 py-2">{pct(H.bonOff, H.total)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">定休日の欄に「夏季」「夏期」「夏休」がある</th><td className="px-3 py-2">{n(H.summerOff)}</td><td className="px-3 py-2">{pct(H.summerOff, H.total)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">祝日の利用時間を公表している</th><td className="px-3 py-2">{n(H.holOpen)}</td><td className="px-3 py-2">{pct(H.holOpen, H.total)}%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        備考欄に学校休業日の時刻を書いている事業所では、最初に書かれた時刻は10時台がもっとも多く、次いで9時台でした。
        夏休みの預け先を探す場合は、開所時間に加えて、お盆の休みの有無と昼食の扱いを事業所に確認すると比較しやすくなります。
      </p>

      <h2 className="mt-10 text-xl font-bold">都道府県別の記載状況</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        備考欄に学校休業日などの記載がある割合がもっとも高いのは{byMemo[0].pref}（{Math.round(rate(byMemo[0].memoKw, byMemo[0].total) * 100)}%）、もっとも低いのは{byMemo[byMemo.length - 1].pref}（{Math.round(rate(byMemo[byMemo.length - 1].memoKw, byMemo[byMemo.length - 1].total) * 100)}%）でした。記載の多い少ないは、事業所の書き方の違いによるところもあります。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">都道府県</th>
              <th className="border-b border-[var(--line)] px-3 py-2">放デイ</th>
              <th className="border-b border-[var(--line)] px-3 py-2">学校休業日などの記載</th>
              <th className="border-b border-[var(--line)] px-3 py-2">お盆の休みの記載</th>
            </tr>
          </thead>
          <tbody>
            {H.prefs.map((p) => (
              <tr key={p.slug} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                <td className="px-3 py-2">{n(p.total)}</td>
                <td className="px-3 py-2">{n(p.memoKw)}（{pct(p.memoKw, p.total)}%）</td>
                <td className="px-3 py-2">{n(p.bonOff)}（{pct(p.bonOff, p.total)}%）</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl font-bold">よくある質問</h2>
      <div className="mt-3 space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="rounded-lg border border-[var(--line-strong)] bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{f.q}</summary>
            <p className="px-4 pb-4 text-sm leading-relaxed text-[var(--ink-soft)]">{f.a}</p>
          </details>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">出典</h2>
      <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--ink-soft)]">
        <li>・児童福祉法 第6条の2の2（e-Gov 法令検索） <a href={LAW} target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月14日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン（令和6年7月）」 <a href={GUIDELINE} target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月14日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス（{GSTATS.surveyedAt}時点） <a href={WAM} target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/saturday/" className="link">→ 土曜に通える事業所</Link>
        {" ／ "}
        <Link href="/late/" className="link">→ 18時以降まで開いている事業所</Link>
        {" ／ "}
        <Link href="/service/houkago-day/" className="link">→ 放課後等デイサービスとは</Link>
        {" ／ "}
        <Link href="/guide/ryouiku-shurui/" className="link">→ 療育の種類</Link>
        {" ／ "}
        <Link href="/guide/koukousei/" className="link">→ 高校生の利用</Link>
      </p>
      <SourceNote />
    </main>
  );
}
