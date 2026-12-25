import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import S from "@/data/techo-stats.json";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
// 療育手帳交付台帳登載数（福祉行政報告例 令和6年度・scripts/build-techo-stats.py）
const T = S.total;
const Y = S.years as [string, number, number][];
const first = Y[0];
const last = Y[Y.length - 1];
const grow = (i: 1 | 2) => (((last[i] - first[i]) / first[i]) * 100).toFixed(1);
const sorted = [...S.prefs].sort((a, b) => b.u18 / b.all - a.u18 / a.all);
const top = sorted.slice(0, 5);
const bottom = sorted.slice(-5).reverse();

export const metadata: Metadata = {
  title: "療育手帳の申請方法（18歳未満）｜必要なもの・判定の流れ・交付までの期間",
  description:
    "18歳未満の療育手帳は、市区町村の窓口などで申請し、児童相談所などの判定を受けて交付されます。横浜市・和歌山県・広島市・沖縄県の必要書類と期間の違い、受給者証との違い、都道府県別の所持者数を公的資料で整理しました。",
  alternates: { canonical: "/guide/ryoiku-techo/" },
};

const faqs = [
  {
    "q": "療育手帳がないと、放課後等デイサービスは利用できませんか？",
    "a": "手帳は必須ではありません。国の事務処理要領は、通所の支給決定にあたり、医学的診断名または障害者手帳を有することは必須要件ではないとしています。利用には、手帳とは別に通所受給者証の申請が必要です。"
  },
  {
    "q": "発達障害だけでも療育手帳を取得できますか？",
    "a": "自治体によって取り扱いが異なります。横浜市は、自閉症スペクトラム障害などの方で、知的障害を伴うと判定された場合に交付し、知的障害を伴わない場合は交付の対象とはならないと案内しています。一方、厚生労働省の資料には、発達障害の診断がある場合にIQの上限を広げている自治体の例が挙げられています。"
  },
  {
    "q": "療育手帳に有効期限はありますか？",
    "a": "沖縄県は、手帳に有効期限はないものの、障害の程度が変化する場合があるため再判定の年月を設けていると案内しています。再判定の時期を過ぎると、手帳を利用して受けていたサービスを受けられない場合があるとしています。取り扱いは自治体の窓口でご確認ください。"
  },
  {
    "q": "引っ越したときは、手帳をそのまま使えますか？",
    "a": "療育手帳は自治体ごとに運用されているため、転居先での手続きが必要です。沖縄県は、他の都道府県の手帳を持っている方が転入した場合、改めて新規の判定が必要になるとし、前の居住地の判定資料による書類判定が可能な場合もあると案内しています。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 療育手帳の申請
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">療育手帳の申請方法（18歳未満の場合）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>18歳未満の療育手帳は、お住まいの市区町村の窓口などで申請し、児童相談所などの判定を受けて交付されます。</strong>
        交付までの期間は、横浜市の案内で申請からおおむね2か月から2か月半です。必要な書類や等級の区分は自治体ごとに異なります。なお、放課後等デイサービスや児童発達支援は、療育手帳がなくても利用できる場合があります。
      </p>

      <h2 className="mt-10 text-xl font-bold">申請から交付までの流れ</h2>
      <ol className="mt-3 space-y-2 text-sm leading-relaxed">
        <li><strong>1. 窓口に相談・申請する</strong>：市区町村の障害福祉の担当窓口に申請書を提出します。広島市のように、先に児童相談所へ連絡するよう案内している自治体もあります。</li>
        <li><strong>2. 判定の日程を決める</strong>：18歳未満の場合、判定は児童相談所などが行います。申請のあと、判定機関から電話や手紙で連絡があります。</li>
        <li><strong>3. 判定を受ける</strong>：面接などにより、知的障害の有無と程度の判定を受けます。</li>
        <li><strong>4. 手帳を受け取る</strong>：該当すると判定された場合に、市区町村の窓口などで手帳を受け取ります。</li>
      </ol>

      <h2 className="mt-10 text-xl font-bold">4つの自治体の必要書類と期間</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">申請に必要なものは全国共通ではありません。公式ページの案内を同じ項目で並べると、次のような違いがあります。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>自治体</th><th className={th}>申請先</th><th className={th}>主な必要書類</th><th className={th}>期間の案内</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>横浜市</th><td className={td}>各区の福祉保健センター</td><td className={td}>顔写真（縦4cm×横3cm・1年以内に撮影）、マイナンバーの確認ができるもの、本人確認書類</td><td className={td}>申請からおおむね2か月から2か月半</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>和歌山県</th><td className={td}>市町村役場</td><td className={td}>申請書、相談票（児童用）、写真（縦3cm×横2.5cm）、診断書（療育手帳交付用）、マイナンバーカード</td><td className={td}>面接から受け取りまで1か月ほど</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>広島市</th><td className={td}>区役所の福祉課（まず児童相談所へ連絡）</td><td className={td}>写真2枚（縦4cm×横3cm）、身体障害者手帳（ある場合）、本人確認書類、個人番号がわかるもの</td><td className={td}>記載なし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>沖縄県</th><td className={td}>市町村の障害担当窓口</td><td className={td}>申請書、添付書類、顔写真、他の都道府県の手帳がある場合は申出書</td><td className={td}>新規は記載なし（再判定は申込みから4か月から6か月ほど待つことがある）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">和歌山県は18歳未満の申請に診断書を挙げていますが、ほかの3自治体の公式ページの一覧に診断書の記載はありません。写真の大きさも異なるため、撮影や受診の前に窓口でご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">等級の区分は自治体によって異なる</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">療育手帳は法律に定めがなく、各自治体が運用している制度です。横浜市と沖縄県は、A1（最重度）・A2（重度）・B1（中度）・B2（軽度）の4区分です。横浜市が示す知能指数の目安は次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[320px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>区分</th><th className={th}>横浜市の目安</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>A1（最重度）</th><td className={td}>20以下</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>A2（重度）</th><td className={td}>21以上35以下</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>B1（中度）</th><td className={td}>36以上50以下</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>B2（軽度）</th><td className={td}>51以上75以下</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">厚生労働省の資料によると、等級の区分は全国で2段階から7段階まであり、4段階としている判定機関が54.3%で最も多くなっています（平成30年度の調査）。また、判定機関の約80%が、おおむねIQ70または75を上限としています。判定は知能指数だけでなく、日常生活での適応の状況なども含めて総合的に行われます。判定方法の統一に向けた検討は続いており、令和7年度から9年度にかけて、モデル自治体で新しい評価尺度を試行する予定とされています（令和7年6月の資料による）。</p>

      <h2 className="mt-10 text-xl font-bold">療育手帳を持つ18歳未満の子どもは約34万人</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">福祉行政報告例によると、療育手帳の交付台帳に登載されている人は全国で{n(T.all)}人、このうち18歳未満は{n(T.u18)}人（{pct(T.u18, T.all)}%）です（{S.asOf}時点）。令和2年度末から令和6年度末までの4年間で、18歳以上は{grow(2)}%の増加、18歳未満は{grow(1)}%の増加でした。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>年度末</th><th className={th}>18歳未満</th><th className={th}>18歳以上</th></tr></thead>
          <tbody>{Y.map((r) => (<tr key={r[0]} className="border-b border-[var(--line)]"><td className={td}>{r[0]}</td><td className={td}>{n(r[1])}人</td><td className={td}>{n(r[2])}人</td></tr>))}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">手帳を持つ人に占める18歳未満の割合を都道府県別に計算すると、最も高い{top[0].pref}が{pct(top[0].u18, top[0].all)}%、最も低い{bottom[0].pref}が{pct(bottom[0].u18, bottom[0].all)}%でした（指定都市の人数は、所在する都道府県に含めています）。</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {[{ t: "18歳未満の割合が高い順", L: top }, { t: "18歳未満の割合が低い順", L: bottom }].map((g) => (
          <div key={g.t} className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>{g.t}</th><th className={th}>割合（18歳未満の人数）</th></tr></thead>
              <tbody>{g.L.map((r) => (<tr key={r.pref} className="border-b border-[var(--line)]"><td className={td}>{r.pref}</td><td className={td}>{pct(r.u18, r.all)}%（{n(r.u18)}人）</td></tr>))}</tbody>
            </table>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">差の理由は統計からは分かりません。地域の年齢構成や判定基準が異なるため、この割合は手帳の取りやすさを示すものではありません。</p>

      <h2 className="mt-10 text-xl font-bold">受給者証と療育手帳の違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>療育手帳</th><th className={th}>通所受給者証</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>目的</th><td className={td}>知的障害と判定された人が、各種の支援を受けやすくするための手帳</td><td className={td}>児童発達支援・放課後等デイサービスなどを利用するための証明書</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>決める機関</th><td className={td}>18歳未満は児童相談所などが判定</td><td className={td}>市区町村が支給を決定</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象</th><td className={td}>知的障害があると判定された人</td><td className={td}>支援が必要と市区町村が認めた子ども（手帳や診断名は必須ではない）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>見直し</th><td className={td}>再判定の時期が指定される場合がある</td><td className={td}>有効期間があり、続けて利用するには更新が必要</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">2つは別の手続きのため、片方を申請してももう片方は交付されません。通所の利用を急ぐ場合は、手帳の判定を待たずに受給者証の相談を進められるかを窓口でご確認ください。手続きは<Link href="/guide/" className="link">受給者証の取り方</Link>、手帳がない場合の確認書類は<Link href="/guide/gray-zone/" className="link">グレーゾーンと療育</Link>、更新は<Link href="/guide/jukyushasho-koushin/" className="link">受給者証の更新</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">手帳があると利用できる主な制度</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>税の控除</strong>：児童相談所などの判定により知的障害者とされた人は、所得税・住民税の障害者控除の対象です。重度と判定された人は特別障害者とされます。</li>
        <li>・<strong>特別児童扶養手当の手続き</strong>：重度の記載がある療育手帳を提示すると、認定に必要な診断書の提出を省略できます。金額と所得制限は<Link href="/guide/teate/" className="link">障害児の手当</Link>をご覧ください。</li>
        <li>・<strong>自治体独自の支援</strong>：医療費の助成や日中一時支援などで、手帳の有無や区分を要件にしている自治体があります。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">上の2つは厚生労働省の資料に挙げられている例です。受けられる支援は等級と自治体によって異なります。</p>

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
        <li>・横浜市「愛の手帳（療育手帳）の交付」 <a href="https://www.city.yokohama.lg.jp/kenko-iryo-fukushi/fukushi-kaigo/fukushi/annai/techo/ai.html" target="_blank" rel="noopener noreferrer" className="link">city.yokohama.lg.jp</a>（2026年12月26日確認）</li>
        <li>・和歌山県「療育手帳の取得について」 <a href="https://www.pref.wakayama.lg.jp/prefg/040402/d00153016.html" target="_blank" rel="noopener noreferrer" className="link">pref.wakayama.lg.jp</a>（2026年12月26日確認）</li>
        <li>・広島市「療育手帳の取得手続き」 <a href="https://www.city.hiroshima.lg.jp/faq/fukushi/1001584/1028096/1011004.html" target="_blank" rel="noopener noreferrer" className="link">city.hiroshima.lg.jp</a>（2026年12月26日確認）</li>
        <li>・沖縄県「療育手帳」 <a href="https://www.pref.okinawa.lg.jp/kyoiku/shogaifukushi/1025155/1007715.html" target="_blank" rel="noopener noreferrer" className="link">pref.okinawa.lg.jp</a>（2026年12月26日確認）</li>
        <li>・厚生労働省「療育手帳の在り方の検討状況について」（社会保障審議会障害者部会 第147回 資料2・令和7年6月26日） <a href="https://www.mhlw.go.jp/content/12201000/001509397.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・厚生労働省「令和6年度福祉行政報告例の概況」表2（年次推移） <a href="https://www.mhlw.go.jp/toukei/saikin/hw/gyousei/24/dl/kekka_gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・厚生労働省「令和6年度福祉行政報告例の概況」統計表2（都道府県別・当サイトで集計） <a href="https://www.mhlw.go.jp/toukei/saikin/hw/gyousei/24/dl/toukei_itiran.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月26日確認）</li>
        <li>・こども家庭庁「障害児通所給付費に係る通所給付決定事務等について」（令和7年4月・熊本県が掲載） <a href="https://www.pref.kumamoto.jp/uploaded/attachment/280442.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月26日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/" className="link">→ 受給者証の取り方と料金の上限</Link>
        {" ／ "}
        <Link href="/guide/teate/" className="link">→ 障害児の手当</Link>
        {" ／ "}
        <Link href="/guide/gray-zone/" className="link">→ グレーゾーンと療育</Link>
      </p>
      <SourceNote />
    </main>
  );
}
