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
// こども家庭庁「令和7年 放課後児童クラブの実施状況」（令和7年5月1日現在）
const CLUB = { all: 25928, over18: 5617 + 14229 + 1912, over19: 1912, accept: 16710, sat: 23015, sun: 847, fee: 25296, feeUnder10k: 292 + 4381 + 6615 + 5048 + 4054 };
const pct1 = (a: number, b: number) => ((a / b) * 100).toFixed(1);

export const metadata: Metadata = {
  title: "放課後等デイサービスと学童の違い｜料金・時間・対象を公的データで比較",
  description:
    "放課後等デイサービスは障害のある子どもの発達支援、学童（放課後児童クラブ）は保護者が仕事などで留守の家庭の小学生の生活の場です。対象・費用・職員・終了時刻の違いと、障害のある子どもの受け入れ状況、併用の考え方を公的データで比べました。",
  alternates: { canonical: "/guide/gakudo/" },
};

const faqs = [
  {
    "q": "放課後等デイサービスは、共働きでなくても利用できますか？",
    "a": "利用できます。放課後等デイサービスは、支援が必要な障害児を対象とする制度で、保護者の就労は法律上の要件ではありません。市区町村が支援の必要性を確認して支給を決めます。"
  },
  {
    "q": "障害があると、学童は断られますか？",
    "a": "令和7年5月1日現在、全国のクラブの64.4%が障害のある子どもを受け入れています。一方で、受け入れの定員を設けているクラブもあるため、早めに市区町村やクラブへご相談ください。"
  },
  {
    "q": "学童と放課後等デイサービスの料金は、どちらが安いですか？",
    "a": "世帯の所得と利用するクラブによります。放課後等デイサービスは、市区町村民税の所得割が28万円未満の課税世帯で月4,600円が上限です。学童は月4,000～6,000円未満のクラブが最も多く、1万円未満が全体の約8割です。どちらもおやつ代などの実費が別にかかる場合があります。"
  },
  {
    "q": "放課後等デイサービスに通うと、学童は退所になりますか？",
    "a": "国のガイドラインは併行利用を想定しています。ただし、学童の利用日数の決まりは市区町村やクラブによって異なるため、併用できるかを事前にご確認ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 放課後等デイサービスと学童の違い
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスと学童の違い</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>放課後等デイサービスは障害のある子どもの発達を支援する福祉サービス、学童（放課後児童クラブ）は保護者が仕事などで昼間家庭にいない小学生の遊びと生活の場です。</strong>
        放課後等デイサービスの利用に保護者の就労は必要なく、学童の利用に受給者証は必要ありません。学童の{pct1(CLUB.accept, CLUB.all)}%は障害のある子どもを受け入れており、両方を併用する方法もあります。
      </p>

      <h2 className="mt-10 text-xl font-bold">対象・費用・職員の違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>放課後等デイサービス</th><th className={th}>学童（放課後児童クラブ）</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>根拠</th><td className={td}>児童福祉法 第6条の2の2（障害児通所支援）</td><td className={td}>児童福祉法 第6条の3第2項（放課後児童健全育成事業）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>目的</th><td className={td}>生活能力の向上のために必要な支援、社会との交流の促進など</td><td className={td}>適切な遊びと生活の場を与え、健全な育成を図ること</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>対象</th><td className={td}>就学している障害児（小学生から高校生年代）</td><td className={td}>保護者が労働等で昼間家庭にいない小学生</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>申込み</th><td className={td}>市区町村で通所受給者証を取得し、事業所と契約</td><td className={td}>市区町村またはクラブに申込み</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>利用できる日数</th><td className={td}>受給者証に書かれた支給量まで</td><td className={td}>クラブの開所日（原則として年250日以上）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>費用</th><td className={td}>費用の1割。上限は世帯の所得により月0円・4,600円・37,200円。おやつ代などは別</td><td className={td}>クラブごとの月額。4,000～6,000円未満が26.2%で最多</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>子どもの人数</th><td className={td}>定員10人の事業所が多い</td><td className={td}>1つの集団はおおむね40人以下</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>職員</th><td className={td}>児童指導員・保育士、児童発達支援管理責任者など。子ども10人まで2人以上</td><td className={td}>放課後児童支援員など。1つの集団に2人以上</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>計画</th><td className={td}>個別支援計画を作成</td><td className={td}>個別支援計画の作成は基準に定めなし</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">放課後等デイサービスの定員と職員の基準は<Link href="/guide/teiin/" className="link">放課後等デイサービスの定員</Link>、費用の区分は<Link href="/guide/" className="link">はじめての方へ</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">終了時刻は学童のほうが遅い傾向</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">放課後等デイサービスは WAM NET の公表データ（{INDEX.surveyedAt}時点）を当サイトで集計し、学童はこども家庭庁の調査（令和7年5月1日現在）の値を同じ区切りで並べました。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>放課後等デイサービス</th><th className={th}>学童</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>平日18時を過ぎて開いている</th><td className={td}>{pct(over18, E.length)}%</td><td className={td}>{pct(CLUB.over18, CLUB.all)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>平日19時を過ぎて開いている</th><td className={td}>{pct(over19, E.length)}%</td><td className={td}>{pct(CLUB.over19, CLUB.all)}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>土曜日に開いている</th><td className={td}>{pct(sat, all.length)}%</td><td className={td}>{pct(CLUB.sat, CLUB.all)}%（毎週ではないクラブを含む）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>日曜日に開いている</th><td className={td}>{pct(sun, all.length)}%</td><td className={td}>{pct(CLUB.sun, CLUB.all)}%（日曜日・祝日）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">放課後等デイサービスの平日の割合は時間を公表している{n(E.length)}か所、土曜日・日曜日は全{n(all.length)}か所に対するものです。土曜日・日曜日は、空欄の事業所を「開いていない」に含めているため、実際より低く出ている可能性があります。ちょうど18時に終わる事業所は「18時を過ぎて」に含めていません。学童は全{n(CLUB.all)}か所に対する割合です。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">保護者の帰宅が18時を過ぎる家庭では、放課後等デイサービスだけでは時間が足りないことがあります。<Link href="/late/" className="link">18時以降も開いている事業所</Link>を探すほか、学童や<Link href="/guide/nicchu-ichiji/" className="link">日中一時支援</Link>を組み合わせる方法もあります。</p>

      <h2 className="mt-10 text-xl font-bold">障害のある子どもの学童での受け入れ</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>令和7年5月1日現在</th><th className={th}>前年</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>受け入れているクラブ</th><td className={td}>16,710か所（64.4%）</td><td className={td}>16,165か所（63.1%）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>登録している障害のある子ども</th><td className={td}>72,230人（全登録児童の4.6%）</td><td className={td}>65,570人（4.3%）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>うち小学4～6年生</th><td className={td}>21,369人（29.6%）</td><td className={td}>19,067人（29.1%）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>受け入れ人数に定員を設けているクラブ</th><td className={td}>4,193か所（受け入れクラブの25.1%）</td><td className={td}>3,813か所（23.6%）</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">受け入れているクラブは増えていますが、約4分の1は障害のある子どもの受け入れに定員を設けています。また、障害のある子どもの利用を優先する取扱いをしている市町村は394で、クラブを実施している1,633市町村の24.1%です。国は、障害のある子どもの受け入れにあたり、専門的な知識のある職員を配置する費用を補助しています。職員を増やす仕組みは<Link href="/guide/kahai/" className="link">加配とは</Link>で説明しています。</p>

      <h2 className="mt-10 text-xl font-bold">併用する場合の考え方</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">こども家庭庁の放課後等デイサービスガイドライン（令和6年7月）は、放課後児童クラブなど一般のこども施策との併行利用や、移行に向けた支援を進めることを求めています。併用している場合は、事業所とクラブが支援の内容を共有し、連携して支援にあたることが重要とされています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>曜日で分ける</strong>：発達支援を受けたい曜日は放課後等デイサービス、ほかの曜日は学童を利用する方法です。</li>
        <li>・<strong>学童から移る・学童へ移る</strong>：ガイドラインは、どちらの方向に移る場合も、保護者の同意を得て支援の内容を引き継ぐよう求めています。</li>
        <li>・<strong>同じ日に両方を使う</strong>：迎えの場所や時間の調整が必要です。学童への迎えに対応しているかは、事業所にご確認ください。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">週に何日から登録できるか、休んだ日の料金の扱いは、クラブや市区町村によって決まりが異なるため、申込みの前にご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">どちらを選ぶか迷うとき</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>確認したいこと</th><th className={th}>放課後等デイサービスが候補</th><th className={th}>学童が候補</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>主な目的</th><td className={td}>発達や生活面の支援を受けたい</td><td className={td}>保護者の仕事中の居場所がほしい</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>集団の大きさ</th><td className={td}>少人数で過ごすほうが落ち着く</td><td className={td}>大きな集団の中でも過ごせる</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>時間</th><td className={td}>18時ごろまでに帰宅できる</td><td className={td}>18時を過ぎる日が多い</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>学年</th><td className={td}>中学生・高校生も利用したい</td><td className={td}>小学生の間の利用</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">この表は、制度の対象と公表データの傾向をもとに当サイトが整理した目安です。事業所やクラブによって状況は異なるため、見学のうえでお決めください。中学生以降の利用は<Link href="/guide/koukousei/" className="link">放課後等デイサービスと高校生</Link>をご覧ください。</p>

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
        <li>・こども家庭庁「令和7年 放課後児童健全育成事業（放課後児童クラブ）の実施状況」（令和7年5月1日現在） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/69799c33-85cb-44f6-8c70-08ed3a292ab5/c253a682/20251222_policies_kosodateshien_houkago-jidou_80.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・児童福祉法 第6条の2の2・第6条の3（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月27日確認）</li>
        <li>・放課後児童健全育成事業の設備及び運営に関する基準 第5条・第10条・第18条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/426M60000100063" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月27日確認）</li>
        <li>・指定通所支援基準（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月27日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン」（令和6年7月） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月27日確認）</li>
        <li>・内閣府「令和8年版 障害者白書」第3章第1節 <a href="https://www8.cao.go.jp/shougai/whitepaper/r08hakusho/zenbun/h2_03_01_01.html" target="_blank" rel="noopener noreferrer" className="link">cao.go.jp</a>（2026年12月27日確認）</li>
        <li>・東京都福祉局「障害福祉サービス及び障害児支援の利用者負担」 <a href="https://www.fukushi.metro.tokyo.lg.jp/shougai/shogai/futan" target="_blank" rel="noopener noreferrer" className="link">fukushi.metro.tokyo.lg.jp</a>（2026年12月27日確認）</li>
        <li>・WAM NET 障害福祉サービス等情報公表システムのオープンデータ（当サイトで集計・{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月27日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/nicchu-ichiji/" className="link">→ 日中一時支援とは</Link>
        {" ／ "}
        <Link href="/guide/kahai/" className="link">→ 加配とは</Link>
        {" ／ "}
        <Link href="/guide/sougei/" className="link">→ 放課後等デイサービスの送迎</Link>
      </p>
      <SourceNote />
    </main>
  );
}
