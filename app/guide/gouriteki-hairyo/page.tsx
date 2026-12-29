import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";


export const metadata: Metadata = {
  title: "学校の合理的配慮とは｜具体例と申し出の流れ・高校入試での実施件数",
  description:
    "学校の合理的配慮とは、障害のある子どもがほかの子どもと同じように学べるよう、学校が個別に行う変更や調整です。困りごと別の具体例、義務になる条件、担任への伝え方、高校入試で配慮を受けた4,936人の内訳を、文部科学省の資料で整理しました。",
  alternates: { canonical: "/guide/gouriteki-hairyo/" },
};

const faqs = [
  {
    "q": "診断がなくても配慮を受けられますか？",
    "a": "障害者差別解消法は、診断書や手帳を条件にしていません。障害と社会的な障壁によって、生活に継続して相当な制限を受けている人が対象です。診断がない場合も、困っている場面を具体的に伝えて学校に相談してください。"
  },
  {
    "q": "通常の学級でも受けられますか？",
    "a": "受けられます。合理的配慮は、通常の学級、通級、特別支援学級、特別支援学校のどこで学ぶ場合でも対象になります。"
  },
  {
    "q": "保護者が希望した配慮は必ず認められますか？",
    "a": "必ず認められるわけではありません。学校の負担が重すぎる場合などは、別の方法を提案されることがあります。その場合、学校には理由を説明し、代わりの方法を一緒に検討することが求められています。"
  },
  {
    "q": "ほかの子どもから「ずるい」と言われないか心配です。",
    "a": "合理的配慮は、特別に有利にするものではなく、ほかの子どもと同じように参加する機会を整えるものです。周りの子どもにどこまで、どのように説明するかは、本人の気持ちを確かめたうえで担任と相談してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 学校の合理的配慮
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">学校の合理的配慮とは（具体例と申し出の流れ）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>学校の合理的配慮とは、障害のある子どもがほかの子どもと同じように教育を受けられるよう、学校が一人ひとりに合わせて行う変更や調整のことです。</strong>座席の位置を変える、タブレットの使用を認める、試験の時間を延ばすなどの例があります。公立・私立ともに、負担が重すぎない範囲での提供が法律上の義務です。まずは学級担任か特別支援教育コーディネーターに相談します。
      </p>

      <h2 className={h2}>学校で受けられる配慮の具体例</h2>
      <p className={p}>文部科学省の対応指針に載っている例を、困りごとの種類ごとに当サイトで整理しました。ここにない配慮も、子どもの状態に応じて相談できます。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>困りごと</th><th className={th}>配慮の例</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>読み書きが難しい</th><td className={td}>読みやすい字体の資料を作る。タブレット端末などの使用を認める。筆記の代わりに口頭で答える</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>見えにくい</th><td className={td}>黒板に近い席にする。拡大した教材や点訳した教材、テキストデータを事前に渡す</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>聞こえにくい</th><td className={td}>外国語の聞き取りで音質や音量を調整する。文字による代わりの問題を用意する</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>言葉での理解が難しい</th><td className={td}>絵カードや文字カード、ICT機器を使って説明する。具体的な言葉で短く伝える</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>人前での発表が難しい</th><td className={td}>レポートに替える。発表を録画したものを使う</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>気持ちが落ち着かない</th><td className={td}>保護者から特性を聞き取り、落ち着ける個室などを用意する</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>体を動かしにくい</th><td className={td}>体育でボールの大きさや走る距離を変える。教室をアクセスしやすい場所に変える</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>医療的ケアや病気がある</th><td className={td}>ケアのための別室を用意する。運動量を軽くする。休んだ期間の学習をICTや補講で補う</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>義務になるのはどこまでか</h2>
      <p className={p}>障害者差別解消法は、公立と私立のどちらの学校にも、合理的配慮の提供を義務づけています。私立の学校は努力義務でしたが、2024年4月から義務に変わりました。義務になるのは、次の2つを満たす場合です。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>配慮を必要としていることが伝えられている</strong>：本人が伝えるのが難しい場合は、保護者などが補って伝えることも含まれます</li>
        <li>・<strong>学校にとって負担が重すぎない</strong>：教育活動への影響、実現できる見込み、費用、学校の規模、財政の状況から、個別に判断します</li>
      </ul>
      <p className={p}>文部科学省の指針は、具体的な検討をしないまま、一般的な理由で「負担が重すぎる」と判断するのは適当でないとしています。負担が重い場合も、学校には理由を丁寧に説明し、代わりの方法を一緒に検討することが求められています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>学校の対応</th><th className={th}>指針での位置づけ</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>入学試験でデジタル機器の使用を求められ、「前例がない」という理由だけで断る</th><td className={td}>義務違反に当たると考えられる例</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>段差でのつまずき防止に支援員の追加を求められ、検討したうえで簡易スロープの設置を提案する</th><td className={td}>義務に反しないと考えられる例</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>体調不良で登校できない子どもの家庭に、学校の看護職員を派遣するよう求められて断る</th><td className={td}>義務に反しないと考えられる例（学校の業務の範囲を超えるため）</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>申し出から実施までの流れ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1. 学級担任か特別支援教育コーディネーターに伝える</strong>：コーディネーターは、保護者の相談窓口などの役割を担う先生です</li>
        <li>・<strong>2. 話し合って内容を決める</strong>：困っている場面と、学校でできる方法を出し合います。まとまらないときは、校内委員会で検討します</li>
        <li>・<strong>3. 個別の教育支援計画に書いてもらう</strong>：決まった内容を計画に明記することが重要とされています</li>
        <li>・<strong>4. 試して見直す</strong>：成長や状況に応じて、決めた後も柔軟に変えられます</li>
        <li>・<strong>5. 進級・進学のときに引き継ぐ</strong>：新しい担任や進学先に伝わるよう、計画の引き継ぎを確認します</li>
      </ul>
      <p className={p}>診断書や障害者手帳は、法律上の条件にはなっていません。必要な配慮を判断するために、学校から資料を求められることはあります。</p>

      <h2 className={h2}>学校に伝える前に整理しておくこと</h2>
      <p className={p}>話し合いを進めやすくするため、当サイトで伝える項目をまとめました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>書き方の例</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>困っている場面</th><td className={td}>板書を写すのに時間がかかり、授業中に写し終わらない</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>家庭や事業所での工夫</th><td className={td}>写真に撮って、後から書き写すと取り組める</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>希望する方法</th><td className={td}>タブレットで板書を撮影したい</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>試す期間</th><td className={td}>まず1か月試して、面談で見直したい</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>放課後等デイサービスや児童発達支援を利用している場合は、事業所での工夫が参考になります。<Link href="/guide/kobetsu-shien-keikaku/" className="link">個別支援計画</Link>の内容を学校に見せる方法もあります。学校に出向いて支援を行う<Link href="/guide/hoikusho-houmon/" className="link">保育所等訪問支援</Link>を使える場合もあります。</p>

      <h2 className={h2}>高校入試で配慮を受けた生徒は4,936人</h2>
      <p className={p}>文部科学省の調査によると、2025年度（令和7年度）の公立高校入試で、障害のある生徒5,138人が配慮を申請し、4,936人が受けました。残りの202人について、都道府県が挙げた理由は当日の欠席と申請の取下げでした。2022年度に配慮を受けた生徒は3,752人で、3年間で約32%増えています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>主な配慮の内容</th><th className={th}>2022年度</th><th className={th}>2025年度</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>別室での受検</th><td className={td}>1,683</td><td className={td}>2,076</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>座席の指定</th><td className={td}>973</td><td className={td}>1,122</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>問題文などへのルビ</th><td className={td}>415</td><td className={td}>1,111</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>面接での話し方の配慮</th><td className={td}>370</td><td className={td}>360</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>補聴器・人工内耳の使用</th><td className={td}>225</td><td className={td}>324</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>拡大した問題冊子</th><td className={td}>171</td><td className={td}>262</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>ICT機器の使用</th><td className={td}>36</td><td className={td}>99</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>単位は件で、1人が複数の配慮を受けた場合はそれぞれに数えています。障害の種類別では、聴覚障害が977人、学習障害が687人、病弱・身体虚弱が464人でした。</p>
      <p className={p}>申請の時期は都道府県によって異なり、早いところでは10月です。医師の診断書は「必要に応じて提出」が26、「求めていない」が16、「必ず提出」が5の都道府県でした。ふだんの授業や定期試験で受けている配慮は、入試で必要な配慮を説明する材料になります。中学3年の早い時期に、担任へ相談してください。</p>

      <h2 className={h2}>学校と話がまとまらないとき</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>校内委員会での検討を求める</strong>：担任との話し合いで決まらない場合、校長のもとで組織として検討することが求められています</li>
        <li>・<strong>学校の設置者に相談する</strong>：公立の小中学校は市区町村の教育委員会、私立は学校法人です</li>
        <li>・<strong>内閣府の「つなぐ窓口」に相談する</strong>：障害者差別解消法に関する相談を、適切な窓口につなぎます。電話は0120-262-701（10時から17時、祝日と年末年始を除く）です</li>
      </ul>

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
        <li>・障害者差別解消法 第2条・第7条・第8条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/425AC0000000065" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月30日確認）</li>
        <li>・文部科学省「文部科学省所管事業分野における障害を理由とする差別の解消の推進に関する対応指針」（令和6年4月施行） <a href="https://www.mext.go.jp/content/20240117-mxt_tokubetu02-000033332_2.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・文部科学省「障害のある子供の教育支援の手引」第1編（令和3年6月） <a href="https://www.mext.go.jp/content/20210629-mxt_tokubetu01-000016487_01.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・文部科学省「令和7年度高等学校入学者選抜の改善等に関する状況調査（公立高等学校）」 <a href="https://www.mext.go.jp/content/20251226-mxt_koukou01-000026790_02.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・文部科学省「高等学校入学者選抜における受検上の配慮に関する参考資料」（令和4年12月） <a href="https://www.mext.go.jp/content/20221226-mxt_tokubetu02-000008478_01.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・内閣府「障害者差別に関する相談窓口『つなぐ窓口』」 <a href="https://www8.cao.go.jp/shougai/suishin/sabekai_tsunagu.html" target="_blank" rel="noopener noreferrer" className="link">www8.cao.go.jp</a>（2026年12月30日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/tsukyu/" className="link">→ 通級とは</Link>
        {" ／ "}
        <Link href="/guide/shugaku-soudan/" className="link">→ 就学相談とは</Link>
        {" ／ "}
        <Link href="/guide/kahai/" className="link">→ 加配とは</Link>
        {" ／ "}
        <Link href="/guide/koukou-tsukyu/" className="link">→ 高校の通級</Link>
      </p>
      <SourceNote />
    </main>
  );
}
