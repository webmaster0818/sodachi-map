import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import C from "@/data/icare-centers.json";

const n = (v: number) => v.toLocaleString();

export const metadata: Metadata = {
  title: "医療的ケア児とは｜人数・法改正の内容と47都道府県の支援センター一覧",
  description:
    "医療的ケア児とは、人工呼吸器やたんの吸引などの医療的ケアが日常的に欠かせない子どものことです。在宅の推計人数、2027年4月に施行される改正法の内容、通所先の受け入れ状況、都道府県の医療的ケア児支援センターの一覧を公的資料で整理しました。",
  alternates: { canonical: "/guide/iryoteki-care/" },
};

const faqs = [
  {
    "q": "医療的ケア児と重症心身障害児は同じですか？",
    "a": "同じではありません。医療的ケア児は、医療的ケアが日常的に必要かどうかで決まります。重症心身障害児は、重度の知的障害と重度の肢体不自由が重複している子どもを指します。両方に当たる子どももいれば、歩くことができて医療的ケアが必要な子どももいます。"
  },
  {
    "q": "医療的ケア児でも、放課後等デイサービスを利用できますか？",
    "a": "利用できる事業所があります。令和7年度の調査では、回答した事業所の23.6%が医療的ケア児を受け入れていると答えています。看護職員の配置や対応できるケアは事業所によって異なるため、必要なケアの内容を伝えて確認してください。"
  },
  {
    "q": "支援センターには、どのような相談ができますか？",
    "a": "法律では、医療的ケア児と家族などの相談に専門的に応じ、情報の提供や助言を行うことが業務とされています。関係機関との連絡調整も業務に含まれます。受付の方法や時間は、センターごとの案内をご確認ください。"
  },
  {
    "q": "18歳を過ぎると、支援は終わりますか？",
    "a": "現在の法律でも、18歳になったあとや高校などを卒業したあとに配慮することが基本理念に含まれ、一定の方は支援センターの相談の対象です。2027年4月1日に施行される改正法では、医療的ケア児であった人なども支援の対象として法律に明記されます。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 医療的ケア児とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">医療的ケア児とは（人数・法改正・支援センター一覧）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>医療的ケア児とは、人工呼吸器による呼吸管理やたんの吸引などの医療的ケアを、日常生活で恒常的に受けることが欠かせない子どものことです。</strong>
        18歳未満の子どものほか、18歳以上の高校生なども含まれます。在宅の医療的ケア児は、2025年の推計で全国に21,496人です。相談先は、都道府県の<a href="#center" className="link">医療的ケア児支援センター</a>です。
      </p>

      <h2 className="mt-10 text-xl font-bold">法律の定義</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">医療的ケア児支援法（医療的ケア児及びその家族に対する支援に関する法律）は、医療的ケアを「人工呼吸器による呼吸管理、喀痰吸引その他の医療行為」と定めています。こども家庭庁の資料では、その他の医療行為として次のものが挙げられています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・気管切開の管理、鼻咽頭エアウェイの管理、ネブライザーの管理、酸素療法</li>
        <li>・経管栄養、中心静脈カテーテルの管理</li>
        <li>・皮下注射、血糖測定、継続的な透析、導尿 など</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">対象となるのは、これらを恒常的に受けることが欠かせない18歳未満の子どもと、18歳以上で高等学校・中等教育学校の後期課程・特別支援学校の高等部に在籍する人です。</p>

      <h2 className="mt-10 text-xl font-bold">人数は20年で約2.2倍に増加</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">こども家庭庁が示す在宅の医療的ケア児（0歳から19歳）の推計は、2005年の9,987人から2025年の21,496人に増えています。人工呼吸器を必要とする子どもは、264人から6,521人になりました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>年</th><th className={th}>医療的ケア児（在宅・推計）</th><th className={th}>うち人工呼吸器が必要</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>2005年</th><td className={td}>9,987人</td><td className={td}>264人</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>2025年</th><td className={td}>21,496人</td><td className={td}>6,521人</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">2025年の数値で計算すると、およそ10人に3人が人工呼吸器を必要としています。いずれも社会医療診療行為別統計をもとにした推計で、実際に数えた人数ではありません。</p>

      <h2 className="mt-10 text-xl font-bold">2027年4月1日に施行される改正法の内容</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">医療的ケア児支援法の改正法が2026年7月31日に公布され、2027年（令和9年）4月1日に施行されます。主な変更点は次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>現在</th><th className={th}>2027年4月1日から</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象</th><td className={td}>医療的ケア児と家族</td><td className={td}>医療的ケア児であった人、恒常的な医療的ケアにより自立した生活が難しい状態にある人、重症心身障害者を追加</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>医療的ケア児に含まれる学校</th><td className={td}>高等学校、中等教育学校の後期課程、特別支援学校の高等部</td><td className={td}>高等専門学校の1年から3年と、専修学校の高等課程を追加</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>支援センターの名称</th><td className={td}>医療的ケア児支援センター</td><td className={td}>医療的ケア児等支援センター</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>支援センターを置ける自治体</th><td className={td}>都道府県</td><td className={td}>都道府県、指定都市、中核市、特別区</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>支援センターの業務</th><td className={td}>相談、情報提供と研修、関係機関との連絡調整</td><td className={td}>個別避難計画の作成への協力、災害時の情報提供を追加</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">改正後は、通学などの移動の支援、一時的な預かりを含む日常生活の支援、就労の支援、住まいの確保についても、国と自治体が取り組む内容として定められます。具体的なサービスの内容や開始時期は、お住まいの自治体の案内をご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">放課後等デイサービス・児童発達支援の受け入れ状況</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">令和7年度の「子ども・子育て支援等推進調査研究事業」で行われた調査では、回答した3,041事業所のうち、医療的ケア児を「受け入れている」は23.6%、「受け入れていない」は76.4%でした。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>研修を修了した職員がいるかどうかで差があります</strong>：喀痰吸引等研修の修了者がいる事業所では59.8%、いない事業所では20.0%が受け入れています。</li>
        <li>・<strong>受け入れに至らなかった理由</strong>：利用希望があったものの受け入れに至らなかった269事業所では、「看護師の確保が難しいため」が77.0%で最も多く、「ノウハウが十分ではないため」が54.3%、「設備が不充分であるため」が50.2%でした（複数回答）。</li>
        <li>・<strong>保護者の付き添い</strong>：受け入れている事業所のうち、付き添いを求めている契約者がいるのは12.0%です。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">調査は全国の児童発達支援事業所10,911か所と放課後等デイサービス事業所20,307か所を対象に行われ、回答は一部の事業所からのものです。全国の割合がこのとおりとは限りません。</p>

      <h2 className="mt-10 text-xl font-bold">事業所に問い合わせるときの確認事項</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・必要なケア（吸引、経管栄養、導尿、酸素など）に対応できるか</li>
        <li>・看護職員がいる曜日と時間帯。医療機関から看護職員が訪問する形の事業所もあります</li>
        <li>・送迎中にケアが必要な場合に対応できるか。送迎のしくみは<Link href="/guide/sougei/" className="link">放課後等デイサービスの送迎</Link>で説明しています</li>
        <li>・保護者の付き添いが必要か。必要な場合は、いつまでか</li>
        <li>・停電や災害、体調の急変のときの対応と、主治医との連絡の方法</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">公表データには、医療的ケアに対応できるかどうかの項目がありません。看護職員の配置が基準で定められている事業所については、<Link href="/guide/jushin/" className="link">重心型の放課後等デイサービス</Link>をご覧ください。</p>

      <h2 id="center" className="mt-10 text-xl font-bold">医療的ケア児支援センターの一覧（47都道府県）</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{C.asOf}時点のこども家庭庁の一覧によるもので、すべての都道府県に設置されています。埼玉県・愛知県・三重県などには、このほかに地域ごとのセンターや支部があります。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={`${th} whitespace-nowrap`}>都道府県</th><th className={th}>センターの名称</th></tr></thead>
          <tbody>{C.centers.map((c) => (<tr key={c.pref} className="border-b border-[var(--line)] align-top"><td className={`${td} whitespace-nowrap`}>{c.pref}</td><td className={td}>{c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer" className="link">{c.name}</a> : c.name}</td></tr>))}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">富山県・滋賀県・高知県は、2026年12月26日の時点で一覧に記載されたページを当サイトから確認できなかったため、名称のみを掲載しています。連絡先は県の窓口にお問い合わせください。2027年4月以降は、名称や設置場所が変わることがあります。</p>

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
        <li>・医療的ケア児及びその家族に対する支援に関する法律 第2条・第3条・第14条、および改正後の同法（令和8年法律第77号による改正・令和9年4月1日施行）（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/503AC0000000081" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月26日確認）</li>
        <li>・こども家庭庁「医療的ケア児等とその家族に対する支援施策」 <a href="https://www.cfa.go.jp/policies/shougaijishien/care-ji-shien" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp</a>（2026年12月26日確認）</li>
        <li>・こども家庭庁「法律の概要（改正法）」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/5218c3a3-610e-4925-8596-a9116889756f/6a555317/20260817_policies_shougaijishien_care-ji-shien_39.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・政令の公布通知（令和8年10月23日・支援センターを設置できる市） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/5218c3a3-610e-4925-8596-a9116889756f/0696c72f/20261023_policies_shougaijishien_care-ji-shien_43.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・こども家庭庁「医療的ケア児の現状について」（令和8年8月時点） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/5218c3a3-610e-4925-8596-a9116889756f/934621f1/20260817_policies_shougaijishien_care-ji-shien_40.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・こども家庭庁「医療的ケア児支援センター一覧」（令和8年3月時点） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/5218c3a3-610e-4925-8596-a9116889756f/b536f355/20260617_policies_shougaijishien_care-ji-shien_21.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・「障害児通所支援事業所における医療的ケア児の受入れに関する調査研究」報告書（令和7年度） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/5218c3a3-610e-4925-8596-a9116889756f/89245062/20260617_policies_shougaijishien_care-ji-shien_32.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・指定通所支援基準 第5条・第66条（看護職員の配置）（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月26日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/jushin/" className="link">→ 重心型の放課後等デイサービス</Link>
        {" ／ "}
        <Link href="/guide/soudan-shien/" className="link">→ 障害児相談支援とは</Link>
        {" ／ "}
        <Link href="/guide/hoikusho-houmon/" className="link">→ 保育所等訪問支援とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
