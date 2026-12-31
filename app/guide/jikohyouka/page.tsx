import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";

export const metadata: Metadata = {
  title: "放課後等デイサービスの自己評価とは｜保護者評価29項目と公表結果の見方",
  description:
    "放課後等デイサービスの事業所は、職員と保護者による評価を踏まえた自己評価を、おおむね1年に1回以上公表します。保護者向け評価表29項目の内訳、公表資料の種類、見学前の読み方、未公表の場合の減算を公的資料で整理しました。",
  alternates: { canonical: "/guide/jikohyouka/" },
};

const faqs = [
  {
    "q": "保護者は評価表に必ず答えなければなりませんか？",
    "a": "国の基準は、事業所が保護者による評価を受けることを定めたもので、保護者に回答を義務付ける規定ではありません。回答は支援の改善に使われるため、気づいたことがあれば意見の欄に書いて伝えることができます。"
  },
  {
    "q": "評価表に書いた内容で、だれの回答か分かってしまいますか？",
    "a": "集計結果は公表されますが、記名の有無や回収の方法は事業所によって異なります。心配な場合は、回答する前に、意見がどのように公表されるかを事業所に確認してください。"
  },
  {
    "q": "児童発達支援の事業所にも自己評価はありますか？",
    "a": "あります。児童発達支援にも同じ義務があり、こども家庭庁は児童発達支援用の評価表を別に公開しています。このページの項目数は、放課後等デイサービスの様式を数えたものです。"
  },
  {
    "q": "自己評価と第三者評価は違いますか？",
    "a": "違います。自己評価は、職員と保護者の評価を踏まえて事業所が行うものです。ガイドラインは、これとは別に、可能な限り第三者による外部評価を導入するよう求めています。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 事業所の自己評価
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスの自己評価とは（保護者評価の項目と公表結果の見方）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>自己評価は、事業所が職員と保護者の評価を受けたうえで支援の質を点検し、改善の内容とあわせて公表する仕組みです。</strong>国の基準で、おおむね1年に1回以上の公表が定められています。こども家庭庁の様式では、保護者が答える評価表は29項目、職員が答える評価表は54項目です。結果は、見学先を比べる資料としても使えます。
      </p>

      <h2 className={h2}>自己評価の流れ</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>段階</th><th className={th}>だれが行うか</th><th className={th}>使う様式</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>1. 職員の評価</th><td className={td}>事業所の職員</td><td className={td}>従業者向け評価表（54項目）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>2. 保護者の評価</th><td className={td}>利用している子どもの保護者</td><td className={td}>保護者向け評価表（29項目）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>3. 事業所全体の評価</th><td className={td}>職員全員で、強みと改善すべき点を分析する</td><td className={td}>自己評価総括表</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>4. 公表と改善</th><td className={td}>事業所が保護者に示し、ホームページや会報などで公表する</td><td className={td}>自己評価総括表、保護者評価の集計結果、自己評価結果</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>国の基準は、児童発達支援について定めた第26条を、放課後等デイサービスにも準用しています。そのため、どちらのサービスの事業所にも自己評価と公表の義務があります。</p>

      <h2 className={h2}>保護者向け評価表の29項目</h2>
      <p className={p}>こども家庭庁が公開している放課後等デイサービスの様式を、当サイトで分野ごとに数えました。保護者向けは「はい」「どちらともいえない」「いいえ」「わからない」の4つから選び、意見も書けます。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>分野</th><th className={th}>保護者向け</th><th className={th}>職員向け</th><th className={th}>保護者に聞かれることの例</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>環境・体制整備</th><td className={td}>4項目</td><td className={td}>5項目</td><td className={td}>活動のスペースは十分か、職員の配置数は適切か</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>業務改善</th><td className={td}>なし</td><td className={td}>5項目</td><td className={td}>（職員向けだけの分野）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>適切な支援の提供</th><td className={td}>7項目</td><td className={td}>15項目</td><td className={td}>計画に沿った支援か、活動が固定化していないか</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>関係機関や保護者との連携</th><td className={td}>なし</td><td className={td}>10項目</td><td className={td}>（職員向けだけの分野）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>保護者への説明等</th><td className={td}>11項目</td><td className={td}>10項目</td><td className={td}>支援内容の説明、面談、相談や申入れへの対応</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>非常時等の対応</th><td className={td}>4項目</td><td className={td}>9項目</td><td className={td}>避難訓練、事故が起きたときの連絡</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>満足度</th><td className={td}>3項目</td><td className={td}>なし</td><td className={td}>安心して通っているか、通所を楽しみにしているか</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>合計</th><td className={td}>29項目</td><td className={td}>54項目</td><td className={td}>―</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>保護者向けの項目は、「保護者への説明等」が11項目で最も多くなっています。事業所は独自に別のアンケートを行うこともあります。</p>

      <h2 className={h2}>見学の前に公表結果を読むときの確認点</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>回答した人数</strong>：自己評価総括表には、保護者評価の対象者数と回答者数を書く欄があります。利用者の少ない事業所では、1人の回答で割合が大きく変わります。</li>
        <li>・<strong>「いいえ」「わからない」が多い項目</strong>：避難訓練や事故時の対応などに「わからない」が多い場合は、保護者への説明が十分に届いていない可能性があります。見学のときに実際の取組を聞きます。</li>
        <li>・<strong>意見への対応</strong>：保護者評価の集計結果には、「ご意見を踏まえた対応」の欄があります。指摘に対して、いつ、何を変えるのかが書かれているかを見ます。</li>
        <li>・<strong>弱みの書き方</strong>：自己評価総括表には、事業所の強みと弱み、改善に向けた取組を書きます。課題を具体的に書いている事業所は、見学でも質問しやすくなります。</li>
        <li>・<strong>評価した時期</strong>：1年以上前の結果であれば、新しい結果の公表予定を尋ねます。</li>
      </ul>
      <p className={p}>自己評価は、第三者が採点したものではありません。「はい」の割合だけで事業所の優劣は決められないため、見学や説明の内容とあわせて判断してください。</p>

      <h2 className={h2}>公表結果の探し方</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>事業所の公式サイト</strong>：「自己評価」「情報公開」「お知らせ」などのページに載っていることがあります。</li>
        <li>・<strong>事業所の掲示や通信</strong>：インターネット以外の方法で公表している場合もあります。西宮市は、会報の配布や、事業所の見やすい場所への掲示も認めています。</li>
        <li>・<strong>市のホームページ</strong>：堺市は、事業所から提出された自己評価シートを後日公開すると案内しています。取り扱いは自治体によって異なります。</li>
      </ul>
      <p className={p}>支援の内容を知りたい場合は、同じく公表が義務付けられている<Link href="/guide/shien-program/" className="link">支援プログラム</Link>もあわせて確認します。</p>

      <h2 className={h2}>公表していない事業所は報酬が減る</h2>
      <p className={p}>自己評価の結果などを公表していない事業所や、公表方法を都道府県などに届け出ていない事業所には、「自己評価結果等未公表減算」が適用されます。熊本市と西宮市の案内では、減算は所定単位数の15％です。届出の期限は自治体ごとに異なり、令和8年度分は堺市が2026年8月31日、西宮市が2027年2月26日、沖縄県が2027年5月31日です。</p>
      <p className={p}>沖縄県は、2026年7月以降に新設された事業所について、指定日から1年以内に届け出るよう案内しています。開所から間もない事業所では、結果がまだ公表されていないことがあります。</p>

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
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第26条・第71条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2027年1月1日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン」（令和6年7月） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・こども家庭庁「放課後等デイサービス自己評価・保護者評価」様式（別紙1〜5） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/03d032fa/20260409_policies_shougaijishien_shisaku_guideline_tebiki_22.xlsx" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（Excel）</a>（2027年1月1日確認）</li>
        <li>・熊本市「指定障害児通所支援事業所における自己評価結果等の公表に係る届出について」 <a href="https://www.city.kumamoto.jp/kiji00369762/index.html" target="_blank" rel="noopener noreferrer" className="link">city.kumamoto.jp</a>（2027年1月1日確認）</li>
        <li>・西宮市「自己評価結果等の公表の届出について」 <a href="https://www.nishi.or.jp/jigyoshajoho/fukushiservice/tetsuzuki/zikohyouka.html" target="_blank" rel="noopener noreferrer" className="link">nishi.or.jp</a>（2027年1月1日確認）</li>
        <li>・堺市 障害児通所支援事業所の自己評価の案内（令和8年度） <a href="https://www.city.sakai.lg.jp/kosodate/hughug/shogai/jigyoshashitei/jikohyouka.html" target="_blank" rel="noopener noreferrer" className="link">city.sakai.lg.jp</a>（2027年1月1日確認）</li>
        <li>・沖縄県「令和8年度自己評価結果の公表及び県への届出」 <a href="https://www.pref.okinawa.jp/kyoiku/shogaifukushi/1007022/1018793/1042180.html" target="_blank" rel="noopener noreferrer" className="link">pref.okinawa.jp</a>（2027年1月1日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/shien-program/" className="link">→ 支援プログラムとは</Link>
        {" ／ "}
        <Link href="/guide/kujou/" className="link">→ 放課後等デイサービスの苦情の相談先</Link>
        {" ／ "}
        <Link href="/guide/kobetsu-shien-keikaku/" className="link">→ 個別支援計画とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
