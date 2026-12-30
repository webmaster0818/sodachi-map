import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";

const yen = (v: number) => `${v.toLocaleString()}円`;
// 上限月額4,600円の世帯（障害児の特例・補装具費なし）で、通所と障害福祉サービスを併用したときの払い戻し額
const BASE = 4600;
const cases = [[4600, 4600], [3000, 4600], [4600, 2000], [2000, 2000]].map(([t, s]) => {
  const back = Math.max(0, t + s - BASE);
  const tsusho = Math.round((back * t) / (t + s));
  return { t, s, sum: t + s, back, tsusho, fukushi: back - tsusho };
});

export const metadata: Metadata = {
  title: "高額障害児通所給付費とは｜対象になる世帯・計算例・申請期限",
  description:
    "高額障害児通所給付費は、放課後等デイサービスなどの利用者負担が世帯の基準額を超えたときに、超えた分が払い戻される制度です。対象になる組み合わせとならない例、基準額37,200円と障害児の特例、計算例、申請の書類と期限を整理しました。",
  alternates: { canonical: "/guide/kougaku-tsusho/" },
};

const faqs = [
  {
    "q": "きょうだい2人が放課後等デイサービスだけを利用しています。対象になりますか？",
    "a": "同じ保護者が2人分の支給決定を受けている場合、上限月額は世帯で1つです。毎月の支払いを上限までに収める「利用者負担上限額管理」で調整するため、通常は高額障害児通所給付費の対象になりません。上限を超えて支払った月がある場合は、市区町村に相談してください。"
  },
  {
    "q": "おやつ代や教材費も合算できますか？",
    "a": "合算できません。対象は、法律で定められたサービスの利用者負担（原則1割の部分）だけです。おやつ代、食費、教材費などの実費は含まれません。"
  },
  {
    "q": "自動的に払い戻されますか？",
    "a": "国の制度は、保護者の申請を受けて支給する仕組みです。川越市のように、払い戻しがある人に毎年7月ごろ通知する市もありますが、通知の有無は市区町村によって異なります。"
  },
  {
    "q": "領収書をなくした場合はどうすればよいですか？",
    "a": "川越市は、事業所に領収証明書を発行してもらうよう案内しています。尼崎市は、領収書を添付できない場合の申請明細書を用意しています。国の要領では、市区町村が記録で確認できるときは書類を省略できるとされているため、窓口で相談してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 高額障害児通所給付費
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">高額障害児通所給付費とは（対象・計算例・申請）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>高額障害児通所給付費は、同じ月に世帯が支払った利用者負担の合計が基準額を超えたとき、超えた分のうち障害児通所支援に当たる額が払い戻される制度です。</strong>放課後等デイサービスと短期入所のように、法律の異なるサービスを組み合わせて使う世帯が主な対象です。払い戻しを受けるには、市区町村への申請が必要です。
      </p>

      <h2 className={h2}>対象になる組み合わせ・ならない例</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>利用の状況</th><th className={th}>対象になるか</th><th className={th}>理由</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>1人の子どもが放課後等デイサービスと短期入所・居宅介護などを利用</th><td className={td}>対象になる可能性がある</td><td className={td}>児童福祉法と障害者総合支援法で上限が別々のため、合計が基準額を超えることがある</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>きょうだいの一方が放課後等デイサービス、もう一方が短期入所などを利用</th><td className={td}>対象になる可能性がある</td><td className={td}>同じ世帯の負担額として合算できる</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>子どもが放課後等デイサービス、同じ月に車いすなどの補装具を購入</th><td className={td}>対象になる可能性がある</td><td className={td}>補装具費の利用者負担も合算できる</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>きょうだい2人が放課後等デイサービスや児童発達支援だけを利用</th><td className={td}>通常は対象にならない</td><td className={td}>保護者が同じなら上限月額は1つで、上限額管理で調整する</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>生活保護・市町村民税が非課税の世帯</th><td className={td}>通所の負担は生じない</td><td className={td}>上限月額が0円のため</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>就学前の無償化の対象期間にある子ども</th><td className={td}>その子どもの分は負担が生じない</td><td className={td}>利用者負担が無償のため</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>この制度は、<Link href="/guide/jougen-kanri/" className="link">利用者負担上限額管理</Link>で調整しきれなかった負担をあとから払い戻すものです。上限額管理は毎月の支払いの時点で調整し、高額障害児通所給付費は支払ったあとに申請します。</p>

      <h2 className={h2}>基準額：原則37,200円、障害児には特例がある</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>世帯・利用の状況</th><th className={th}>基準額（月）</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>市町村民税の課税世帯（原則）</th><td className={td}>3万7,200円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>市町村民税の非課税世帯・生活保護世帯</th><td className={td}>0円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>障害児の特例に当たる場合</th><td className={td}>受給者証に記載された上限月額のうち、最も高い額</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>障害児の特例は、1人の子どもが2つ以上の法律のサービスを利用する場合や、同じ保護者が支給決定を受けたきょうだいが、それぞれ異なる制度のサービスを利用する場合に使われます。たとえば、通所も短期入所も上限月額が4,600円の世帯なら、基準額は4,600円です。上限月額が3万7,200円の世帯では、特例に当たっても基準額は3万7,200円です。</p>
      <p className={p}>補装具費と、介護保険の利用者負担には、この特例が適用されません。補装具費がある月は、原則の3万7,200円も使って計算します。</p>

      <h2 className={h2}>計算例：上限月額4,600円の世帯が2つの制度を使った場合</h2>
      <p className={p}>1人の子どもが放課後等デイサービスと障害福祉サービス（短期入所など）を利用し、どちらの上限月額も4,600円の場合の払い戻し額です。仕組みを示すため、当サイトで計算しました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>放デイの負担額</th><th className={th}>短期入所などの負担額</th><th className={th}>合計</th><th className={th}>払い戻しの合計</th><th className={th}>うち高額障害児通所給付費</th><th className={th}>うち高額障害福祉サービス等給付費</th></tr></thead>
          <tbody>
            {cases.map((c, i) => (<tr key={i} className={tr}><td className={td}>{yen(c.t)}</td><td className={td}>{yen(c.s)}</td><td className={td}>{yen(c.sum)}</td><td className={td}><strong>{yen(c.back)}</strong></td><td className={td}>{yen(c.tsusho)}</td><td className={td}>{yen(c.fukushi)}</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>払い戻しの合計は「負担額の合計−基準額」です。これを、それぞれの制度の負担額の割合で分けます。1円未満の端数の扱いは市区町村にご確認ください。払い戻しは、児童福祉法の分と障害者総合支援法の分に分かれるため、2つの申請が必要になる市があります。</p>

      <h2 className={h2}>申請の方法</h2>
      <p className={p}>申請先は、受給者証を交付した市区町村です。国の要領では、申請書に、負担額を支払ったことが分かる領収書を付けるとしています。市が案内している内容を比べると、次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>市</th><th className={th}>主な必要書類</th><th className={th}>期限・通知など</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>川越市</th><td className={td}>申請書、預貯金通帳の写し、領収書の原本</td><td className={td}>サービスを利用した月から62か月以内（5年間）。対象者には毎年7月ごろに前年度分を通知</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>尼崎市</th><td className={td}>申請書、受給者証、マイナンバーの分かるもの、通帳の写し、領収書の写し</td><td className={td}>サービスを利用した月の翌月から5年を過ぎると、時効で受け取れない</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>柏市</th><td className={td}>申請書、領収書など、預金通帳の写し</td><td className={td}>期限の記載は確認できなかった</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>広島市</th><td className={td}>申請書、受給者証、領収書、振込先の分かるもの</td><td className={td}>同じ世帯の利用者は同時に申請。期限の記載は確認できなかった</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>期限の数え方は市によって表現が異なります。過去の分も申請できる可能性があるため、領収書は捨てずに月ごとに保管し、早めに窓口へ確認してください。</p>

      <h2 className={h2}>申請の前に確認したいこと</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>受給者証の上限月額</strong>：通所の受給者証と、障害福祉サービスの受給者証の両方を見ます</li>
        <li>・<strong>月ごとの利用者負担</strong>：領収書の「利用者負担額」の欄を、サービスごとに同じ月で足します。実費は除きます</li>
        <li>・<strong>上限額管理の状況</strong>：同じ制度の中で上限を超えて支払っていないかを確認します</li>
        <li>・<strong>自治体独自の軽減</strong>：上限月額を国の基準より低くしている自治体では、計算が変わることがあります</li>
      </ul>
      <p className={p}>尼崎市は、2か所以上の事業所を使っていて上限額管理をしていない場合に、上限を超えて支払った分を申請により払い戻しています。このような扱いがあるかどうかも、市区町村に確認してください。</p>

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
        <li>・児童福祉法（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月31日確認）</li>
        <li>・児童福祉法施行令（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/323CO0000000074" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月31日確認）</li>
        <li>・国の事務処理要領「障害児通所給付費に係る通所給付決定事務等について」令和7年4月（熊本県掲載） <a href="https://www.pref.kumamoto.jp/uploaded/attachment/280442.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・厚生労働省・こども家庭庁の利用者負担に関する資料「高額障害福祉サービス等給付費等について」（大阪市掲載） <a href="https://www.city.osaka.lg.jp/fukushi/cmsfiles/contents/0000636/636041/01_kougaku.pdf" target="_blank" rel="noopener noreferrer" className="link">city.osaka.lg.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・川越市「高額償還給付（サービス利用料の返金）に係る手続きのご案内」 <a href="https://www.city.kawagoe.saitama.jp/_res/projects/default_project/_page_/001/006/756/kougakupam.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kawagoe.saitama.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・尼崎市「高額障害福祉サービス等・障害児（通所・入所）給付費等支給申請のご案内」 <a href="https://www.city.amagasaki.hyogo.jp/_res/projects/default_project/_page_/001/008/655/04_kougaku_annai.pdf" target="_blank" rel="noopener noreferrer" className="link">city.amagasaki.hyogo.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・川崎市「高額障害福祉サービス等給付費・高額障害児通所給付費について」 <a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000178/178378/kougaku.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kawasaki.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・練馬区「高額障害福祉サービス等給付費 償還事例」 <a href="https://www.city.nerima.tokyo.jp/hokenfukushi/shogai/jiritsu/riyosyahutan_sikumi.files/06kougakuzirei.pdf" target="_blank" rel="noopener noreferrer" className="link">city.nerima.tokyo.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・柏市「高額障害福祉サービス等給付費・高額障害児（通所・入所）給付費」 <a href="https://www.city.kashiwa.lg.jp/shogaifukushi/kaigo/shougaishien/nichijoshien/kogaku.html" target="_blank" rel="noopener noreferrer" className="link">city.kashiwa.lg.jp</a>（2026年12月31日確認）</li>
        <li>・広島市「高額障害福祉サービス等給付費」 <a href="https://www.city.hiroshima.lg.jp/living/fukushi-kaigo/1014921/1006076/1005985/1022174.html" target="_blank" rel="noopener noreferrer" className="link">city.hiroshima.lg.jp</a>（2026年12月31日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/jougen-kanri/" className="link">→ 利用者負担上限額管理とは</Link>
        {" ／ "}
        <Link href="/guide/tanki-nyusho/" className="link">→ 障害児の短期入所</Link>
        {" ／ "}
        <Link href="/guide/teate/" className="link">→ 障害児の手当</Link>
        {" ／ "}
        <Link href="/guide/hoikuen-heiyo/" className="link">→ 児童発達支援と保育園の併用</Link>
      </p>
      <SourceNote />
    </main>
  );
}
