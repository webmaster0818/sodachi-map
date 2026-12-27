import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
// 名称に「療育センター」を含む事業所（WAM NET 公表データ・最新の版）。同じ事業所番号は1か所と数える
const named = INDEX.prefs
  .flatMap((p) => loadPref(p.slug))
  .filter((f) => !f.notInLatest && f.name.replace(/[\s　]/g, "").includes("療育センター"));
const ids = [...new Set(named.map((f) => f.id))];
const has = (id: string, svc: string) => named.some((f) => f.id === id && f.svc === svc);
const both = ids.filter((id) => has(id, "jihatsu") && has(id, "houday")).length;
const onlyJ = ids.filter((id) => has(id, "jihatsu") && !has(id, "houday")).length;
const onlyH = ids.filter((id) => !has(id, "jihatsu") && has(id, "houday")).length;
const comp = ids.filter((id) => /株式会社|合同会社|有限会社/.test(named.find((f) => f.id === id)!.corp)).length;
const pct = (a: number) => Math.round((a / ids.length) * 100);

export const metadata: Metadata = {
  title: "療育センターとは｜対象年齢・費用・相談の流れを4つの自治体で比較",
  description:
    "療育センターは、発達の相談・診療・通園などを行う施設です。横浜市・名古屋市・広島市・埼玉県の対象年齢、費用、予約方法の違いと、児童発達支援センターとの関係、名称に「療育センター」を含む通所事業所の内訳を公的資料と公表データで整理しました。",
  alternates: { canonical: "/guide/ryoiku-center/" },
};

const faqs = [
  {
    "q": "療育センターは、診断がなくても相談できますか？",
    "a": "埼玉県の地域療育センターは、発達障害の診断の有無に関わらず利用できると案内しています。横浜市・名古屋市・広島市の公式ページには、診断を条件とする記載は見当たりませんでした。心配な点がある段階で、担当のセンターや市区町村の窓口にお問い合わせください。"
  },
  {
    "q": "小学生も利用できますか？",
    "a": "施設によって異なります。横浜市は小学校期まで、広島市は原則18歳未満、名古屋市の中央療育センターは18歳未満、埼玉県は小学校3年生までを対象としています。名古屋市の中央療育センターの通園は就学前の子どもが対象で、内容によっても年齢の範囲が変わります。"
  },
  {
    "q": "療育センターで療育手帳の判定も受けられますか？",
    "a": "18歳未満の療育手帳の判定は、児童相談所などが行います。名古屋市の中央療育センターのように、愛護手帳（療育手帳）の案内を行っている施設もあります。窓口は自治体ごとに異なります。"
  },
  {
    "q": "住んでいる区とは別のセンターを選べますか？",
    "a": "横浜市と名古屋市は、住んでいる区ごとに担当のセンターを決めています。転居の予定がある場合などは、担当のセンターにご相談ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 療育センターとは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">療育センターとは（対象・費用・相談の流れ）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>療育センターは、発達に心配のある子どもの相談・診療・通園などを行う施設です。</strong>
        全国共通の決まった形はなく、対象年齢や費用は自治体によって異なります。たとえば横浜市は0歳から小学校期まで、広島市は原則18歳未満を対象としています。民間の通所事業所が名称に使っている場合もあるため、相談や診察が目的のときは、まずお住まいの市区町村の窓口で担当の施設をご確認ください。
      </p>

      <h2 className="mt-10 text-xl font-bold">4つの自治体で比べる療育センターの違い</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">公式ページの内容を同じ項目で並べると、次のような違いがあります。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>横浜市</th><th className={th}>名古屋市</th><th className={th}>広島市</th><th className={th}>埼玉県</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>名称</th><td className={td}>地域療育センター</td><td className={td}>中央療育センター・地域療育センター</td><td className={td}>こども療育センター</td><td className={td}>地域療育センター</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>主な内容</th><td className={td}>療育に関する相談・診療・指導など</td><td className={td}>相談・診療・通園</td><td className={td}>相談、診断・評価、訓練・治療、通園の施設</td><td className={td}>作業療法士などの専門職によるアセスメントと個別療育</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象</th><td className={td}>0歳から小学校期まで</td><td className={td}>中央療育センターは18歳未満</td><td className={td}>原則として市内に住む18歳未満</td><td className={td}>就学前から小学校3年生まで（さいたま市を除く県内）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>診断の有無</th><td className={td}>確認したページに記載なし</td><td className={td}>確認したページに記載なし</td><td className={td}>確認したページに記載なし</td><td className={td}>診断がなくても利用できる</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>担当の決め方</th><td className={td}>住んでいる区ごと</td><td className={td}>原則として住んでいる区ごと</td><td className={td}>市内に3か所</td><td className={td}>県内9か所から希望のセンターに申し込む</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>申込み</th><td className={td}>担当のセンターに問い合わせ</td><td className={td}>電話で相談し、初回の日時を決める</td><td className={td}>電話などで予約（平日8時30分〜17時15分）</td><td className={td}>電話で予約</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">横浜市・名古屋市・広島市のセンターは診療も行いますが、埼玉県の地域療育センターは専門職による個別療育が中心で、医療機関で発達障害のリハビリテーションを受けている場合は対象外です。同じ「療育センター」でも、診察を受けられるかどうかは施設によって異なります。</p>

      <h2 className="mt-10 text-xl font-bold">費用は「相談」「診療」「通園」で分かれる</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>内容</th><th className={th}>費用の例</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>相談</th><td className={td}>広島市は、相談員による療育相談を無料としています。埼玉県は、アセスメント結果の説明と療育相談が1回1,000円です</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>診療・検査</th><td className={td}>広島市・名古屋市とも、健康保険による自己負担があります。名古屋市は、子ども医療証などを提示すると無料の取り扱いになります</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>通園（児童発達支援）</th><td className={td}>名古屋市は、国の無償化と市独自の制度により利用料の自己負担がなく、食費などの実費がかかります</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">通園で児童発達支援を利用する場合は、受給者証が必要です。上限月額と無償化の対象期間は<Link href="/guide/#cost" className="link">はじめての方へ</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">相談から利用までの流れ：名古屋市の例</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>電話で相談する</strong>：住んでいる区を担当するセンターに電話し、初回相談の日時を決めます。</li>
        <li>・<strong>面談を受ける</strong>：職員が保護者から話を聞き、子どもが遊ぶ様子を見ます。</li>
        <li>・<strong>初診前の支援を受ける</strong>：希望や状況に応じて、診察の前から親子の少人数グループに参加できます。</li>
        <li>・<strong>必要に応じて初診を受ける</strong>：診察や発達検査を受け、支援の方針を相談します。</li>
        <li>・<strong>支援を続ける</strong>：療育グループや通園、ほかの事業所の利用につなげます。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">名古屋市は、以前は最初に初診を受ける形でしたが、支援を早く始められるよう、令和2年度から初診前サポートを順次始めたと説明しています。待つ期間は施設や時期によって異なります。申込みの際に、初回までの目安と、待つ間に利用できる支援をお尋ねください。</p>

      <h2 className="mt-10 text-xl font-bold">初めての相談に持っていくもの</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">広島市は、初めての面接の際に、持っている場合だけ次のものを持参するよう案内しています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・マイナ保険証や資格確認書など、健康保険の情報が確認できるもの</li>
        <li>・母子健康手帳、おくすり手帳</li>
        <li>・療育手帳・身体障害者手帳・精神障害者保健福祉手帳</li>
        <li>・こども医療費受給者証などの公費負担の受給者証</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">名古屋市西部地域療育センターは、初診の前に問診票を郵送しています。また、保育園や幼稚園での様子を先生に書いてもらうアンケート用紙も公開しています。</p>

      <h2 className="mt-10 text-xl font-bold">児童発達支援センターとの違い</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">児童発達支援センターは児童福祉法に定められた施設の種類で、役割や職員の基準が決まっています。一方、療育センターは自治体や法人が付けている施設の名称です。両者は重なることも多く、名古屋市は地域療育センターを「診療所と児童発達支援センターを一体的に運営する施設」と説明しています。基準や役割の詳細は<Link href="/guide/center/" className="link">児童発達支援センターとは</Link>をご覧ください。</p>

      <h2 className="mt-10 text-xl font-bold">「療育センター」と名の付く通所事業所は全国に{n(ids.length)}か所</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">WAM NET の公表データから、名称に「療育センター」を含む放課後等デイサービス・児童発達支援を集計しました（{INDEX.surveyedAt}時点）。同じ事業所番号で両方を行う場合は1か所と数えています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>分け方</th><th className={th}>事業所の数</th><th className={th}>割合</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>児童発達支援だけを行う</th><td className={td}>{n(onlyJ)}</td><td className={td}>{pct(onlyJ)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>放課後等デイサービスだけを行う</th><td className={td}>{n(onlyH)}</td><td className={td}>{pct(onlyH)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>両方を行う</th><td className={td}>{n(both)}</td><td className={td}>{pct(both)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>うち、運営が株式会社・合同会社・有限会社</th><td className={td}>{n(comp)}</td><td className={td}>{pct(comp)}%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{pct(comp)}%は会社が運営する事業所でした。名称だけでは、診療も行う自治体の拠点か、通所の支援を行う事業所かを見分けられません。診察や検査を希望する場合は、診療所を併設しているかを電話で確かめる方法が確実です。この集計は通所の事業所として届け出ている施設が対象で、診療や相談だけを行うセンターは含みません。また、1つのセンターの中に複数の事業所番号がある場合は、それぞれを数えています。</p>

      <h2 className="mt-10 text-xl font-bold">療育センター以外の相談先</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>市区町村の窓口</strong>：障害福祉や子育ての担当課、保健センターなどで、発達の相談ができます。</li>
        <li>・<strong>発達の相談に特化した窓口</strong>：川崎市は、地域療育センターとは別に、18歳未満を対象とする子ども発達・相談センターを設けています。</li>
        <li>・<Link href="/guide/soudan-shien/" className="link">障害児相談支援の事業所</Link>：通所の利用計画づくりを相談できます。</li>
        <li>・<strong>通所の事業所</strong>：<Link href="/area/" className="link">エリアから探す</Link>で、地域の児童発達支援・放課後等デイサービスを確認できます。</li>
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
        <li>・横浜市「地域療育センターについて」（2026年8月28日更新） <a href="https://www.city.yokohama.lg.jp/kosodate-kyoiku/oyakokenko/shogaihoken/ryoiku/ryoiku.html" target="_blank" rel="noopener noreferrer" className="link">city.yokohama.lg.jp</a>（2026年12月28日確認）</li>
        <li>・名古屋市「中央療育センター」 <a href="https://www.city.nagoya.jp/kodomo/wakamono/1034350/1015819/1038028/index.html" target="_blank" rel="noopener noreferrer" className="link">city.nagoya.jp</a>（2026年12月28日確認）</li>
        <li>・名古屋市「中央療育センター相談部門」 <a href="https://www.city.nagoya.jp/kodomo/wakamono/1034350/1015819/1038028/1037457.html" target="_blank" rel="noopener noreferrer" className="link">city.nagoya.jp</a>（2026年12月28日確認）</li>
        <li>・名古屋市「中央療育センター診療部門」 <a href="https://www.city.nagoya.jp/kodomo/wakamono/1034350/1015819/1038028/1037458.html" target="_blank" rel="noopener noreferrer" className="link">city.nagoya.jp</a>（2026年12月28日確認）</li>
        <li>・名古屋市「子どものしおり 早期」（子ども発達支援・2025年度版） <a href="https://stepsupport.city.nagoya.jp/pdf/souki2025.pdf" target="_blank" rel="noopener noreferrer" className="link">stepsupport.city.nagoya.jp（PDF）</a>（2026年12月28日確認）</li>
        <li>・名古屋市「初診についてのご案内（西部地域療育センター）」 <a href="https://www.city.nagoya.jp/kenkofukushi/shougaisha/1016579/1015825/1015832.html" target="_blank" rel="noopener noreferrer" className="link">city.nagoya.jp</a>（2026年12月28日確認）</li>
        <li>・広島市「こども療育センター療育相談所（療育相談室）」（2026年10月22日更新） <a href="https://www.city.hiroshima.lg.jp/living/kosodate/1021259/1023768.html" target="_blank" rel="noopener noreferrer" className="link">city.hiroshima.lg.jp</a>（2026年12月28日確認）</li>
        <li>・埼玉県「地域療育センター」（2026年10月21日掲載） <a href="https://www.pref.saitama.lg.jp/b0614/chiikiryouiku-center.html" target="_blank" rel="noopener noreferrer" className="link">pref.saitama.lg.jp</a>（2026年12月28日確認）</li>
        <li>・川崎市「川崎市子ども発達・相談センター（きっずサポート）」 <a href="https://www.city.kawasaki.jp/kurashi/category/17-2-10-28-0-0-0-0-0-0.html" target="_blank" rel="noopener noreferrer" className="link">city.kawasaki.jp</a>（2026年12月28日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/center/" className="link">→ 児童発達支援センターとは</Link>
        {" ／ "}
        <Link href="/guide/itsukara/" className="link">→ 療育はいつから・何歳まで</Link>
        {" ／ "}
        <Link href="/guide/techo-demerit/" className="link">→ 療育手帳のデメリット</Link>
        {" ／ "}
        <Link href="/guide/gray-zone/" className="link">→ グレーゾーンと療育</Link>
      </p>
      <SourceNote />
    </main>
  );
}
