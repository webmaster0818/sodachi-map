import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

// 放課後等デイサービスの平日の終了時刻（公表データ・最新版のみ。前の版から残している行は除く）
const n = (v: number) => v.toLocaleString();
const pctOf = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
const prefs = INDEX.prefs.map((p) => {
  const items = loadPref(p.slug).filter((f) => f.svc === "houday" && !f.notInLatest);
  const published = items.filter((f) => f.end !== null);
  return {
    pref: p.pref,
    slug: p.slug,
    total: items.length,
    published: published.length,
    late18: published.filter((f) => (f.end as number) >= 18).length,
    late19: published.filter((f) => (f.end as number) >= 19).length,
    sat: items.filter((f) => !!f.sat).length,
  };
});
const sum = (k: "total" | "published" | "late18" | "late19" | "sat") => prefs.reduce((s, p) => s + p[k], 0);
const T = { total: sum("total"), published: sum("published"), late18: sum("late18"), late19: sum("late19"), sat: sum("sat") };
const byLate = [...prefs].filter((p) => p.published > 0).sort((a, b) => b.late18 / b.published - a.late18 / a.published);

export const metadata: Metadata = {
  title: "放課後等デイサービスは高校生も利用できる｜対象年齢と20歳までの延長、18時以降の事業所数",
  description: `放課後等デイサービスは、高校・特別支援学校高等部に通う障害のあるお子さんも利用できます。18歳以降は市区町村が認めれば20歳まで延長できます。高校生の下校時間に合わせ、平日18時以降まで開いている事業所の数を公表データ（${INDEX.surveyedAt}時点）から集計しました。`,
  alternates: { canonical: "/guide/koukousei/" },
};

const LAW = "https://laws.e-gov.go.jp/law/322AC0000000164";
const GUIDELINE =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf";
const WAM = "https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/";

const faqs = [
  {
    q: "放課後等デイサービスは高校生も利用できますか？",
    a: "利用できます。児童福祉法は、放課後等デイサービスの対象を、学校教育法第1条に規定する学校（幼稚園と大学を除く）に就学している障害児と定めています。高等学校や特別支援学校の高等部に通っているお子さんも対象です。利用には市区町村の通所受給者証が必要です。",
  },
  {
    q: "18歳になったら利用できなくなりますか？",
    a: "児童福祉法第21条の5の13により、引き続き放課後等デイサービスを受けなければ福祉を損なうおそれがあると市区町村が認めるときは、本人の申請により、満20歳に達するまで利用を続けられます。ただし、生活介護などの障害福祉サービスを受けられる場合は対象外です。延長の可否はお住まいの市区町村にご確認ください。",
  },
  {
    q: "専修学校や各種学校に通っている場合はどうなりますか？",
    a: "児童福祉法の定義では、専修学校・各種学校に就学している障害児も対象に含まれます。ただし、授業の終了後または休業日の支援が必要であると市区町村長が認めた方に限られます。",
  },
  {
    q: "高校生が通える事業所はどのように探せばよいですか？",
    a: "公表データには、事業所ごとの対象年齢（学年）の項目がありません。小学生が中心の事業所もあるため、見学や問い合わせの際に、高校生の受け入れ状況と利用できる時間帯を事業所に直接ご確認ください。下校時間が遅い場合は、平日の終了時刻も比較の目安になります。",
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 放課後等デイサービスと高校生
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスは高校生も利用できる（対象年齢と20歳までの延長）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>放課後等デイサービスは、高等学校や特別支援学校の高等部に通う障害のあるお子さんも利用できます。</strong>
        児童福祉法は対象を「学校教育法第1条に規定する学校（幼稚園及び大学を除く。）」などに就学している障害児と定めており、18歳になった後も、市区町村が必要と認めれば満20歳まで利用を続けられます。
        公表データでは、平日の終了時刻を公表している放課後等デイサービス{n(T.published)}事業所のうち、18時以降まで開いているのは{n(T.late18)}事業所（{pctOf(T.late18, T.published)}%）でした（{INDEX.surveyedAt}時点）。
      </p>

      <h2 className="mt-10 text-xl font-bold">法律で決まっている対象年齢</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>対象の学校</strong>：児童福祉法第6条の2の2第3項は、放課後等デイサービスの対象を、学校教育法第1条に規定する学校（幼稚園及び大学を除く。）または専修学校等に就学している障害児と定めています。小学校・中学校・高等学校・特別支援学校などが該当します。専修学校等の場合は、市区町村長が支援の必要を認めた方に限られます。</li>
        <li>・<strong>18歳以降の延長</strong>：同法第21条の5の13は、引き続き放課後等デイサービスを受けなければ福祉を損なうおそれがあると市区町村が認めるとき、本人の申請により満20歳に達するまで給付を続けられると定めています。生活介護などの障害福祉サービスを受けられる場合は対象外です。</li>
        <li>・<strong>ガイドラインでの位置づけ</strong>：こども家庭庁の放課後等デイサービスガイドライン（令和6年7月）は、対象を「小学生年代から高校生年代までの幅広い年齢層のこども」とし、思春期のこどもへの支援では、高校卒業後の進路に向けた準備も必要になると記載しています。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">公表データで見る平日の終了時刻</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        高校生は小学生より下校時刻が遅くなることが多いため、平日に何時まで利用できるかが事業所選びの目安になります。
        WAM NET の公表データ（{INDEX.surveyedAt}時点）の放課後等デイサービス{n(T.total)}事業所のうち、平日の利用時間を公表している{n(T.published)}事業所について、終了時刻を数えました。
        公表データには対象年齢（学年）の項目がないため、ここでの数は高校生を受け入れている事業所の数ではありません。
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
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">平日の利用時間を公表している</th><td className="px-3 py-2">{n(T.published)}</td><td className="px-3 py-2">{pctOf(T.published, T.total)}%（全事業所に対して）</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">　うち18時以降まで</th><td className="px-3 py-2">{n(T.late18)}</td><td className="px-3 py-2">{pctOf(T.late18, T.published)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">　うち19時以降まで</th><td className="px-3 py-2">{n(T.late19)}</td><td className="px-3 py-2">{pctOf(T.late19, T.published)}%</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">土曜の利用時間を公表している</th><td className="px-3 py-2">{n(T.sat)}</td><td className="px-3 py-2">{pctOf(T.sat, T.total)}%（全事業所に対して）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        18時以降まで開いている事業所は、利用時間を公表している事業所の約{pctOf(T.late18, T.published)}%です。部活動や通学時間で到着が遅くなる場合は、終了時刻に加えて、高校生の受け入れの有無と送迎の範囲を事業所にご確認ください。
      </p>

      <h2 className="mt-10 text-xl font-bold">都道府県別：18時以降まで開いている放課後等デイサービス</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        利用時間を公表している事業所に占める18時以降まで開いている事業所の割合がもっとも高いのは{byLate[0].pref}（{pctOf(byLate[0].late18, byLate[0].published)}%）、もっとも低いのは{byLate[byLate.length - 1].pref}（{pctOf(byLate[byLate.length - 1].late18, byLate[byLate.length - 1].published)}%）でした。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">都道府県</th>
              <th className="border-b border-[var(--line)] px-3 py-2">放デイ</th>
              <th className="border-b border-[var(--line)] px-3 py-2">時間を公表</th>
              <th className="border-b border-[var(--line)] px-3 py-2">18時以降まで</th>
            </tr>
          </thead>
          <tbody>
            {prefs.map((p) => (
              <tr key={p.slug} className="border-b border-[var(--line)]">
                <th className="px-3 py-2 text-left"><Link href={`/area/${p.slug}/`} className="link">{p.pref}</Link></th>
                <td className="px-3 py-2">{n(p.total)}</td>
                <td className="px-3 py-2">{n(p.published)}</td>
                <td className="px-3 py-2">{n(p.late18)}（{pctOf(p.late18, p.published)}%）</td>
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
        <li>・児童福祉法 第6条の2の2・第21条の5の13（e-Gov 法令検索） <a href={LAW} target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月14日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン（令和6年7月）」 <a href={GUIDELINE} target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月14日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス（{INDEX.surveyedAt}時点） <a href={WAM} target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/late/" className="link">→ 18時以降まで開いている事業所</Link>
        {" ／ "}
        <Link href="/saturday/" className="link">→ 土曜に通える事業所</Link>
        {" ／ "}
        <Link href="/guide/natsuyasumi/" className="link">→ 放課後等デイサービスの夏休み</Link>
        {" ／ "}
        <Link href="/guide/futoko/" className="link">→ 不登校と放課後等デイサービス</Link>
      </p>
      <SourceNote />
    </main>
  );
}
