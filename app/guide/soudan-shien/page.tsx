import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { GSTATS } from "@/lib/guideStats";

const S = GSTATS.soudan;
const tsushoTotal = S.prefs.reduce((s, p) => s + p.tsusho, 0);
const ratio = (p: { soudan: number; tsusho: number }) => (p.soudan ? p.tsusho / p.soudan : 0);
const sorted = [...S.prefs].sort((a, b) => ratio(b) - ratio(a));

export const metadata: Metadata = {
  title: `障害児相談支援とは｜役割・手続きと全国${S.total.toLocaleString()}事業所の都道府県別の数`,
  description: `障害児相談支援の役割（利用計画の作成・モニタリング）、利用料、手続きの流れを自治体の案内をもとに整理しました。全国${S.total.toLocaleString()}事業所の都道府県別の数と、放デイ・児発の事業所数との比を公表データ（${GSTATS.surveyedAt}時点）から集計しています。`,
  alternates: { canonical: "/guide/soudan-shien/" },
};

const faqs = [
  {
    q: "障害児相談支援の利用料はかかりますか？",
    a: "大阪市の案内では、障がい児相談支援は「無料でご利用いただけます」とされています（2026年12月13日確認）。取り扱いはお住まいの市区町村でご確認ください。放課後等デイサービスなどの通所支援の利用料（原則1割・所得に応じた上限月額あり）とは別の扱いです。",
  },
  {
    q: "障害児相談支援と放課後等デイサービスは同じ事業所ですか？",
    a: "別の事業所です。公表データでは、障害児相談支援の事業所番号のうち、放課後等デイサービス・児童発達支援の事業所番号と一致するものはごくわずかでした。運営法人が同じ場合はありますが、指定は別々に受けています。",
  },
  {
    q: "相談支援事業所が見つからない場合はどうすればよいですか？",
    a: "お住まいの市区町村の障害福祉の窓口で、受け入れ可能な相談支援事業所を確認してください。横浜市のように、受け入れ可能状況のリストを公開している自治体もあります。なお横浜市では、申請時に「障害児支援利用計画案」または「横浜市こどもサポートプラン」のどちらかを提出する形をとっています。計画案の作り方の取り扱いは自治体によって異なるため、窓口でご確認ください。",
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 障害児相談支援とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">障害児相談支援とは</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>障害児相談支援は、放課後等デイサービスや児童発達支援を使うための「障害児支援利用計画」を作り、利用開始後も定期的に見直すサービスです。</strong>
        大阪市の案内では利用料は無料です。全国の事業所数は<strong>{S.total.toLocaleString()}</strong>で、
        放課後等デイサービス・児童発達支援の事業所数（{tsushoTotal.toLocaleString()}）と比べると、1事業所あたり約{(tsushoTotal / S.total).toFixed(1)}の通所事業所がある計算になります（公表データ・{GSTATS.surveyedAt}時点）。
      </p>

      <h2 className="mt-10 text-xl font-bold">障害児相談支援で受けられること</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        WAM NET（障害福祉サービス等情報公表システム）では、障害児相談支援を次の2つに分けて説明しています。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">区分</th>
              <th className="border-b border-[var(--line)] px-3 py-2">内容</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--line)]">
              <th className="px-3 py-2 text-left align-top">障害児支援利用援助</th>
              <td className="px-3 py-2">通所給付決定の前に「障害児支援利用計画案」を作成し、決定後に事業所との連絡調整を行って「障害児支援利用計画」を作成します。</td>
            </tr>
            <tr className="border-b border-[var(--line)]">
              <th className="px-3 py-2 text-left align-top">継続障害児支援利用援助</th>
              <td className="px-3 py-2">通所支援の利用状況を検証（モニタリング）し、事業所との連絡調整や、必要に応じて給付決定の変更申請を勧めます。</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        大阪市は「障がい児通所支援を利用するためには、原則として障がい児相談支援事業所が作成する障がい児支援利用計画が必要」と案内しています。
        対象となる通所支援は、児童発達支援・医療型児童発達支援・放課後等デイサービス・居宅訪問型児童発達支援・保育所等訪問支援です。
      </p>

      <h2 className="mt-10 text-xl font-bold">利用料と手続きの流れ</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        大阪市の案内では、障がい児相談支援は「無料でご利用いただけます」とされ、手続きは次の順に進みます（2026年12月13日確認）。
      </p>
      <ol className="mt-3 space-y-1 text-sm leading-relaxed">
        <li>1. 区の窓口で支給申請（マイナンバーが必要）</li>
        <li>2. サービスの利用意向の調査</li>
        <li>3. 指定事業者の紹介</li>
        <li>4. 相談支援事業者が利用計画（案）を作成</li>
        <li>5. 支給決定（受給者証の交付）</li>
        <li>6. 相談支援事業者が利用計画を作成し、サービス利用開始</li>
        <li>7. モニタリングの実施</li>
      </ol>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        手続きの細部や窓口の名称は自治体ごとに異なります。受給者証の取り方と通所支援の利用料の上限は
        <Link href="/guide/" className="link">はじめての方へ</Link>にまとめています。
      </p>

      <h2 className="mt-10 text-xl font-bold">都道府県別の事業所数（公表データ集計）</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        障害児相談支援の事業所数と、放課後等デイサービス・児童発達支援の事業所数を都道府県ごとに並べました。
        「通所事業所の数 ÷ 相談支援事業所の数」が大きいほど、相談支援1事業所に対して通所事業所が多い地域です。
        通所事業所は、放デイと児発の両方を行う事業所を2つと数えています。相談支援事業所は障害者の計画相談をあわせて行っている場合もあり、受け入れ可能な人数は公表データには含まれていません。
      </p>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        比がもっとも大きいのは{sorted[0].pref}（{ratio(sorted[0]).toFixed(1)}）、もっとも小さいのは{sorted[sorted.length - 1].pref}（{ratio(sorted[sorted.length - 1]).toFixed(1)}）です。
        この比は事業所の数だけから計算した目安で、受け入れまでの期間を示すものではありません。受け入れ状況は市区町村の窓口や各事業所でご確認ください。
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">都道府県</th>
              <th className="border-b border-[var(--line)] px-3 py-2">障害児相談支援</th>
              <th className="border-b border-[var(--line)] px-3 py-2">放デイ＋児発</th>
              <th className="border-b border-[var(--line)] px-3 py-2">比</th>
            </tr>
          </thead>
          <tbody>
            {S.prefs.map((p) => (
              <tr key={p.slug} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                <td className="px-3 py-2">{p.soudan.toLocaleString()}</td>
                <td className="px-3 py-2">{p.tsusho.toLocaleString()}</td>
                <td className="px-3 py-2">{ratio(p).toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        土曜の利用可能な時間帯を公表している障害児相談支援事業所は{S.satOpen.toLocaleString()}（{Math.round((S.satOpen / S.total) * 100)}%）です。
        平日に面談の時間をとりにくい場合は、事業所に土曜の対応の有無を確認してください。
      </p>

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
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」障害児相談支援（{GSTATS.surveyedAt}時点）と各サービスの説明 <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月13日確認）</li>
        <li>・大阪市「障がいや疾病等のあるお子さまのための支援について」 <a href="https://www.city.osaka.lg.jp/fukushi/page/0000184730.html" target="_blank" rel="noopener noreferrer" className="link">city.osaka.lg.jp</a>（2026年12月13日確認）</li>
        <li>・横浜市「障害児通所支援事業について」 <a href="https://www.city.yokohama.lg.jp/kosodate-kyoiku/oyakokenko/shogaihoken/shien/tuushosien.html" target="_blank" rel="noopener noreferrer" className="link">city.yokohama.lg.jp</a>（2026年12月13日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/" className="link">→ 受給者証の取り方と料金の上限</Link>
        {" ／ "}
        <Link href="/guide/hoikusho-houmon/" className="link">→ 保育所等訪問支援とは</Link>
        {" ／ "}
        <Link href="/guide/futoko/" className="link">→ 放課後等デイサービスと不登校</Link>
        {" ／ "}
        <Link href="/guide/self-plan/" className="link">→ セルフプラン（保護者が作る計画案）</Link>
        {" ／ "}
        <Link href="/area/" className="link">→ エリアから事業所を探す</Link>
      </p>
      <SourceNote />
    </main>
  );
}
