import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => Math.round((a / b) * 100);
// 利用定員の分布（WAM NET 公表データ・最新の版に載っている行だけ）
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug).map((f) => ({ ...f, pref: p.pref }))).filter((f) => !f.notInLatest);
const capStat = (svc: "houday" | "jihatsu") => {
  const L = all.filter((f) => f.svc === svc);
  const C = L.filter((f) => typeof f.cap === "number" && f.cap > 0).map((f) => f.cap as number);
  return {
    all: L.length,
    has: C.length,
    lt10: C.filter((c) => c < 10).length,
    eq5: C.filter((c) => c === 5).length,
    eq10: C.filter((c) => c === 10).length,
    c11to20: C.filter((c) => c >= 11 && c <= 20).length,
    ge21: C.filter((c) => c >= 21).length,
  };
};
const H = capStat("houday");
const J = capStat("jihatsu");
// 都道府県別：放課後等デイサービスのうち定員10人以下の割合（定員の記載が100件以上の都道府県）
const prefRows = INDEX.prefs
  .map((p) => {
    const C = all.filter((f) => f.svc === "houday" && f.pref === p.pref && typeof f.cap === "number" && f.cap > 0);
    return { pref: p.pref, has: C.length, le10: C.filter((f) => (f.cap as number) <= 10).length };
  })
  .filter((r) => r.has >= 100)
  .map((r) => ({ ...r, p: pct(r.le10, r.has) }))
  .sort((a, b) => b.p - a.p || b.has - a.has);
const top = prefRows.slice(0, 5);
const bottom = prefRows.slice(-5).reverse();

export const metadata: Metadata = {
  title: "放課後等デイサービスの定員は何人？｜10人が9割近く・基準と全国の分布",
  description:
    "放課後等デイサービスの利用定員は原則10人以上と国の基準で決まっています。WAM NET の公表データで全国の事業所の定員を集計し、10人の事業所の割合、5人の事業所がある理由、職員の配置基準との関係を整理しました。",
  alternates: { canonical: "/guide/teiin/" },
};

const faqs = [
  {
    q: "定員10人の事業所では、1日に10人を超えて利用できないのですか？",
    a: "国の基準では、災害や虐待などやむを得ない事情がある場合を除き、利用定員を超えてサービスを提供してはならないとされています。定員は1日に同時に受け入れる人数の上限で、契約している子どもの人数とは異なります。",
  },
  {
    q: "定員5人の事業所はどのような事業所ですか？",
    a: "主として重症心身障害児を通わせる事業所は、利用定員を5人以上とすることができます。ほかに、複数のサービスを一体的に行う多機能型事業所にも定員の特例があります。どちらに当たるかは、事業所にお問い合わせください。",
  },
  {
    q: "定員が少ない事業所のほうが手厚いのですか？",
    a: "定員だけでは判断できません。職員の配置基準は、その時間に支援を受けている子どもの人数に応じて決まります。見学の際に、1日に何人くらいが利用し、職員が何人いるかを確認してください。",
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 放課後等デイサービスの定員
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスの定員（基準と全国の分布）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>放課後等デイサービスの利用定員は、国の基準で原則10人以上と決まっています。</strong>
        公表データで定員の記載がある{n(H.has)}事業所のうち、定員10人の事業所は{n(H.eq10)}事業所（{pct(H.eq10, H.has)}%）でした。重症心身障害児を主な対象とする事業所などは5人以上とすることができ、定員10人未満の事業所は{n(H.lt10)}事業所（{pct(H.lt10, H.has)}%）です（{INDEX.surveyedAt}時点）。
      </p>

      <h2 className="mt-10 text-xl font-bold">全国の事業所の定員の分布</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">WAM NET の公表データに記載された利用定員を、当サイトで集計しました。放課後等デイサービス{n(H.all)}事業所、児童発達支援{n(J.all)}事業所のうち、定員の記載がある事業所が対象です。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>利用定員</th><th className={th}>放課後等デイサービス</th><th className={th}>児童発達支援</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)]"><th className={`${td} text-left`}>10人未満</th><td className={td}>{n(H.lt10)}（{pct(H.lt10, H.has)}%）<br /><span className="text-xs text-[var(--ink-soft)]">うち5人 {n(H.eq5)}</span></td><td className={td}>{n(J.lt10)}（{pct(J.lt10, J.has)}%）<br /><span className="text-xs text-[var(--ink-soft)]">うち5人 {n(J.eq5)}</span></td></tr>
            <tr className="border-b border-[var(--line)]"><th className={`${td} text-left`}>10人</th><td className={td}>{n(H.eq10)}（{pct(H.eq10, H.has)}%）</td><td className={td}>{n(J.eq10)}（{pct(J.eq10, J.has)}%）</td></tr>
            <tr className="border-b border-[var(--line)]"><th className={`${td} text-left`}>11〜20人</th><td className={td}>{n(H.c11to20)}（{pct(H.c11to20, H.has)}%）</td><td className={td}>{n(J.c11to20)}（{pct(J.c11to20, J.has)}%）</td></tr>
            <tr className="border-b border-[var(--line)]"><th className={`${td} text-left`}>21人以上</th><td className={td}>{n(H.ge21)}（{pct(H.ge21, H.has)}%）</td><td className={td}>{n(J.ge21)}（{pct(J.ge21, J.has)}%）</td></tr>
            <tr className="border-b border-[var(--line)]"><th className={`${td} text-left`}>定員の記載あり（合計）</th><td className={td}>{n(H.has)}</td><td className={td}>{n(J.has)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">児童発達支援は、21人以上の事業所の割合が放課後等デイサービスより高くなっています。児童発達支援センターなど規模の大きい施設が含まれるためと考えられます（<Link href="/guide/center/" className="link">児童発達支援センターとは</Link>）。公表データには入力の誤りとみられる極端な値も含まれるため、平均値ではなく区分ごとの件数で示しています。</p>

      <h2 className="mt-10 text-xl font-bold">都道府県別：定員10人以下の放課後等デイサービスの割合</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">定員の記載がある放課後等デイサービスが100事業所以上の都道府県（{prefRows.length}都道府県）で比べました。</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>高い順</th><th className={th}>10人以下の割合</th></tr></thead>
            <tbody>{top.map((r) => (<tr key={r.pref} className="border-b border-[var(--line)]"><td className={td}>{r.pref}</td><td className={td}>{r.p}%（{n(r.le10)}/{n(r.has)}）</td></tr>))}</tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>低い順</th><th className={th}>10人以下の割合</th></tr></thead>
            <tbody>{bottom.map((r) => (<tr key={r.pref} className="border-b border-[var(--line)]"><td className={td}>{r.pref}</td><td className={td}>{r.p}%（{n(r.le10)}/{n(r.has)}）</td></tr>))}</tbody>
          </table>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">比べたどの都道府県でも、定員10人以下の事業所が大半を占めています。お住まいの地域の事業所ごとの定員は、<Link href="/area/" className="link">エリアから探す</Link>の各事業所ページに掲載しています。</p>

      <h2 className="mt-10 text-xl font-bold">国の基準で決まっていること</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>利用定員は10人以上</strong>：主として重症心身障害児を通わせる事業所は5人以上とすることができます（指定通所支援基準 第69条）。</li>
        <li>・<strong>多機能型事業所の特例</strong>：複数の通所支援を一体的に行う多機能型事業所は、行う事業全体で定員を数えるなどの特例があります（同 第82条）。定員10人未満の事業所には、こうした特例によるものも含まれます。</li>
        <li>・<strong>定員を超えての受け入れは不可</strong>：災害や虐待などやむを得ない事情がある場合を除き、利用定員を超えてサービスを提供してはならないとされています（同 第39条を第71条で準用）。</li>
        <li>・<strong>定員は運営規程に記載</strong>：事業所は運営規程に利用定員を定めることになっています（同 第37条を第71条で準用）。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">定員と職員の人数の関係</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">職員の配置は、定員ではなく、その時間に一緒に支援を受けている子どもの人数で決まります。児童指導員または保育士は、子どもが10人までなら2人以上、10人を超える場合は5人またはその端数を増すごとに1人を加えた人数以上が必要です。このうち1人以上は常勤とされています。ほかに児童発達支援管理責任者を1人以上置きます（指定通所支援基準 第66条）。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>同時に支援を受ける子どもの数</th><th className={th}>児童指導員・保育士の最低人数</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)]"><td className={td}>10人まで</td><td className={td}>2人以上</td></tr>
            <tr className="border-b border-[var(--line)]"><td className={td}>11〜15人</td><td className={td}>3人以上</td></tr>
            <tr className="border-b border-[var(--line)]"><td className={td}>16〜20人</td><td className={td}>4人以上</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">表は基準の計算方法を当てはめたものです。主として重症心身障害児を通わせる事業所は、嘱託医・看護職員・機能訓練担当職員などを置く別の基準が適用されます。実際の配置は基準より多い事業所もあるため、見学時にご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">見学のときに確認したいこと</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1日に何人くらいが利用しているか</strong>：曜日や時間帯で人数が変わることがあります。</li>
        <li>・<strong>希望の曜日に空きがあるか</strong>：定員が埋まっている曜日は利用できません。公表データには空き状況の項目がないため、事業所に直接ご確認ください。</li>
        <li>・<strong>活動が集団中心か個別中心か</strong>：定員とあわせて、<Link href="/guide/shien-program/" className="link">支援プログラム</Link>で支援の進め方を確かめておくと比べやすくなります。</li>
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
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第37条・第39条・第66条・第69条・第71条・第82条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月24日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援の利用定員（{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/service/houkago-day/" className="link">→ 放課後等デイサービスとは</Link>
        {" ／ "}
        <Link href="/guide/kobetsu-shien-keikaku/" className="link">→ 個別支援計画とは</Link>
        {" ／ "}
        <Link href="/guide/center/" className="link">→ 児童発達支援センターとは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
