import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";

export const metadata: Metadata = {
  title: "加配とは｜保育園・学校・学童・放デイでの意味と保育園の申請の流れ",
  description:
    "加配とは、基準で決められた人数に加えて職員を配置することです。保育園での障害児2人に保育士1人の目安、京都市の5段階の区分、文京区・練馬区の申請の流れと必要書類、学校・学童・放課後等デイサービスでの加配の違いを公的資料で整理しました。",
  alternates: { canonical: "/guide/kahai/" },
};

const faqs = [
  {
    "q": "加配は、診断がなくても受けられますか？",
    "a": "市区町村によります。文京区では、診断書は基礎疾患がある場合にのみ必要とされ、判定会で配慮の必要性を判断します。一方、練馬区は医師の診断にもとづくとしており、主治医等見解書の提出が必要です。"
  },
  {
    "q": "加配がつくと、先生が1対1でつきますか？",
    "a": "必ず1対1になるわけではありません。国の標準は障害児おおむね2人に保育士1人です。京都市の例では、区分により子ども1人から5人に職員1人となっています。"
  },
  {
    "q": "加配に保護者の費用負担はありますか？",
    "a": "職員を増やす費用は、地方交付税や市区町村の補助金などで措置されています。今回確認した文京区・練馬区の案内には、加配に対する保護者の追加負担の記載はありませんでした。診断書などの作成費用は保護者の負担です。"
  },
  {
    "q": "加配の先生に資格は必要ですか？",
    "a": "保育園では保育士が基本ですが、対象となる職種は市区町村の要綱で決まります。京都市は、医療的ケア児の場合、医療的ケアを行う看護師なども対象の職員とみなすとしています。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 加配とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">加配とは</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>加配とは、基準で決められた人数に加えて、職員を多く配置することです。</strong>
        保育園では、障害や発達の遅れのある子どもの保育のために保育士を増やすことを指します。国は障害児おおむね2人に保育士1人の配置を標準としていますが、対象になる条件や人数の決め方は市区町村によって異なります。
      </p>

      <h2 className="mt-10 text-xl font-bold">場面ごとの「加配」の意味</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>場面</th><th className={th}>増える職員</th><th className={th}>人数の考え方</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>保育園・認定こども園</th><td className={td}>保育士など</td><td className={td}>国の標準は障害児おおむね2人に1人。実際の区分は市区町村が決定</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>小規模保育など（地域型保育）</th><td className={td}>保育士</td><td className={td}>障害児2人に1人を配置する費用を国の制度で加算</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>小・中学校の通級</th><td className={td}>教員</td><td className={td}>通級の指導を受ける子ども13人に1人の割合で、教員の定数を算定</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>学童（放課後児童クラブ）</th><td className={td}>専門的な知識のある職員など</td><td className={td}>障害児3人以上の受け入れで、最大3人の加配を補助</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>放課後等デイサービス・児童発達支援</th><td className={td}>児童指導員・保育士など</td><td className={td}>基準を超えて配置した事業所に、報酬の加算（児童指導員等加配加算）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">同じ「加配」でも、保育園や学童では一人ひとりの子どもの受け入れに合わせた職員の増員、放課後等デイサービスでは事業所全体の職員体制に対する加算を指します。放課後等デイサービスに加配の加算があっても、特定の子どもに専任の職員がつくという意味ではありません。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">学校には、教員とは別に、学習や生活の支援にあたる特別支援教育支援員が置かれることがあります。加配の教員とは役割が異なります。通級については<Link href="/guide/tsukyu/" className="link">通級とは</Link>をご覧ください。</p>

      <h2 className="mt-10 text-xl font-bold">保育園で受け入れている障害児は10年で約2倍</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>年度</th><th className={th}>受け入れている施設</th><th className={th}>受け入れている障害児</th><th className={th}>1施設あたり</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>2014年度</th><td className={td}>15,429か所</td><td className={td}>56,096人</td><td className={td}>約3.6人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>2019年度</th><td className={td}>18,947か所</td><td className={td}>77,982人</td><td className={td}>約4.1人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>2024年度</th><td className={td}>23,511か所</td><td className={td}>112,040人</td><td className={td}>約4.8人</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">令和8年版 障害者白書の数値（各年度3月31日時点）です。1施設あたりの人数は、当サイトで割り算して求めました。施設の増え方より子どもの増え方が大きく、1施設あたりの人数も増えています。</p>

      <h2 className="mt-10 text-xl font-bold">人数の決め方の例：京都市の5段階</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">京都市は、民間の保育園などに対する補助金の要綱で、障害の認定区分ごとに加配する職員の数を定めています（令和8年4月1日から適用の版）。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[320px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>認定区分</th><th className={th}>加配職員1人あたりの対象児童</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>1</th><td className={td}>1人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>2</th><td className={td}>1.5人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>3</th><td className={td}>2人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>4</th><td className={td}>3人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>5</th><td className={td}>5人</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">最も支援が必要な区分では子ども1人に職員1人、最も軽い区分では子ども5人に職員1人です。加配が認められても、必ず1対1になるわけではありません。区分の数や基準は市区町村によって異なります。</p>

      <h2 className="mt-10 text-xl font-bold">保育園で加配を受けるまでの流れ：文京区と練馬区</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>文京区</th><th className={th}>練馬区</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象</th><td className={td}>区内在住で、医療的ケアを必要としない子ども（医療的ケアが必要な場合は別の判定）</td><td className={td}>集団保育が可能で、障害の程度がおおむね身体障害者手帳3級・愛の手帳3度程度以下の子ども</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>必ず出す書類</th><td className={td}>保育所入所申込書一式、要配慮児保育相談票・心身状況表</td><td className={td}>入園申込みの書類一式、心身状況表、主治医等見解書</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>手帳・診断書</th><td className={td}>手帳の写しは持っている場合のみ。診断書は基礎疾患がある場合のみ（手帳等があれば不要）</td><td className={td}>手帳を持っている場合は、程度が分かる部分のコピー</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>子どもの様子の確認</th><td className={td}>内定後に、園で3日程度の観察保育</td><td className={td}>入園前に、園で2日間程度の事前保育</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>決め方</th><td className={td}>要配慮児判定会で必要性を判断。必要に応じて職員を増やす</td><td className={td}>障害児保育として認定。指導員が園を巡回</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>入園後の申請</th><td className={td}>できる</td><td className={td}>保育支援係に相談</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">文京区は、判定会で必要と認められると園が個別の指導計画を立て、計画の実施に必要な場合に職員の加配や環境の整備を行うとしています。練馬区は、申込み時に子どもの状態の申し出がなく、面接や健康診断で支援が必要と判断された場合は、内定が取り消されることがあると案内しています。気になる点は、申込みの段階で伝えておく必要があります。</p>

      <h2 className="mt-10 text-xl font-bold">保護者が進める手順</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>市区町村の保育の担当課に相談する</strong>：対象になる条件、必要な書類、申込みの締切を確認します。</li>
        <li>・<strong>希望する園を見学する</strong>：受け入れの状況、職員の体制、過ごし方を聞きます。</li>
        <li>・<strong>書類をそろえる</strong>：医師の見解書や診断書は時間がかかることがあるため、早めに依頼します。療育を受けている場合は、事業所の意見書が役立つことがあります。</li>
        <li>・<strong>園での観察や面談を受ける</strong>：子どもの様子を見て、必要な支援が検討されます。</li>
        <li>・<strong>入園後も共有を続ける</strong>：園の指導計画と、児童発達支援の<Link href="/guide/kobetsu-shien-keikaku/" className="link">個別支援計画</Link>の内容を共有すると、支援の方針をそろえやすくなります。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">加配を申請する主体は、市区町村により園の場合と保護者の場合があります。すでに在園している場合は、まず園の先生にご相談ください。</p>

      <h2 className="mt-10 text-xl font-bold">障害を理由とする一律の制限は適当でないとされています</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">こども家庭庁は令和6年12月の事務連絡で、正当な理由なく、障害を理由に保育の提供を断ることや、場所・時間帯を制限することのないよう、自治体に求めています。制限に正当な理由があると判断した場合も、保護者に理由を具体的に説明し、理解を得るよう努めることとしています。保育時間を短くするよう求められたときは、理由と見直しの時期を園や市区町村にご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">加配以外に利用できる支援</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<Link href="/guide/hoikusho-houmon/" className="link">保育所等訪問支援</Link>：専門の職員が園や学校を訪問し、集団生活になじむための支援を行います。</li>
        <li>・<strong>児童発達支援との併用</strong>：園に通いながら、曜日や時間を決めて療育を受ける方法です。事業所は<Link href="/area/" className="link">エリアから探す</Link>ことができます。</li>
        <li>・<Link href="/guide/gray-zone/" className="link">診断名や手帳がない場合の療育</Link>：医師の意見書などで支給が決まる場合があります。</li>
        <li>・<Link href="/guide/gakudo/" className="link">放課後等デイサービスと学童</Link>：就学後の放課後の過ごし方を比べています。</li>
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
        <li>・こども家庭庁「保育所等における障害のあるこどもの受入れについて」（令和6年12月5日 事務連絡） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/e4b817c9-5282-4ccc-b0d5-ce15d7b5018c/57d6ecd6/20241205_policies_hoiku_129.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・内閣府「令和8年版 障害者白書」第3章第1節 <a href="https://www8.cao.go.jp/shougai/whitepaper/r08hakusho/zenbun/h2_03_01_01.html" target="_blank" rel="noopener noreferrer" className="link">cao.go.jp</a>（2026年12月27日確認）</li>
        <li>・京都市民間保育園等障害児加配補助金交付要綱 <a href="https://www.city.kyoto.lg.jp/hagukumi/cmsfiles/contents/0000308/308318/yoko_syougaijikahai.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kyoto.lg.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・文京区「保育にあたって特別な配慮を必要とする場合」 <a href="https://www.city.bunkyo.lg.jp/b023/p001775.html" target="_blank" rel="noopener noreferrer" className="link">city.bunkyo.lg.jp</a>（2026年12月27日確認）</li>
        <li>・練馬区「配慮を必要とする児童の保育（障害児保育）」（2026年11月9日更新） <a href="https://www.city.nerima.tokyo.jp/kosodatekyoiku/kodomo/hoiku/hoikuen/nyuuen/moushikomi/kenkou-syougai.html" target="_blank" rel="noopener noreferrer" className="link">city.nerima.tokyo.jp</a>（2026年12月27日確認）</li>
        <li>・公立義務教育諸学校の学級編制及び教職員定数の標準に関する法律 第7条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/333AC0000000116" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月27日確認）</li>
        <li>・学校教育法施行規則 第65条の6（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322M40000080011" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月27日確認）</li>
        <li>・兵庫県 障害児支援の報酬改定の説明資料（児童指導員等加配加算） <a href="https://web.pref.hyogo.lg.jp/kf10/universal/documents/r7setumeisiryo_shougaiji.pdf" target="_blank" rel="noopener noreferrer" className="link">web.pref.hyogo.lg.jp（PDF）</a>（2026年12月27日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/hoikusho-houmon/" className="link">→ 保育所等訪問支援とは</Link>
        {" ／ "}
        <Link href="/guide/gakudo/" className="link">→ 放課後等デイサービスと学童の違い</Link>
        {" ／ "}
        <Link href="/guide/shugaku-soudan/" className="link">→ 就学相談とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
