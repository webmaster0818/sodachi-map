import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => Math.round((a / b) * 100);
const pct1 = (a: number, b: number) => ((a / b) * 100).toFixed(1);
// 定員5人と10人の比較（WAM NET 公表データ・最新の版に載っている放課後等デイサービスだけ）
const all = INDEX.prefs
  .flatMap((p) => loadPref(p.slug).map((f) => ({ ...f, pref: p.pref })))
  .filter((f) => !f.notInLatest && f.svc === "houday" && typeof f.cap === "number" && f.cap > 0);
const open = (t: string) => /\d{1,2}:\d{2}/.test(t) && !/^0?0:00-0?0:00$/.test(t.trim());
const stat = (cap: number) => {
  const L = all.filter((f) => f.cap === cap);
  const E = L.filter((f) => f.end !== null);
  return {
    all: L.length,
    time: E.length,
    h17: E.filter((f) => (f.end as number) >= 17).length,
    h18: E.filter((f) => (f.end as number) >= 18).length,
    sat: E.filter((f) => open(f.sat)).length,
  };
};
const F = stat(5);
const T = stat(10);
const rows = INDEX.prefs
  .map((p) => {
    const L = all.filter((f) => f.pref === p.pref);
    return { pref: p.pref, slug: p.slug, all: L.length, five: L.filter((f) => f.cap === 5).length };
  })
  .sort((a, b) => b.five - a.five);

export const metadata: Metadata = {
  title: "重心型の放課後等デイサービスとは｜対象・職員の基準・定員5人の事業所数",
  description:
    "重心型の放課後等デイサービスとは、主として重症心身障害児を通わせる事業所のことです。看護職員や機能訓練担当職員の配置基準、一般の事業所との違い、定員5人の事業所の都道府県別の数と開所時間を、公表データの集計で整理しました。",
  alternates: { canonical: "/guide/jushin/" },
};

const faqs = [
  {
    "q": "重症心身障害児かどうかは、誰が判断しますか？",
    "a": "国の事務処理要領では、通所の支給決定の際に、市区町村が聞き取りや児童相談所などの意見書により確認するとされています。年齢や疾患などの状態により程度の判定が難しいこともあるため、医師や児童相談所などと連携し、大島分類を参考にしながら個々に判断するとしています。"
  },
  {
    "q": "重心型でない事業所は利用できませんか？",
    "a": "重心型でない事業所にも、重症心身障害児を受け入れているところがあります。職員の体制や設備によって対応できる範囲が異なるため、お子さんの状態を伝えて事業所にご確認ください。"
  },
  {
    "q": "医療的ケアが必要なら、必ず重心型になりますか？",
    "a": "必ずしもそうではありません。医療的ケア児のうち、重度の知的障害と重度の肢体不自由が重複していない子どもは、重症心身障害児には当たりません。医療的ケアを行う一般の事業所にも、原則として看護職員を置くことが求められています。"
  },
  {
    "q": "利用料は高くなりますか？",
    "a": "利用者負担は原則1割で、世帯の所得に応じた上限月額があります。上限月額は重心型でも同じで、0円・4,600円・37,200円の区分です。おやつ代などの実費は別にかかります。"
  }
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 重心型の放課後等デイサービス
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">重心型の放課後等デイサービスとは</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>重心型の放課後等デイサービスとは、主として重症心身障害児を通わせる事業所のことです。</strong>
        看護職員と機能訓練担当職員の配置、嘱託医が基準で定められ、利用定員は5人から設定できます。全国の公表データでは、定員5人の放課後等デイサービスが{n(F.all)}か所あり、定員を公表している事業所の{pct1(F.all, all.length)}%です。
      </p>

      <h2 className="mt-10 text-xl font-bold">対象となる重症心身障害児</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">児童福祉法は、重度の知的障害と重度の肢体不自由が重複している児童を重症心身障害児と定めています。医療的ケアが必要かどうかは、この定義には含まれていません。医療的ケアを基準とした区分については、<Link href="/guide/iryoteki-care/" className="link">医療的ケア児とは</Link>をご覧ください。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">「重心型」は通称で、国の基準では「主として重症心身障害児を通わせる指定放課後等デイサービス事業所」と表記されています。</p>

      <h2 className="mt-10 text-xl font-bold">一般の事業所との基準の違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>主として重症心身障害児を通わせる事業所</th><th className={th}>それ以外の事業所</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>利用定員</th><td className={td}>5人以上</td><td className={td}>10人以上</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>児童指導員・保育士</th><td className={td}>1人以上</td><td className={td}>子ども10人まで2人以上。10人を超える場合は、5人またはその端数を増すごとに1人を追加</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>看護職員</th><td className={td}>1人以上</td><td className={td}>医療的ケアを行う場合に必要（医療機関からの訪問などによる例外あり）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>機能訓練担当職員</th><td className={td}>1人以上（機能訓練を行わない時間帯は置かないことができる）</td><td className={td}>機能訓練を行う場合に必要</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>嘱託医</th><td className={td}>1人以上</td><td className={td}>定めなし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>児童発達支援管理責任者</th><td className={td}>1人以上</td><td className={td}>1人以上（1人以上は専任かつ常勤）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">基準は最低限の人数です。実際の職員数や、理学療法士・作業療法士などがいるかどうかは、事業所にご確認ください。定員の考え方は<Link href="/guide/teiin/" className="link">放課後等デイサービスの定員</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">定員5人の事業所は、開所時間が短い傾向</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">公表データには、重心型かどうかを示す項目がありません。そこで、利用定員を5人と届け出ている事業所を目安として集計し、最も多い定員10人の事業所と比べました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>定員5人</th><th className={th}>定員10人</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>事業所数</th><td className={td}>{n(F.all)}か所</td><td className={td}>{n(T.all)}か所</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>平日17時以降まで開所</th><td className={td}>{pct(F.h17, F.time)}%</td><td className={td}>{pct(T.h17, T.time)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>平日18時以降まで開所</th><td className={td}>{pct(F.h18, F.time)}%</td><td className={td}>{pct(T.h18, T.time)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>土曜日の時間を公表</th><td className={td}>{pct(F.sat, F.time)}%</td><td className={td}>{pct(T.sat, T.time)}%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">割合は、平日の時間を公表している事業所（定員5人は{n(F.time)}か所、定員10人は{n(T.time)}か所）に対するものです。定員5人の事業所では18時以降まで開いているところが少ないため、保護者の就労などで遅い時間の利用を希望する場合は、延長の有無を早めにご確認ください。定員5人の事業所には、多機能型などの特例によるものが含まれ、定員6人以上の重心型の事業所は含まれていません。</p>

      <h2 className="mt-10 text-xl font-bold">都道府県別の事業所数（定員5人）</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>都道府県</th><th className={th}>定員5人</th><th className={th}>定員を公表している事業所に占める割合</th></tr></thead>
          <tbody>{rows.map((r) => (<tr key={r.pref} className="border-b border-[var(--line)]"><td className={td}><Link href={`/area/${r.slug}/`} className="link">{r.pref}</Link></td><td className={td}>{n(r.five)}か所</td><td className={td}>{pct1(r.five, r.all)}%</td></tr>))}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">都道府県のページから市区町村を選ぶと、事業所ごとの定員と時間を確認できます。お近くに見つからない場合は、市区町村の窓口や<Link href="/guide/soudan-shien/" className="link">障害児相談支援</Link>の事業所にご相談ください。</p>

      <h2 className="mt-10 text-xl font-bold">送迎と入浴</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>送迎</strong>：重心型の事業所が重症心身障害児の送迎を行う場合の加算は、運転手のほかに、直接支援にあたる職員が1人以上同乗することが条件です。送迎を行うかどうかは事業所によって異なります。</li>
        <li>・<strong>入浴</strong>：令和6年度の報酬改定で、医療的ケア児や重症心身障害児に発達支援とあわせて入浴の支援を行った場合の加算が新設されました。月8回までが対象です。すべての事業所で入浴できるわけではありません。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">見学で確認すること</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・看護職員がいる曜日と時間帯、対応できる医療的ケアの内容</li>
        <li>・機能訓練を担当する職員の職種と、訓練を行う曜日</li>
        <li>・車いすやバギーのまま乗車できる送迎車があるか、送迎の範囲と同乗する職員</li>
        <li>・体調がすぐれない日の利用の基準と、急変したときの連絡先</li>
        <li>・学校を休む期間や、高校を卒業したあとの利用先。年齢の扱いは<Link href="/guide/koukousei/" className="link">放課後等デイサービスと高校生</Link>で説明しています</li>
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
        <li>・指定通所支援基準 第66条・第69条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月26日確認）</li>
        <li>・児童福祉法 第7条第2項（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月26日確認）</li>
        <li>・こども家庭庁「障害児通所給付費に係る通所給付決定事務等について」（令和7年4月・熊本県が掲載） <a href="https://www.pref.kumamoto.jp/uploaded/attachment/280442.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・こども家庭庁「令和6年度障害福祉サービス等報酬改定」概要（医療的ケア児・重症心身障害児） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/5218c3a3-610e-4925-8596-a9116889756f/7927a9b8/20260617_policies_shougaijishien_care-ji-shien_31.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・杉並区の事業者向け資料（送迎加算の同乗の条件） <a href="https://www.city.suginami.tokyo.jp/documents/20029/zidou.pdf" target="_blank" rel="noopener noreferrer" className="link">city.suginami.tokyo.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・WAM NET 障害福祉サービス等情報公表システムのオープンデータ（当サイトで集計・{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月26日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/iryoteki-care/" className="link">→ 医療的ケア児とは</Link>
        {" ／ "}
        <Link href="/guide/teiin/" className="link">→ 放課後等デイサービスの定員</Link>
        {" ／ "}
        <Link href="/guide/sougei/" className="link">→ 放課後等デイサービスの送迎</Link>
      </p>
      <SourceNote />
    </main>
  );
}
