import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { GSTATS } from "@/lib/guideStats";

// 障害児相談支援の事業所数と通所事業所数（放デイ＋児発）の比（公表データ・guide-stats.json）
const S = GSTATS.soudan;
const tsushoTotal = S.prefs.reduce((s, p) => s + p.tsusho, 0);
const ratio = (p: { soudan: number; tsusho: number }) => (p.soudan ? p.tsusho / p.soudan : 0);
const sorted = [...S.prefs].sort((a, b) => ratio(b) - ratio(a));
const top5 = sorted.slice(0, 5);
const bottom5 = sorted.slice(-5).reverse();

export const metadata: Metadata = {
  title: "セルフプランとは｜保護者が障害児支援利用計画案を作れる条件と3市の様式の比較",
  description: `セルフプランは、相談支援事業所ではなく保護者などが作る障害児支援利用計画案です。児童福祉法と施行規則で認められる条件、川崎市・岡山市・宇都宮市の様式の違い、相談支援事業所1か所あたりの通所事業所数（${GSTATS.surveyedAt}時点）を整理しました。`,
  alternates: { canonical: "/guide/self-plan/" },
};

const LAW = "https://laws.e-gov.go.jp/law/322AC0000000164";
const RULE = "https://laws.e-gov.go.jp/law/323M40000100011";
const KAWASAKI = "https://www.city.kawasaki.jp/350/cmsfiles/contents/0000140/140736/selfplantebiki.pdf";
const OKAYAMA = "https://www.city.okayama.jp/kurashi/cmsfiles/contents/0000007/7955/1.pdf";
const UTSUNOMIYA = "https://www.city.utsunomiya.lg.jp/_res/projects/default_project/_page_/001/012/403/selfplan0801.pdf";
const WAM = "https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/";

const cities = [
  {
    city: "川崎市",
    name: "【児童用】セルフプラン（障害児支援利用計画）",
    where: "区役所（申請書・利用連絡票と一緒に提出）",
    point: "令和7年1月の手引きで、保護者が事業所と利用日（曜日や時間）を調整すること、サービスの変更や更新の際にも改めて作成が必要なことを案内しています。",
    url: KAWASAKI,
  },
  {
    city: "岡山市",
    name: "障害児支援利用計画（セルフプラン）",
    where: "様式に記載なし（窓口でご確認ください）",
    point: "署名欄に「計画相談支援事業所の計画（案）にかえて」セルフプランを提出すること、「モニタリングがないことについて説明を受けています」という確認文があります。",
    url: OKAYAMA,
  },
  {
    city: "宇都宮市",
    name: "サービス等利用計画案・障がい児支援利用計画案（セルフプラン①②）",
    where: "様式の欄外に「宇都宮市子ども発達センター」の記載",
    point: "同意欄で、自らサービス調整を行うことと相談支援事業所のモニタリングが実施されないことの理解を確認します。裏面に週間計画表（長期休暇時の利用を含む）があり、複数事業所の利用の有無を記入する欄があります。",
    url: UTSUNOMIYA,
  },
];

const faqs = [
  {
    q: "セルフプランは誰でも選べますか？",
    a: "児童福祉法施行規則第18条の14は、セルフプランを提出できる場合を「身近な地域に指定障害児相談支援事業者がない場合」または「保護者がセルフプランの提出を希望する場合」と定めています。法令上は保護者の希望でも選べますが、受付の方法や様式は市区町村ごとに異なるため、申請先の窓口でご確認ください。",
  },
  {
    q: "セルフプランと相談支援事業所の計画案では何が違いますか？",
    a: "大きな違いは、利用開始後のモニタリング（計画の定期的な見直し）と事業所との調整です。岡山市・宇都宮市の様式では、セルフプランの場合は相談支援事業所のモニタリングがないことを確認する欄があります。川崎市の手引きでは、保護者が事業所と利用日を調整すると案内しています。",
  },
  {
    q: "セルフプランは一度出せば終わりですか？",
    a: "川崎市の手引きでは、サービスの変更や更新の際にも改めてセルフプランの作成が必要と案内しています。受給者証の更新のたびに提出が必要かどうかは、お住まいの市区町村でご確認ください。",
  },
  {
    q: "途中から相談支援事業所に切り替えられますか？",
    a: "当サイトでは、切り替えの手続きを全国共通の形で説明している公的な資料を確認できていません。相談支援事業所に計画作成を依頼したい場合は、市区町村の障害福祉の窓口で、受け入れ可能な事業所と手続きをご確認ください。",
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ セルフプランとは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">セルフプランとは（保護者が作る障害児支援利用計画案）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>セルフプランは、放課後等デイサービスや児童発達支援の利用を申請するときに、相談支援事業所ではなく保護者などが作って提出する「障害児支援利用計画案」です。</strong>
        児童福祉法第21条の5の7第5項と施行規則第18条の14・第18条の15により、身近な地域に指定障害児相談支援事業者がない場合や、保護者が希望する場合に提出できます。
        相談支援事業所の計画案と違い、利用開始後のモニタリングは行われず、事業所との利用日の調整も保護者が行います。
      </p>

      <h2 className="mt-10 text-xl font-bold">法令で決まっていること</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>計画案の提出</strong>：児童福祉法第21条の5の7第4項により、市町村は通所支援の支給を決めるにあたり、保護者に指定障害児相談支援事業者が作成する障害児支援利用計画案の提出を求めます（施行規則第18条の12により、通所給付費の申請をした場合が対象）。</li>
        <li>・<strong>代わりに出せる計画案</strong>：同条第5項により、内閣府令で定める場合には、この計画案に代えて別の計画案を提出できます。施行規則第18条の15は、それを「指定障害児相談支援事業者以外の者が作成する障害児支援利用計画案」と定めています。一般にセルフプランと呼ばれているのはこの計画案です。</li>
        <li>・<strong>提出できる場合</strong>：施行規則第18条の14は、「身近な地域に指定障害児相談支援事業者がない場合」と「保護者がこの計画案の提出を希望する場合」の2つを定めています。</li>
        <li>・<strong>支給の決め方</strong>：市町村は、提出された計画案と、お子さんの心身の状態や保護者の意向などを勘案して、支給の要否と、月を単位とした支給量を決めます（同条第1項・第6項・第7項）。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">3市のセルフプラン様式の比較</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        セルフプランの様式は全国共通ではなく、市区町村ごとに用意されています。当サイトで3市の公開様式を読み比べました（2026年12月15日確認）。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">市</th>
              <th className="border-b border-[var(--line)] px-3 py-2">様式の名称</th>
              <th className="border-b border-[var(--line)] px-3 py-2">提出先の記載</th>
              <th className="border-b border-[var(--line)] px-3 py-2">様式・手引きの特徴</th>
            </tr>
          </thead>
          <tbody>
            {cities.map((c) => (
              <tr key={c.city} className="border-b border-[var(--line)] align-top">
                <th className="px-3 py-2 text-left">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="link">{c.city}</a>
                </th>
                <td className="px-3 py-2">{c.name}</td>
                <td className="px-3 py-2">{c.where}</td>
                <td className="px-3 py-2">{c.point}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        3市に共通しているのは、<strong>セルフプランでは相談支援事業所による利用開始後の見直し（モニタリング）がなく、事業所との調整を保護者が担う</strong>という点です。
        複数の事業所を併用する場合や、長期休暇に利用日を増やしたい場合は、週ごとの予定を保護者が組み立てる必要があります。
      </p>

      <h2 className="mt-10 text-xl font-bold">相談支援事業所1か所あたりの通所事業所数（公表データ集計）</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        施行規則が挙げる「身近な地域に指定障害児相談支援事業者がない場合」の目安として、都道府県ごとに、放課後等デイサービス・児童発達支援の事業所数を障害児相談支援の事業所数で割りました。
        全国では障害児相談支援{S.total.toLocaleString()}事業所に対し通所事業所{tsushoTotal.toLocaleString()}で、1か所あたり約{(tsushoTotal / S.total).toFixed(1)}です（WAM NET 公表データ・{GSTATS.surveyedAt}時点）。
        事業所の受け入れ余力は公表データからは分からないため、比が大きい県で必ずセルフプランになるという意味ではありません。
      </p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {[
          { label: "比が大きい5都道府県", rows: top5 },
          { label: "比が小さい5都道府県", rows: bottom5 },
        ].map((g) => (
          <div key={g.label} className="overflow-x-auto">
            <p className="text-sm font-bold">{g.label}</p>
            <table className="mt-2 w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--accent-soft)] text-left">
                  <th className="border-b border-[var(--line)] px-2 py-2">都道府県</th>
                  <th className="border-b border-[var(--line)] px-2 py-2">相談支援</th>
                  <th className="border-b border-[var(--line)] px-2 py-2">通所</th>
                  <th className="border-b border-[var(--line)] px-2 py-2">1か所あたり</th>
                </tr>
              </thead>
              <tbody>
                {g.rows.map((p) => (
                  <tr key={p.slug} className="border-b border-[var(--line)]">
                    <th className="px-2 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                    <td className="px-2 py-2">{p.soudan.toLocaleString()}</td>
                    <td className="px-2 py-2">{p.tsusho.toLocaleString()}</td>
                    <td className="px-2 py-2">{ratio(p).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed">
        全都道府県の数は<Link href="/guide/soudan-shien/" className="link">障害児相談支援とは</Link>のページに掲載しています。
      </p>

      <h2 className="mt-10 text-xl font-bold">セルフプランを作る前に確認したいこと</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>市区町村の様式</strong>：様式・記入例・提出先は市区町村ごとに異なります。障害福祉の窓口または市区町村のホームページでご確認ください。</li>
        <li>・<strong>利用したい事業所との調整</strong>：川崎市では、児童発達支援・放課後等デイサービスを利用する場合、事業所から「利用連絡票」を発行してもらい、申請書と一緒に提出する流れです。</li>
        <li>・<strong>希望する日数</strong>：支給量は市区町村が決めます。川崎市の手引きは、利用条件や量には制度上の基準があり、全て希望どおりになるとは限らないと案内しています。</li>
        <li>・<strong>控えの保管と共有</strong>：川崎市・宇都宮市は、提出したセルフプランの写しを利用する事業所と共有するよう案内しています。</li>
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
        <li>・児童福祉法 第21条の5の7（e-Gov 法令検索） <a href={LAW} target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月15日確認）</li>
        <li>・児童福祉法施行規則 第18条の12〜第18条の15（e-Gov 法令検索） <a href={RULE} target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月15日確認）</li>
        <li>・川崎市「セルフプラン作成の手引き」（令和7年1月） <a href={KAWASAKI} target="_blank" rel="noopener noreferrer" className="link">city.kawasaki.jp（PDF）</a>（2026年12月15日確認）</li>
        <li>・岡山市「障害児支援利用計画（セルフプラン）」様式 <a href={OKAYAMA} target="_blank" rel="noopener noreferrer" className="link">city.okayama.jp（PDF）</a>（2026年12月15日確認）</li>
        <li>・宇都宮市「サービス等利用計画案・障がい児支援利用計画案（セルフプラン）」様式 <a href={UTSUNOMIYA} target="_blank" rel="noopener noreferrer" className="link">city.utsunomiya.lg.jp（PDF）</a>（2026年12月15日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」障害児相談支援・放課後等デイサービス・児童発達支援（{GSTATS.surveyedAt}時点） <a href={WAM} target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/soudan-shien/" className="link">→ 障害児相談支援とは</Link>
        {" ／ "}
        <Link href="/guide/" className="link">→ 受給者証をとるまでの流れ</Link>
        {" ／ "}
        <Link href="/guide/ryouiku-shurui/" className="link">→ 療育の種類</Link>
      </p>
      <SourceNote />
    </main>
  );
}
