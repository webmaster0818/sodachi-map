import type { Metadata } from "next";
import Link from "next/link";
import { INDEX } from "@/lib/data";
import SourceNote from "@/components/SourceNote";

export const metadata: Metadata = {
  title: "はじめての方へ｜受給者証の取り方と料金の上限、見学で確認すること",
  description:
    "放課後等デイサービス・児童発達支援をはじめて利用する方向けに、受給者証の申請の流れ、利用者負担の上限月額（0円／4,600円／37,200円）、就学前の無償化の対象期間、見学で確認したいことを整理しました。出典つき。",
  alternates: { canonical: "/guide/" },
};

const steps = [
  { t: "① 市区町村の窓口に相談する", d: "障害福祉課・子ども家庭課など、自治体によって窓口名が違います。「障害児通所支援を使いたい」と伝えれば案内されます。診断がなくても相談できる自治体があります。" },
  { t: "② 利用計画案をつくる", d: "相談支援事業所に依頼して「障害児支援利用計画案」を作ってもらうか、保護者自身が作る（セルフプラン）かを選びます。どちらでも申請できます。" },
  { t: "③ 申請・調査", d: "申請書と計画案を提出し、子どもの状況について聞き取りがあります。医師の意見書などを求められる場合があります。" },
  { t: "④ 受給者証が交付される", d: "支給量（月に何日使えるか）と、利用者負担の上限月額が記載されます。交付までの期間は自治体によって差があります。" },
  { t: "⑤ 事業所と契約して利用開始", d: "受給者証を事業所に提示して契約します。見学・体験は受給者証の交付前でも受け付けている事業所が多くあります。" },
];

const faqs = [
  {
    q: "受給者証がなくても見学できますか？",
    a: "多くの事業所が、受給者証の交付前でも見学・体験を受け付けています。申請と並行して見学を進めると、交付後すぐに契約できます。ただし対応は事業所によって違うため、電話で確認してください。",
  },
  {
    q: "放課後等デイサービスも無償化の対象ですか？",
    a: "いいえ。無償化（就学前障害児の発達支援の無償化）の対象は児童発達支援・医療型児童発達支援・居宅訪問型児童発達支援・保育所等訪問支援・福祉型／医療型障害児入所施設で、放課後等デイサービスは含まれていません。放課後等デイサービスは所得に応じた上限月額が適用されます。",
  },
  {
    q: "複数の事業所を併用できますか？",
    a: "受給者証に記載された支給量（月の利用日数）の範囲内であれば、複数の事業所を組み合わせて使えます。曜日によって別の事業所に通う形が取れるため、「平日は近い事業所、土曜は遠いが開いている事業所」という組み方もできます。上限月額は世帯ごとに管理され、複数事業所を使っても上限を超えて払うことはありません。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <p className="text-xs text-[var(--ink-soft)]"><Link href="/" className="link">ホーム</Link> ／ はじめての方へ</p>
      <div className="mt-3 flex items-center gap-4">
        <span className="sm-icon sm-icon-lg"><img src="/img/ic-guide.webp" alt="" width={112} height={112} /></span>
        <h1 className="text-2xl font-bold sm:text-3xl">はじめての方へ</h1>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
        放課後等デイサービス・児童発達支援は、どちらも<strong>受給者証（通所受給者証）</strong>があれば使えます。
        ここでは申請の流れ、かかるお金、見学で確認したいことを、公的な情報に基づいて整理しました。
      </p>

      <h2 className="mt-10 text-xl font-bold">受給者証をとるまでの流れ</h2>
      <ol className="mt-4 space-y-3">
        {steps.map((s) => (
          <li key={s.t} className="rounded-xl border border-[var(--line-strong)] bg-white p-4">
            <p className="font-bold">{s.t}</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-soft)]">{s.d}</p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-[var(--ink-soft)]">
        ※ 窓口の名称・必要書類・交付までの期間は自治体ごとに違います。お住まいの市区町村の公式サイトで必ずご確認ください。
      </p>

      <h2 id="cost" className="mt-10 text-xl font-bold">かかるお金（上限月額）</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        利用料は原則1割負担ですが、<strong>世帯の所得に応じて月額の上限</strong>が決まっています。
        上限に達したあとは、同じ月に何回使っても追加の利用料はかかりません。
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="bg-[var(--accent-soft)] text-left">
              <th className="border-b border-[var(--line)] px-3 py-2">区分</th>
              <th className="border-b border-[var(--line)] px-3 py-2">世帯の状況</th>
              <th className="border-b border-[var(--line)] px-3 py-2">上限月額</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">生活保護</th><td className="px-3 py-2">生活保護受給世帯</td><td className="px-3 py-2 font-bold">0円</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">低所得</th><td className="px-3 py-2">市区町村民税非課税世帯</td><td className="px-3 py-2 font-bold">0円</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">一般1</th><td className="px-3 py-2">市区町村民税課税世帯（所得割28万円未満）</td><td className="px-3 py-2 font-bold">4,600円</td></tr>
            <tr className="border-b border-[var(--line)]"><th className="px-3 py-2 text-left">一般2</th><td className="px-3 py-2">上記以外</td><td className="px-3 py-2 font-bold">37,200円</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--ink-soft)]">
        出典：
        <a href="https://www.fukushi.metro.tokyo.lg.jp/shougai/shogai/futan" target="_blank" rel="noopener noreferrer" className="link">東京都福祉局「障害福祉サービス及び障害児支援の利用者負担」</a>
        （障害児通所支援の区分）。
        <strong>おやつ代・教材費・行事費などの実費</strong>は上限月額とは別に事業所ごとにかかります。金額は事業所によって違うため、見学時に必ず確認してください。
      </p>

      <h2 className="mt-10 text-xl font-bold">就学前の無償化</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        <strong>児童発達支援</strong>などは、<strong>満3歳になって初めての4月1日から3年間</strong>、利用者負担が無償になります（2019年10月1日開始）。
        対象は児童発達支援・医療型児童発達支援・居宅訪問型児童発達支援・保育所等訪問支援・福祉型／医療型障害児入所施設で、
        <strong>放課後等デイサービスは対象外</strong>です。幼稚園・保育所等と併用する場合も、両方が無償化の対象になります。
        食費などの実費は引き続き負担が必要です。
      </p>
      <p className="mt-2 text-xs text-[var(--ink-soft)]">
        出典：
        <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/fbea17f8-33d0-4a70-8ea6-84f3402bad73/f9e036e2/20230929_policies_kokoseido_mushouka-new_01.pdf" target="_blank" rel="noopener noreferrer" className="link">こども家庭庁「幼児教育・保育の無償化」</a>
      </p>

      <h2 className="mt-10 text-xl font-bold">見学で確認したいこと</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        公表データで分かるのは「開いている時間」「定員」までです。ここから先は見学でしか分かりません。
      </p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>何時まで預かってもらえるか</strong>（公表時間と実際の受け入れが違うことがあります）</li>
        <li>・<strong>送迎の範囲</strong>（自宅・学校まで来てもらえるか、どのエリアまでか）</li>
        <li>・<strong>その曜日に空きがあるか</strong>（曜日ごとに埋まり方が違います）</li>
        <li>・<strong>実費としていくらかかるか</strong>（おやつ代・教材費・行事費）</li>
        <li>・<strong>その日の過ごし方</strong>（個別支援が中心か、集団活動が中心か）</li>
        <li>・<strong>職員の人数と顔ぶれ</strong>（定員に対して何人で見ているか）</li>
      </ul>
      <p className="mt-4 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>当サイトでは、事業所の良し悪しの評価や口コミは掲載していません。</strong>
        公表データにない情報を当サイトが作ることはせず、実際に見て判断していただくための「候補の絞り込み」までを担当しています。
      </p>

      <h2 className="mt-10 text-xl font-bold">よくある質問</h2>
      <div className="mt-3 space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="rounded-lg border border-[var(--line-strong)] bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{f.q}</summary>
            <p className="px-4 pb-4 text-sm leading-relaxed text-[var(--ink-soft)]">{f.a}</p>
          </details>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">制度の解説</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<Link href="/guide/soudan-shien/" className="link">障害児相談支援とは（利用計画の作成と都道府県別の事業所数）</Link></li>
        <li>・<Link href="/guide/hoikusho-houmon/" className="link">保育所等訪問支援とは（対象・訪問の頻度・費用）</Link></li>
        <li>・<Link href="/guide/futoko/" className="link">放課後等デイサービスと不登校（個別サポート加算（Ⅲ））</Link></li>
        <li>・<Link href="/guide/ryouiku-shurui/" className="link">療育の種類（障害児通所支援の4つのサービスと支援の5領域）</Link></li>
        <li>・<Link href="/guide/natsuyasumi/" className="link">放課後等デイサービスの夏休み（学校休業日の利用時間とお盆休み）</Link></li>
        <li>・<Link href="/guide/koukousei/" className="link">放課後等デイサービスと高校生（対象年齢と20歳までの延長）</Link></li>
        <li>・<Link href="/guide/self-plan/" className="link">セルフプランとは（保護者が作る障害児支援利用計画案と3市の様式）</Link></li>
        <li>・<Link href="/guide/gray-zone/" className="link">グレーゾーンと療育（診断名・手帳なしの申請と確認書類）</Link></li>
        <li>・<Link href="/guide/sougei/" className="link">放課後等デイサービスの送迎（費用の目安・範囲の確かめ方・安全装置）</Link></li>
        <li>・<Link href="/guide/center/" className="link">児童発達支援センターとは（事業所との違い・4つの役割・基準）</Link></li>
        <li>・<Link href="/guide/shien-program/" className="link">支援プログラムとは（12の記載項目と見学前の読み方）</Link></li>
        <li>・<Link href="/guide/itsukara/" className="link">療育はいつから・何歳まで（年齢別の利用者数と相談先）</Link></li>
        <li>・<Link href="/guide/teiin/" className="link">放課後等デイサービスの定員（基準と全国の分布）</Link></li>
        <li>・<Link href="/guide/kobetsu-shien-keikaku/" className="link">個別支援計画とは（作成の流れと見直しの頻度）</Link></li>
        <li>・<Link href="/guide/jukyushasho-koushin/" className="link">受給者証の更新（有効期間・時期・必要な書類）</Link></li>
        <li>・<Link href="/guide/teate/" className="link">障害児の手当（特別児童扶養手当・障害児福祉手当の金額と所得制限）</Link></li>
        <li>・<Link href="/guide/nissuu/" className="link">受給者証の日数（原則の上限と4市町の支給基準）</Link></li>
        <li>・<Link href="/guide/jougen-kanri/" className="link">利用者負担上限額管理とは（対象・計算例・手続き）</Link></li>
        <li>・<Link href="/guide/tsukyu/" className="link">通級とは（対象・時間・通い方と都道府県別の割合）</Link></li>
        <li>・<Link href="/guide/shugaku-soudan/" className="link">就学相談とは（申込みから就学通知までの流れと4市の日程）</Link></li>
        <li>・<Link href="/guide/shien-gakkou-gakkyu/" className="link">特別支援学校と特別支援学級の違い（対象・人数・決め方）</Link></li>
        <li>・<Link href="/guide/ryoiku-techo/" className="link">療育手帳の申請（必要書類・判定の流れ・受給者証との違い）</Link></li>
        <li>・<Link href="/guide/iryoteki-care/" className="link">医療的ケア児とは（人数・2027年4月の法改正・支援センター一覧）</Link></li>
        <li>・<Link href="/guide/jushin/" className="link">重心型の放課後等デイサービスとは（職員の基準と都道府県別の事業所数）</Link></li>
        <li>・<Link href="/guide/nicchu-ichiji/" className="link">日中一時支援とは（放課後等デイサービスとの違いと5市の料金）</Link></li>
        <li>・<Link href="/guide/gakudo/" className="link">放課後等デイサービスと学童の違い（対象・料金・終了時刻の比較）</Link></li>
        <li>・<Link href="/guide/kahai/" className="link">加配とは（保育園・学校・学童での意味と申請の流れ）</Link></li>
        <li>・<Link href="/guide/ryoiku-center/" className="link">療育センターとは（対象・費用・相談の流れを4つの自治体で比較）</Link></li>
        <li>・<Link href="/guide/jukyushasho-saihakko/" className="link">受給者証の再発行（なくしたとき・破れたときの手続き）</Link></li>
        <li>・<Link href="/guide/techo-demerit/" className="link">療育手帳のデメリット（再判定・転居・就職と返還の方法）</Link></li>
        <li>・<Link href="/guide/jukyushasho-shurui/" className="link">受給者証の種類（通所・障害福祉サービス・医療の違いと色）</Link></li>
        <li>・<Link href="/guide/koukou-tsukyu/" className="link">高校の通級とは（対象・単位と都道府県別の学校の割合）</Link></li>
        <li>・<Link href="/guide/sotsugyo-shinro/" className="link">特別支援学校の卒業後の進路（就職・福祉サービス・進学の割合）</Link></li>
        <li>・<Link href="/guide/ikusei-iryo/" className="link">自立支援医療（育成医療）とは（対象・自己負担の上限額・申請の流れ）</Link></li>
        <li>・<Link href="/guide/tanki-nyusho/" className="link">障害児の短期入所とは（日数・費用と都道府県別の事業所数）</Link></li>
        <li>・<Link href="/guide/gouriteki-hairyo/" className="link">学校の合理的配慮とは（具体例・申し出の流れ・高校入試の件数）</Link></li>
        <li>・<Link href="/guide/hoikuen-heiyo/" className="link">児童発達支援と保育園の併用（通い方の3パターン・費用・園との連携）</Link></li>
        <li>・<Link href="/guide/nyusho-shisetsu/" className="link">障害児入所施設とは（福祉型と医療型の違い・費用・都道府県別の施設数）</Link></li>
        <li>・<Link href="/guide/kougaku-tsusho/" className="link">高額障害児通所給付費とは（対象になる世帯・計算例・申請期限）</Link></li>
        <li>・<Link href="/guide/jikohyouka/" className="link">放課後等デイサービスの自己評価とは（保護者評価の項目と公表結果の見方）</Link></li>
        <li>・<Link href="/guide/kujou/" className="link">放課後等デイサービスの苦情の相談先（4つの窓口と受付件数）</Link></li>
        <li>・<Link href="/guide/heisa/" className="link">放課後等デイサービスが閉鎖するとき（事業所の義務と保護者の手続き）</Link></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/area/" className="link">→ エリアから事業所を探す</Link>
        {" ／ "}
        <Link href="/service/jidou-hattatsu/" className="link">→ 児童発達支援とは</Link>
        {" ／ "}
        <Link href="/service/houkago-day/" className="link">→ 放課後等デイサービスとは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
