import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { GSTATS, pct } from "@/lib/guideStats";

const T = GSTATS.houdayStart;
const rate = (p: { published: number; before12: number }) => (p.published ? p.before12 / p.published : 0);
const byRate = [...T.prefs].sort((a, b) => rate(b) - rate(a));

export const metadata: Metadata = {
  title: "放課後等デイサービスと不登校｜個別サポート加算（Ⅲ）と午前から開いている事業所の数",
  description: `不登校の状態にあるお子さんの放課後等デイサービスの利用について、こども家庭庁の通知（個別サポート加算（Ⅲ））とガイドラインをもとに整理しました。平日の午前から開いている放デイの数を公表データ（${GSTATS.surveyedAt}時点）から都道府県別に集計しています。`,
  alternates: { canonical: "/guide/futoko/" },
};

const NOTICE =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/253aba4f-3ce0-4aa1-a777-3d42440f1ca2/55cba3ae/20240430_policies_shougaijishien_shisaku_hoshukaitei_89.pdf";
const GUIDELINE =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf";

const faqs = [
  {
    q: "不登校の子どもが、授業のある時間に放課後等デイサービスを使えますか？",
    a: "こども家庭庁の通知（令和6年4月22日）では、個別サポート加算（Ⅲ）を算定している場合は、学校・家庭と緊密に連携していることを前提に、授業時間帯も個別支援計画に支援の時間を位置づけられるとしています。一方で、学校や家庭との連携がないまま授業時間帯に支援を行うことは想定していないとしています。利用できるかは、通っている事業所・学校・市区町村にご確認ください。",
  },
  {
    q: "これまで使っていなかった放デイに、不登校をきっかけに通い始められますか？",
    a: "同じ通知では、個別サポート加算（Ⅲ）は、もともと放課後に利用していた事業所に信頼関係の下で通える場合を想定しており、利用していなかった不登校の状態にある障害児を集めて一方的に支援することは想定していないとしています。新たに利用する場合の扱いは、市区町村の窓口と事業所にご相談ください。",
  },
  {
    q: "公表データの「平日の時間帯」が午前からなら、授業時間中も受け入れてもらえますか？",
    a: "そうとは限りません。公表データの時間帯は事業所が届け出た平日の利用可能な時間で、学校のある日と長期休みの日を分けて公表していません。学校のある日の午前に受け入れるかは、各事業所に直接ご確認ください。",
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 放課後等デイサービスと不登校
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスと不登校</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>不登校の状態にあるお子さんも、学校・家庭と連携したうえで放課後等デイサービスの支援を受けられる仕組みがあります。</strong>
        令和6年度の報酬改定で「個別サポート加算（Ⅲ）」が設けられ、この加算を算定している場合は授業時間帯にも支援の時間を設定できます（こども家庭庁の通知）。
        公表データでは、平日の利用可能な時間帯を公表している放デイ{T.published.toLocaleString()}事業所のうち、<strong>正午より前から開いているのは{T.before12.toLocaleString()}（{pct(T.before12, T.published)}%）</strong>です（{GSTATS.surveyedAt}時点）。
      </p>

      <h2 className="mt-10 text-xl font-bold">個別サポート加算（Ⅲ）とは</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        こども家庭庁は令和6年4月22日の事務連絡で、次のように説明しています。
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・放課後等デイサービスが、不登校の状態にある障害児に対して、発達支援に加えて学校及び家庭との緊密な連携を図りながら支援を行った場合の評価として創設した</li>
        <li>・加算を算定している場合は、授業時間帯である時間においても、計画時間（発達支援を提供する時間）または延長支援時間を個別支援計画に位置付けることができる</li>
        <li>・学校や家庭との連携が図られていない状況で、授業時間帯に支援が提供されることは想定していない</li>
        <li>・放課後に利用していた事業所に信頼関係の下で通える障害児を想定しており、利用していなかった不登校の状態にある障害児を集めて一方的に支援を行うことは想定していない</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        同じ通知では、創設の背景として、小・中学校の不登校児童生徒数が約29万9千人（文部科学省「令和4年度児童生徒の問題行動・不登校等生徒指導上の諸課題に関する調査結果」）と過去最多になり、放課後等デイサービスでも不登校の状態にある障害児を受け入れている実態があることを挙げています。
      </p>

      <h2 className="mt-10 text-xl font-bold">ガイドラインが示す支援の考え方</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        こども家庭庁の放課後等デイサービスガイドライン（令和6年7月）は、不登校の状態にあるこどもへの支援について、放課後等デイサービスだけでなく、学校（校長・担任・スクールカウンセラー・スクールソーシャルワーカー・養護教諭など）や家庭を中心に、関係者の間で支援の状況を共有し、連携しながら進めることが重要としています。
        あわせて、まずはこども本人の気持ちに寄り添うこと、登校しない・できない要因や背景を学校や家族からの情報も踏まえて把握することを留意点に挙げています。
      </p>

      <h2 className="mt-10 text-xl font-bold">平日の午前から開いている放デイの数（公表データ集計）</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        放課後等デイサービスが公表している「利用可能な時間帯（平日）」の開始時刻を数えました。母数は平日の時間帯を公表している{T.published.toLocaleString()}事業所です。
        公表データは学校のある日と長期休みの日を分けていないため、学校のある日の午前に受け入れることを示すものではありません。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">平日の開始時刻</th>
              <th className="border-b border-[var(--line)] px-3 py-2">事業所数</th>
              <th className="border-b border-[var(--line)] px-3 py-2">割合</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">10時まで</th><td className="px-3 py-2">{T.by10.toLocaleString()}</td><td className="px-3 py-2">{pct(T.by10, T.published)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left font-bold">正午より前</th><td className="px-3 py-2 font-bold">{T.before12.toLocaleString()}</td><td className="px-3 py-2 font-bold">{pct(T.before12, T.published)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">14時以降</th><td className="px-3 py-2">{T.from14.toLocaleString()}</td><td className="px-3 py-2">{pct(T.from14, T.published)}%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        正午より前から開いている割合は都道府県によって大きく違います。もっとも高いのは{byRate[0].pref}（{Math.round(rate(byRate[0]) * 100)}%）、
        もっとも低いのは{byRate[byRate.length - 1].pref}（{Math.round(rate(byRate[byRate.length - 1]) * 100)}%）です。
        午前の受け入れを相談したい場合は、まず午前から時間帯を公表している事業所に問い合わせると、候補を絞りやすくなります。
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">都道府県</th>
              <th className="border-b border-[var(--line)] px-3 py-2">平日の時間帯を公表</th>
              <th className="border-b border-[var(--line)] px-3 py-2">正午より前から</th>
              <th className="border-b border-[var(--line)] px-3 py-2">割合</th>
            </tr>
          </thead>
          <tbody>
            {T.prefs.map((p) => (
              <tr key={p.slug} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                <td className="px-3 py-2">{p.published.toLocaleString()}</td>
                <td className="px-3 py-2">{p.before12.toLocaleString()}</td>
                <td className="px-3 py-2">{Math.round(rate(p) * 100)}%</td>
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
        <li>・こども家庭庁 事務連絡「個別サポート加算（Ⅲ）の創設と取扱いについて」（令和6年4月22日） <a href={NOTICE} target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月13日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン（令和6年7月）」 <a href={GUIDELINE} target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月13日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス（{GSTATS.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/service/houkago-day/" className="link">→ 放課後等デイサービスとは</Link>
        {" ／ "}
        <Link href="/guide/soudan-shien/" className="link">→ 障害児相談支援とは</Link>
        {" ／ "}
        <Link href="/area/" className="link">→ エリアから事業所を探す</Link>
      </p>
      <SourceNote />
    </main>
  );
}
