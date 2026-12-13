import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { GSTATS } from "@/lib/guideStats";

const R = GSTATS.ryouiku;
const n = (v: number) => v.toLocaleString();

export const metadata: Metadata = {
  title: "療育の種類｜障害児通所支援の4つのサービスと支援の5領域・種類別の事業所数",
  description: `公的な療育（障害児通所支援）の種類を、児童福祉法の4つのサービスとこども家庭庁ガイドラインの「支援の5領域」で整理しました。サービスごとの事業所数を公表データ（${GSTATS.surveyedAt}時点）から都道府県別に集計しています。`,
  alternates: { canonical: "/guide/ryouiku-shurui/" },
};

const LAW = "https://laws.e-gov.go.jp/law/322AC0000000164";
const GUIDELINE =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf";
const WAM = "https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/";

const services = [
  {
    name: "児童発達支援",
    count: R.jihatsu,
    who: "障害のあるお子さん",
    how: "施設に通う",
    law: "児童発達支援センターなどに通い、日常生活の基本的な動作や知識技能の習得、集団生活への適応のための支援を受けます。肢体不自由のあるお子さんには、児童発達支援センターで治療をあわせて行う場合があります。",
    href: "/service/jidou-hattatsu/",
  },
  {
    name: "放課後等デイサービス",
    count: R.houday,
    who: "小学校・中学校・高校・特別支援学校などに通うお子さん",
    how: "授業の終了後や休業日に施設に通う",
    law: "授業の終了後や学校の休業日に施設に通い、生活能力の向上のために必要な支援や、社会との交流の促進などを受けます。",
    href: "/service/houkago-day/",
  },
  {
    name: "居宅訪問型児童発達支援",
    count: R.kyotaku,
    who: "重度の障害などで外出が著しく困難なお子さん",
    how: "支援者が自宅に訪問する",
    law: "児童発達支援や放課後等デイサービスを受けるために外出することが著しく困難なお子さんの自宅を訪問し、日常生活の基本的な動作や知識技能の習得などの支援を行います。",
    href: null,
  },
  {
    name: "保育所等訪問支援",
    count: R.houmon,
    who: "保育所・幼稚園・学校などに通うお子さん",
    how: "支援者が保育所・学校などに訪問する",
    law: "お子さんが通う保育所などを訪問し、そこでほかのお子さんとの集団生活に適応するための専門的な支援を行います。",
    href: "/guide/hoikusho-houmon/",
  },
];

const domains = [
  { name: "健康・生活", desc: "心身の健康や生活に関する領域" },
  { name: "運動・感覚", desc: "運動や感覚に関する領域" },
  { name: "認知・行動", desc: "認知と行動に関する領域" },
  { name: "言語・コミュニケーション", desc: "言語・コミュニケーションの獲得に関する領域" },
  { name: "人間関係・社会性", desc: "人との関わりに関する領域" },
];

const faqs = [
  {
    q: "療育にはどのような種類がありますか？",
    a: "公的な制度として受けられる療育（障害児通所支援）は、児童福祉法で児童発達支援・放課後等デイサービス・居宅訪問型児童発達支援・保育所等訪問支援の4つと定められています。通う・自宅に来てもらう・保育所や学校に来てもらう、のどれかで支援を受けます。",
  },
  {
    q: "医療型児童発達支援はなくなったのですか？",
    a: "令和4年に成立した改正児童福祉法（令和6年4月施行）で、児童発達支援の「福祉型」と「医療型」が一元化されました（こども家庭庁 放課後等デイサービスガイドライン）。なお、WAM NET の公表データ（2026年3月末時点）には、医療型児童発達支援として公表されている事業所が" +
      R.iryo.toLocaleString() +
      "件あります。利用中の事業所の扱いは、市区町村の窓口や事業所にご確認ください。",
  },
  {
    q: "ABA（応用行動分析）や感覚統合など、事業所ごとの支援の方法はどこで分かりますか？",
    a: "公表データには事業所ごとの支援の方法（プログラムの名称など）の項目がないため、当サイトでは集計していません。各事業所の公式サイトや見学でご確認ください。ガイドラインでは、どの事業所でも5領域の視点を網羅したアセスメントと支援を行うことが求められています。",
  },
  {
    q: "どの種類を使うかは誰が決めますか？",
    a: "利用するサービスの種類と量は、保護者の申請を受けて市区町村が決めます（通所給付決定）。申請の際は、障害児相談支援事業所が作る障害児支援利用計画案か、保護者が作る計画案（セルフプラン）を出します。",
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 療育の種類
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">療育の種類｜障害児通所支援の4つのサービスと支援の5領域</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>公的な制度で受けられる療育（障害児通所支援）は、児童福祉法で4種類と定められています。</strong>
        児童発達支援・放課後等デイサービス（施設に通う）、居宅訪問型児童発達支援（自宅に来てもらう）、保育所等訪問支援（保育所や学校に来てもらう）です。
        支援の中身は、こども家庭庁のガイドラインが示す「健康・生活」「運動・感覚」「認知・行動」「言語・コミュニケーション」「人間関係・社会性」の5領域で組み立てます。
        公表データ（{GSTATS.surveyedAt}時点）では、放課後等デイサービスが{n(R.houday)}事業所、児童発達支援が{n(R.jihatsu)}事業所、保育所等訪問支援が{n(R.houmon)}事業所、居宅訪問型児童発達支援が{n(R.kyotaku)}事業所です。
      </p>

      <h2 className="mt-10 text-xl font-bold">障害児通所支援の4つのサービス</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        「療育」という言葉は、自治体や施設によって指す範囲が異なります。当サイトでは、児童福祉法第6条の2の2が定める障害児通所支援を「公的な療育」として整理しています。事業所数は WAM NET の公表データ（{GSTATS.surveyedAt}時点）の件数です。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">サービス</th>
              <th className="border-b border-[var(--line)] px-3 py-2">対象</th>
              <th className="border-b border-[var(--line)] px-3 py-2">受け方</th>
              <th className="border-b border-[var(--line)] px-3 py-2">事業所数</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.name} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left">{s.href ? <Link href={s.href} className="link">{s.name}</Link> : s.name}</th>
                <td className="px-3 py-2">{s.who}</td>
                <td className="px-3 py-2">{s.how}</td>
                <td className="px-3 py-2">{n(s.count)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 space-y-3">
        {services.map((s) => (
          <div key={s.name} className="rounded-lg border border-[var(--line)] p-4">
            <h3 className="text-base font-bold">{s.name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">{s.law}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        児童発達支援の「福祉型」と「医療型」は、令和4年に成立し令和6年4月に施行された改正児童福祉法で一元化されました。公表データには医療型児童発達支援として公表されている事業所が{n(R.iryo)}件残っていますが、上の表には含めていません。
        利用計画の作成を担う障害児相談支援（{n(R.soudan)}事業所）は通所支援ではなく相談のサービスです（<Link href="/guide/soudan-shien/" className="link">障害児相談支援とは</Link>）。
      </p>

      <h2 className="mt-10 text-xl font-bold">支援の中身：本人支援の5領域</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        こども家庭庁の放課後等デイサービスガイドライン（令和6年7月）は、本人支援を次の5領域にまとめています。領域どうしは関連して重なる部分があるとされ、5領域の視点を網羅したアセスメントを行ったうえで、こどもごとに支援を組み立てることが求められています。
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        {domains.map((d) => (
          <li key={d.name}>・<strong>{d.name}</strong>：{d.desc}</li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        同じガイドラインは、5領域を網羅した「総合的な支援」を基本に、理学療法士などの専門性にもとづいて特定の領域に重点を置いた支援を組み合わせる形を示しています。5領域のうち特定の領域だけを支援することは、総合的な支援としてはふさわしくないとしています。
        あわせて、本人支援のほかに「家族支援」「移行支援」「地域支援・地域連携」を総合的に提供するものとしています。
      </p>

      <h2 className="mt-10 text-xl font-bold">都道府県別の事業所数（種類別）</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        公表データの事業所の所在地から都道府県別に数えました（{GSTATS.surveyedAt}時点）。居宅訪問型児童発達支援は全国で{n(R.kyotaku)}事業所と少なく、0の県もあります。お住まいの地域で使えるかは市区町村の窓口にご確認ください。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">都道府県</th>
              <th className="border-b border-[var(--line)] px-3 py-2">児童発達支援</th>
              <th className="border-b border-[var(--line)] px-3 py-2">放課後等デイサービス</th>
              <th className="border-b border-[var(--line)] px-3 py-2">保育所等訪問支援</th>
              <th className="border-b border-[var(--line)] px-3 py-2">居宅訪問型</th>
            </tr>
          </thead>
          <tbody>
            {R.prefs.map((p) => (
              <tr key={p.slug} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                <td className="px-3 py-2">{n(p.jihatsu)}</td>
                <td className="px-3 py-2">{n(p.houday)}</td>
                <td className="px-3 py-2">{n(p.houmon)}</td>
                <td className="px-3 py-2">{n(p.kyotaku)}</td>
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
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」児童発達支援・医療型児童発達支援・放課後等デイサービス・居宅訪問型児童発達支援・保育所等訪問支援・障害児相談支援（{GSTATS.surveyedAt}時点） <a href={WAM} target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/service/jidou-hattatsu/" className="link">→ 児童発達支援とは</Link>
        {" ／ "}
        <Link href="/service/houkago-day/" className="link">→ 放課後等デイサービスとは</Link>
        {" ／ "}
        <Link href="/guide/natsuyasumi/" className="link">→ 放課後等デイサービスの夏休み</Link>
        {" ／ "}
        <Link href="/area/" className="link">→ エリアから事業所を探す</Link>
      </p>
      <SourceNote />
    </main>
  );
}
