import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";
import { GSTATS } from "@/lib/guideStats";

const n = (v: number) => v.toLocaleString();
// 事業所数（WAM NET 公表データ・最新の版）と障害児相談支援の事業所数（guide-stats.json）
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest);
const houday = all.filter((f) => f.svc === "houday").length;
const jihatsu = all.filter((f) => f.svc === "jihatsu").length;
const S = GSTATS.soudan;
const tsushoTotal = S.prefs.reduce((s, p) => s + p.tsusho, 0);
const perSoudan = (tsushoTotal / S.total).toFixed(1);

export const metadata: Metadata = {
  title: "個別支援計画とは｜放課後等デイサービス計画の作り方・見直しの頻度・利用計画との違い",
  description:
    "個別支援計画は、放課後等デイサービスや児童発達支援の事業所が、お子さん一人ひとりについて作る支援の計画です。国の基準が定める作成の流れ（アセスメント・面接・会議・同意）、6か月に1回以上の見直し、障害児支援利用計画との違いを整理しました。",
  alternates: { canonical: "/guide/kobetsu-shien-keikaku/" },
};

const faqs = [
  {
    q: "個別支援計画の内容に納得できないときは、署名しなくてもよいですか？",
    a: "国の基準では、計画について保護者とお子さんに説明し、文書で同意を得ることになっています。納得できない点があれば、署名の前に事業所の児童発達支援管理責任者に説明や修正を求めてください。",
  },
  {
    q: "個別支援計画の控えはもらえますか？",
    a: "計画を作成した際には、保護者と、障害児相談支援を担当する相談支援事業所に交付することとされています。手元にない場合は事業所にお問い合わせください。",
  },
  {
    q: "複数の事業所を利用している場合、計画はどうなりますか？",
    a: "個別支援計画は事業所ごとに作られます。事業所をまたいだ全体の計画は、相談支援事業所などが作る障害児支援利用計画が担います。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const th = "border-b border-[var(--line)] px-3 py-2";
const td = "px-3 py-2";

const steps = [
  { t: "① アセスメント（面接）", d: "児童発達支援管理責任者が保護者とお子さんに面接し、できること・環境・生活の状況から、希望する生活や課題を把握します。面接の趣旨を説明し、理解を得ることが求められています。" },
  { t: "② 原案の作成", d: "生活に対する意向、総合的な支援目標とその達成時期、課題、5領域との関連、具体的な支援内容、留意事項などを記載した原案を作ります。家族への援助や、ほかの保健医療・福祉サービスとの連携も位置付けるよう努めることとされています。" },
  { t: "③ 担当者の会議", d: "お子さんの支援に当たる職員などを集めて会議を開き、原案について意見を求めます。テレビ電話などを使った会議もできます。" },
  { t: "④ 説明と同意・交付", d: "保護者とお子さんに計画を説明し、文書で同意を得ます。完成した計画は、保護者と相談支援事業所に交付されます。" },
  { t: "⑤ モニタリングと見直し", d: "計画の実施状況を把握し、少なくとも6か月に1回以上見直します。保護者との連絡を続け、定期的に面接してモニタリングの結果を記録します。" },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <p className="text-xs text-[var(--ink-soft)]">
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 個別支援計画とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">個別支援計画とは（作成の流れと見直しの頻度）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>個別支援計画は、利用する事業所がお子さん一人ひとりについて作る支援の計画です。</strong>
        国の基準では、放課後等デイサービスでは「放課後等デイサービス計画」、児童発達支援では「児童発達支援計画」と呼ばれます。事業所の児童発達支援管理責任者が、面接・会議を経て作成し、保護者の文書による同意を得て交付します。見直しは少なくとも6か月に1回以上です。
      </p>

      <h2 className="mt-10 text-xl font-bold">作成から見直しまでの流れ</h2>
      <ol className="mt-3 space-y-3 text-sm leading-relaxed">
        {steps.map((s) => (
          <li key={s.t} className="rounded-lg border border-[var(--line)] bg-white p-3">
            <strong>{s.t}</strong>
            <p className="mt-1 text-[var(--ink-soft)]">{s.d}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">流れは、指定通所支援基準 第27条（放課後等デイサービスは第71条で準用）によるものです。計画の変更のときも、同じ手順を踏むことになっています。</p>

      <h2 className="mt-10 text-xl font-bold">障害児支援利用計画・支援プログラムとの違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>個別支援計画</th><th className={th}>障害児支援利用計画</th><th className={th}>支援プログラム</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>作る人</th><td className={td}>利用する事業所の児童発達支援管理責任者</td><td className={td}>相談支援事業所（または保護者のセルフプラン）</td><td className={td}>事業所</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象</th><td className={td}>お子さん一人ひとり（事業所ごと）</td><td className={td}>お子さん一人ひとり（利用する全サービス）</td><td className={td}>事業所全体</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>内容</th><td className={td}>その事業所での支援目標と具体的な支援内容</td><td className={td}>どのサービスを、月に何日使うか</td><td className={td}>事業所が行う支援の全体像</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>見直し</th><td className={td}>少なくとも6か月に1回以上</td><td className={td}>市区町村が定める期間ごとのモニタリング</td><td className={td}>内容が変わったときに公表し直す</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">障害児支援利用計画は<Link href="/guide/soudan-shien/" className="link">障害児相談支援</Link>と<Link href="/guide/self-plan/" className="link">セルフプラン</Link>、支援プログラムは<Link href="/guide/shien-program/" className="link">支援プログラムとは</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">計画を作る人の配置（公表データから）</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">個別支援計画を作る児童発達支援管理責任者は、事業所ごとに1人以上置くことになっており、放課後等デイサービスではそのうち1人以上が専任かつ常勤とされています（指定通所支援基準 第66条）。公表データに載っている放課後等デイサービスは{n(houday)}事業所、児童発達支援は{n(jihatsu)}事業所です（{INDEX.surveyedAt}時点）。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">完成した計画の交付先になる障害児相談支援の事業所は全国に{n(S.total)}か所で、1か所あたりの通所事業所（放課後等デイサービス・児童発達支援）は{perSoudan}事業所です（{GSTATS.surveyedAt}時点）。セルフプランで利用している場合は、相談支援事業所への交付はなく、保護者が計画を受け取ります。</p>

      <h2 className="mt-10 text-xl font-bold">保護者が確認したいこと</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>目標が具体的か</strong>：「社会性を育む」のような表現だけでなく、どのような場面で何ができるようになるかが書かれているかを見ます。</li>
        <li>・<strong>家庭の希望が反映されているか</strong>：面接で伝えた意向が「生活に対する意向」の欄に入っているかを確かめます。</li>
        <li>・<strong>次の見直しの時期</strong>：6か月以内に見直しがあるはずです。様子が変わったときは、時期を待たずに相談できます。</li>
        <li>・<strong>学校や他の事業所との連携</strong>：ほかのサービスを使っている場合、連携の内容が書かれているかを確認します。</li>
      </ul>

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
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第27条・第66条・第71条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月24日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点）・障害児相談支援（{GSTATS.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/shien-program/" className="link">→ 支援プログラムとは</Link>
        {" ／ "}
        <Link href="/guide/teiin/" className="link">→ 放課後等デイサービスの定員</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-koushin/" className="link">→ 受給者証の更新</Link>
        {" ／ "}
        <Link href="/guide/kujou/" className="link">→ 放課後等デイサービスの苦情の相談先</Link>
      </p>
      <SourceNote />
    </main>
  );
}
