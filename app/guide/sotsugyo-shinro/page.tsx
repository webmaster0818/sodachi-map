import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import K from "@/data/koukou-stats.json";

// 特別支援学校高等部（本科）卒業者の状況（文部科学省・scripts/build-koukou-stats.py）
const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const G = K.sotsugyo;
const A = G.rows[0];
const work = (r: (typeof G.rows)[number]) => r.shushoku + r.rinji;

export const metadata: Metadata = {
  title: "特別支援学校の卒業後の進路｜就職・福祉サービス・進学の割合と在学中の準備",
  description:
    "特別支援学校高等部を2024年3月に卒業した20,641人の進路は、福祉施設などの利用が62.1%、就職が29.6%、進学が1.8%でした。障害の種類別の割合、就職先の仕事、就労選択支援など卒業後の福祉サービス、放課後等デイサービスが終わった後の備えを公的資料で整理しました。",
  alternates: { canonical: "/guide/sotsugyo-shinro/" },
};

const faqs = [
  {
    "q": "特別支援学校から大学に進学できますか？",
    "a": "進学している人がいます。2024年3月の高等部卒業者のうち、大学や短期大学などへの進学者は198人、専攻科への進学者は177人でした。受験の条件は進学先によって異なるため、早めに学校へご相談ください。"
  },
  {
    "q": "卒業後すぐに就労継続支援B型を利用できますか？",
    "a": "2025年10月から、B型の利用を希望する場合は、原則としてあらかじめ就労選択支援を利用する必要があります。在学中から利用できるため、学校と市区町村にご相談ください。"
  },
  {
    "q": "卒業後に放課後等デイサービスを続けられますか？",
    "a": "卒業して学校に在籍しなくなると、放課後等デイサービスの対象から外れます。18歳を過ぎても在学中の場合は、市区町村が必要と認めれば満20歳に達するまで続けられます。"
  },
  {
    "q": "就職が決まらなかった場合はどうなりますか？",
    "a": "就労移行支援や自立訓練などを利用しながら、就職を目指す方法があります。相談先は、学校の進路担当、市区町村の障害福祉の窓口、ハローワークなどです。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 特別支援学校の卒業後の進路
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">特別支援学校の卒業後の進路（割合と準備の進め方）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>特別支援学校高等部の卒業者は、約6割が福祉施設などを利用し、約3割が就職しています。</strong>{G.at}の卒業者{n(A.sotsu)}人のうち、社会福祉施設などの利用は{pct(A.fukushi, A.sotsu)}%、就職は{pct(work(A), A.sotsu)}%、大学や専攻科への進学は{pct(A.shingaku, A.sotsu)}%でした。割合は障害の種類によって大きく異なります。
      </p>

      <h2 className={h2}>障害の種類別に見た進路の割合</h2>
      <p className={p}>文部科学省の「特別支援教育資料（令和6年度）」に載っている人数から、当サイトで割合を計算しました。国立・公立・私立の合計です。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>障害の種類</th><th className={th}>卒業者</th><th className={th}>進学</th><th className={th}>職業訓練・専修学校など</th><th className={th}>就職</th><th className={th}>福祉施設など</th><th className={th}>その他</th></tr></thead>
          <tbody>
            {G.rows.map((r) => (<tr key={r.name} className={tr}><th className={`${td} text-left`}>{r.name}</th><td className={td}>{n(r.sotsu)}人</td><td className={td}>{pct(r.shingaku, r.sotsu)}%</td><td className={td}>{pct(r.kunren, r.sotsu)}%</td><td className={td}>{pct(work(r), r.sotsu)}%</td><td className={td}>{pct(r.fukushi, r.sotsu)}%</td><td className={td}>{pct(r.other, r.sotsu)}%</td></tr>))}
          </tbody>
        </table>
      </div>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>知的障害</strong>：就職が約3割、福祉施設などが約6割です。卒業者全体の約9割を占めるため、全体の割合に近くなります。</li>
        <li>・<strong>肢体不自由</strong>：福祉施設などの利用が約9割で、就職は約4%です。</li>
        <li>・<strong>聴覚障害・視覚障害</strong>：進学の割合が約4割と高く、高等部の専攻科に進む生徒も含まれています。</li>
      </ul>
      <p className={p}>就職には臨時労働者を含みます。「福祉施設など」は児童福祉施設、障害者支援施設など、医療機関の合計で、サービスごとの内訳は資料に載っていません。「その他」は進路が不詳の人などです。</p>

      <h2 className={h2}>就職した人の仕事</h2>
      <p className={p}>同じ資料には、就職者{n(G.jobsTotal)}人の職業別の人数も載っています。多い順に並べると、次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>職業</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
          <tbody>
            {Object.entries(G.jobs).filter(([k]) => k !== "その他").slice(0, 7).map(([k, v]) => (<tr key={k} className={tr}><th className={`${td} text-left`}>{k}</th><td className={td}>{n(v)}人</td><td className={td}>{pct(v, G.jobsTotal)}%</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>製造などの生産工程と、運搬・清掃・包装などで約半数を占めます。職業別の合計は、進路の表の就職者の人数とは一致しません。集計の対象が異なるとみられるため、割合の目安としてご覧ください。</p>

      <h2 className={h2}>卒業後に使える主な福祉サービス</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>サービス</th><th className={th}>内容</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>生活介護</th><td className={td}>常に介護を必要とする人が、日中に入浴・排せつ・食事の介護や、創作・生産活動の機会を受ける</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>自立訓練</th><td className={td}>身体機能や生活能力を高めるための訓練を、一定の期間受ける</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>就労移行支援</th><td className={td}>一般企業などへの就職に向けて、必要な知識や能力を高める訓練を、一定の期間受ける</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>就労継続支援A型</th><td className={td}>一般企業などでの就労が難しい人が、雇用契約を結んで働く</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>就労継続支援B型</th><td className={td}>雇用契約による就労が難しい人が、働く機会や生産活動の機会を受ける</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>共同生活援助（グループホーム）</th><td className={td}>共同生活を営む住まいで、主に夜間に相談や日常生活の援助を受ける</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>いずれも障害者総合支援法のサービスで、市区町村が交付する障害福祉サービス受給者証が必要です。放課後等デイサービスの通所受給者証とは別のものです。違いは<Link href="/guide/jukyushasho-shurui/" className="link">受給者証の種類</Link>で説明しています。</p>

      <h2 className={h2}>在学中に使える就労選択支援</h2>
      <p className={p}>2025年10月から、本人の希望や適性に合った働き方を選ぶための「就労選択支援」が始まりました。短期間の作業などを通じて得意なことや必要な配慮を整理し、関係者で話し合うサービスです。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>B型を希望する場合は原則として必要</strong>：卒業後に就労継続支援B型を利用する意向がある場合は、あらかじめ就労選択支援を利用する必要があります。近くに事業者がない場合などは、就労移行支援事業者などによる評価で認められることがあります。</li>
        <li>・<strong>高等部1年から利用できる</strong>：在学中に複数回利用することもできます。18歳未満の場合は、児童相談所長が適当と認めて市町村長に通知する手続きがあります。</li>
        <li>・<strong>期間は原則1か月</strong>：作業などを通じた状況の把握は2週間程度が想定され、5日間程度の短期間でも実施できます。</li>
        <li>・<strong>校内実習の場面も使える</strong>：学校の実習に事業者が出向いて作業の様子を確認する方法もあります。</li>
      </ul>
      <p className={p}>厚生労働省と文部科学省の通知は、夏休みに希望が集中する可能性に触れています。利用を考えている場合は、早めに学校と市区町村に相談してください。</p>

      <h2 className={h2}>放課後等デイサービスは卒業後どうなるか</h2>
      <p className={p}>放課後等デイサービスは、学校に通っている子どもが対象です。高等部を卒業して就職したり福祉サービスを使い始めたりすると、対象から外れます。在学中に18歳になった場合は、市区町村が必要と認めれば、満20歳に達するまで利用を続けられます。延長の条件は<Link href="/guide/koukousei/" className="link">放課後等デイサービスと高校生</Link>をご覧ください。</p>
      <p className={p}>卒業後に通う先は、終了時刻が放課後等デイサービスと異なることがあります。夕方の過ごし方や送迎の有無を、見学のときに確認しておくと安心です。夕方の預かりには、<Link href="/guide/nicchu-ichiji/" className="link">日中一時支援</Link>を使える市区町村もあります。</p>

      <h2 className={h2}>18歳で変わる手続きと費用</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>受給者証の切り替え</strong>：障害福祉サービスは、保護者ではなく本人に対する支給になります。長崎市は、誕生日の約2か月前に申請書などを郵送すると案内しています。</li>
        <li>・<strong>利用者負担の計算</strong>：18歳以上の障害者は、原則として本人と配偶者の所得で上限月額が決まります。保護者の所得は含まれません。施設に入所する20歳未満の人などは扱いが異なります。</li>
        <li>・<strong>計画の作成</strong>：18歳以降もサービスを続ける場合、長崎市ではサービス等利用計画の提出が必要です。</li>
      </ul>

      <h2 className={h2}>準備の進め方の目安</h2>
      <p className={p}>国の資料をもとに、当サイトで確認する順番を整理しました。時期は学校や地域によって異なります。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>時期</th><th className={th}>確認したいこと</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>高等部1年</th><td className={td}>学校の進路の説明会、実習の予定、地域にある事業所の種類。就労選択支援の利用も1年から可能</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>高等部2年</th><td className={td}>企業や事業所の見学と実習。本人に合う作業、通う方法、必要な配慮の整理</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>高等部3年</th><td className={td}>進路の決定、市区町村への申請、受給者証の切り替え。B型を希望する場合は就労選択支援の結果の確認</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>卒業の前後</th><td className={td}>放課後等デイサービスの終了日、新しい通所先の開始日、夕方や休日の過ごし方</td></tr>
          </tbody>
        </table>
      </div>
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
        <li>・文部科学省「特別支援教育資料（令和6年度）」第一部 データ編 5 就学・卒業後の状況（2024年3月卒業者） <a href="https://www.mext.go.jp/content/20260127-mxt_tokubetu02-000046924-2r.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・文部科学省・厚生労働省「特別支援学校等における就労選択支援の取扱いについて」（令和7年5月15日） <a href="https://www.mhlw.go.jp/content/12200000/001488515.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・厚生労働省「就労選択支援 実施マニュアル」 <a href="https://www.mhlw.go.jp/content/12200000/001480295.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・障害者総合支援法 第5条・第19条・第22条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/417AC0000000123" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・障害者総合支援法施行令 第17条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/418CO0000000010" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・障害者総合支援法施行規則 第6条の10（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/418M60000100019" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・児童福祉法 第6条の2の2・第21条の5の13（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・長崎市障害者自立支援協議会「長崎市の障害福祉サービス等の手続き（相談支援事業所向け）」（令和8年6月） <a href="https://www.city.nagasaki.lg.jp/uploaded/attachment/62946.pdf" target="_blank" rel="noopener noreferrer" className="link">city.nagasaki.lg.jp（PDF）</a>（2026年12月29日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/koukousei/" className="link">→ 放課後等デイサービスと高校生</Link>
        {" ／ "}
        <Link href="/guide/shien-gakkou-gakkyu/" className="link">→ 特別支援学校と特別支援学級の違い</Link>
        {" ／ "}
        <Link href="/guide/koukou-tsukyu/" className="link">→ 高校の通級</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-shurui/" className="link">→ 受給者証の種類</Link>
      </p>
      <SourceNote />
    </main>
  );
}
