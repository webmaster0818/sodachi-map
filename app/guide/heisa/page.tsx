import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import V from "@/data/version-diff.json";

const n = (v: number) => v.toLocaleString();
// 公表データ2版の事業所番号の比較（scripts/build-version-diff.py）
const pct = ((V.gone / V.old) * 100).toFixed(1);
const rate = (r: { old: number; gone: number }) => ((r.gone / r.old) * 100).toFixed(1);

export const metadata: Metadata = {
  title: "放課後等デイサービスが閉鎖するとき｜事業所の義務と保護者が行う手続き",
  description:
    "放課後等デイサービスの事業所が閉鎖・休止するときは、1か月前までの届出と、利用を続けたい子どもの受け入れ先の調整が法律で義務付けられています。保護者が確認すること、次の事業所を探す手順、都道府県別の増減を整理しました。",
  alternates: { canonical: "/guide/heisa/" },
};

const faqs = [
  {
    "q": "閉鎖すると、受給者証は使えなくなりますか？",
    "a": "受給者証は市区町村が交付するもので、事業所が閉鎖しても、それだけで支給決定がなくなるものではありません。有効期間と支給日数を確認し、次の事業所との契約に使います。"
  },
  {
    "q": "事業所が受け入れ先を紹介してくれないときは、どうすればよいですか？",
    "a": "受け入れ先の調整は、法律で定められた事業者の義務です。都道府県知事は、調整を適正に行っていない事業者に勧告できます。市区町村の窓口か、事業所を指定した都道府県などに相談してください。"
  },
  {
    "q": "休止と廃止はどう違いますか？",
    "a": "廃止は事業をやめること、休止は一時的に事業を止めることです。休止の届出には予定期間を書くことになっているため、再開の見込みを事業所に確認できます。"
  },
  {
    "q": "このサイトに載っている事業所が閉鎖していることはありますか？",
    "a": "あります。公表データの時点より後に閉鎖した事業所は、すぐには反映されません。利用を考えるときは、事業所に直接連絡して、現在の受け入れ状況を確認してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 事業所が閉鎖するとき
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスが閉鎖するとき（事業所の義務と保護者の手続き）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>事業所は、閉鎖や休止の1か月前までに都道府県などへ届け出て、利用を続けたい子どもが別の事業所に移れるように調整する義務があります。</strong>保護者は、閉鎖の日と受け入れ先の候補を事業所に確認し、相談支援事業所や市区町村にも早めに連絡します。公表データを比べると、2026年3月末にあった事業所番号の{pct}％が、9月末には載っていませんでした。
      </p>

      <h2 className={h2}>事業所に義務付けられていること</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>義務</th><th className={th}>内容</th><th className={th}>根拠</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>事前の届出</th><td className={td}>廃止または休止の日の1か月前までに、都道府県知事などに届け出る</td><td className={td}>児童福祉法第21条の5の20</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>届出に書く内容</th><td className={td}>日付、理由、利用者への措置、引き続き利用を希望するかどうか、受け入れ先の事業者名など</td><td className={td}>児童福祉法施行規則第18条の35</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>受け入れ先の調整</th><td className={td}>届出の日の前1か月以内に利用していて、引き続き支援を希望する人のために、ほかの事業者などと連絡調整を行う</td><td className={td}>児童福祉法第21条の5の19</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>丁寧な説明</th><td className={td}>理由を丁寧に説明し、ほかの事業所を紹介するなど、影響を最小限に抑える</td><td className={td}>放課後等デイサービスガイドライン</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>1か月前という期限は、都道府県などへの届出の期限です。保護者への連絡の期限を定めたものではないため、連絡が閉鎖の間際になることもあります。都道府県や市区町村は、受け入れ先の調整が円滑に進むように、関係者への助言や援助を行うことができます。</p>

      <h2 className={h2}>閉鎖の連絡を受けたら確認すること</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>最後の利用日</strong>：廃止なのか休止なのか、いつまで利用できるのかを確かめます。休止の場合は再開の予定も聞きます。</li>
        <li>・<strong>受け入れ先の候補</strong>：事業所が紹介できる先と、空いている曜日、送迎の範囲を聞きます。</li>
        <li>・<strong>引き続き利用したいという希望</strong>：事業所は、希望の有無を届出に書きます。口頭だけでなく、メールなど記録が残る方法でも伝えておくと確実です。</li>
        <li>・<strong>支援の記録</strong>：個別支援計画の写しや、これまでの支援の経過を受け取れるかを確認します。次の事業所への引き継ぎに役立ちます。</li>
        <li>・<strong>費用の精算</strong>：最後の月の利用者負担、おやつ代などの実費、預けている物の返却を確認します。</li>
      </ul>

      <h2 className={h2}>次の事業所に移るまでの手順</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1. 相談する</strong>：<Link href="/guide/soudan-shien/" className="link">障害児相談支援</Link>を利用している場合は、担当の相談支援専門員に連絡します。利用していない場合は、市区町村の窓口に相談します。</li>
        <li>・<strong>2. 候補を探す</strong>：同じ市区町村だけでなく、隣の市区町村や学校の近くの事業所も候補に入れます。</li>
        <li>・<strong>3. 見学・体験をする</strong>：空いている曜日と送迎を先に確認すると、見学先を絞りやすくなります。</li>
        <li>・<strong>4. 新しい事業所と契約する</strong>：受給者証を持参します。四日市市は、支給決定日数の範囲内で利用する事業所を増やす場合、受給者証と事業者記入欄の冊子を新しい事業所に持参して契約すれば利用できると案内しています。</li>
      </ul>
      <p className={p}>必要な書類は市区町村によって異なるため、契約の前に窓口で確認してください。日数を増やしたい場合は、変更の申請と利用計画の見直しが必要になります。日数の決まり方は<Link href="/guide/nissuu/" className="link">受給者証の日数</Link>で説明しています。</p>
      <p className={p}>次の事業所がすぐに見つからないときは、<Link href="/guide/nicchu-ichiji/" className="link">日中一時支援</Link>や<Link href="/guide/gakudo/" className="link">学童（放課後児童クラブ）</Link>を利用できるかどうかも、市区町村に相談します。</p>

      <h2 className={h2}>公表データで見る事業所の入れ替わり</h2>
      <p className={p}>WAM NET の公表データの{V.from}版と{V.to}版を、放課後等デイサービスの事業所番号で比べました。{V.from}版にあった{n(V.old)}件のうち、{n(V.gone)}件（{pct}％）が{V.to}版に載っていません。一方で{n(V.added)}件が新しく載り、全体では{n(V.now - V.old)}件増えています。</p>
      <p className={p}><strong>載らなくなった番号の数は、閉鎖の件数ではありません。</strong>{n(V.gone)}件のうち{V.goneSameNameOrTel}件は、同じ名称または同じ電話番号の事業所が{V.to}版にあり、運営法人の変更や移転などで番号が変わった可能性があります。残りの{n(V.gone - V.goneSameNameOrTel)}件も、閉鎖のほか、公表の取りやめなどが含まれている可能性があります。</p>
      <p className={p}>全体の数が増えていても、地域によっては選択肢が減ります。{V.from}版に放課後等デイサービスが載っていて、{V.to}版では1件もなくなった市区町村は{V.citiesToZero.length}つありました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>都道府県</th><th className={th}>{V.from}</th><th className={th}>載らなくなった番号</th><th className={th}>新しく載った番号</th><th className={th}>{V.to}</th></tr></thead>
          <tbody>
            {V.prefs.map((r) => (<tr key={r.pref} className={tr}><th className={`${td} min-w-[5.5rem] text-left`}><Link href={`/area/${r.slug}/`} className="link">{r.pref}</Link></th><td className={td}>{n(r.old)}</td><td className={td}>{r.gone}（{rate(r)}％）</td><td className={td}>{r.added}</td><td className={td}>{n(r.now)}</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>割合は、{V.from}版の件数に対する、載らなくなった番号の割合です。件数の少ない県では、数件の違いで割合が大きく変わります。</p>

      <h2 className={h2}>利用する前に確認できること</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>お知らせの更新</strong>：公式サイトの更新が長く止まっていないかを見ます。更新がないだけで、閉鎖の予定があるとは判断できません。</li>
        <li>・<strong>職員の体制</strong>：職員の募集状況や、児童発達支援管理責任者が不在の期間がないかを、見学のときに尋ねます。</li>
        <li>・<strong>自己評価の公表</strong>：<Link href="/guide/jikohyouka/" className="link">自己評価の結果</Link>には、事業所が考えている課題と改善の取組が書かれています。</li>
        <li>・<strong>複数の事業所の利用</strong>：曜日を分けて2か所を利用していると、片方が閉鎖したときも、もう片方の利用を続けられます。</li>
      </ul>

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
        <li>・児童福祉法 第21条の5の19〜第21条の5の21・第21条の5の23（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2027年1月1日確認）</li>
        <li>・児童福祉法施行規則 第18条の35（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/323M40000100011" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2027年1月1日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン」（令和6年7月） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・四日市市「児童通所支援サービスの利用についての注意事項」 <a href="https://www.city.yokkaichi.lg.jp/www/contents/1576567962929/simple/chuuijikou.pdf" target="_blank" rel="noopener noreferrer" className="link">city.yokkaichi.lg.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・WAM NET 障害福祉サービス等情報公表システム オープンデータ（放課後等デイサービス・2026年3月末時点と2026年9月末時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2027年1月1日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/soudan-shien/" className="link">→ 障害児相談支援とは</Link>
        {" ／ "}
        <Link href="/guide/nissuu/" className="link">→ 受給者証の日数</Link>
        {" ／ "}
        <Link href="/guide/kujou/" className="link">→ 放課後等デイサービスの苦情の相談先</Link>
      </p>
      <SourceNote />
    </main>
  );
}
