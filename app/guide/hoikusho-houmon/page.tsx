import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { GSTATS, pct } from "@/lib/guideStats";

const H = GSTATS.houmon;
const top = [...H.prefs].sort((a, b) => b.houmon - a.houmon);

export const metadata: Metadata = {
  title: `保育所等訪問支援とは｜対象・訪問の頻度・費用と全国${H.total.toLocaleString()}事業所の分布`,
  description: `保育所等訪問支援の対象、訪問の頻度（国のガイドラインは月2回程度が基本）、保護者の費用を公的資料から整理しました。全国${H.total.toLocaleString()}事業所の都道府県別の数と、放デイ・児発を行う事業所が占める割合を公表データ（${GSTATS.surveyedAt}時点）から集計しています。`,
  alternates: { canonical: "/guide/hoikusho-houmon/" },
};

const faqs = [
  {
    q: "訪問先の保育所や学校が費用を払う必要はありますか？",
    a: "大阪市の案内では「訪問先となる保育所や学校等が、事業所へ支払う費用は発生しません」とされています（2026年12月13日確認）。費用は保護者が受給者証にもとづいて負担します。",
  },
  {
    q: "訪問の回数は決まっていますか？",
    a: "こども家庭庁の保育所等訪問支援ガイドライン（令和6年7月）では、市町村は2週間に1回程度・ひと月に2回程度の支給量を基本と想定して支給決定しているとしたうえで、機械的にその回数で行うのではなく、こども一人ひとりの状況に応じて訪問すると示しています。実際の支給量は受給者証でご確認ください。",
  },
  {
    q: "保育所等訪問支援を行っている事業所はどう探せばよいですか？",
    a: "公表データでは、保育所等訪問支援の事業所の多くが放課後等デイサービスや児童発達支援と同じ事業所番号でした。いま通っている、または検討している放デイ・児発の事業所が行っていないかを確認するのが近道です。",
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 保育所等訪問支援とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">保育所等訪問支援とは</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>保育所等訪問支援は、事業所の職員がお子さんの通う保育所・幼稚園・学校などを訪問し、集団生活になじむための支援を行うサービスです。</strong>
        訪問は月2回程度が基本とされ、費用は原則1割（所得に応じた上限月額あり）です。
        全国の事業所数は<strong>{H.total.toLocaleString()}</strong>で、そのうち<strong>{H.sameAsTsusho.toLocaleString()}（{pct(H.sameAsTsusho, H.total)}%）</strong>は放課後等デイサービスまたは児童発達支援と同じ事業所です（公表データ・{GSTATS.surveyedAt}時点）。
      </p>

      <h2 className="mt-10 text-xl font-bold">対象となるお子さんと支援の内容</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        WAM NET（障害福祉サービス等情報公表システム）では、保育所等訪問支援を「保育所、幼稚園、小学校、特別支援学校、認定こども園その他児童が集団生活を営む施設に通い、専門的な支援が必要と認められた障害児に対して、当該施設を訪問し、集団生活への適応のための専門的な支援等を行うサービス」と説明しています。
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        こども家庭庁の保育所等訪問支援ガイドライン（令和6年7月）は、支援の対象を「こども本人に対する支援」「訪問先施設の職員に対する支援」「家族に対する支援」の3つに分けて示しています。
        お子さんへの直接の支援だけでなく、先生や保育士への助言も含まれる点が、事業所に通う放課後等デイサービス・児童発達支援との違いです。
      </p>

      <h2 className="mt-10 text-xl font-bold">訪問の頻度と費用</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <tbody>
            <tr className="border-b border-[var(--line)]">
              <th className="bg-[var(--accent-soft)] px-3 py-2 text-left align-top">訪問の頻度</th>
              <td className="px-3 py-2">2週間に1回程度・ひと月に2回程度の支給量が基本と想定されています（こども家庭庁ガイドライン）。大阪市の案内では「標準は月２回」です。</td>
            </tr>
            <tr className="border-b border-[var(--line)]">
              <th className="bg-[var(--accent-soft)] px-3 py-2 text-left align-top">保護者の費用</th>
              <td className="px-3 py-2">ひと月ごとに総額の1割で、世帯の収入に応じた負担上限月額があります（大阪市の案内）。上限月額は受給者証に記載されます。</td>
            </tr>
            <tr className="border-b border-[var(--line)]">
              <th className="bg-[var(--accent-soft)] px-3 py-2 text-left align-top">訪問先の費用</th>
              <td className="px-3 py-2">訪問先の保育所や学校が事業所へ支払う費用は発生しません（大阪市の案内）。</td>
            </tr>
            <tr className="border-b border-[var(--line)]">
              <th className="bg-[var(--accent-soft)] px-3 py-2 text-left align-top">必要なもの</th>
              <td className="px-3 py-2">障害児通所受給者証。申請の流れと上限月額は<Link href="/guide/" className="link">はじめての方へ</Link>にまとめています。</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        大阪市は、利用前に訪問先の保育所や学校へ相談しておくと支援を始めやすいと案内しています。
      </p>

      <h2 className="mt-10 text-xl font-bold">事業所の数と、放デイ・児発との重なり（公表データ集計）</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        保育所等訪問支援の事業所番号を、当サイトが掲載している放課後等デイサービス・児童発達支援の事業所番号と照らし合わせました。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <tbody>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">保育所等訪問支援の事業所</th><td className="px-3 py-2">{H.total.toLocaleString()}</td><td className="px-3 py-2">100%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left font-bold">うち放デイ・児発と同じ事業所</th><td className="px-3 py-2 font-bold">{H.sameAsTsusho.toLocaleString()}</td><td className="px-3 py-2 font-bold">{pct(H.sameAsTsusho, H.total)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">土曜の時間帯を公表</th><td className="px-3 py-2">{H.satOpen.toLocaleString()}</td><td className="px-3 py-2">{pct(H.satOpen, H.total)}%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>保育所等訪問支援の事業所は、ほとんどが放デイ・児発もあわせて行っています。</strong>
        訪問支援を探すときは、通っている事業所や地域の放デイ・児発の事業所に、訪問支援を行っているかを問い合わせるのが近道です。
        事業所数がもっとも多いのは{top[0].pref}（{top[0].houmon}）、次いで{top[1].pref}（{top[1].houmon}）、{top[2].pref}（{top[2].houmon}）です。
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">都道府県</th>
              <th className="border-b border-[var(--line)] px-3 py-2">保育所等訪問支援の事業所数</th>
            </tr>
          </thead>
          <tbody>
            {H.prefs.map((p) => (
              <tr key={p.slug} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                <td className="px-3 py-2">{p.houmon.toLocaleString()}</td>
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
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」保育所等訪問支援（{GSTATS.surveyedAt}時点）と各サービスの説明 <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月13日確認）</li>
        <li>・こども家庭庁「保育所等訪問支援ガイドライン（令和6年7月）」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ff6d844-e785-416a-9bbc-194938099218/f7a76afc/20240709_councils_shingikai_shougaiji_shien_0ff6d844_06.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月13日確認）</li>
        <li>・大阪市「保育所等訪問支援のご案内」 <a href="https://www.city.osaka.lg.jp/fukushi/cmsfiles/contents/0000184/184730/hohou_tirasi.pdf" target="_blank" rel="noopener noreferrer" className="link">city.osaka.lg.jp（PDF）</a>（2026年12月13日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/soudan-shien/" className="link">→ 障害児相談支援とは</Link>
        {" ／ "}
        <Link href="/service/jidou-hattatsu/" className="link">→ 児童発達支援とは</Link>
        {" ／ "}
        <Link href="/area/" className="link">→ エリアから事業所を探す</Link>
        {" ／ "}
        <Link href="/guide/hoikuen-heiyo/" className="link">→ 児童発達支援と保育園の併用</Link>
      </p>
      <SourceNote />
    </main>
  );
}
