import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";


export const metadata: Metadata = {
  title: "自立支援医療（育成医療）とは｜対象・自己負担の上限額と申請の流れ",
  description:
    "育成医療とは、身体に障害のある18歳未満の子どもの手術などの医療費を軽くする制度です。自己負担は原則1割で、所得に応じた上限月額があります。対象になる障害、医療費別の計算例、4市の違い、2027年3月末までの経過措置を公的資料で整理しました。",
  alternates: { canonical: "/guide/ikusei-iryo/" },
};

const faqs = [
  {
    "q": "身体障害者手帳がなくても申請できますか？",
    "a": "申請できます。法令では、手帳を持っていることは条件になっていません。治療をしないと将来障害が残ると認められ、確実な治療の効果が期待できることが条件です。手帳を持っている場合は、申請書に番号を記入します。"
  },
  {
    "q": "治療が始まった後でも申請できますか？",
    "a": "治療を始める前の申請が原則です。緊急の手術などで間に合わない場合の扱いは市区町村によって異なるため、できるだけ早く窓口に相談してください。"
  },
  {
    "q": "18歳になったらどうなりますか？",
    "a": "育成医療の対象は18歳未満です。18歳以上で身体障害者手帳を持つ人には、更生医療という別の自立支援医療があります。治療が続く場合は、誕生日の前に医療機関と市区町村の窓口に相談してください。"
  },
  {
    "q": "所得が高いと利用できませんか？",
    "a": "国の基準では、同じ医療保険に入っている家族の市町村民税の所得割が23万5千円以上の場合、原則として対象外です。高額治療継続者は、2027年3月31日までの経過措置で月2万円を上限に利用できます。川崎市のように、対象を広げている自治体もあります。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 自立支援医療（育成医療）
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">自立支援医療（育成医療）とは（対象と自己負担の上限額）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>育成医療とは、身体に障害のある18歳未満の子どもが、手術などの治療を受けるときの医療費を軽くする制度です。</strong>自己負担は原則1割で、市町村民税の所得割が23万5千円未満の世帯なら、上限は月2,500円から1万円です。治療を始める前に、市区町村へ申請します。課税世帯の上限の一部は、2027年3月31日までの経過措置です。
      </p>

      <h2 className={h2}>対象になる子どもと障害</h2>
      <p className={p}>対象は、次の3つの条件に当てはまる18歳未満の子どもです。身体障害者手帳を持っていることは、法令上の条件に含まれていません。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>身体の障害がある、または治療しないと将来障害が残ると認められる</strong></li>
        <li>・<strong>確実な治療の効果が期待できる</strong></li>
        <li>・<strong>指定自立支援医療機関で治療を受ける</strong>：都道府県などが指定した病院・診療所・薬局に限られます</li>
      </ul>
      <p className={p}>対象となる障害の種類は、法律の施行規則で次のように定められています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>障害の種類</th><th className={th}>補足</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>視覚障害</th><td className={td}>—</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>聴覚・平衡機能の障害</th><td className={td}>—</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>音声・言語・そしゃく機能の障害</th><td className={td}>—</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>肢体不自由</th><td className={td}>—</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>心臓・腎臓・呼吸器・ぼうこう・直腸・小腸・肝臓の機能の障害</th><td className={td}>手術により、将来、生活能力を維持できる状態のものに限る</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>先天性の内臓の機能の障害（上の行を除く）</th><td className={td}>同上</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>ヒト免疫不全ウイルスによる免疫の機能の障害</th><td className={td}>—</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>内臓の障害では、薬などの内科的な治療だけの場合は対象になりません。熊本市は例外として、腎臓の人工透析と小腸の中心静脈栄養法に伴う医療も対象になると案内しています。対象になるかどうかは、指定医療機関の医師の意見書をもとに市区町村が判断します。</p>
      <p className={p}>発達障害や知的障害の療育は、育成医療の対象ではありません。通院による精神科の治療には「精神通院医療」、通所の療育には<Link href="/guide/jukyushasho-shurui/" className="link">通所受給者証</Link>という別の制度があります。</p>

      <h2 className={h2}>自己負担の上限月額</h2>
      <p className={p}>自己負担は、医療費の1割と、下の表の上限月額のうち低いほうの額です。令和8年7月からの金額で、所得割は同じ医療保険に入っている家族（世帯）で判定します。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>世帯の所得の区分</th><th className={th}>上限月額</th><th className={th}>高額治療継続者の上限月額</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>生活保護</th><td className={td}>0円</td><td className={td}>0円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>市町村民税が非課税・収入が82万6,500円以下</th><td className={td}>2,500円</td><td className={td}>2,500円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>市町村民税が非課税・上の行以外</th><td className={td}>5,000円</td><td className={td}>5,000円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>所得割3万3千円未満</th><td className={td}>5,000円※</td><td className={td}>5,000円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>所得割3万3千円以上23万5千円未満</th><td className={td}>1万円※</td><td className={td}>1万円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>所得割23万5千円以上</th><td className={td}>原則として対象外</td><td className={td}>2万円※</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>※は2027年（令和9年）3月31日までの経過措置です。高額治療継続者とは、腎臓・小腸・免疫機能の障害などで治療を続ける人や、申請前の12か月に高額療養費の対象になった月が3回以上ある世帯の人を指します。</p>
      <div className="mt-4 rounded-lg border border-[var(--line-strong)] bg-white p-4 text-sm leading-relaxed">
        <strong>2027年4月以降の扱いにご注意ください。</strong>経過措置が延長されない場合、板橋区の資料によると、所得割23万5千円未満の世帯の上限5,000円・1万円はなくなり、医療保険の自己負担限度額が上限になります。所得割23万5千円以上の世帯は、高額治療継続者でも対象外になります。2026年12月30日の時点で、当サイトでは延長の有無を確認できていません。
      </div>

      <h2 className={h2}>医療費別の自己負担の計算例</h2>
      <p className={p}>上の表をもとに、1か月の医療費（保険適用分の総額）ごとの自己負担を当サイトで計算しました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>1か月の医療費</th><th className={th}>1割の額</th><th className={th}>所得割3万3千円未満</th><th className={th}>所得割3万3千円以上23万5千円未満</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>4万円</th><td className={td}>4,000円</td><td className={td}>4,000円</td><td className={td}>4,000円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>8万円</th><td className={td}>8,000円</td><td className={td}>5,000円</td><td className={td}>8,000円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>30万円</th><td className={td}>3万円</td><td className={td}>5,000円</td><td className={td}>1万円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>100万円</th><td className={td}>10万円</td><td className={td}>5,000円</td><td className={td}>1万円</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>入院中の食事代、差額ベッド代、保険がきかない治療費は別にかかります。</p>

      <h2 className={h2}>自治体によって異なる点</h2>
      <p className={p}>国の基準に上乗せして、独自に負担を軽くしている自治体があります。4つの市の公式資料を比べると、次のような違いがありました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>自治体</th><th className={th}>特徴</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>神戸市</th><td className={td}>市独自の軽減により、通院は1医療機関ごとに1日400円（月2日・800円まで）、入院は0円になる場合がある</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>川崎市</th><td className={td}>所得割23万5千円以上39万円未満の世帯も対象とし、上限月額は4万200円。39万円以上は高額治療継続者だけが対象</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>熊本市</th><td className={td}>治療用の補装具が必要な場合は、専用の申請書と意見書を追加で提出する</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>堺市</th><td className={td}>1〜6月の申請は前年度、7〜12月の申請は当年度の市民税で判定するため、転入した人は必要な証明書の年度が変わる</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>子どもの医療費助成を使える地域では、育成医療を使わなくても窓口の負担が小さい場合があります。2つの制度をどの順番で使うかは、市区町村の窓口で確認してください。</p>

      <h2 className={h2}>申請の流れと必要書類</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1. 医師に確認する</strong>：治療が育成医療の対象になるか、その病院が指定医療機関かを確認します</li>
        <li>・<strong>2. 書類を受け取る</strong>：市区町村の窓口やホームページで、申請書と意見書の様式を入手します</li>
        <li>・<strong>3. 意見書を書いてもらう</strong>：指定医療機関の医師に依頼します。神戸市は、文書料は自己負担になると案内しています</li>
        <li>・<strong>4. 市区町村に申請する</strong>：治療が始まる前の申請が原則です。緊急の場合は、早めに窓口へ相談してください</li>
        <li>・<strong>5. 受給者証を医療機関に見せる</strong>：交付された自立支援医療受給者証を、受診のたびに提示します</li>
      </ul>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>主な必要書類</th><th className={th}>補足</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>支給認定申請書</th><td className={td}>保護者が記入する</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>医師の意見書</th><td className={td}>指定医療機関の医師が作成する</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>健康保険の情報がわかるもの</th><td className={td}>資格確認書、資格情報のお知らせなど。国民健康保険では加入者全員分を求める市がある</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>マイナンバーと本人確認の書類</th><td className={td}>申請する保護者のもの</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>所得を確認する書類</th><td className={td}>転入した場合や、非課税世帯で手当・年金を受けている場合など</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>有効期間は1年以内で、治療に必要な期間に限って認められます。治療が延びる場合や医療機関を変える場合は、変更の申請が必要です。</p>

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
        <li>・障害者総合支援法施行令 第1条の2・第29条・第35条・附則第13条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/418CO0000000010" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月30日確認）</li>
        <li>・障害者総合支援法施行規則 第6条の17・第35条・第43条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/418M60000100019" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月30日確認）</li>
        <li>・障害者総合支援法 第52条〜第59条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/417AC0000000123" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月30日確認）</li>
        <li>・板橋区「育成医療費支給認定申請書の所得区分等に関するチェックシート」（令和8年7月現在） <a href="https://www.city.itabashi.tokyo.jp/_res/projects/default_project/_page_/001/004/626/0701_syotokukubunnsheet.pdf" target="_blank" rel="noopener noreferrer" className="link">city.itabashi.tokyo.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・川崎市「自己負担上限月額表」（令和8年7月） <a href="https://www.city.kawasaki.jp/450/cmsfiles/contents/0000030/30521/20260701_jikohutannjyougenngetugakuhyou.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kawasaki.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・神戸市「自立支援医療（育成医療）の支給」 <a href="https://www.city.kobe.lg.jp/a95295/kenko/handicap/iryoutokyufu/iryou/s002.html" target="_blank" rel="noopener noreferrer" className="link">city.kobe.lg.jp</a>（2026年12月30日確認）</li>
        <li>・熊本市「自立支援医療費（育成医療）について」 <a href="https://www.city.kumamoto.jp/hpkiji/pub/detail.aspx?c_id=5&amp;id=44" target="_blank" rel="noopener noreferrer" className="link">city.kumamoto.jp</a>（2026年12月30日確認）</li>
        <li>・堺市「自立支援医療費（育成医療）支給認定申請」 <a href="https://www.city.sakai.lg.jp/benri/download/download_shimin/mokuteki/kosodate/syusan/jiritsushien.html" target="_blank" rel="noopener noreferrer" className="link">city.sakai.lg.jp</a>（2026年12月30日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/jukyushasho-shurui/" className="link">→ 受給者証の種類</Link>
        {" ／ "}
        <Link href="/guide/teate/" className="link">→ 障害児の手当</Link>
        {" ／ "}
        <Link href="/guide/iryoteki-care/" className="link">→ 医療的ケア児とは</Link>
        {" ／ "}
        <Link href="/guide/tanki-nyusho/" className="link">→ 障害児の短期入所</Link>
      </p>
      <SourceNote />
    </main>
  );
}
