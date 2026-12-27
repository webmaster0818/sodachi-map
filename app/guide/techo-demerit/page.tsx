import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import S from "@/data/techo-stats.json";

const n = (v: number) => v.toLocaleString();
// 療育手帳交付台帳登載数（福祉行政報告例 令和6年度・scripts/build-techo-stats.py）
const Y = S.years as [string, number, number][];
const first = Y[0];
const last = Y[Y.length - 1];
const grow = (((last[1] - first[1]) / first[1]) * 100).toFixed(1);

export const metadata: Metadata = {
  title: "療育手帳のデメリットはある？｜再判定・転居・就職で負担になる点と返還の方法",
  description:
    "療育手帳は申請した人だけが持つ手帳で、不要になれば返還できます。再判定や転居時の手続き、軽度で利用できる支援の範囲、就職時に会社へ伝える必要があるかを、香川県・京都府・京都市・広島県と厚生労働省の公式資料で整理しました。",
  alternates: { canonical: "/guide/techo-demerit/" },
};

const faqs = [
  {
    "q": "療育手帳を持つと、周囲や学校に知られますか？",
    "a": "手帳は、割引や支援を受けるときに本人や保護者が提示するものです。今回確認した資料に、交付したことを学校や勤務先へ自動的に知らせるという記載はありませんでした。学校での配慮を希望する場合は、保護者から伝えて相談する方法があります。"
  },
  {
    "q": "保険に入れなくなることはありますか？",
    "a": "今回確認した公的資料には、保険の加入についての記載はありませんでした。加入の条件や告知する内容は保険会社と商品によって異なるため、検討している保険会社に直接ご確認ください。"
  },
  {
    "q": "知的障害があると、必ず手帳を取らなければなりませんか？",
    "a": "必須ではありません。香川県は、手帳は申請に基づいて交付されるもので、知的障害がある人が必ず持たなければならないものではないと案内しています。"
  },
  {
    "q": "一度返還したあと、もう一度申請できますか？",
    "a": "今回確認した資料には、返還後の再申請についての記載がありませんでした。判定を受け直すことになる可能性があるため、返還の前に窓口でご確認ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 療育手帳のデメリット
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">療育手帳のデメリットはある？（負担になる点と返還の方法）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>今回確認した公的資料には、療育手帳を持つことで権利が制限されるといった記載はありませんでした。</strong>
        負担として考えられるのは、申請や再判定の手間、転居したときの手続き、障害の程度によって利用できる支援に差があることなどです。手帳は申請した人に交付されるもので、必ず持たなければならないものではなく、不要になれば返還もできます。
      </p>

      <h2 className="mt-10 text-xl font-bold">負担になりやすい点と、事前に確かめたいこと</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>負担になる点</th><th className={th}>公的資料の内容</th><th className={th}>確かめたいこと</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>判定に時間がかかる</th><td className={td}>香川県は、面接の時間を1時間から1時間30分ほどと案内。病院や学校の検査結果での判定はできない</td><td className={td}>判定の場所と日程、直前に受けた検査との間隔</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>交通費や写真代がかかる</th><td className={td}>香川県は、交付の手数料は不要で、写真の撮影や交通費は自己負担と案内</td><td className={td}>診断書が必要な自治体か</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>再判定がある</th><td className={td}>香川県は手帳に記載された時期までに、広島県は年齢に応じた期限に判定を受ける</td><td className={td}>次の判定の時期、案内が届くか</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>県外への転居で手続きがいる</th><td className={td}>広島県は、他の都道府県や広島市から転入した場合、新たな申請が必要と案内</td><td className={td}>転居先で前の判定資料を使えるか</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>程度によって支援に差がある</th><td className={td}>香川県の一覧では、特別児童扶養手当や自動車税の減免は重度の区分が対象</td><td className={td}>住んでいる自治体の援助の一覧</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">申請から交付までの流れと必要書類は、<Link href="/guide/ryoiku-techo/" className="link">療育手帳の申請方法</Link>で4つの自治体を比べています。</p>

      <h2 className="mt-10 text-xl font-bold">軽度でも利用できる支援、重度が中心の支援</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">香川県の「療育手帳で受けられる援助等の一覧」（2026年5月1日現在）から、区分による違いが分かるものを抜き出しました。香川県の区分は、最重度・重度・中度・軽度の4つです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>すべての区分が対象</th><th className={th}>最重度・重度が対象</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>所得税・住民税の障害者控除（最重度・重度は特別障害者控除）</th><td className={td}>特別児童扶養手当</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>JRの運賃割引（割引の内容は第1種・第2種で異なる）</th><td className={td}>自動車税・軽自動車税の減免</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>国内航空運賃、県内の電車・路線バス・高速バスの割引</th><td className={td}>有料道路の通行料金の割引（介護者が運転する場合など）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>タクシー運賃の割引（1割・一部対象外の地域あり）</th><td className={td}>思いやり駐車場制度の利用証</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>携帯電話の基本使用料等の割引、県立施設などの利用料の減免</th><td className={td}>NHK受信料の半額免除（世帯主が受信契約者の場合）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">所得税の控除額は、障害者控除が27万円、特別障害者控除が40万円です（同じ一覧による）。特別児童扶養手当は、手帳がなくても、医師の診断書で申請できます。金額と所得制限は<Link href="/guide/teate/" className="link">障害児の手当</Link>をご覧ください。支援の内容は自治体や事業者によって異なります。軽度の区分では対象外の支援もあるため、申請の前にお住まいの自治体の一覧で確かめると判断しやすくなります。</p>

      <h2 className="mt-10 text-xl font-bold">手帳がなくても利用できるもの</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>児童発達支援・放課後等デイサービス</strong>：国の事務処理要領は、手帳を持っていることを必須の条件とはしていません。<Link href="/guide/gray-zone/" className="link">手帳がない場合の確認書類</Link>をご覧ください。</li>
        <li>・<strong>特別児童扶養手当・障害基礎年金</strong>：香川県は、手帳を持っていることは必須の条件ではなく、手帳だけで受給対象になるわけでもないと説明しています。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">通所の利用だけが目的であれば、手帳を取得せずに受給者証の申請を進める方法があります。一方、運賃の割引などは、手帳を持っている人が対象です。</p>

      <h2 className="mt-10 text-xl font-bold">就職するとき、会社に伝える必要はあるか</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">厚生労働省・ハローワークの資料は、障害や病気の情報を会社に伝えるかどうかは本人の選択によるもので、会社が申告を強要することはできないとしています。企業向けのガイドラインの概要でも、本人の意思に反して障害の申告や手帳の取得を強要すること、拒んだことを理由に不利益な取り扱いをすることを禁じています。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">同じハローワークの資料は、伝えた場合の利点と、デメリットの例の両方を挙げています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>会社に伝えることの利点</th><th className={th}>会社に伝えることのデメリットの例</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>障害の特性に応じた業務内容や勤務時間の調整を受けやすくなる</th><td className={td}>障害者専用求人は、一般の求人に比べて正社員の求人が少なく、職種が限られる場合がある</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>ジョブコーチ支援、障害者トライアル雇用などを利用できる</th><td className={td}>職場で先入観を持たれてしまう場合がある</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">これらは手帳を持つこと自体ではなく、会社に伝えるかどうかの選択に関わるものです。18歳未満で取得した場合も、就職のときに改めて考えることができます。</p>

      <h2 className="mt-10 text-xl font-bold">不要になった手帳は返還できる</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>自治体</th><th className={th}>返還が必要・可能とされている場合</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>香川県</th><td className={td}>対象に該当しなくなったとき、死亡、その他手帳を必要としなくなったとき</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>京都府（京都市を除く）</th><td className={td}>死亡、紛失した手帳が見つかったとき、障害に該当しなくなった場合、必要が無くなった場合</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>京都市</th><td className={td}>死亡、再判定で該当しなくなったとき、市外への転居、その他必要としなくなったとき</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>広島県（広島市を除く）</th><td className={td}>他の都道府県や広島市への転出、死亡（不要になった場合の記載はなし）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">京都市の要綱には、正当な理由なく再判定の申請をしなかった場合に、市長が手帳を返還させることができるという規定もあります。再判定の時期が書かれている場合は、早めに予約の方法をご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">手帳を持つ18歳未満の子どもは4年間で{grow}%増加</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">福祉行政報告例によると、療育手帳の交付台帳に登載されている18歳未満の人は、{first[0]}末の{n(first[1])}人から{last[0]}末の{n(last[1])}人に増えました。増えた理由は統計からは分かりません。取得するかどうかは、利用したい支援と手続きの負担を比べてご判断ください。</p>

      <h2 className="mt-10 text-xl font-bold">迷ったときの考え方</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>利用したい支援を書き出す</strong>：手当、税の控除、運賃の割引、自治体独自の助成など、手帳が条件のものを確かめます。</li>
        <li>・<strong>判定の見込みを相談する</strong>：対象になるかどうかは判定を受けるまで分かりません。市区町村の窓口や児童相談所に、基準と手順を尋ねます。</li>
        <li>・<strong>子どもへの伝え方を考える</strong>：手帳を誰に見せるか、いつ本人に説明するかを家族で話しておくと、進学や就職のときに役立ちます。</li>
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
        <li>・香川県「療育手帳」 <a href="https://www.pref.kagawa.lg.jp/kenko/fukushi/1003100/1003105/index.html" target="_blank" rel="noopener noreferrer" className="link">pref.kagawa.lg.jp</a>（2026年12月28日確認）</li>
        <li>・香川県「療育手帳に関するQ＆A」 <a href="https://www.pref.kagawa.lg.jp/_res/projects/default_project/_page_/001/003/105/2407ryouikutechouqanda.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kagawa.lg.jp（PDF）</a>（2026年12月28日確認）</li>
        <li>・香川県「療育手帳で受けられる援助等の一覧」（令和8年5月1日現在） <a href="https://www.pref.kagawa.lg.jp/_res/projects/default_project/_page_/001/003/105/r8enjoichiran.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kagawa.lg.jp（PDF）</a>（2026年12月28日確認）</li>
        <li>・京都府「療育手帳の申請手続について」（2026年10月1日更新） <a href="https://www.pref.kyoto.jp/kateisien-sogo/chiteki/tecyou1.html" target="_blank" rel="noopener noreferrer" className="link">pref.kyoto.jp</a>（2026年12月28日確認）</li>
        <li>・京都市療育手帳交付要綱 <a href="https://www.city.kyoto.lg.jp/hokenfukushi/cmsfiles/contents/0000201/201804/ryoiku_kouhuyoukou060401.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kyoto.lg.jp（PDF）</a>（2026年12月28日確認）</li>
        <li>・広島県「療育手帳」 <a href="https://www.pref.hiroshima.lg.jp/soshiki/175/ryouikutetyou.html" target="_blank" rel="noopener noreferrer" className="link">pref.hiroshima.lg.jp</a>（2026年12月28日確認）</li>
        <li>・厚生労働省・ハローワーク「障害がある方へ 就職活動の進め方」 <a href="https://jsite.mhlw.go.jp/hokkaido-hellowork/content/contents/001889082.pdf" target="_blank" rel="noopener noreferrer" className="link">jsite.mhlw.go.jp（PDF）</a>（2026年12月28日確認）</li>
        <li>・厚生労働省「プライバシーに配慮した障害者の把握・確認ガイドラインの概要」 <a href="https://www.mhlw.go.jp/content/000581104.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月28日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/ryoiku-techo/" className="link">→ 療育手帳の申請方法</Link>
        {" ／ "}
        <Link href="/guide/teate/" className="link">→ 障害児の手当</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-saihakko/" className="link">→ 受給者証の再発行</Link>
      </p>
      <SourceNote />
    </main>
  );
}
