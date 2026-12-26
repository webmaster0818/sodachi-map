import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => Math.round((a / b) * 100);
// 放課後等デイサービスの平日の終了時刻と土日の時間（WAM NET 公表データ・最新の版。00:00-00:00 は時間の記載なしとして除く）
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest && f.svc === "houday");
const open = (t: string) => /\d{1,2}:\d{2}/.test(t) && !/^0?0:00-0?0:00$/.test(t.trim());
const E = all.filter((f) => f.end !== null);
const over18 = E.filter((f) => (f.end as number) > 18).length;
const over19 = E.filter((f) => (f.end as number) > 19).length;
const sat = all.filter((f) => open(f.sat)).length;
const sun = all.filter((f) => open(f.sun)).length;

export const metadata: Metadata = {
  title: "日中一時支援とは｜放課後等デイサービスとの違い・5市の料金と対象",
  description:
    "日中一時支援とは、障害のある子どもや大人を日中に預かり、見守りを行う市区町村の事業です。放課後等デイサービスや短期入所との違い、広島市・堺市・船橋市など5市の対象と利用者負担、申請の流れを、国の調査と各市の資料で整理しました。",
  alternates: { canonical: "/guide/nicchu-ichiji/" },
};

const faqs = [
  {
    "q": "日中一時支援は、放課後等デイサービスの受給者証で使えますか？",
    "a": "堺市や船橋市のように、日中一時支援の受給者証を別に交付している市があります。通所受給者証だけでは利用できない場合があるため、市区町村の障害福祉の担当課にご確認ください。"
  },
  {
    "q": "手帳がなくても利用できますか？",
    "a": "市区町村によります。令和7年度の調査では、手帳のほかに医師の診断書や判定書、受給者証などでも対象とする市区町村がありました。"
  },
  {
    "q": "泊まりで預けることはできますか？",
    "a": "日中一時支援は日中の預かりのため、宿泊はできません。船橋市は、宿泊を伴う場合は短期入所などを検討するよう案内しています。"
  },
  {
    "q": "料金は全国で同じですか？",
    "a": "同じではありません。費用の1割を負担とする市が多い一方、広島市のように1か月の上限を1,500円とする市もあります。上限の有無や金額は市区町村が決めています。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 日中一時支援とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">日中一時支援とは</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>日中一時支援とは、障害のある子どもや大人を施設などで日中に預かり、見守りを行う市区町村の事業です。</strong>
        家族の就労の支援と、介護をする家族の一時的な休息を目的としています。療育（発達支援）を行う放課後等デイサービスとは目的が異なり、対象・料金・使える日数は市区町村が決めます。
      </p>

      <h2 className="mt-10 text-xl font-bold">放課後等デイサービス・短期入所との違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>日中一時支援</th><th className={th}>放課後等デイサービス</th><th className={th}>短期入所</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>制度</th><td className={td}>市区町村の地域生活支援事業（障害者総合支援法 第77条）</td><td className={td}>障害児通所支援（児童福祉法）</td><td className={td}>障害福祉サービス（障害者総合支援法 第5条）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>目的</th><td className={td}>日中の活動の場の確保、家族の就労支援と一時的な休息</td><td className={td}>生活能力の向上のための支援、社会との交流の促進など</td><td className={td}>介護をする人の病気などの際の短期間の入所</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>内容</th><td className={td}>見守りが中心</td><td className={td}>個別支援計画にもとづく発達支援</td><td className={td}>入浴・排せつ・食事の介護など</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象の年齢</th><td className={td}>子どもから大人まで（市区町村の要件による）</td><td className={td}>就学している障害児</td><td className={td}>子どもから大人まで</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>宿泊</th><td className={td}>なし（日中のみ）</td><td className={td}>なし</td><td className={td}>あり</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>必要な手続き</th><td className={td}>市区町村への利用申請</td><td className={td}>通所受給者証</td><td className={td}>障害福祉サービスの受給者証</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">船橋市は事業所向けのガイドラインで、日中一時支援は「あくまでも見守り活動が中心」であり、放課後等デイサービスのような訓練や保護者支援を行うものではないと説明しています。土浦市も、療育プログラムへの参加を理由とする日中一時支援の利用は認められないと事業所に通知しています。</p>

      <h2 className="mt-10 text-xl font-bold">利用者の約3割は17歳以下</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">厚生労働省の補助事業として行われた令和7年度の調査では、回答した737市区町村のうち約91.6%が日中一時支援を実施していました。利用決定を受けている人は675市区町村の合計で93,487人、このうち0～17歳は27,020人（28.9%）です。年齢を把握していないとされた人が15.6%いるため、実際の割合はこれより高い可能性があります。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>調査の項目</th><th className={th}>結果</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>放課後等デイサービスを併用している人</th><td className={td}>8,350人（367市区町村の合計・1市区町村あたり平均22.75人）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>放デイの閉所後の居場所として利用できる</th><td className={td}>50.6%の市区町村</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>放デイの定休日の居場所として利用できる</th><td className={td}>51.8%の市区町村</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>自己負担がある</th><td className={td}>94.5%の市区町村</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>利用目的で最も多いもの（事業所の回答）</th><td className={td}>保護者（介護者）の就労 56.7%、休息・私用 20.3%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">割合は、それぞれの設問に回答した市区町村・事業所に対するものです。全国1,741市区町村のうち回答したのは4割強のため、全国の状況をそのまま示す数字ではありません。</p>

      <h2 className="mt-10 text-xl font-bold">5市の対象と利用者負担の比較</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">対象や料金は市区町村ごとに異なります。各市が公開しているページと要綱から、子どもが利用する場合の内容を並べました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>市</th><th className={th}>子どもの対象</th><th className={th}>利用者負担</th><th className={th}>日数など</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>広島市</th><td className={td}>身体・知的・精神障害児、難病患者等</td><td className={td}>市民税課税世帯は1回180円～780円（時間と障害の程度による）。月1,500円が上限。非課税世帯・生活保護世帯は無料</td><td className={td}>記載なし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>堺市</th><td className={td}>短期入所の支給決定により短期入所を利用できる障害児</td><td className={td}>費用の1割。課税世帯は月4,000円が上限。最も軽い区分は4時間までの基本額が1,309円で、1割は130円</td><td className={td}>市が聞き取りのうえ決定。支給量の変更には、先に短期入所の支給量の変更決定が必要</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>船橋市</th><td className={td}>手帳のある子ども、判定機関の意見書や発達障害の診断がある子ども、難病患者等</td><td className={td}>費用の1割。所得割28万円未満の課税世帯は月4,600円、それ以上は月37,200円が上限。非課税世帯は0円</td><td className={td}>月23日</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>岡山市</th><td className={td}>就労支援（タイムケア）は小学校から高校に就学している障害児。休息（レスパイト）はそれ以外の障害児</td><td className={td}>基準額（1時間以上2,000円、以後30分ごとに250円）の1割。非課税世帯・生活保護世帯は無料</td><td className={td}>就労支援は月23日、休息は月8日</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left whitespace-nowrap`}>浦安市</th><td className={td}>手帳のある子ども、知的障害の判定や発達障害を含む精神障害の診断がある子ども、対象疾患のある子ども</td><td className={td}>費用の1割と、活動の材料費などの実費</td><td className={td}>年齢の制限なし。宿泊は不可</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">岡山市の資料には作成日の記載がなく、浦安市の資料は令和元年7月の改正版です。おやつ代や送迎の費用が別にかかる場合もあるため、金額は申請の前にお住まいの市区町村へご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">放課後等デイサービスと同じ日に使えるか</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">同じ日の利用を認めるかどうかは、市区町村によって考え方が異なります。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>浦安市</strong>：放課後等デイサービスなどを利用した後に、日中一時支援を利用できるとしています。ただし、同様のサービスを障害児通所給付で受けられる場合は、そちらを優先します。</li>
        <li>・<strong>土浦市</strong>：続けて利用する場合は、放課後等デイサービスなどの延長支援加算での対応を優先するよう求めています。</li>
        <li>・<strong>船橋市</strong>：放課後等デイサービスなどを利用できる場合はそちらが優先です。延長支援加算を算定できる事業所に通っている場合も、延長での対応が優先されます。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">まず通っている放課後等デイサービスに延長支援の有無を確認し、対応が難しい場合に日中一時支援を検討する順番になります。公表データで平日の時間が分かる放課後等デイサービス{n(E.length)}か所のうち、18時を過ぎても開いているのは{n(over18)}か所（{pct(over18, E.length)}%）です。土曜日の時間を公表しているのは全{n(all.length)}か所の{pct(sat, all.length)}%、日曜日は{pct(sun, all.length)}%でした（{INDEX.surveyedAt}時点）。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">当サイトでは、<Link href="/late/" className="link">18時以降も開いている事業所</Link>を地域ごとに確認できます。通所の日数の上限については<Link href="/guide/nissuu/" className="link">受給者証の日数</Link>をご覧ください。</p>

      <h2 className="mt-10 text-xl font-bold">申請から利用までの流れ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>窓口に相談する</strong>：市区町村の障害福祉の担当課に、対象になるか、使える日数、登録されている事業所の一覧を確認します。</li>
        <li>・<strong>申請書を提出する</strong>：船橋市では、手帳や自立支援医療受給者証などを用意し、初めての場合は聞き取り調査を受けます。</li>
        <li>・<strong>決定を受ける</strong>：堺市・船橋市では、決定を受けた人に日中一時支援の受給者証が交付されます。放課後等デイサービスの通所受給者証とは別の手続きです。</li>
        <li>・<strong>事業所と契約する</strong>：市区町村に登録された事業所に受け入れの可否を確認し、契約して利用します。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">令和7年度の調査では、要件を回答した671市区町村のうち177市区町村が、手帳がなくても診断書や判定書、受給者証などで対象になると回答しています。手帳がない場合も、窓口でご相談ください。手帳の手続きは<Link href="/guide/ryoiku-techo/" className="link">療育手帳の申請</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">事業所に確認すること</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・受け入れている年齢と、障害の種別</li>
        <li>・長期休業中や土曜日の受け入れ時間</li>
        <li>・送迎の有無と、学校や放課後等デイサービスへの迎えができるか（船橋市では自宅と事業所の間が原則です）</li>
        <li>・おやつ代・昼食代などの実費</li>
        <li>・当日や前日の急な利用に応じられるか</li>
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
        <li>・厚生労働省が掲載「地域生活支援事業における日中一時支援事業等の利用状況等に関する調査研究」報告書（令和8年3月・PwCコンサルティング） <a href="https://www.mhlw.go.jp/content/12200000/001713795.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・障害者総合支援法 第5条・第77条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/417AC0000000123" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月27日確認）</li>
        <li>・広島市「日中一時支援事業」（2025年6月30日更新） <a href="https://www.city.hiroshima.lg.jp/living/fukushi-kaigo/1014921/1006076/1006087/1029771/1022184.html" target="_blank" rel="noopener noreferrer" className="link">city.hiroshima.lg.jp</a>（2026年12月27日確認）</li>
        <li>・堺市「堺市障害者日中一時支援事業実施要綱」（2025年4月1日更新） <a href="https://www.city.sakai.lg.jp/shisei/sonota/jyorei/youkou/kousei/110850-11-1.html" target="_blank" rel="noopener noreferrer" className="link">city.sakai.lg.jp</a>（2026年12月27日確認）</li>
        <li>・船橋市「障害児・者への日中一時支援事業費の支給」（令和7年4月1日更新） <a href="https://www.city.funabashi.lg.jp/kenkou/shougaisha/003/02/p009675.html" target="_blank" rel="noopener noreferrer" className="link">city.funabashi.lg.jp</a>（2026年12月27日確認）</li>
        <li>・船橋市 日中一時支援事業のガイドライン <a href="https://www.city.funabashi.lg.jp/kenkou/shougaisha/003/02/p009675_d/fil/gaidorain.pdf" target="_blank" rel="noopener noreferrer" className="link">city.funabashi.lg.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・岡山市「日中一時支援事業」 <a href="https://www.city.okayama.jp/kurashi/cmsfiles/contents/0000008/8090/000087235.pdf" target="_blank" rel="noopener noreferrer" className="link">city.okayama.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・浦安市「日中一時支援事業 Q&amp;A」（令和元年7月改正版） <a href="https://www.city.urayasu.lg.jp/_res/projects/default_project/_page_/001/010/671/nittyuuqar107.pdf" target="_blank" rel="noopener noreferrer" className="link">city.urayasu.lg.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・土浦市「日中一時支援事業の適切な利用について」（令和7年1月9日） <a href="https://www.city.tsuchiura.lg.jp/data/doc/1751771709_doc_21_0.pdf" target="_blank" rel="noopener noreferrer" className="link">city.tsuchiura.lg.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・WAM NET 障害福祉サービス等情報公表システムのオープンデータ（当サイトで集計・{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月27日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/gakudo/" className="link">→ 放課後等デイサービスと学童の違い</Link>
        {" ／ "}
        <Link href="/guide/nissuu/" className="link">→ 受給者証の日数</Link>
        {" ／ "}
        <Link href="/guide/jougen-kanri/" className="link">→ 利用者負担上限額管理とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
