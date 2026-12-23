import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
// 児童発達支援の事業所のうち、同じ事業所番号で放課後等デイサービスも行う事業所（WAM NET 公表データ・最新の版）
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest);
const houdayIds = new Set(all.filter((f) => f.svc === "houday").map((f) => f.id));
const jihatsuIds = new Set(all.filter((f) => f.svc === "jihatsu").map((f) => f.id));
const both = [...jihatsuIds].filter((id) => houdayIds.has(id)).length;
const bothPct = Math.round((both / jihatsuIds.size) * 100);

const RULE = "https://laws.e-gov.go.jp/law/323M40000100011";
const NAGAOKA = "https://www.city.nagaoka.niigata.jp/kosodate/cate02/file/syogaiji-09.pdf";
const ICHIKAWA = "https://www.city.ichikawa.lg.jp/uploaded/attachment/43284.pdf";

export const metadata: Metadata = {
  title: "受給者証の更新｜有効期間は1〜12か月・更新の時期と必要な書類（2市の例）",
  description:
    "放課後等デイサービス・児童発達支援の通所受給者証には有効期間があり、続けて利用するには更新の申請が必要です。施行規則が定める有効期間の決め方、長岡市・市川市の案内に見る更新の時期と書類、就学時の切り替えの注意点を整理しました。",
  alternates: { canonical: "/guide/jukyushasho-koushin/" },
};

const faqs = [
  {
    q: "更新の案内は届きますか？",
    a: "長岡市のように、更新時期に市から案内と申請書を郵送する自治体があります。ただし扱いは市区町村によって異なるため、受給者証に記載された有効期間を確認し、案内が届かない場合は市区町村の窓口にお問い合わせください。",
  },
  {
    q: "有効期間が切れたまま利用するとどうなりますか？",
    a: "有効期間を過ぎると、その受給者証では障害児通所給付費の支給を受けられません。利用を続ける場合は、期間内に更新の手続きを済ませてください。期限を過ぎてしまったときの扱いは、市区町村にご確認ください。",
  },
  {
    q: "更新のときに利用日数を増やしたい場合はどうすればよいですか？",
    a: "支給量（月の利用日数）を変えるには、障害児支援利用計画の見直しが必要になるのが一般的です。担当の相談支援事業所に相談するか、セルフプランの場合は計画案を作り直して申請します。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const th = "border-b border-[var(--line)] px-3 py-2";
const td = "px-3 py-2";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <p className="text-xs text-[var(--ink-soft)]">
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 受給者証の更新
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">受給者証の更新（有効期間・時期・必要な書類）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>通所受給者証の有効期間は、市区町村が1か月から12か月の範囲で決めます。</strong>
        続けて利用するには、有効期間が切れる前に更新の申請が必要です。更新の時期や提出書類は市区町村ごとに異なり、たとえば長岡市では誕生月に合わせて1年ごとに更新します。まず、お手元の受給者証に記載された有効期間をご確認ください。
      </p>

      <h2 className="mt-10 text-xl font-bold">有効期間の決まり方</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">児童福祉法施行規則 第18条の17は、通所給付決定の有効期間を「決定を行った日からその月の末日まで」と「1か月から12か月までの範囲で市区町村が月単位で定める期間」を合わせた期間としています。決定日が月の初日の場合は、1か月から12か月の範囲で市区町村が定める期間です。有効期間は受給者証に記載される事項の一つです（同 第18条の18）。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">つまり、法令上の上限は約1年で、それより短い期間を定める市区町村もあります。期間の決め方（誕生月にそろえる、年度でそろえるなど）は市区町村の運用によります。</p>

      <h2 className="mt-10 text-xl font-bold">2市の案内に見る更新の時期と書類</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>長岡市（新潟県）</th><th className={th}>市川市（千葉県）</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>有効期間</th><td className={td}>初回は発行日から誕生月の月末まで。次回の更新分から1年間</td><td className={td}>案内資料には記載なし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>更新の案内</th><td className={td}>更新時期に市から案内と申請書を郵送</td><td className={td}>案内資料には記載なし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>提出期限</th><td className={td}>誕生月の月初めまでに返送</td><td className={td}>案内資料には記載なし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>主な提出書類</th><td className={td}>市から郵送される申請書</td><td className={td}>支給申請書（利用者負担の減額・免除申請を兼ねる）、障害児支援利用計画と週間ケア計画、生活記録票、就学児サポート調査（就学児のみ）、高校生は在籍を証明するもの、今の受給者証 など</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>提出先・本人確認</th><td className={td}>申請書を市へ返送（問い合わせ先はこども家庭センター）</td><td className={td}>発達支援課。受給者証の提出で本人確認を行い、運転免許証などの提示は不要</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">表は各市が公開している資料の記載をまとめたもので、市川市の資料は提出書類の案内が中心です。お住まいの市区町村の扱いは、窓口または公式サイトでご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">更新の前に準備すること</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>有効期間を確認する</strong>：受給者証の記載を見て、満了の1〜2か月前には市区町村の案内を確かめておくと安心です。</li>
        <li>・<strong>利用計画を用意する</strong>：更新でも障害児支援利用計画（案）の提出を求める市区町村があります。相談支援事業所を利用している場合は早めに連絡し、セルフプランの場合は自分で作り直します（<Link href="/guide/self-plan/" className="link">セルフプランとは</Link>）。</li>
        <li>・<strong>日数を見直すか決める</strong>：同じ日数で続けるか、増やす・減らすかで必要な書類が変わることがあります。</li>
        <li>・<strong>事業所に新しい受給者証を見せる</strong>：更新後は、利用している事業所に新しい受給者証を提示します。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">就学で児童発達支援から放課後等デイサービスへ切り替えるとき</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">受給者証には、利用できる障害児通所支援の種類と支給量が記載されます（施行規則 第18条の18）。小学校への入学で児童発達支援から放課後等デイサービスに移る場合は、サービスの種類が変わるため、放課後等デイサービスの支給決定を受ける手続きが必要です。長岡市の案内では、新たに受給者証が必要になるとしています。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">公表データでは、児童発達支援の{n(jihatsuIds.size)}事業所のうち{n(both)}事業所（{bothPct}%）が、同じ事業所番号で放課後等デイサービスも行っています（{INDEX.surveyedAt}時点）。就学後も同じ事業所に通える場合でも、手続きは必要です。入学前の年度の早い時期に、相談支援事業所や市区町村に相談しておくと、切り替えがスムーズです。</p>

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
        <li>・児童福祉法施行規則 第18条の17・第18条の18（e-Gov 法令API・2026年10月1日施行版） <a href={RULE} target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月24日確認）</li>
        <li>・長岡市 障害児通所支援のQ&A（受給者証の有効期限・複数利用など） <a href={NAGAOKA} target="_blank" rel="noopener noreferrer" className="link">city.nagaoka.niigata.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・市川市「通所受給者証の更新申請について」 <a href={ICHIKAWA} target="_blank" rel="noopener noreferrer" className="link">city.ichikawa.lg.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/" className="link">→ 受給者証の取り方（はじめての方へ）</Link>
        {" ／ "}
        <Link href="/guide/soudan-shien/" className="link">→ 障害児相談支援とは</Link>
        {" ／ "}
        <Link href="/guide/kobetsu-shien-keikaku/" className="link">→ 個別支援計画とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
