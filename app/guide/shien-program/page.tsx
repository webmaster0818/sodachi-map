import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest);
const urlStat = (svc: "houday" | "jihatsu") => {
  const L = all.filter((f) => f.svc === svc);
  const u = L.filter((f) => f.url).length;
  return { all: L.length, url: u, pct: Math.round((u / L.length) * 100) };
};
const S = { houday: urlStat("houday"), jihatsu: urlStat("jihatsu") };

export const metadata: Metadata = {
  title: "放課後等デイサービスの支援プログラムとは｜12の記載項目と見学前の読み方",
  description:
    "支援プログラムは、放課後等デイサービスや児童発達支援の事業所が作成・公表する支援内容の計画です。国の手引きが定める12の記載項目、公表の義務、保護者が見学前に読むときの確認点を整理しました。",
  alternates: { canonical: "/guide/shien-program/" },
};

const faqs = [
  {
    "q": "支援プログラムは利用する前でも見られますか？",
    "a": "広く公表することが求められているため、利用前でも確認できます。公式サイトで見つからない場合は、事業所に掲載場所をお問い合わせください。"
  },
  {
    "q": "支援プログラムの様式は決まっていますか？",
    "a": "こども家庭庁が参考様式を示していますが、事業所が工夫して別の形式で作成しても差し支えないとされています。そのため、事業所によって見た目や分量が異なります。"
  },
  {
    "q": "実際の支援が支援プログラムと違うと感じたときはどうすればよいですか？",
    "a": "まず事業所に説明を求めてください。国のガイドラインが示す保護者向けの評価表にも、公表されている支援プログラムと実際の支援内容が合っているかを尋ねる項目があります。"
  }
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <p className="text-xs text-[var(--ink-soft)]">
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 支援プログラムとは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスの支援プログラムとは（記載項目と読み方）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed"><strong>支援プログラムは、事業所がどのような支援を行うかを5つの領域と結び付けて示す計画で、公表が義務付けられています。</strong>営業時間、送迎の有無、家族への支援、主な行事まで12項目が載るため、見学前に事業所を比べる資料として使えます。事業所のホームページなどで公表されています。</p>

      <h2 className="mt-10 text-xl font-bold">支援プログラムに載っている12項目</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">こども家庭庁の手引きは、次の12項目を網羅するよう求めています。様式は自由で、ホームページに必要な内容を直接載せる形も認められています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">区分</th><th className="border-b border-[var(--line)] px-3 py-2">項目</th><th className="border-b border-[var(--line)] px-3 py-2">保護者が確認できること</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">基本情報</th><td className="px-3 py-2">事業所名・作成年月日</td><td className="px-3 py-2">内容がいつ作成・見直しされたか</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">基本情報</th><td className="px-3 py-2">法人（事業所）の理念・支援方針</td><td className="px-3 py-2">大切にしている考え方</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">基本情報</th><td className="px-3 py-2">営業時間</td><td className="px-3 py-2">運営規程に定める営業時間</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">基本情報</th><td className="px-3 py-2">送迎実施の有無</td><td className="px-3 py-2">送迎を行っているか。範囲や時間は事業所に確認する</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">支援内容</th><td className="px-3 py-2">本人支援の内容と5領域の関連</td><td className="px-3 py-2">どのような活動を、何のために行うか</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">支援内容</th><td className="px-3 py-2">家族支援（きょうだいへの支援を含む）</td><td className="px-3 py-2">保護者への相談対応などの取組</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">支援内容</th><td className="px-3 py-2">移行支援</td><td className="px-3 py-2">進学など生活の節目に向けた取組、事業所以外での活動</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">支援内容</th><td className="px-3 py-2">地域支援・地域連携</td><td className="px-3 py-2">地域の関係機関との連携</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">支援内容</th><td className="px-3 py-2">職員の質の向上に資する取組</td><td className="px-3 py-2">研修などの実施状況</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">支援内容</th><td className="px-3 py-2">主な行事等</td><td className="px-3 py-2">季節の活動や行事</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">5領域は「健康・生活」「運動・感覚」「認知・行動」「言語・コミュニケーション」「人間関係・社会性」です。各領域の位置付けは<Link href="/guide/ryouiku-shurui/" className="link">療育の種類</Link>で説明しています。表では、関連する項目を1行にまとめています。</p>

      <h2 className="mt-10 text-xl font-bold">見学の前に読むときの確認点</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>活動の具体性</strong>：5領域の説明だけでなく、実際の活動が書かれているかを見ます。</li>
        <li>・<strong>お子さんとの相性</strong>：集団の活動と個別の支援のどちらが中心かを読み取り、分からなければ見学で聞きます。</li>
        <li>・<strong>作成日</strong>：ガイドラインは、内容に変更があったときは速やかに公表することが望ましいとしています。日付が古い場合は、現在の内容と同じかを確認します。</li>
        <li>・<strong>サービスの種類</strong>：児童発達支援と放課後等デイサービスを一体的に行う事業所は、事業ごとに作成することになっています。利用したいサービスのものかを確かめます。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">個別支援計画との違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">項目</th><th className="border-b border-[var(--line)] px-3 py-2">支援プログラム</th><th className="border-b border-[var(--line)] px-3 py-2">個別支援計画（放課後等デイサービス計画）</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">対象</th><td className="px-3 py-2">事業所全体</td><td className="px-3 py-2">お子さん一人ひとり</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">内容</th><td className="px-3 py-2">事業所が行う支援の全体像</td><td className="px-3 py-2">お子さんの状況に応じた支援の目標や内容</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">公表</th><td className="px-3 py-2">インターネットなどで広く公表する</td><td className="px-3 py-2">公表するものではなく、保護者に説明される</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">支援プログラムの内容は、個々の個別支援計画につながるものと位置付けられています。</p>

      <h2 className="mt-10 text-xl font-bold">公表は義務で、未公表の事業所は報酬が減る</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">国の基準（平成24年厚生労働省令第15号）第26条の2は、事業所ごとに支援プログラムを策定し、インターネットの利用などの方法で公表することを定めています。この規定は第71条により、放課後等デイサービスにも準用されます。2025年3月末までは努力義務でしたが、4月からは公表が義務となりました。公表と都道府県への届出をしていない事業所には、基本報酬を所定単位数の85%で算定する「支援プログラム未公表減算」が適用されます。</p>

      <h2 className="mt-10 text-xl font-bold">支援プログラムの探し方</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">WAM NET の公表データには、支援プログラムの掲載先を示す項目がありません。まず事業所の公式サイトを探すことになりますが、公表データから当サイトが公式サイトを案内できるのは、放課後等デイサービス{n(S.houday.all)}事業所のうち{n(S.houday.url)}事業所（{S.houday.pct}%）、児童発達支援{n(S.jihatsu.all)}事業所のうち{n(S.jihatsu.url)}事業所（{S.jihatsu.pct}%）です（{INDEX.surveyedAt}時点）。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>公式サイトがある場合</strong>：お知らせや「情報公開」「自己評価」などのページに掲載されていることがあります。運営法人のサイトにまとめて載っている場合もあります。</li>
        <li>・<strong>見つからない場合</strong>：事業所に電話で「支援プログラムはどこで見られますか」と尋ねます。</li>
        <li>・<strong>見学のとき</strong>：書面で見せてもらい、気になる活動の進め方を質問します。</li>
      </ul>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">公式サイトの案内がないことは、支援プログラムを公表していないという意味ではありません。会報など、インターネット以外の方法で公表している場合もあります。</p>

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
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第26条の2・第71条・附則（e-Gov 法令検索） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン（令和6年7月）」と別添「支援プログラムの作成及び公表の手引き」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・兵庫県 障害児支援の事業者向け説明資料（令和8年4月作成・支援プログラム未公表減算） <a href="https://web.pref.hyogo.lg.jp/kf10/universal/documents/r7setumeisiryo_shougaiji.pdf" target="_blank" rel="noopener noreferrer" className="link">web.pref.hyogo.lg.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/service/houkago-day/" className="link">→ 放課後等デイサービスとは</Link>
        {" ／ "}
        <Link href="/guide/sougei/" className="link">→ 放課後等デイサービスの送迎</Link>
        {" ／ "}
        <Link href="/guide/center/" className="link">→ 児童発達支援センターとは</Link>
        {" ／ "}
        <Link href="/guide/itsukara/" className="link">→ 療育はいつから・何歳まで</Link>
        {" ／ "}
        <Link href="/guide/jikohyouka/" className="link">→ 放課後等デイサービスの自己評価</Link>
      </p>
      <SourceNote />
    </main>
  );
}
