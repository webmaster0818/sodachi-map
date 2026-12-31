import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => Math.round((a / b) * 100);
// 土曜・日曜の利用時間を公表している事業所（WAM NET 公表データ・最新の版。00:00-00:00 は時間の記載なしとして除く）
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest);
const open = (v: string) => !!v && v !== "00:00-00:00";
const stat = (svc: "houday" | "jihatsu") => {
  const L = all.filter((f) => f.svc === svc);
  return { all: L.length, sat: L.filter((f) => open(f.sat)).length, sun: L.filter((f) => open(f.sun)).length };
};
const H = stat("houday");
const J = stat("jihatsu");

export const metadata: Metadata = {
  title: "受給者証の日数は月何日まで？｜原則の上限23日と4市町の支給基準を比較",
  description:
    "受給者証の日数（支給量）は市区町村が決め、国の事務処理要領では「月の日数から8日を引いた日数」、31日の月なら23日が原則の上限です。糸満市・大和郡山市など4市町の基準、複数の事業所を使うときの数え方、増やしたいときの進め方を整理しました。",
  alternates: { canonical: "/guide/nissuu/" },
};

const faqs = [
  {
    "q": "受給者証の日数はどこに書いてありますか？",
    "a": "通所受給者証の、障害児通所支援の種類と支給量を記載する欄に書かれています。国の事務処理要領では「○○日／月」のように、1か月あたりの日数で記載する例が示されています。読み方が分からない場合は、事業所や市区町村の窓口で確認できます。"
  },
  {
    "q": "使わなかった日数は翌月に繰り越せますか？",
    "a": "支給量は月を単位として決められているため、使わなかった日数を翌月の支給量に足すことはできません。"
  },
  {
    "q": "児童発達支援と放課後等デイサービスの日数は別々ですか？",
    "a": "別々に決まります。児童福祉法は、支給量を障害児通所支援の種類ごとに、月を単位として定めるとしています。それぞれの日数は、受給者証の記載をご確認ください。"
  },
  {
    "q": "支給量を超えて利用するとどうなりますか？",
    "a": "障害児通所給付費の対象は支給量の範囲内の利用に限られます。超えた分は給付の対象にならず、費用の全額が自己負担になる可能性があるため、必要な場合は事前に支給量の変更を相談してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 受給者証の日数
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">受給者証の日数（支給量）の決まり方と上限</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>放課後等デイサービスや児童発達支援を月に何日利用できるかは、市区町村が決めて受給者証に「支給量」として記載します。</strong>
        国の事務処理要領では、月の日数から8日を引いた日数（31日の月は23日）が原則の上限です。ただし、標準を月14日とする市や、手帳の有無で20日と10日に分ける市もあり、実際の日数は市区町村の基準とお子さんの状況によって異なります。
      </p>

      <h2 className="mt-10 text-xl font-bold">原則の上限は「月の日数から8日を引いた日数」</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">国の事務処理要領は、支給量を「適切な一月当たりの利用必要日数」として定めるとしたうえで、原則として各月の日数から8日を引いた日数を上限としています。計算すると次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>月の日数</th><th className={th}>原則の上限</th><th className={th}>当てはまる月</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>31日</th><td className={td}>23日</td><td className={td}>1月・3月・5月・7月・8月・10月・12月</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>30日</th><td className={td}>22日</td><td className={td}>4月・6月・9月・11月</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>28日（うるう年は29日）</th><td className={td}>20日（21日）</td><td className={td}>2月</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">お子さんの状態などから市区町村が必要と判断した場合は、原則の日数を超えて決定されることもあります。その場合は、支援の必要性を申請者や事業所に確認したうえで決めることになっています。なお、上限まで認められるという意味ではなく、実際の日数は、一人ひとりの状況をもとに市区町村が決めます。</p>

      <h2 className="mt-10 text-xl font-bold">4市町の支給基準の比較</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">支給基準は市区町村ごとに異なります。公開されている4市町の放課後等デイサービスの基準を並べました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>市町</th><th className={th}>基準の日数（月）</th><th className={th}>日数を分ける条件</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>糸満市（沖縄県）</th><td className={td}>標準14日</td><td className={td}>重度の手帳があり常時見守りを要する、医療的ケアが日常的に必要、保護者の就労などで居場所が必要なのに学童などを利用できない、といった要件に当たり、療育の効果が見込まれる場合は、月の日数から8日を引いた日数まで。長期休業中は4・7・12・1・3月が20日、8月が23日を上限に決定できる</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>大和郡山市（奈良県）</th><td className={td}>20日または10日</td><td className={td}>障害者手帳を所持している児童は20日、医師の診断書のみで利用している児童は10日が上限。令和8年4月から適用し、令和8年度は経過期間として柔軟に運用、本格的な運用は令和9年4月から</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>東員町（三重県）</th><td className={td}>月の日数から8日を引いた日数（最大23日）</td><td className={td}>利用計画案に書かれた必要量や理由をもとに、この範囲内で決定。超える場合は理由書を提出して審査を受ける</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>益城町（熊本県）</th><td className={td}>5日・5〜15日・23日以内</td><td className={td}>確定診断名がない場合は5日以内、確定診断名があり重度に当たらない場合は5〜15日、重度の場合（身体障害者手帳1・2級、療育手帳A1・A2など）は23日以内</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">手帳の有無で分ける市、標準の日数を決めて例外を認める市、国の原則をそのまま上限とする町と、考え方が分かれています。同じ状態のお子さんでも、住んでいる市区町村によって日数が変わる可能性があります。引っ越しの予定がある場合は、転居先の基準も確認しておくと安心です。</p>

      <h2 className="mt-10 text-xl font-bold">複数の事業所を利用するときの日数の数え方</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">支給量は、事業所ごとではなく、受給者証に記載されたサービスの種類ごとに決まります。2か所の放課後等デイサービスを利用する場合は、両方の利用日数を合計して支給量の範囲に収めます。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>計算例</strong>：支給量が月15日の場合、A事業所を週2日（月8〜9日）利用すると、B事業所で使えるのは残りの6〜7日です。</li>
        <li>・<strong>契約時</strong>：事業所ごとに契約日数を決めます。合計が支給量を超えないように、すでに契約している日数を伝えます。</li>
        <li>・<strong>利用料</strong>：2か所以上を利用して負担上限月額を超える可能性がある場合は、上限額管理の届出が必要です（<Link href="/guide/jougen-kanri/" className="link">利用者負担上限額管理とは</Link>）。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">日数を増やしたいときの進め方</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>理由を整理する</strong>：国の事務処理要領は、支給量をお子さんの発達に必要な支援の観点から判断するとしています。家族の就労支援や休息が主な目的の場合は、日中一時支援などの活用が案内されています。</li>
        <li>・<strong>利用計画案に書く</strong>：糸満市は、標準を超える日数を希望する場合、その理由と必要な日数を障害児支援利用計画案に記載するよう求めています。</li>
        <li>・<strong>相談支援事業所や窓口に相談する</strong>：年度の途中でも、支給量の変更を申請できます。更新の時期が近い場合は、更新と合わせて相談する方法もあります（<Link href="/guide/jukyushasho-koushin/" className="link">受給者証の更新</Link>）。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">土曜・日曜を含めて通えるか</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">平日だけでは支給量を使い切れない場合や、学校のある日は疲れやすい場合は、休日の利用も選択肢になります。公表データで土曜・日曜の利用時間を載せている事業所を数えました（{INDEX.surveyedAt}時点）。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>サービス</th><th className={th}>事業所数</th><th className={th}>土曜の時間を公表</th><th className={th}>日曜の時間を公表</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>放課後等デイサービス</th><td className={td}>{n(H.all)}</td><td className={td}>{n(H.sat)}（{pct(H.sat, H.all)}%）</td><td className={td}>{n(H.sun)}（{pct(H.sun, H.all)}%）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>児童発達支援</th><td className={td}>{n(J.all)}</td><td className={td}>{n(J.sat)}（{pct(J.sat, J.all)}%）</td><td className={td}>{n(J.sun)}（{pct(J.sun, J.all)}%）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">時間を公表していない事業所が、必ず休みとは限りません。地域ごとの事業所は<Link href="/area/" className="link">エリアから探す</Link>でご確認ください。</p>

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
        <li>・国の事務処理要領「障害児通所給付費に係る通所給付決定事務等について」令和7年4月（熊本県掲載） <a href="https://www.pref.kumamoto.jp/uploaded/attachment/280442.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・児童福祉法 第21条の5の3・第21条の5の7・第21条の5の8（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月24日確認）</li>
        <li>・糸満市「障害福祉サービス等 支給決定基準」（令和8年4月1日改正） <a href="https://www.city.itoman.lg.jp/uploaded/attachment/21084.pdf" target="_blank" rel="noopener noreferrer" className="link">city.itoman.lg.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・大和郡山市「放課後等デイサービスの支給決定基準の見直しについて」 <a href="https://www.city.yamatokoriyama.lg.jp/soshiki/syougaihukushika/syougaihukushi/shogaifukushi/4/service-inf/17196.html" target="_blank" rel="noopener noreferrer" className="link">city.yamatokoriyama.lg.jp</a>（2026年12月24日確認）</li>
        <li>・東員町「障がい福祉サービス支給決定基準」（令和8年4月1日施行） <a href="https://www.town.toin.lg.jp/material/files/group/1/shikyu_kijun.pdf" target="_blank" rel="noopener noreferrer" className="link">town.toin.lg.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・益城町「障がいの程度に応じた基準支給量」 <a href="https://www.town.mashiki.lg.jp/kiji0037492/3_7492_23607_up_r4xmtpdy.pdf" target="_blank" rel="noopener noreferrer" className="link">town.mashiki.lg.jp（PDF）</a>（2026年12月24日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/jougen-kanri/" className="link">→ 利用者負担上限額管理とは</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-koushin/" className="link">→ 受給者証の更新</Link>
        {" ／ "}
        <Link href="/guide/self-plan/" className="link">→ セルフプランとは</Link>
        {" ／ "}
        <Link href="/guide/heisa/" className="link">→ 事業所が閉鎖するときの手続き</Link>
      </p>
      <SourceNote />
    </main>
  );
}
