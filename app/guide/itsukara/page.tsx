import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest);
const J = all.filter((f) => f.svc === "jihatsu");
const houdayIds = new Set(all.filter((f) => f.svc === "houday").map((f) => f.id));
const both = J.filter((f) => houdayIds.has(f.id)).length;

export const metadata: Metadata = {
  title: "療育はいつから・何歳まで受けられる？｜年齢別の利用者数と始めるまでの流れ",
  description:
    "公的な療育（障害児通所支援）に、法律上の開始年齢の下限はなく、0歳から利用している例があります。国の集計による年齢別の利用者数、始めるきっかけと相談先、年齢ごとのサービスと費用、何歳まで使えるかを整理しました。",
  alternates: { canonical: "/guide/itsukara/" },
};

const faqs = [
  {
    "q": "療育は早く始めたほうがよいですか？",
    "a": "適した時期はお子さんの状況によって異なるため、当サイトでは一律の目安を示していません。こども家庭庁のガイドラインは、乳幼児期は保護者が不安や孤立を感じやすい時期であり、早期から家族を支援することが重要としています。迷う場合は、市区町村の窓口や保健センター、かかりつけ医にご相談ください。"
  },
  {
    "q": "0歳でも利用できますか？",
    "a": "制度上は対象です。国の集計では、2019年10月に0歳の利用者が202人いました。受け入れる年齢は事業所によって異なるため、事前の確認が必要です。"
  },
  {
    "q": "小学校に入ってからでも始められますか？",
    "a": "始められます。就学後は放課後等デイサービスが中心になります。2019年10月の集計でも、7〜9歳の利用者は89,740人でした。"
  },
  {
    "q": "療育は何歳まで受けられますか？",
    "a": "障害児通所支援は原則として18歳になるまでです。放課後等デイサービスは、引き続き利用しなければ福祉を損なうおそれがあると市区町村が認めた場合、満20歳になるまで延長できます。"
  }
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 療育はいつから・何歳まで
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">療育はいつから受けられる？何歳まで？（年齢別の利用者数と相談先）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed"><strong>公的な療育（障害児通所支援）は0歳から対象になり、原則18歳になるまで利用できます。</strong>就学前は児童発達支援、就学後は放課後等デイサービスが中心です。国の集計では、利用者は2歳から3歳にかけて大きく増え、5歳が最も多くなっています。始める時期に決まりはなく、発達が気になった時点で市区町村に相談できます。</p>

      <h2 className="mt-10 text-xl font-bold">年齢ごとに使えるサービス</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">年齢</th><th className="border-b border-[var(--line)] px-3 py-2">中心となるサービス</th><th className="border-b border-[var(--line)] px-3 py-2">利用者負担</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">0歳〜満3歳になって初めての3月末まで</th><td className="px-3 py-2"><Link href="/service/jidou-hattatsu/" className="link">児童発達支援</Link></td><td className="px-3 py-2">原則1割。所得に応じた上限月額あり</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">満3歳になって初めての4月1日から3年間</th><td className="px-3 py-2"><Link href="/service/jidou-hattatsu/" className="link">児童発達支援</Link></td><td className="px-3 py-2">無償（食費などの実費は別）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">小学校入学〜18歳</th><td className="px-3 py-2"><Link href="/service/houkago-day/" className="link">放課後等デイサービス</Link></td><td className="px-3 py-2">原則1割。所得に応じた上限月額あり</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">18歳〜満20歳になるまで</th><td className="px-3 py-2">放課後等デイサービス（市区町村が必要と認めた場合の延長）</td><td className="px-3 py-2">原則1割。所得に応じた上限月額あり</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">児童福祉法は「児童」を満18歳に満たない者とし、障害児通所支援に年齢の下限を設けていません。保育所や学校などに通っている場合は、支援者が訪問する<Link href="/guide/hoikusho-houmon/" className="link">保育所等訪問支援</Link>も利用できます。18歳以降の延長の条件は<Link href="/guide/koukousei/" className="link">放課後等デイサービスと高校生</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">何歳から利用している人が多いか</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">厚生労働省が検討会に示した、障害児サービスの年齢別の実利用者数です。2019年10月の利用者350,948人のうち、0〜2歳は11,998人、3〜5歳は89,815人でした。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">年齢</th><th className="border-b border-[var(--line)] px-3 py-2">2013年10月</th><th className="border-b border-[var(--line)] px-3 py-2">2019年10月</th><th className="border-b border-[var(--line)] px-3 py-2">増え方</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">0歳</th><td className="px-3 py-2">163人</td><td className="px-3 py-2">202人</td><td className="px-3 py-2">1.2倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">1歳</th><td className="px-3 py-2">1,477人</td><td className="px-3 py-2">1,856人</td><td className="px-3 py-2">1.3倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">2歳</th><td className="px-3 py-2">7,112人</td><td className="px-3 py-2">9,940人</td><td className="px-3 py-2">1.4倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">3歳</th><td className="px-3 py-2">14,173人</td><td className="px-3 py-2">22,870人</td><td className="px-3 py-2">1.6倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">4歳</th><td className="px-3 py-2">16,372人</td><td className="px-3 py-2">31,256人</td><td className="px-3 py-2">1.9倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">5歳</th><td className="px-3 py-2">17,346人</td><td className="px-3 py-2">35,689人</td><td className="px-3 py-2">2.1倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">6歳</th><td className="px-3 py-2">12,573人</td><td className="px-3 py-2">34,784人</td><td className="px-3 py-2">2.8倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">7〜9歳</th><td className="px-3 py-2">23,120人</td><td className="px-3 py-2">89,740人</td><td className="px-3 py-2">3.9倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">10〜12歳</th><td className="px-3 py-2">19,704人</td><td className="px-3 py-2">63,601人</td><td className="px-3 py-2">3.2倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">13〜15歳</th><td className="px-3 py-2">15,966人</td><td className="px-3 py-2">39,589人</td><td className="px-3 py-2">2.5倍</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">16〜17歳</th><td className="px-3 py-2">8,233人</td><td className="px-3 py-2">21,421人</td><td className="px-3 py-2">2.6倍</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">合計、7歳以上の年齢のまとめ、増え方は、当サイトで計算しました。サービスを始めた年齢ではなく、その時点で利用していた人の年齢です。年齢別の人数を確認できた資料のうち最も新しいもので、現在の人数とは異なります。</p>

      <h2 className="mt-10 text-xl font-bold">始めるきっかけと相談先</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>乳幼児健診</strong>：母子保健法は、市町村が1歳6か月から2歳までと、3歳から4歳までの幼児に健康診査を行うことを定めています。発達で気になることは、健診の場で相談できます。</li>
        <li>・<strong>市区町村の窓口・保健センター</strong>：健診を待たずに相談できます。利用の申請も市区町村で行います。</li>
        <li>・<strong>児童発達支援センター</strong>：発達に不安を感じ始めた段階からの相談に応じる役割があります。詳しくは<Link href="/guide/center/" className="link">児童発達支援センターとは</Link>をご覧ください。</li>
        <li>・<strong>保育所・幼稚園</strong>：集団の中での様子を聞いておくと、相談の際に状況を伝えやすくなります。</li>
      </ul>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">診断名や障害者手帳がなくても、申請できます。必要性の確認方法は自治体によって異なります。詳しくは<Link href="/guide/gray-zone/" className="link">グレーゾーンと療育</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">始めるまでにかかる手順</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">利用には、市区町村の通所給付決定を受け、受給者証の交付を受ける必要があります。相談、利用計画案の作成、申請、交付、事業所との契約という順に進みます。希望する曜日に空きがない場合もあるため、申請と並行して見学を進めると、交付後の契約がスムーズです。手順の詳細は<Link href="/guide/" className="link">はじめての方へ</Link>にまとめています。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">公表データでは、児童発達支援は全国に{n(J.length)}事業所あり、このうち{n(both)}事業所（{Math.round((both / J.length) * 100)}%）は、同じ事業所番号で放課後等デイサービスも行っています（{INDEX.surveyedAt}時点）。就学後も同じ場所に通いたい場合は、両方を行う事業所かどうかと、就学後の受け入れの条件を見学で確認してください。</p>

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
        <li>・児童福祉法 第4条・第6条の2の2・第21条の5の5・第21条の5の13（e-Gov 法令検索） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月16日確認）</li>
        <li>・母子保健法 第12条（e-Gov 法令検索） <a href="https://laws.e-gov.go.jp/law/340AC0000000141" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月16日確認）</li>
        <li>・厚生労働省「障害児通所支援の在り方に関する検討会」第1回 資料3（2021年6月14日・年齢別の利用者数） <a href="https://www.mhlw.go.jp/content/12401000/000791880.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「児童発達支援ガイドライン（令和6年7月）」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/863f5ecf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_02.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「障害児支援施策の概要」（対象児童） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/32675809-3f98-486b-9c03-efc695ede0bb/39a24220/20251015_policies_shougaijishien_shisaku_34.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「幼児教育・保育の無償化」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/fbea17f8-33d0-4a70-8ea6-84f3402bad73/f9e036e2/20230929_policies_kokoseido_mushouka-new_01.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/ryouiku-shurui/" className="link">→ 療育の種類</Link>
        {" ／ "}
        <Link href="/guide/gray-zone/" className="link">→ グレーゾーンと療育</Link>
        {" ／ "}
        <Link href="/guide/center/" className="link">→ 児童発達支援センターとは</Link>
        {" ／ "}
        <Link href="/guide/shien-program/" className="link">→ 支援プログラムの見方</Link>
      </p>
      <SourceNote />
    </main>
  );
}
