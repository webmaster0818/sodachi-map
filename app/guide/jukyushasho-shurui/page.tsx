import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

// 同じ事業所番号で児童発達支援と放課後等デイサービスの両方を公表している事業所（どちらも通所受給者証で利用する）
const all = INDEX.prefs.flatMap((x) => loadPref(x.slug)).filter((f) => !f.notInLatest);
const hd = new Set(all.filter((f) => f.svc === "houday").map((f) => f.id));
const jh = new Set(all.filter((f) => f.svc === "jihatsu").map((f) => f.id));
const both = [...hd].filter((id) => jh.has(id)).length;
const n = (v: number) => v.toLocaleString();

export const metadata: Metadata = {
  title: "受給者証の種類｜通所受給者証・障害福祉サービス受給者証・医療の受給者証の違い",
  description:
    "受給者証には、放課後等デイサービスや児童発達支援に使う通所受給者証のほか、短期入所などに使う障害福祉サービス受給者証、日中一時支援の受給者証、医療費の受給者証があります。根拠の法律、交付する窓口、使えるサービス、中央区と長崎市の色の違いを整理しました。",
  alternates: { canonical: "/guide/jukyushasho-shurui/" },
};

const faqs = [
  {
    "q": "受給者証と療育手帳は同じものですか？",
    "a": "別のものです。通所受給者証は、障害児通所支援を使うために市区町村が交付します。療育手帳は、知的障害があると判定された方に交付される手帳です。手帳がなくても、市区町村が支援の必要を認めれば通所受給者証は交付されます。"
  },
  {
    "q": "通所受給者証だけで短期入所を利用できますか？",
    "a": "利用できません。短期入所は障害者総合支援法のサービスのため、障害福祉サービス受給者証が必要です。市区町村の障害福祉の窓口に申請してください。"
  },
  {
    "q": "放課後等デイサービスと児童発達支援で受給者証は別になりますか？",
    "a": "どちらも通所受給者証で利用します。ただし、支給量は支援の種類ごとに定められるため、使うサービスが変わるときは市区町村での手続きが必要です。"
  },
  {
    "q": "受給者証が何色なら放課後等デイサービスに使えますか？",
    "a": "色では判断できません。中央区の通所の受給者証は桃色、長崎市は黄色です。表面の名称と、支援の種類の欄に放課後等デイサービスの記載があるかをご確認ください。"
  }
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const th = "border-b border-[var(--line)] px-3 py-2";
const td = "px-3 py-2";
const tr = "border-b border-[var(--line)] align-top";
const p = "mt-3 text-sm leading-relaxed text-[var(--ink-soft)]";
const h2 = "mt-10 text-xl font-bold";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <p className="text-xs text-[var(--ink-soft)]">
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 受給者証の種類
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">受給者証の種類と違い（子どもが使うもの）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>放課後等デイサービスと児童発達支援に必要なのは、市区町村が交付する「通所受給者証」です。</strong>短期入所などを使う場合は「障害福祉サービス受給者証」、日中一時支援などを使う場合は市区町村ごとの受給者証が別に必要です。医療費の助成に使う「医療受給者証」は、名前が似ていますが別の制度のものです。
      </p>

      <h2 className={h2}>福祉サービスに使う受給者証</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>種類</th><th className={th}>使えるサービスの例</th><th className={th}>交付するところ</th><th className={th}>根拠</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>通所受給者証</th><td className={td}>児童発達支援、放課後等デイサービス、居宅訪問型児童発達支援、保育所等訪問支援</td><td className={td}>市区町村</td><td className={td}>児童福祉法 第21条の5の7</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>入所受給者証</th><td className={td}>障害児入所施設</td><td className={td}>都道府県など</td><td className={td}>児童福祉法 第24条の3</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>障害福祉サービス受給者証</th><td className={td}>短期入所、居宅介護、行動援護など。18歳以上は生活介護、就労系サービス、グループホームなども</td><td className={td}>市区町村</td><td className={td}>障害者総合支援法 第22条</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>地域相談支援受給者証</th><td className={td}>地域移行支援、地域定着支援（障害のある大人が対象）</td><td className={td}>市区町村</td><td className={td}>障害者総合支援法 第51条の7</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>地域生活支援事業の受給者証</th><td className={td}>移動支援、日中一時支援など。名称や発行の有無は市区町村によって異なる</td><td className={td}>市区町村</td><td className={td}>市区町村の事業</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>通所受給者証は、自治体によって「障害児通所支援受給者証」「児童通所受給者証」とも呼ばれます。いずれも同じものを指します。</p>
      <p className={p}>公表データでは、{n(both)}か所が、同じ事業所番号で児童発達支援と放課後等デイサービスの両方を行っています（{INDEX.surveyedAt}時点・当サイト集計）。どちらも通所受給者証で利用するサービスですが、支給の決定はサービスの種類ごとに行われます。就学で児童発達支援から放課後等デイサービスに移るときは、同じ事業所に通い続ける場合も、市区町村での手続きを確認してください。</p>

      <h2 className={h2}>医療費の助成に使う受給者証</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>種類</th><th className={th}>対象となる医療</th><th className={th}>子どもの場合の例</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>自立支援医療受給者証</th><td className={td}>育成医療、更生医療、精神通院医療</td><td className={td}>身体障害のある子どもが生活の能力を得るために必要な医療（育成医療）、精神障害の通院治療（精神通院医療）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>小児慢性特定疾病の医療受給者証</th><td className={td}>国が定める小児慢性特定疾病の治療</td><td className={td}>対象の病気で治療を続けている場合</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>指定難病の医療受給者証</th><td className={td}>国が定める指定難病の治療</td><td className={td}>対象の病気で、重症度などの基準を満たす場合</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>これらは医療機関の窓口で示すもので、放課後等デイサービスの利用には使えません。反対に、通所受給者証を医療機関で示しても、医療費の助成は受けられません。申請先も異なることがあるため、医療費については通院先または自治体の担当窓口にご確認ください。</p>

      <h2 className={h2}>使いたいサービスから見る必要な受給者証</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>したいこと</th><th className={th}>必要な受給者証</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>放課後や夏休みに放課後等デイサービスに通う</th><td className={td}>通所受給者証</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>就学前に児童発達支援に通う</th><td className={td}>通所受給者証</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>保護者の病気や休息のため、施設に泊まる（短期入所）</th><td className={td}>障害福祉サービス受給者証</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>日中だけ預かってもらう（<Link href="/guide/nicchu-ichiji/" className="link">日中一時支援</Link>）</th><td className={td}>市区町村の受給者証または利用決定の通知など</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>外出に付き添ってもらう（移動支援）</th><td className={td}>市区町村の受給者証または利用決定の通知など</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>育成医療や精神通院医療の自己負担を軽くする</th><td className={td}>自立支援医療受給者証（対象になるかは主治医と自治体の窓口に確認）</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>放課後等デイサービスと短期入所を両方使う場合は、2種類の受給者証を持つことになります。上限額の管理も制度ごとに分かれています。詳しくは<Link href="/guide/jougen-kanri/" className="link">利用者負担上限額管理</Link>で説明しています。</p>

      <h2 className={h2}>受給者証の色は自治体によって違う</h2>
      <p className={p}>受給者証の色は全国で統一されていません。公式資料で色を確認できた東京都中央区と長崎市を比べると、次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>種類</th><th className={th}>中央区（東京都）</th><th className={th}>長崎市</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>通所受給者証</th><td className={td}>桃色</td><td className={td}>黄色</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>障害福祉サービス受給者証</th><td className={td}>青色</td><td className={td}>水色</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>地域生活支援事業受給者証</th><td className={td}>黄色</td><td className={td}>ピンク</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>地域相談支援受給者証</th><td className={td}>ページに記載なし</td><td className={td}>黄色</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>同じ黄色でも、中央区では地域生活支援事業、長崎市では通所の受給者証です。インターネットで見た写真の色ではなく、表面に書かれた名称で見分けてください。</p>

      <h2 className={h2}>様式の変更が進んでいる</h2>
      <p className={p}>自治体の情報システムを標準化する法律に対応するため、受給者証の様式が変わる自治体があります。東京都江東区は2026年4月から、文京区は2026年11月24日以降の更新から、新しい様式に切り替えています。文京区ではA4用紙になり、色は変わりません。両区とも、交付済みの受給者証は支給期間が終わるまで使えると案内しています。</p>

      <h2 className={h2}>通所受給者証に書かれている内容</h2>
      <p className={p}>児童福祉法施行規則 第18条の18は、通所受給者証に記載する事項を次のように定めています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>保護者と子どもの情報</strong>：保護者の氏名・居住地・生年月日、子どもの氏名・生年月日</li>
        <li>・<strong>受給者証番号と交付の年月日</strong>：事業所との契約や請求で使われます</li>
        <li>・<strong>支援の種類と支給量</strong>：使えるサービスと、1か月に利用できる日数です。<Link href="/guide/nissuu/" className="link">日数の決まり方</Link>もご覧ください</li>
        <li>・<strong>有効期間</strong>：期間が切れる前に<Link href="/guide/jukyushasho-koushin/" className="link">更新の手続き</Link>が必要です</li>
        <li>・<strong>負担上限月額</strong>：1か月に支払う利用者負担の上限です</li>
      </ul>

      <h2 className={h2}>18歳になると受給者証が変わる</h2>
      <p className={p}>障害福祉サービスを18歳以降も使う場合は、子どもとしての支給から、本人に対する支給に切り替わります。長崎市は、18歳の誕生日の約2か月前に申請書などを郵送し、受給者証の番号や自己負担額が変わる場合があると案内しています。切り替えの時期と書類は、お住まいの市区町村にご確認ください。学校卒業後のサービスは<Link href="/guide/sotsugyo-shinro/" className="link">特別支援学校の卒業後の進路</Link>で整理しています。</p>
      <h2 className={h2}>よくある質問</h2>
      <div className="mt-3 space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="rounded-lg border border-[var(--line-strong)] bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{f.q}</summary>
            <p className="px-4 pb-4 text-sm leading-relaxed text-[var(--ink-soft)]">{f.a}</p>
          </details>
        ))}
      </div>

      <h2 className={h2}>出典</h2>
      <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--ink-soft)]">
        <li>・児童福祉法 第6条の2の2・第19条の3・第21条の5の7・第24条の3（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・児童福祉法施行規則 第18条の18（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/323M40000100011" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・障害者総合支援法 第5条・第22条・第51条の7・第54条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/417AC0000000123" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・障害者総合支援法施行令 第1条の2（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/418CO0000000010" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・難病の患者に対する医療等に関する法律 第7条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/426AC0000000050" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・中央区「受給者証の形式変更に関するお知らせ」 <a href="https://www.city.chuo.lg.jp/a0023/kenkouiryou/shougaishafukushi/shienservice/hou/change_of_socialwelfareservicepr.html" target="_blank" rel="noopener noreferrer" className="link">city.chuo.lg.jp</a>（2026年12月29日確認）</li>
        <li>・長崎市障害者自立支援協議会「長崎市の障害福祉サービス等の手続き（相談支援事業所向け）」（令和8年6月） <a href="https://www.city.nagasaki.lg.jp/uploaded/attachment/62946.pdf" target="_blank" rel="noopener noreferrer" className="link">city.nagasaki.lg.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・江東区「障害福祉サービス関連の受給者証の様式が変更になります」（2026年4月23日更新） <a href="https://www.city.koto.lg.jp/210400/jyukyushasho.html" target="_blank" rel="noopener noreferrer" className="link">city.koto.lg.jp</a>（2026年12月29日確認）</li>
        <li>・文京区「障害福祉サービス受給者証の様式変更について」（2026年11月30日更新） <a href="https://www.city.bunkyo.lg.jp/b018/p007630.html" target="_blank" rel="noopener noreferrer" className="link">city.bunkyo.lg.jp</a>（2026年12月29日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/jukyushasho-koushin/" className="link">→ 受給者証の更新</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-saihakko/" className="link">→ 受給者証の再発行</Link>
        {" ／ "}
        <Link href="/guide/sotsugyo-shinro/" className="link">→ 特別支援学校の卒業後の進路</Link>
        {" ／ "}
        <Link href="/guide/koukou-tsukyu/" className="link">→ 高校の通級</Link>
      </p>
      <SourceNote />
    </main>
  );
}
