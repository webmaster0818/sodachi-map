import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => Math.round((a / b) * 100);
// 放課後等デイサービスがある市区町村のうち、2か所以上・5か所以上ある市区町村（WAM NET 公表データ・最新の版。指定都市は区ごと）
const byCity = new Map<string, number>();
for (const p of INDEX.prefs) {
  for (const f of loadPref(p.slug)) {
    if (f.svc !== "houday" || f.notInLatest) continue;
    const k = `${p.slug}/${f.city}`;
    byCity.set(k, (byCity.get(k) ?? 0) + 1);
  }
}
const counts = [...byCity.values()];
const c2 = counts.filter((v) => v >= 2).length;
const c5 = counts.filter((v) => v >= 5).length;

export const metadata: Metadata = {
  title: "利用者負担上限額管理とは｜放デイ2か所以上・きょうだい利用の手続きと計算例",
  description:
    "利用者負担上限額管理は、放課後等デイサービスなどを2か所以上、またはきょうだいで利用するときに、支払いの合計を負担上限月額までに収める仕組みです。対象になる世帯、4,600円の世帯の計算例、届出の流れを国の事務処理要領と神戸市の資料で整理しました。",
  alternates: { canonical: "/guide/jougen-kanri/" },
};

const faqs = [
  {
    "q": "届出をしないとどうなりますか？",
    "a": "事業所どうしで負担額を調整できないため、それぞれの事業所で上限まで請求され、合計が上限月額を超えるおそれがあります。2か所目の事業所と契約するときに、すでに利用している事業所があることを伝えてください。"
  },
  {
    "q": "保護者が毎月計算する必要はありますか？",
    "a": "ありません。計算と事業所間の連絡は上限額管理事業所が行います。保護者は、作成された結果票の内容を確認します。"
  },
  {
    "q": "上限額管理を頼むと料金はかかりますか？",
    "a": "上限額管理を行った事業所には、報酬として上限額管理加算が設けられています。利用者負担は加算を含む費用の1割ですが、上限月額を超えて支払うことはありません。"
  },
  {
    "q": "上限額管理事業所は途中で変えられますか？",
    "a": "変えられます。「利用者負担上限額管理事務依頼（変更）届出書」に受給者証を添えて、市区町村に提出してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 利用者負担上限額管理
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">利用者負担上限額管理とは（対象・計算例・手続き）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>利用者負担上限額管理とは、複数の事業所の利用料を合計し、世帯の負担上限月額を超えないように事業所の間で調整する仕組みです。</strong>
        同じ月に2か所以上の事業所を利用する場合や、きょうだいで利用する場合が対象です。保護者は、上限額管理を行う事業所を決め、届出書を受給者証と一緒に市区町村へ提出します。毎月の計算は事業所が行います。
      </p>

      <h2 className="mt-10 text-xl font-bold">上限額管理が必要になる世帯</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">国の事務処理要領では、利用者負担が負担上限月額を超える可能性があると市区町村が認めた人のうち、次のどちらかに当たる場合を対象としています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>同じ月に2か所以上の事業所を利用する</strong>：事業所番号が異なる事業所が対象です。月の途中で事業所を変えた場合も含みます。</li>
        <li>・<strong>きょうだいで利用している</strong>：同じ世帯の複数の子どもの負担額を合計すると、上限を超える場合です。きょうだいが1か所の事業所だけを利用していても対象になります。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">対象になると、受給者証の「利用者負担上限額管理対象者該当の有無」の欄に「該当」と記載されます。負担上限月額が0円の世帯や、就学前の無償化の対象期間にあるお子さんは、管理の必要がありません。上限月額の区分（0円・4,600円・37,200円）は、<Link href="/guide/#cost" className="link">かかるお金（上限月額）</Link>をご覧ください。</p>

      <h2 className="mt-10 text-xl font-bold">計算例：上限月額4,600円の世帯</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">負担額の合計が上限を超えたときは、上限額管理事業所から先に徴収し、残りを総費用額の多い事業所の順に徴収します。以下は仕組みを示すための仮の金額です。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>例</th><th className={th}>1割の負担額</th><th className={th}>実際に支払う額</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>1人で3か所を利用<br />（A が上限額管理事業所）</th><td className={td}>A 3,000円<br />B 2,500円<br />C 1,200円<br />合計 6,700円</td><td className={td}>A 3,000円<br />B 1,600円<br />C 0円<br />合計 4,600円</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>きょうだいで2か所を利用<br />（A が上限額管理事業所）</th><td className={td}>兄（A）4,000円<br />弟（B）3,000円<br />合計 7,000円</td><td className={td}>兄（A）4,000円<br />弟（B）600円<br />合計 4,600円</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>1人で2か所を利用<br />（A が上限額管理事業所）</th><td className={td}>A 2,000円<br />B 1,500円<br />合計 3,500円</td><td className={td}>A 2,000円<br />B 1,500円<br />合計 3,500円（上限に届かないため調整なし）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">調整の対象は、サービスの利用者負担（1割負担）の部分です。おやつ代や教材費などの実費は上限額管理の対象にならず、別に支払います。</p>

      <h2 className="mt-10 text-xl font-bold">手続きの流れ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>① 事業所を決める</strong>：契約している事業所の中から上限額管理事業所を決めます。複数ある場合は、原則として契約日数の多い事業所です。障害児相談支援のモニタリングが毎月の世帯は、相談支援事業所が担当します。</li>
        <li>・<strong>② 届出書を作る</strong>：「利用者負担上限額管理事務依頼（変更）届出書」に、保護者と事業所がそれぞれ記入します。</li>
        <li>・<strong>③ 市区町村に提出する</strong>：届出書に受給者証を添えて提出すると、受給者証に上限額管理事業所の名前が記載されます。</li>
        <li>・<strong>④ 事業所に受給者証を見せる</strong>：上限額管理事業所と、ほかに利用している事業所の両方に提示します。</li>
        <li>・<strong>⑤ 毎月、結果を確認する</strong>：事業所が作成した「利用者負担上限額管理結果票」の内容を確認します。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">毎月の計算は事業所どうしで行います。各事業所が翌月3日までに負担額を上限額管理事業所へ伝え、上限額管理事業所が翌月6日までに結果を返します。このため、前月分の支払額が決まるのは翌月に入ってからになります。</p>

      <h2 className="mt-10 text-xl font-bold">きょうだいで利用するときの注意点</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>上限は子どもごとではなく世帯で1つ</strong>：神戸市の資料では、2人の受給者証にそれぞれ4,600円と記載されていても、世帯の合計が4,600円以内となるように管理すると説明しています。</li>
        <li>・<strong>利用している事業所をすべて伝える</strong>：神戸市は、きょうだいの決定時期が異なると受給者証に「複数障害児あり」と記載されない場合があるとして、保護者に直接確認するよう事業所に求めています。</li>
        <li>・<strong>管理する事業所を1つにそろえる</strong>：きょうだいで上限額管理事業所が異なる場合は、変更の手続きが必要です。</li>
        <li>・<strong>自治体独自の軽減も確認する</strong>：神戸市のように、国の基準より低い上限月額を設けている自治体があります。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">2か所以上を利用できる地域はどのくらいあるか</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">公表データで放課後等デイサービスがある市区町村を数えると、{n(counts.length)}市区町村のうち2か所以上あるのは{n(c2)}（{pct(c2, counts.length)}%）、5か所以上あるのは{n(c5)}（{pct(c5, counts.length)}%）でした（{INDEX.surveyedAt}時点・指定都市は区ごとに集計）。多くの地域で、曜日ごとに事業所を使い分けることが選択肢になります。2か所目を契約するときは、上限額管理の届出も忘れずに行ってください。</p>

      <h2 className="mt-10 text-xl font-bold">障害福祉サービスも利用している場合</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">短期入所などの障害福祉サービスと、放課後等デイサービスなどの障害児通所支援は制度が別のため、上限額管理もそれぞれで行います。世帯の負担額の合計が基準額を超えた場合は、高額障害福祉サービス等給付費などとして、あとから払い戻しを受けられることがあります。対象や申請方法は市区町村の窓口でご確認ください。</p>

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
        <li>・国の事務処理要領「障害児通所給付費に係る通所給付決定事務等について」令和7年4月 第6「利用者負担の上限額管理事務」（熊本県掲載） <a href="https://www.pref.kumamoto.jp/uploaded/attachment/280442.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第24条・第71条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月24日確認）</li>
        <li>・神戸市「利用者負担上限額管理事務」 <a href="https://www.city.kobe.lg.jp/a95295/jogenkanri.html" target="_blank" rel="noopener noreferrer" className="link">city.kobe.lg.jp</a>（2026年12月24日確認）</li>
        <li>・神戸市「利用者負担上限額管理事務（複数児）マニュアル」令和7年4月 <a href="https://www.city.kobe.lg.jp/documents/60671/2025jogenkanri_manual_kyodai.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kobe.lg.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・神戸市「利用者負担上限額管理を行う際の“徴収順序”について」令和7年6月 <a href="https://www.city.kobe.lg.jp/documents/60671/jimurenraku_jogenkanri_202506.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kobe.lg.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・杉並区「利用者負担上限額管理事業所の登録・変更の届出について」 <a href="https://www.city.suginami.tokyo.jp/s036/8190.html" target="_blank" rel="noopener noreferrer" className="link">city.suginami.tokyo.jp</a>（2026年12月24日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/#cost" className="link">→ かかるお金（上限月額）</Link>
        {" ／ "}
        <Link href="/guide/nissuu/" className="link">→ 受給者証の日数</Link>
        {" ／ "}
        <Link href="/guide/teate/" className="link">→ 障害児の手当</Link>
        {" ／ "}
        <Link href="/guide/kougaku-tsusho/" className="link">→ 高額障害児通所給付費とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
