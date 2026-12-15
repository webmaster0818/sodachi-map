import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

// 児童発達支援の平日の終了時刻と土曜の利用時間（公表データ・最新版のみ）
const n = (v: number) => v.toLocaleString();
const pctOf = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
const prefs = INDEX.prefs.map((p) => {
  const items = loadPref(p.slug).filter((f) => f.svc === "jihatsu" && !f.notInLatest);
  const published = items.filter((f) => f.end !== null);
  return {
    pref: p.pref,
    slug: p.slug,
    total: items.length,
    published: published.length,
    late17: published.filter((f) => (f.end as number) >= 17).length,
    late18: published.filter((f) => (f.end as number) >= 18).length,
    sat: items.filter((f) => !!f.sat).length,
  };
});
const sum = (k: "total" | "published" | "late17" | "late18" | "sat") => prefs.reduce((s, p) => s + p[k], 0);
const T = { total: sum("total"), published: sum("published"), late17: sum("late17"), late18: sum("late18"), sat: sum("sat") };

export const metadata: Metadata = {
  title: "グレーゾーンの子どもは療育を受けられる？診断名・手帳なしの申請と確認書類",
  description:
    "児童発達支援・放課後等デイサービスの利用に、診断名や障害者手帳は必須ではありません。国の事務処理要領の記載と、川崎市・西東京市・所沢市で求められる確認書類の違い、相談から利用までの流れを整理しました。",
  alternates: { canonical: "/guide/gray-zone/" },
};

const LAW = "https://laws.e-gov.go.jp/law/322AC0000000164";
const YORYO = "https://www.pref.kumamoto.jp/uploaded/attachment/280442.pdf";
const KAWASAKI = "https://www.city.kawasaki.jp/350/cmsfiles/contents/0000178/178378/hitsuyouichiran.pdf";
const NISHITOKYO = "https://www.city.nishitokyo.lg.jp/kenko_hukusi/syogaisyasien/shogaishashien_oshir/20240401.files/shindan.pdf";
const TOKOROZAWA =
  "https://www.city.tokorozawa.saitama.jp/kosodatekyouiku/syougaijishien/syougaijituusyosien0611.files/houkagotoudeisabisumenndannmaeseirihyou.pdf";
const WAM = "https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/";

const faqs = [
  { q: "診断名がなくても療育を受けられますか？", a: "受けられる場合があります。国の事務処理要領は、医学的診断名や障害者手帳を有することは必須要件ではなく、療育を受けなければ福祉を損なうおそれのある児童を含むとしています。利用できるかどうかは、申請を受けた市区町村が支援の必要性を確認して決定します。" },
  { q: "医師の診断書や意見書は必ず必要ですか？", a: "市区町村によって異なります。川崎市は、通級指導教室の在籍証明書や心理検査の結果報告書なども確認書類として認めています。西東京市は、障害者手帳を持っていない場合に医師の診断書・意見書の提出を求めています。申請の前に、お住まいの市区町村の窓口にご確認ください。" },
  { q: "「疑い」の段階でも申請できますか？", a: "西東京市の案内では、診断書の診断名（所見）は「〇〇の疑い」の表記でもよいとされ、「発達障害の疑い」「言葉の遅れ」などが記載例に挙げられています。取り扱いは市区町村ごとに異なります。" },
  { q: "療育を受けると、障害者手帳を取らなければなりませんか？", a: "手帳の取得は利用の要件ではありません。国の事務処理要領は、手帳の取得の勧奨について、保護者の障害受容が不十分な場合があるため一律に行わないよう配慮を求めています。" },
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ グレーゾーンと療育
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">グレーゾーンの子どもは療育を受けられる？（診断名・手帳なしの申請）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>診断名や障害者手帳がなくても、市区町村が支援の必要性を認めれば、児童発達支援や放課後等デイサービスを利用できます。</strong>国の事務処理要領が、診断名と手帳を必須要件としないことを明記しています。ただし、手帳がない場合に提出する書類は市区町村ごとに異なり、医師の診断書や意見書を求めるところもあります。
      </p>

      <h2 className="mt-10 text-xl font-bold">国の基準：診断名と手帳は必須ではない</h2>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        障害児通所支援（児童発達支援・放課後等デイサービスなど）を利用するには、市区町村から「通所給付決定」を受けます。こども家庭庁の事務処理要領（令和7年4月版）は、対象となるお子さんの確認について次のように記載しています。
      </p>

      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>診断名・手帳</strong>：決定にあたり、医学的診断名または障害者手帳を有することは必須要件ではなく、療育を受けなければ福祉を損なうおそれのある児童を含む。</li>
        <li>・<strong>手帳や手当がない場合</strong>：市区町村は、支援の必要性について、市町村保健センター・児童相談所・保健所などに意見を求めることが望ましい。</li>
        <li>・<strong>年齢への配慮</strong>：年齢などを考慮し、必ずしも診断名がなくても、障害が想定され支援の必要性が認められればよい。</li>
        <li>・<strong>医師の診断書</strong>：申請書に「必要に応じて」添付する書類とされる。手帳や手当の証明、保健センターの意見など、お子さんの状態を確認できる書類や情報が全くない場合などが例に挙げられている。</li>
      </ul>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        児童福祉法第4条は、障害児を、身体・知的・精神に障害のある児童（発達障害児を含む）と、難病などの児童と定めています。条文に「グレーゾーン」という区分はありません。一般には、発達の特性は見られるものの、診断を受けていない、または診断がつかない状態を指して使われる言葉です。実際の利用の可否は、呼び方ではなく、支援の必要性によって市区町村が判断します。
      </p>

      <h2 className="mt-10 text-xl font-bold">3市の比較：手帳がないときの確認書類</h2>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        必要な書類は市区町村ごとに異なります。公表されている案内のうち、3市の記載を比べました。
      </p>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">市</th><th className="border-b border-[var(--line)] px-3 py-2">手帳がない場合の確認書類</th><th className="border-b border-[var(--line)] px-3 py-2">補足</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">川崎市</th><td className="px-3 py-2">医師の診断書・意見書、特別児童扶養手当などの受給証明、特別支援学級・通級指導教室の在籍証明書、児童相談所の判定書、心理検査結果報告書、地域療育センターの利用証明書などのいずれか</td><td className="px-3 py-2">確認は更新時にも必要。評価や診断の結果、支援の必要性が認められない場合もあると案内</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">西東京市</th><td className="px-3 py-2">医師の診断書・意見書（専門の指定なし）</td><td className="px-3 py-2">診断名（所見）は「〇〇の疑い」の表記でもよい。あわせて、具体的な療育の必要性の記載が必要</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">所沢市（放課後等デイサービス）</th><td className="px-3 py-2">原則として、医師の診断書・意見書・診療情報提供書など</td><td className="px-3 py-2">通所開始時から1年以内に発行されたもの。各種検査の結果で代えられる場合がある</td></tr>
          </tbody>
        </table>
      </div>

      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        医師の書類が要る市区町村では、受診の予約から始めることになります。所沢市は、医療機関の初診予約はすぐには取れない傾向があるとして、早めの準備を案内しています。<strong>先に市区町村の窓口で「手帳も診断もない場合に何が必要か」を確認</strong>すると、手戻りを減らせます。
      </p>

      <h2 className="mt-10 text-xl font-bold">相談から利用開始までの流れ</h2>

      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>相談</strong>：市区町村の障害福祉・子育ての担当課や、保健センターに相談します。窓口の名称は市区町村によって異なります。</li>
        <li>・<strong>確認書類の準備</strong>：必要な書類と発行時期の条件（1年以内など）を確認します。</li>
        <li>・<strong>利用計画案の作成</strong>：<Link href="/guide/soudan-shien/" className="link">障害児相談支援事業所</Link>に依頼するか、保護者が<Link href="/guide/self-plan/" className="link">セルフプラン</Link>を作成します。</li>
        <li>・<strong>申請と調査</strong>：市区町村が面接などでお子さんの状況を確認し、利用の可否と月の利用日数を決めます。</li>
        <li>・<strong>契約</strong>：通所受給者証を事業所に提示して契約し、利用を始めます。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">公表データで見る：園に通いながら使える時間帯</h2>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        診断を受けていないお子さんは、幼稚園や保育所に通いながら療育を検討することも多いため、降園後や土曜に使えるかどうかが目安になります。WAM NET の公表データ（{INDEX.surveyedAt}時点）の児童発達支援{n(T.total)}事業所のうち、平日の利用時間を公表しているのは{n(T.published)}事業所です。このうち17時以降まで開いているのは{n(T.late17)}事業所（{pctOf(T.late17, T.published)}%）、18時以降までは{n(T.late18)}事業所（{pctOf(T.late18, T.published)}%）でした。土曜の利用時間を公表しているのは、全事業所の{pctOf(T.sat, T.total)}%にあたる{n(T.sat)}事業所です。公表データに、診断のないお子さんの受け入れに関する項目はありません。
      </p>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">都道府県</th><th className="border-b border-[var(--line)] px-3 py-2">児童発達支援</th><th className="border-b border-[var(--line)] px-3 py-2">17時以降まで（時間を公表している事業所に対する割合）</th><th className="border-b border-[var(--line)] px-3 py-2">土曜の時間を公表</th></tr></thead>
          <tbody>
            {prefs.map((p) => (
              <tr key={p.slug} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                <td className="px-3 py-2">{n(p.total)}</td>
                <td className="px-3 py-2">{n(p.late17)}（{pctOf(p.late17, p.published)}%）</td>
                <td className="px-3 py-2">{n(p.sat)}</td>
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
        <li>・児童福祉法 第4条・第21条の5の7（e-Gov 法令検索） <a href={LAW} target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「障害児通所給付費に係る通所給付決定事務等について」（令和7年4月・熊本県が掲載） <a href={YORYO} target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・川崎市 障害児通所支援の申請に必要な書類の一覧（利用対象の確認方法を含む） <a href={KAWASAKI} target="_blank" rel="noopener noreferrer" className="link">city.kawasaki.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・西東京市「診断書等の記載内容について（障害児通所支援）」 <a href={NISHITOKYO} target="_blank" rel="noopener noreferrer" className="link">city.nishitokyo.lg.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・所沢市「放課後等デイサービスの申請手続きの前に確認していただくこと」 <a href={TOKOROZAWA} target="_blank" rel="noopener noreferrer" className="link">city.tokorozawa.saitama.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」児童発達支援（{INDEX.surveyedAt}時点） <a href={WAM} target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/" className="link">→ 受給者証をとるまでの流れと料金</Link>
        {" ／ "}
        <Link href="/guide/ryouiku-shurui/" className="link">→ 療育の種類</Link>
        {" ／ "}
        <Link href="/guide/sougei/" className="link">→ 放課後等デイサービスの送迎</Link>
        {" ／ "}
        <Link href="/service/jidou-hattatsu/" className="link">→ 児童発達支援とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
