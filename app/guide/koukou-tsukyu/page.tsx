import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import K from "@/data/koukou-stats.json";

// 公立高校の通級の集計（文部科学省の調査・scripts/build-koukou-stats.py）
const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const T = K.tsukyu;
const by = [...T.prefs].sort((a, b) => b.ari / b.gakko - a.ari / a.gakko);

export const metadata: Metadata = {
  title: "高校の通級とは｜対象・単位の扱いと都道府県別の利用者がいる学校の割合",
  description:
    "高校の通級（通級による指導）は平成30年度に始まり、公立高校では2,864人が利用しています。対象となる障害、年間7単位までの単位の扱い、始まるまでの流れ、青森県と静岡県の決まり、通級の利用者がいる公立高校の都道府県別の割合を公的資料で整理しました。",
  alternates: { canonical: "/guide/koukou-tsukyu/" },
};

const faqs = [
  {
    "q": "高校の通級はどの学校でも受けられますか？",
    "a": "受けられる学校は限られます。2025年3月31日時点で、通級の利用者がいる公立高校は3,473校のうち473校です。志望校で実施しているかは、学校または教育委員会にご確認ください。"
  },
  {
    "q": "通級を受けると卒業が遅れますか？",
    "a": "通級で修得した単位は、年間7単位を超えない範囲で卒業に必要な単位に加えることができます。ほかの授業に替えて受ける場合は、その科目の単位が不足しないかを学校にご確認ください。"
  },
  {
    "q": "中学校で特別支援学級に在籍していても、高校で通級を利用できますか？",
    "a": "高校入学後の状態をもとに、学校が対象かどうかを判断します。中学校での在籍だけで決まるものではありません。知的障害のみの場合は対象としないと定めている県もあるため、出願前に高校へご相談ください。"
  },
  {
    "q": "高校に特別支援学級はありますか？",
    "a": "文部科学省の特別支援教育資料に載っている特別支援学級は、小学校・中学校・義務教育学校のものです。高校段階では、通級による指導のほか、特別支援学校の高等部が主な選択肢になります。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 高校の通級
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">高校の通級とは（対象・単位・都道府県別の状況）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>高校でも、通常の学級に在籍しながら通級による指導を受けられます。ただし、実施している学校は限られます。</strong>通級を利用する生徒がいる公立高校は、全国で{n(T.ari)}校（{pct(T.ari, T.gakko)}%）です（{T.at}時点）。都道府県による差も大きいため、志望校で受けられるかを出願前にご確認ください。
      </p>

      <h2 className={h2}>高校の通級で受ける指導</h2>
      <p className={p}>高校の通級は、学校教育法施行規則の改正により平成30年4月に始まりました。大部分の授業を通常の学級で受け、一部の時間に、障害による学習上・生活上の困難を改善・克服するための指導を受けます。内容は、特別支援学校の「自立活動」に相当します。</p>
      <p className={p}>教科の補習ではありません。文部科学省の通知は、各教科の内容を取り扱う場合でも、単に学習の遅れを取り戻すための指導ではないことに注意するよう求めています。小・中学校を含む通級全体の仕組みは<Link href="/guide/tsukyu/" className="link">通級とは</Link>で説明しています。</p>

      <h2 className={h2}>対象となる生徒</h2>
      <p className={p}>対象は、言語障害、自閉症、情緒障害、弱視、難聴、学習障害（LD）、注意欠陥多動性障害（ADHD）などがあり、特別の指導を必要とする生徒です。公立高校で通級を利用している生徒の内訳は、次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>障害の種類</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
          <tbody>
            {Object.entries(T.shougai).map(([k, v]) => (<tr key={k} className={tr}><th className={`${td} text-left`}>{k}</th><td className={td}>{n(v)}人</td><td className={td}>{pct(v, T.nin)}%</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>自閉症とADHDで全体の約7割を占めます。青森県の実施要領は、知的障害のみがある生徒は対象としないと定めています。診断の有無だけで判断しない点は小・中学校と同じで、静岡県は障害の有無がはっきりしない場合も含むと案内しています。</p>

      <h2 className={h2}>単位と時間割の扱い</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>卒業に必要な単位に加えられる</strong>：修得した単位は、年間7単位を超えない範囲で、卒業に必要な単位数に加えることができます。</li>
        <li>・<strong>単位の認定には目標の達成が必要</strong>：個別の指導計画に従って履修し、設定した目標からみて満足できる成果と認められた場合に、単位が認定されます。</li>
        <li>・<strong>授業に加える方法と、替える方法がある</strong>：放課後などに追加する方法と、ほかの授業の一部に替える方法があります。</li>
        <li>・<strong>必履修科目とは替えられない</strong>：青森県の実施要領は、必履修教科・科目、特別活動、総合的な探究の時間などに替えることはできないとしています。替えられるのは選択教科・科目です。</li>
        <li>・<strong>替えた科目の単位は別に考える</strong>：同じ要領では、通級を受けたことで、替えた選択科目を受けたとみなすことはできないとされています。卒業に必要な単位が足りるかを、学校に確認してください。</li>
      </ul>

      <h2 className={h2}>通い方は自校通級が中心</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>通い方</th><th className={th}>内容</th><th className={th}>公立高校の利用者</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>自校通級</th><td className={td}>在籍する高校で受ける</td><td className={td}>{n(T.jiko)}人（{pct(T.jiko, T.nin)}%）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>巡回指導</th><td className={td}>担当する教員が在籍する高校を訪れて指導する</td><td className={td}>{n(T.junkai)}人（{pct(T.junkai, T.nin)}%）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>他校通級</th><td className={td}>別の高校などに通って受ける</td><td className={td}>{n(T.tako)}人（{pct(T.tako, T.nin)}%）</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>小・中学校と比べて、別の学校に通う他校通級は少なくなっています。青森県は県立高校の通級を自校通級と定め、静岡県は自校通級と巡回による指導を行い、他校通級を実施する予定は今のところないと案内しています。在籍する高校で実施していない場合に、ほかの高校へ通えるとは限りません。</p>

      <h2 id="pref" className={h2}>都道府県別：通級の利用者がいる公立高校の割合</h2>
      <p className={p}>文部科学省の調査をもとに、当サイトで都道府県別に集計しました。割合がもっとも高いのは{by[0].pref}（{pct(by[0].ari, by[0].gakko)}%）、次いで{by[1].pref}（{pct(by[1].ari, by[1].gakko)}%）、{by[2].pref}（{pct(by[2].ari, by[2].gakko)}%）です。もっとも低いのは{by[46].pref}（{pct(by[46].ari, by[46].gakko)}%）でした。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>都道府県</th><th className={th}>利用者がいる学校</th><th className={th}>公立高校の総数</th><th className={th}>割合</th><th className={th}>利用者数</th></tr></thead>
          <tbody>
            {T.prefs.map((r) => (<tr key={r.pref} className={tr}><th className={`${td} text-left`}>{r.pref}</th><td className={td}>{n(r.ari)}校</td><td className={td}>{n(r.gakko)}校</td><td className={td}>{pct(r.ari, r.gakko)}%</td><td className={td}>{n(r.nin)}人</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>指定都市の市立高校は、所在する道府県に含めました。そのため、指定都市を分けている文部科学省の資料とは割合が異なる道府県があります。表の学校数は、調査の時点で通級の利用者が在籍していた学校の数です。希望者がいれば実施できる学校は含まれていない可能性があります。</p>
      <p className={p}>公立高校の利用者は、前の年度の{n(T.r5nin)}人から{n(T.nin - T.r5nin)}人増え、利用者がいる学校も{n(T.r5ari)}校から{n(T.ari)}校に増えました。このほか、私立高校で{T.shiritsu}人が利用しています。</p>

      <h2 className={h2}>利用が決まるまでの流れ</h2>
      <p className={p}>文部科学省の通知は、次のような過程を参考に、各学校や地域の実態に合わせて進めるよう示しています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>学校説明会での説明</strong>：通級の内容や対象について説明を受けます。</li>
        <li>・<strong>生徒の情報の収集と観察</strong>：中学校からの引き継ぎや、入学後の様子をもとに状況を把握します。</li>
        <li>・<strong>生徒と保護者へのガイダンス</strong>：指導の内容や単位の扱いを確認します。</li>
        <li>・<strong>校内委員会などでの検討</strong>：必要に応じて教育委員会が支援します。青森県では、校内委員会などの検討を経て校長が決定します。</li>
        <li>・<strong>生徒・保護者との合意</strong>：本人が納得したうえで指導を始めます。</li>
      </ul>
      <p className={p}>対象かどうかは在籍する高校で判断されるため、中学校で通級を受けていても、高校で自動的に続くわけではありません。</p>

      <h2 className={h2}>志望校を選ぶときに確認したいこと</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>実施の有無</strong>：今年度に通級を行っているか、来年度も続ける予定か</li>
        <li>・<strong>時間帯</strong>：放課後か、授業の時間に替えるか。放課後の場合は部活動や送迎への影響</li>
        <li>・<strong>単位</strong>：通級の単位が卒業に必要な単位に含まれるか</li>
        <li>・<strong>引き継ぎ</strong>：中学校の個別の教育支援計画や個別の指導計画を、入学前に渡せるか</li>
        <li>・<strong>通級以外の配慮</strong>：座席、試験の時間、教材の形式など、通常の授業で受けられる配慮</li>
      </ul>

      <h2 className={h2}>放課後等デイサービスとの組み合わせ</h2>
      <p className={p}>高校生も、市区町村の決定を受ければ放課後等デイサービスを利用できます。通級が放課後に行われる場合は、到着の時刻が遅くなるため、事業所に受け入れの時間を確認しておくと安心です。18時以降も開いている事業所の数は<Link href="/guide/koukousei/" className="link">放課後等デイサービスと高校生</Link>で紹介しています。</p>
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
        <li>・文部科学省「令和6年度通級による指導実施状況調査結果」（令和8年7月・2025年3月31日時点） <a href="https://www.mext.go.jp/content/20260708-mxt_tokubetu02-000051133_01.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・文部科学省「令和5年度通級による指導実施状況調査の結果について（通知）」（令和7年7月16日） <a href="https://www.mext.go.jp/content/20250715-mxt_tokubetu01-000043733_5.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・文部科学省「学校教育法施行規則の一部を改正する省令等の公布について（通知）」（平成28年12月9日） <a href="https://www.mext.go.jp/a_menu/shotou/tokubetu/1387824.htm" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月29日確認）</li>
        <li>・文部科学省「特別支援教育資料（令和6年度）」第一部 データ編 <a href="https://www.mext.go.jp/content/20260127-mxt_tokubetu02-000046924-2r.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・学校教育法施行規則 第140条・第141条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322M40000080011" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月29日確認）</li>
        <li>・青森県教育委員会「通級による指導の手引〔新訂版〕実施手続等編」（令和7年3月） <a href="https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/tsuukyuutebiki_jisshitetsuduki.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.aomori.lg.jp（PDF）</a>（2026年12月29日確認）</li>
        <li>・静岡県「特別支援教育に関すること」（2026年2月18日更新） <a href="https://www.pref.shizuoka.jp/kodomokyoiku/school/kyoiku/1003777/1003792/1079535.html" target="_blank" rel="noopener noreferrer" className="link">pref.shizuoka.jp</a>（2026年12月29日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/tsukyu/" className="link">→ 通級とは</Link>
        {" ／ "}
        <Link href="/guide/koukousei/" className="link">→ 放課後等デイサービスと高校生</Link>
        {" ／ "}
        <Link href="/guide/sotsugyo-shinro/" className="link">→ 特別支援学校の卒業後の進路</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-shurui/" className="link">→ 受給者証の種類</Link>
      </p>
      <SourceNote />
    </main>
  );
}
