import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import S from "@/data/teate-stats.json";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
// 特別児童扶養手当の集計（福祉行政報告例 令和6年度・scripts/build-teate-stats.py）
const T = S.total;
const stop = T.stopHonnin + T.stopFuyo + T.stopOther;
const byK1 = [...S.prefs].sort((a, b) => b.k1 / b.ji - a.k1 / a.ji);
const top = byK1.slice(0, 5);
const bottom = byK1.slice(-5).reverse();

export const metadata: Metadata = {
  title: "障害児の手当｜特別児童扶養手当・障害児福祉手当の金額と所得制限（令和8年度）",
  description:
    "障害のある子どもを対象とした国の手当は、特別児童扶養手当（1級 月58,450円・2級 38,930円）と障害児福祉手当（月16,560円）の2種類です。令和8年度の金額、所得制限、必要書類と、都道府県別の1級の割合を整理しました。",
  alternates: { canonical: "/guide/teate/" },
};

const faqs = [
  {
    "q": "特別児童扶養手当と障害児福祉手当は、両方受け取れますか？",
    "a": "法律が定める「支給しない場合」には、障害を理由とする公的年金や施設への入所などが挙げられており、もう一方の手当を受けていることは含まれていません。それぞれの要件を満たすかどうかは別々に審査されるため、申請の際に市区町村の窓口でご確認ください。"
  },
  {
    "q": "障害者手帳がないと申請できませんか？",
    "a": "手当の対象になるかどうかは、手帳の有無ではなく、施行令に定める障害の状態に当たるかどうかで決まります。施行規則が求めている書類は医師の診断書です。手帳がない場合の手続きは、市区町村の窓口にお問い合わせください。"
  },
  {
    "q": "放課後等デイサービスに通っていると、手当は減りますか？",
    "a": "通所の利用を理由に手当を減らす規定は、手当の法律にはありません。なお、障害児入所施設などに入所している場合は支給されません。"
  },
  {
    "q": "20歳になったあとの手当はありますか？",
    "a": "2つの手当はいずれも20歳未満が対象です。20歳以上で、著しく重度の障害があり常に特別の介護を必要とする在宅の方には、特別障害者手当の制度があります。障害基礎年金とあわせて、早めに窓口へご相談ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 障害児の手当
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">障害児の手当（特別児童扶養手当・障害児福祉手当）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>障害のある子どもを対象とした国の手当は、特別児童扶養手当と障害児福祉手当の2種類です。</strong>
        令和8年度の月額は、特別児童扶養手当が1級58,450円・2級38,930円、障害児福祉手当が16,560円です。どちらも20歳未満が対象で、所得制限があります。申請先はお住まいの市区町村の窓口です。このほか、都道府県や市区町村が独自に設けている手当もあります。
      </p>

      <h2 className="mt-10 text-xl font-bold">2つの手当の違い（令和8年度）</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>特別児童扶養手当</th><th className={th}>障害児福祉手当</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象</th><td className={td}>20歳未満で、障害等級の1級または2級に当たる障害のある子ども</td><td className={td}>20歳未満で、重度の障害があり、日常生活で常に介護を必要とする在宅の子ども</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>受け取る人</th><td className={td}>子どもを監護・養育している父母など</td><td className={td}>子ども本人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>月額</th><td className={td}>1級 58,450円<br />2級 38,930円</td><td className={td}>16,560円</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>支払時期（原則）</th><td className={td}>4月・8月・12月に、前月分までを支給</td><td className={td}>2月・5月・8月・11月に、前月分までを支給</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>所得制限</th><td className={td}>あり</td><td className={td}>あり</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>申請先</th><td className={td}>お住まいの市区町村の窓口</td><td className={td}>お住まいの市区町村の窓口</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">月額は令和8年4月分から適用されている金額で、子ども1人あたりの額です。特別児童扶養手当の12月の支払いは、岡山県のように11月と案内している自治体もあります。</p>

      <h2 className="mt-10 text-xl font-bold">所得制限の目安</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">どちらの手当も、前年の所得が限度額を超えると支給されません。下の表は所得額で、かっこ内は給与所得者の場合の収入額の目安です。配偶者・扶養義務者の限度額は、2つの手当で共通です。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>扶養親族等の数</th><th className={th}>特別児童扶養手当：受給資格者（父母など）</th><th className={th}>障害児福祉手当：受給資格者（子ども本人）</th><th className={th}>両手当共通：配偶者・扶養義務者</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>0人</th><td className={td}>459万6,000円<br />（642万円）</td><td className={td}>375万8,000円<br />（537万2,000円）</td><td className={td}>628万7,000円<br />（831万9,000円）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>1人</th><td className={td}>497万6,000円<br />（686万2,000円）</td><td className={td}>413万8,000円<br />（584万8,000円）</td><td className={td}>653万6,000円<br />（858万6,000円）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>2人</th><td className={td}>535万6,000円<br />（728万4,000円）</td><td className={td}>451万8,000円<br />（632万4,000円）</td><td className={td}>674万9,000円<br />（879万9,000円）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>3人</th><td className={td}>573万6,000円<br />（770万7,000円）</td><td className={td}>489万8,000円<br />（677万6,000円）</td><td className={td}>696万2,000円<br />（901万2,000円）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">特別児童扶養手当は令和3年8月以降、障害児福祉手当は令和8年8月以降の額です。所得額は、医療費控除・障害者控除などを差し引いて計算します。扶養親族等が4人以上の場合の額は、厚生労働省のページに掲載されています。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">福祉行政報告例を当サイトで集計したところ、特別児童扶養手当の支給が停止されている人は{n(stop)}人で、受給者{n(T.jukyu)}人と合わせた全体の{pct(stop, T.jukyu + stop)}%でした。停止の理由の{pct(T.stopHonnin, stop)}%は、受給資格者本人の所得によるものです（{S.asOf}時点）。所得は毎年変わるため、限度額を超えた年があっても、その後の年に支給が再開されることがあります。</p>

      <h2 className="mt-10 text-xl font-bold">どのような障害で受けているか</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">特別児童扶養手当の対象となっている子どもは、全国で{n(T.ji)}人です（{S.asOf}時点）。障害の種類別の人数は次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>障害の種類</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>知的障害のみ</th><td className={td}>{n(T.chiteki)}人</td><td className={td}>{pct(T.chiteki, T.ji)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>知的障害と、それ以外の精神障害の両方</th><td className={td}>{n(T.chitekiSeishin)}人</td><td className={td}>{pct(T.chitekiSeishin, T.ji)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>知的障害以外の精神障害のみ</th><td className={td}>{n(T.seishin)}人</td><td className={td}>{pct(T.seishin, T.ji)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>身体障害</th><td className={td}>{n(T.shintai)}人</td><td className={td}>{pct(T.shintai, T.ji)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>重複障害</th><td className={td}>{n(T.chofuku)}人</td><td className={td}>{pct(T.chofuku, T.ji)}%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">区分の名称は統計の表記によるもので、この統計に発達障害だけを数えた項目はありません。グレーゾーンのお子さんの療育の利用については、<Link href="/guide/gray-zone/" className="link">グレーゾーンと療育</Link>をご覧ください。</p>

      <h2 className="mt-10 text-xl font-bold">1級と2級の割合は都道府県で差がある</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">全国では1級が{n(T.k1)}人（{pct(T.k1, T.ji)}%）、2級が{n(T.k2)}人（{pct(T.k2, T.ji)}%）です。1級の割合を都道府県別に計算すると、次のような差がありました（指定都市の人数は、所在する都道府県に含めています）。</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>1級の割合が高い順</th><th className={th}>1級の割合</th></tr></thead>
            <tbody>{top.map((r) => (<tr key={r.pref} className="border-b border-[var(--line)]"><td className={td}>{r.pref}</td><td className={td}>{pct(r.k1, r.ji)}%（{n(r.k1)}/{n(r.ji)}人）</td></tr>))}</tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>1級の割合が低い順</th><th className={th}>1級の割合</th></tr></thead>
            <tbody>{bottom.map((r) => (<tr key={r.pref} className="border-b border-[var(--line)]"><td className={td}>{r.pref}</td><td className={td}>{pct(r.k1, r.ji)}%（{n(r.k1)}/{n(r.ji)}人）</td></tr>))}</tbody>
          </table>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">差の理由は統計からは分かりません。等級は提出された診断書などをもとに一人ひとり審査されるため、この割合から、お子さんが何級になるかを見通すことはできません。</p>

      <h2 className="mt-10 text-xl font-bold">申請に必要なもの</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>認定請求書</strong>：市区町村の窓口で受け取ります。</li>
        <li>・<strong>医師の診断書</strong>：手当ごとに、障害の状態を示す診断書を提出します（特別児童扶養手当は歯科医師の診断書も可）。</li>
        <li>・<strong>戸籍の謄本または抄本、世帯全員の住民票の写し</strong></li>
        <li>・<strong>所得に関する書類</strong>：受給資格者のほか、配偶者や扶養義務者の分も対象です。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">施行規則に定められた主な書類です。省略できる書類や、診断書の代わりに手帳の写しを使えるかどうかは自治体によって扱いが異なるため、診断書を依頼する前に窓口でご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">支給されない場合</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・子どもが、障害を理由とする公的年金を受け取ることができるとき（全額が支給停止のときを除く）</li>
        <li>・障害児入所施設などに入所しているとき。岡山県は、特別児童扶養手当について「通園施設は除く」と案内しています</li>
        <li>・特別児童扶養手当では、子どもや、父母または養育者が日本国内に住所を有しないとき</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">手当と受給者証の関係</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">放課後等デイサービスや児童発達支援を利用するための通所受給者証は、手当とは別の手続きです。手当を受けていなくても受給者証は申請できます。一方で、手当の受給を示す書類を、受給者証の申請時に障害の状態の確認に使う自治体があります。熊本県益城町の支給基準では、特別児童扶養手当・障害児福祉手当の受給が確認方法の一つに挙げられています（<Link href="/guide/nissuu/" className="link">受給者証の日数</Link>）。</p>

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
        <li>・厚生労働省「特別児童扶養手当について」 <a href="https://www.mhlw.go.jp/bunya/shougaihoken/jidou/huyou.html" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp</a>（2026年12月24日確認）</li>
        <li>・厚生労働省「障害児福祉手当について」 <a href="https://www.mhlw.go.jp/bunya/shougaihoken/jidou/hukushi.html" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp</a>（2026年12月24日確認）</li>
        <li>・特別児童扶養手当等の支給に関する法律 第2条・第3条・第17条、同法施行令、同法施行規則 第1条、障害児福祉手当及び特別障害者手当の支給に関する省令 第2条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/339AC0000000134" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月24日確認）</li>
        <li>・厚生労働省「福祉行政報告例」令和6年度 障児第8表（{S.asOf}時点・当サイトで集計） <a href="https://www.e-stat.go.jp/stat-search/files?toukei=00450046" target="_blank" rel="noopener noreferrer" className="link">e-stat.go.jp</a>（2026年12月24日確認）</li>
        <li>・岡山県「特別児童扶養手当・障害児福祉手当・特別障害者手当・経過的福祉手当」 <a href="https://www.pref.okayama.jp/page/detail-43090.html" target="_blank" rel="noopener noreferrer" className="link">pref.okayama.jp</a>（2026年12月24日確認）</li>
        <li>・益城町「障がいの程度に応じた基準支給量」 <a href="https://www.town.mashiki.lg.jp/kiji0037492/3_7492_23607_up_r4xmtpdy.pdf" target="_blank" rel="noopener noreferrer" className="link">town.mashiki.lg.jp（PDF）</a>（2026年12月24日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/" className="link">→ 受給者証の取り方と料金の上限</Link>
        {" ／ "}
        <Link href="/guide/nissuu/" className="link">→ 受給者証の日数</Link>
        {" ／ "}
        <Link href="/guide/gray-zone/" className="link">→ グレーゾーンと療育</Link>
        {" ／ "}
        <Link href="/guide/ryoiku-techo/" className="link">→ 療育手帳の申請</Link>
      </p>
      <SourceNote />
    </main>
  );
}
