import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX } from "@/lib/data";
import S from "@/data/tanki-stats.json";

// 短期入所の事業所数（WAM NET・scripts/build-tanki-stats.py）と放課後等デイサービスの比較
const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => Math.round((a / b) * 100);
const cnt = Object.fromEntries(S.prefs.map((x) => [x.pref, x.n]));
const rows = INDEX.prefs.map((x) => ({ pref: x.pref, slug: x.slug, n: cnt[x.pref], houday: x.houday, ratio: x.houday / cnt[x.pref] }));
const sorted = [...rows].sort((a, b) => b.ratio - a.ratio);
const top = sorted[0];
const low = sorted[sorted.length - 1];

export const metadata: Metadata = {
  title: "障害児の短期入所（ショートステイ）とは｜日数・費用と都道府県別の事業所数",
  description:
    "障害児の短期入所は、保護者の病気や休息のときに、子どもが施設に短期間泊まって介護を受けるサービスです。福祉型と医療型の違い、月7日が目安の利用日数、上限月額、申請の流れ、都道府県別の事業所数を、公表データと公的資料で整理しました。",
  alternates: { canonical: "/guide/tanki-nyusho/" },
};

const faqs = [
  {
    "q": "放課後等デイサービスの受給者証で利用できますか？",
    "a": "利用できません。放課後等デイサービスは児童福祉法、短期入所は障害者総合支援法のサービスです。短期入所を使うには、市区町村に申請して障害福祉サービス受給者証の交付を受ける必要があります。"
  },
  {
    "q": "保護者の休息や旅行のためでも利用できますか？",
    "a": "認められることがあります。たとえば神戸市の基準では、介護疲れによる休息やリフレッシュも利用の理由に含まれ、月7日程度が目安です。理由の扱いは市区町村によって異なるため、窓口で確認してください。"
  },
  {
    "q": "何歳から利用できますか？",
    "a": "乳幼児も対象になります。たとえば神戸市の基準は、0歳から2歳の医療的ケア児の判定方法も定めています。ただし、受け入れる年齢は事業所によって異なります。乳幼児の場合は、対応できる事業所があるかを市区町村や相談支援事業所に確認してください。"
  },
  {
    "q": "医療的ケアが必要でも利用できますか？",
    "a": "看護職員を置く福祉型強化の事業所や、病院などの医療型の事業所があります。医療的ケアの内容によって受け入れられる事業所が異なるため、申請のときに必要なケアを伝えて相談してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 障害児の短期入所
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">障害児の短期入所（ショートステイ）とは（日数・費用・事業所数）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>短期入所（ショートステイ）は、保護者の病気や休息などのときに、子どもが施設に短期間泊まり、入浴や食事などの介護を受けるサービスです。</strong>利用日数の目安は月7日とする市が多く、市町村民税の所得割が28万円未満の世帯なら、利用者負担の上限は月4,600円です。利用には、市区町村が交付する障害福祉サービス受給者証が必要です。
      </p>

      <h2 className={h2}>福祉型と医療型の違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>種類</th><th className={th}>実施する場所</th><th className={th}>対象になる子ども</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>福祉型</th><td className={td}>障害者支援施設、児童福祉施設など</td><td className={td}>国が定める障害児の区分で、区分1以上に当たる子ども</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>福祉型強化</th><td className={td}>福祉型のうち、看護職員を常勤で1人以上置く事業所</td><td className={td}>医療的ケアが必要な子ども</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>医療型</th><td className={td}>病院、診療所、介護老人保健施設、介護医療院</td><td className={td}>重症心身障害児など</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>2026年4月に利用の実績があった事業所は全国で6,968か所で、このうち福祉型強化は520か所、医療型は398か所です。医療的ケアが必要な場合は、受け入れられる事業所が限られます。都道府県の<Link href="/guide/iryoteki-care/" className="link">医療的ケア児支援センター</Link>にも相談できます。</p>

      <h2 className={h2}>利用する子どもは5年で約2倍</h2>
      <p className={p}>国民健康保険団体連合会の実績をまとめた厚生労働省の資料によると、短期入所を利用する障害児は増え続けています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>時期（各年12月）</th><th className={th}>障害児の利用者数</th><th className={th}>利用者全体に占める割合</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>2020年</th><td className={td}>6,590人</td><td className={td}>14.6%</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>2021年</th><td className={td}>7,508人</td><td className={td}>15.2%</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>2022年</th><td className={td}>7,512人</td><td className={td}>16.2%</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>2023年</th><td className={td}>9,620人</td><td className={td}>16.7%</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>2024年</th><td className={td}>11,312人</td><td className={td}>18.1%</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>2025年</th><td className={td}>13,120人</td><td className={td}>19.7%</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>2025年12月の障害児の利用者のうち、医療型を利用した子どもは2,422人でした。利用者全体の約8割は18歳以上の障害者で、子どもだけを受け入れる事業所とは限りません。</p>

      <h2 className={h2}>都道府県別の事業所数</h2>
      <p className={p}>公表データ（{S.surveyedAt}時点）に載っている短期入所の事業所を、当サイトで都道府県別に数えました。全国で{n(S.total)}か所あります。右の列は、短期入所1か所に対する放課後等デイサービスの数です。数字が大きいほど、放課後等デイサービスに比べて短期入所が少ない地域です。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>都道府県</th><th className={th}>短期入所</th><th className={th}>放課後等デイサービス</th><th className={th}>短期入所1か所あたり</th></tr></thead>
          <tbody>
            {rows.map((r) => (<tr key={r.pref} className={tr}><th className={`${td} min-w-[5.5rem] text-left`}><Link href={`/area/${r.slug}/`} className="link">{r.pref}</Link></th><td className={td}>{n(r.n)}</td><td className={td}>{n(r.houday)}</td><td className={td}>{r.ratio.toFixed(1)}</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>短期入所1か所あたりの放課後等デイサービスが最も多いのは{top.pref}（{top.ratio.toFixed(1)}か所）、最も少ないのは{low.pref}（{low.ratio.toFixed(1)}か所）でした。定員の記載がある{n(S.capKnown)}か所のうち、定員1〜2人の事業所は{pct(S.cap1to2, S.capKnown)}%、3〜5人は{pct(S.cap3to5, S.capKnown)}%です。小規模な事業所が多く、希望する日に空きがないことも考えられます。</p>
      <p className={p}>公表データには、障害児を受け入れているかどうかの項目がありません。事業所の数には、大人だけを受け入れる事業所が含まれている可能性があります。また、届け出があっても利用の実績がない事業所も含むため、上の6,968か所より多くなっています。</p>

      <h2 className={h2}>利用できる日数の目安</h2>
      <p className={p}>1か月に利用できる日数（支給量）は、市区町村が決めます。公式資料で確認できた5つの市では、いずれも月7日が基本の目安でした。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>自治体</th><th className={th}>日数の目安</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>仙台市</th><td className={td}>原則として月7日間</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>長崎市</th><td className={td}>月7日（障害児も同じ）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>神戸市</th><td className={td}>介護疲れやリフレッシュは月7日程度、保護者や家族の出産は1か月14日程度。連続利用は30日まで、年間180日が目安</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>羽曳野市</th><td className={td}>標準は7日。最大30日（年間180日）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>熊本市</th><td className={td}>日中一時支援を使わない場合は月7日、併用する場合は月3日（2024年11月の資料。2027年度に合わせて変更を予定）</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>保護者の入院など、やむを得ない事情があるときは、目安を超えて認められることがあります。必要な日数と理由を、申請のときに具体的に伝えてください。</p>

      <h2 className={h2}>費用</h2>
      <p className={p}>利用者負担は原則1割で、世帯の所得に応じた上限月額があります。障害児の短期入所の上限は次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>世帯の所得の区分</th><th className={th}>上限月額</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>生活保護・市町村民税が非課税</th><td className={td}>0円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>市町村民税の所得割28万円未満</th><td className={td}>4,600円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>上記以外</th><td className={td}>3万7,200円</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>食費、光熱水費、日用品費などは、上限とは別に実費でかかります。放課後等デイサービスとは制度が別のため、上限月額もそれぞれに設定されます。詳しくは<Link href="/guide/jougen-kanri/" className="link">利用者負担上限額管理</Link>をご覧ください。</p>

      <h2 className={h2}>申請から利用までの流れ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1. 市区町村に相談・申請する</strong>：障害福祉の窓口で申請します。放課後等デイサービスの通所受給者証だけでは利用できません</li>
        <li>・<strong>2. 調査を受ける</strong>：大人のような障害支援区分の認定はなく、介助の程度や行動の頻度に関する調査で、区分1から区分3のどれに当たるかを判定します。放課後等デイサービスの申請で受けた調査の結果を使える場合があります</li>
        <li>・<strong>3. 受給者証を受け取る</strong>：障害福祉サービス受給者証に、1か月に利用できる日数が記載されます</li>
        <li>・<strong>4. 事業所を見学して契約する</strong>：子どもの受け入れの有無、空き、持ち物、送迎を確認します</li>
        <li>・<strong>5. 予約して利用する</strong>：初めは短い日数から試せるかどうかも、事業所に相談してください</li>
      </ul>
      <p className={p}>急な入院などに備えて、使う予定がなくても先に申請できる市があります。神戸市は「介護者の病気などに備えた予備的な申請」の目安を月2日としています。緊急のときに初めて申請すると時間がかかるため、早めの相談が安心です。</p>

      <h2 className={h2}>日中一時支援との違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>比べる点</th><th className={th}>短期入所</th><th className={th}>日中一時支援</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>主な使い方</th><td className={td}>施設に泊まる（医療型などには日中だけの利用もある）</td><td className={td}>日中に預かる（泊まらない）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>制度</th><td className={td}>全国共通の障害福祉サービス</td><td className={td}>市区町村の事業で、内容や料金が地域で異なる</td></tr>
            <tr className={tr}><th className={`${td} min-w-[5.5rem] text-left`}>必要な手続き</th><td className={td}>障害福祉サービス受給者証</td><td className={td}>市区町村ごとの利用決定</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>夕方や休日の数時間だけ預けたい場合は、<Link href="/guide/nicchu-ichiji/" className="link">日中一時支援</Link>のほうが合うことがあります。</p>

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
        <li>・厚生労働省・こども家庭庁「短期入所に係る報酬・基準について②」（障害福祉報酬改定検討チーム 第72回 資料3・令和8年12月4日） <a href="https://www.mhlw.go.jp/content/12401000/001776304.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・障害者総合支援法 第5条第8項（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/417AC0000000123" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月30日確認）</li>
        <li>・障害者総合支援法施行令 第17条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/418CO0000000010" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月30日確認）</li>
        <li>・WAM NET 障害福祉サービス等情報公表システム オープンデータ（短期入所・2026年9月末時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月30日確認）</li>
        <li>・仙台市「障害者（児）短期入所（ショートステイ）」 <a href="https://www.city.sendai.jp/chiikisekatsushien/kurashi/kenkotofukushi/shogai/zaitaku/service/tankinyusho.html" target="_blank" rel="noopener noreferrer" className="link">city.sendai.jp</a>（2026年12月30日確認）</li>
        <li>・神戸市「短期入所（ショートステイ）」 <a href="https://www.city.kobe.lg.jp/a95295/service_introduction/tankinyusho.html" target="_blank" rel="noopener noreferrer" className="link">city.kobe.lg.jp</a>（2026年12月30日確認）</li>
        <li>・神戸市 支給決定の基準（療養介護・短期入所など・令和6年10月） <a href="https://www.city.kobe.lg.jp/documents/5127/202410_04_nyusho.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kobe.lg.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・長崎市障害者自立支援協議会「長崎市の障害福祉サービス等の手続き」（令和8年6月） <a href="https://www.city.nagasaki.lg.jp/uploaded/attachment/62946.pdf" target="_blank" rel="noopener noreferrer" className="link">city.nagasaki.lg.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・羽曳野市「支給決定基準」（令和7年3月） <a href="https://www.city.habikino.lg.jp/material/files/group/26/20250331kijyun.pdf" target="_blank" rel="noopener noreferrer" className="link">city.habikino.lg.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・熊本市「児童の日中一時支援支給決定量について」（令和6年11月） <a href="https://www.city.kumamoto.jp/kiji0038567/3_8567_up_u58ojs4c.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kumamoto.jp（PDF）</a>（2026年12月30日確認）</li>
        <li>・高知市「短期入所に係る障害児支援区分の適用方法について」 <a href="https://www.city.kochi.kochi.jp/uploaded/attachment/144068.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kochi.kochi.jp（PDF）</a>（2026年12月30日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/nicchu-ichiji/" className="link">→ 日中一時支援とは</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-shurui/" className="link">→ 受給者証の種類</Link>
        {" ／ "}
        <Link href="/guide/iryoteki-care/" className="link">→ 医療的ケア児とは</Link>
        {" ／ "}
        <Link href="/guide/ikusei-iryo/" className="link">→ 自立支援医療（育成医療）</Link>
        {" ／ "}
        <Link href="/guide/nyusho-shisetsu/" className="link">→ 障害児入所施設とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
