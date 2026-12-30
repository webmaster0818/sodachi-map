import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => Math.round((a / b) * 100);
// 児童発達支援の平日の利用時間（WAM NET 公表データ・最新の版だけ）。放課後等デイサービスと同じ事業所番号＝就学後のサービスも行う事業所
const all = INDEX.prefs.flatMap((x) => loadPref(x.slug)).filter((f) => !f.notInLatest);
const houday = new Set(all.filter((f) => f.svc === "houday").map((f) => f.id));
const J = all.filter((f) => f.svc === "jihatsu");
const T = J.filter((f) => f.start !== null && f.end !== null);
const am = T.filter((f) => (f.start as number) <= 10).length;
const pmOnly = T.filter((f) => (f.start as number) >= 12).length;
const late17 = T.filter((f) => (f.end as number) >= 17).length;
const both = T.filter((f) => (f.start as number) <= 10 && (f.end as number) >= 17).length;
const multi = J.filter((f) => houday.has(f.id)).length;

export const metadata: Metadata = {
  title: "児童発達支援と保育園の併用｜通い方の3パターン・費用・園との連携",
  description:
    "児童発達支援は、保育園や幼稚園に通いながら利用できます。園の前後に通う方法と日を分ける方法、無償化の対象になる年齢、利用日数の決まり方、園に確認したいことを、国の調査・通知と公表データの集計で整理しました。",
  alternates: { canonical: "/guide/hoikuen-heiyo/" },
};

const faqs = [
  {
    "q": "保育園と児童発達支援を同じ日に利用できますか？",
    "a": "利用している例は多くあります。国の補助による2022年の調査では、園で過ごしたあとに事業所へ通う形が最も多い回答でした。途中で園を抜ける場合や、園へ迎えに来てもらう場合の扱いは園ごとに異なるため、事前に確認してください。"
  },
  {
    "q": "併用すると費用は二重にかかりますか？",
    "a": "満3歳になって初めての4月1日から就学までは、園の保育料と児童発達支援の利用者負担の両方が無償化の対象です。食費などの実費は別にかかります。無償化の対象になる前は、園の保育料と児童発達支援の利用者負担がそれぞれかかります。"
  },
  {
    "q": "申請の前に園へ伝えたほうがよいですか？",
    "a": "申請先は市区町村ですが、園にも早めに伝えることをおすすめします。登園時刻や送迎の調整が必要になるほか、園での様子を共有すると、事業所が支援の内容を考えやすくなります。"
  },
  {
    "q": "保育園に通っていると、利用できる日数は減りますか？",
    "a": "日数は市区町村が子どもの状況をもとに決めます。園に通っていることの扱いは市区町村の基準によるため、園の利用日数と希望する通い方を窓口で伝えて確認してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 児童発達支援と保育園の併用
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">児童発達支援と保育園の併用（通い方・費用・園との連携）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>児童発達支援は、保育園・幼稚園・認定こども園に在籍したまま利用できます。</strong>国の事務処理要領も、保育所や幼稚園に在籍しながら専門的な支援を受ける必要がある子どもを、対象の例に挙げています。通い方は、園の前後に通う方法と、園に行く日と事業所に行く日を分ける方法が中心です。満3歳になって初めての4月1日から就学までの3年間は、両方とも無償化の対象になります。
      </p>

      <h2 className={h2}>併用している子どもがいる保育所は約65％</h2>
      <p className={p}>保育所等に在園する障害のある子どもの併行通園について、令和6年度の調査研究では、回答した5,560施設のうち3,592施設（64.6％）が「いる」と答えました。「いない」は33.5％、「把握していない」は1.9％です。園に通いながら児童発達支援を使うことは、珍しいことではありません。</p>
      <p className={p}>こども家庭庁と文部科学省も、2026年11月12日の事務連絡で、保育所等と児童発達支援を併行利用する子どもが増えているとして、園と事業所に連携を求めています。</p>

      <h2 className={h2}>通い方の主なパターン</h2>
      <p className={p}>令和4年度の調査研究は、事業所に、園などと併用している子どもの1日の過ごし方を尋ねています。人数を合計すると次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>過ごし方</th><th className={th}>子どもの人数</th><th className={th}>割合</th><th className={th}>向いている場合の例</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>先に園、そのあと事業所</th><td className={td}>14,164人</td><td className={td}>38％</td><td className={td}>降園後や午後の時間に通える</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>日によって園か事業所のどちらか</th><td className={td}>10,553人</td><td className={td}>29％</td><td className={td}>1日を通して支援を受けたい、移動を減らしたい</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>先に事業所、そのあと園</th><td className={td}>4,944人</td><td className={td}>13％</td><td className={td}>午前中のほうが落ち着いて過ごせる</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>決まっていない・その他</th><td className={td}>7,280人</td><td className={td}>20％</td><td className={td}>土曜だけ通う、園を途中で抜けて戻る など</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>割合は、当サイトが人数の合計36,941人から計算しました。放課後等デイサービスの事業所の回答と、放課後児童クラブなどとの併用も含む数字です。「向いている場合の例」は、当サイトで整理した目安です。</p>
      <p className={p}>同じ調査の聞き取りでは、年少までは午前に事業所、午後に園へ通い、年中以降は午前に園、午後に事業所へ通う例がありました。児童発達支援を週2日、幼稚園を週3日とし、子どもの負担を見ながら日数の割合を変える事業所もあります。</p>

      <h2 className={h2}>公表データで見る：午前と夕方に開いている事業所</h2>
      <p className={p}>どのパターンを選べるかは、事業所の利用時間で決まります。平日の開始と終了の時刻が分かる児童発達支援{n(T.length)}か所を集計しました（{INDEX.surveyedAt}時点）。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>利用時間</th><th className={th}>事業所数</th><th className={th}>割合</th><th className={th}>合う通い方</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>10時までに始まる</th><td className={td}>{n(am)}</td><td className={td}>{pct(am, T.length)}％</td><td className={td}>事業所のあとに園、または日を分ける</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>17時以降まで開いている</th><td className={td}>{n(late17)}</td><td className={td}>{pct(late17, T.length)}％</td><td className={td}>園のあとに事業所</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>上の両方に当てはまる</th><td className={td}>{n(both)}</td><td className={td}>{pct(both, T.length)}％</td><td className={td}>午前・夕方のどちらも検討できる</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>12時以降に始まる</th><td className={td}>{n(pmOnly)}</td><td className={td}>{pct(pmOnly, T.length)}％</td><td className={td}>園のあとに事業所</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>開いている時間と、受け入れの枠がある時間は同じとは限りません。1回の支援の長さと、希望する曜日・時間帯の空きを事業所に確認してください。都道府県別の夕方・土曜の数は、<Link href="/guide/gray-zone/" className="link">グレーゾーンと療育</Link>のページに掲載しています。</p>
      <p className={p}>児童発達支援{n(J.length)}か所のうち{n(multi)}か所（{pct(multi, J.length)}％）は、同じ事業所番号で放課後等デイサービスも行っています。就学後も続けて通いたい場合は、小学生の受け入れについても見学のときに聞いておくと安心です。</p>

      <h2 className={h2}>費用：年齢によって変わる</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>時期</th><th className={th}>児童発達支援の利用者負担</th><th className={th}>園の保育料</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>無償化の前（0〜2歳児クラスの時期）</th><td className={td}>原則1割。世帯の所得に応じて月0円・4,600円・3万7,200円が上限</td><td className={td}>市区町村や園が定める額</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>満3歳になって初めての4月1日から就学まで</th><td className={td}>無償</td><td className={td}>無償化の対象（園の種類により上限がある場合があります）</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>無償化のための新しい手続きは必要ありません。事業所に年齢を伝えて、対象になっているかを確認します。食費、教材費などの実費は、無償化のあとも支払います。</p>
      <p className={p}>自治体が独自に負担を軽くしている場合もあります。東京都は、0〜2歳の子どもの児童発達支援などの利用者負担を給付し、実質0円にする制度を設けています。申請が必要なため、都内にお住まいの方は東京都や区市町村の案内をご確認ください。</p>

      <h2 className={h2}>利用を始めるまでの流れ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1. 園に相談する</strong>：園での様子、通わせたい曜日と時間、送迎の方法を話し合います</li>
        <li>・<strong>2. 市区町村の窓口で申請する</strong>：園に通っていること、希望する日数を伝えます。手続きの全体は<Link href="/guide/" className="link">はじめての方へ</Link>にまとめています</li>
        <li>・<strong>3. 事業所を見学する</strong>：園の予定に合う時間帯に空きがあるか、園への送迎に対応しているかを確認します</li>
        <li>・<strong>4. 受給者証を受け取り、契約する</strong>：利用できるのは、受給者証に書かれた日数の範囲内です。<Link href="/guide/nissuu/" className="link">受給者証の日数</Link>は市区町村によって基準が異なります</li>
        <li>・<strong>5. 園と事業所で情報を共有する</strong>：支援の目標や、園で困っている場面を伝え合います</li>
      </ul>

      <h2 className={h2}>園に確認したいこと</h2>
      <p className={p}>次の項目は、国の決まりではなく園や市区町村の運用で変わります。申請の前に確認しておくと、通い方を決めやすくなります。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>登園・降園の時刻</strong>：途中からの登園や、早めの降園ができるか</li>
        <li>・<strong>事業所の送迎車への引き渡し</strong>：保護者以外が迎えに来る場合の手続き</li>
        <li>・<strong>給食</strong>：園を途中で抜ける日や、午後から登園する日の扱い</li>
        <li>・<strong>休む日の保育料・在籍の扱い</strong>：事業所に通うために園を休む日が続く場合の扱い</li>
        <li>・<strong>行事と重なる日</strong>：園の行事を優先したい日の調整</li>
      </ul>

      <h2 className={h2}>園での支援を受けたいとき</h2>
      <p className={p}>通う場所を増やすことが子どもの負担になる場合は、支援員が園を訪ねる<Link href="/guide/hoikusho-houmon/" className="link">保育所等訪問支援</Link>という方法もあります。園の中で職員を手厚くする仕組みは、<Link href="/guide/kahai/" className="link">加配</Link>のページで説明しています。</p>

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
        <li>・国の事務処理要領「障害児通所給付費に係る通所給付決定事務等について」令和7年4月（熊本県掲載） <a href="https://www.pref.kumamoto.jp/uploaded/attachment/280442.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・厚生労働省・こども家庭庁「障害児支援に係る報酬・基準について」（障害福祉報酬改定検討チーム 第65回・令和8年10月5日） <a href="https://www.mhlw.go.jp/content/12401000/001755910.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・「障害児の保育所等への移行支援の実態把握に係る調査研究」報告書（令和4年度障害者総合福祉推進事業・厚生労働省掲載） <a href="https://www.mhlw.go.jp/content/12200000/001113446.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・こども家庭庁・文部科学省 事務連絡「保育所等と児童発達支援との連携について」（令和8年11月12日・船橋市掲載） <a href="https://www.city.funabashi.lg.jp/jigyou/fukushi_kosodate/002/03/p145856_d/fil/R081112shien.pdf" target="_blank" rel="noopener noreferrer" className="link">city.funabashi.lg.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・こども家庭庁「3歳から5歳までの障害のある子どもたちのための児童発達支援等の利用者負担が無償化されます」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/fbea17f8-33d0-4a70-8ea6-84f3402bad73/f9e036e2/20230929_policies_kokoseido_mushouka-new_01.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・東京都福祉局「児童発達支援事業所等利用支援事業（利用料の無償化）」 <a href="https://www.fukushi.metro.tokyo.lg.jp/ja/shougai/nichijo/syougaizi/dainishimushouka" target="_blank" rel="noopener noreferrer" className="link">fukushi.metro.tokyo.lg.jp</a>（2026年12月31日確認）</li>
        <li>・WAM NET 障害福祉サービス等情報公表システム オープンデータ（児童発達支援・放課後等デイサービス・{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月31日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/service/jidou-hattatsu/" className="link">→ 児童発達支援とは</Link>
        {" ／ "}
        <Link href="/guide/hoikusho-houmon/" className="link">→ 保育所等訪問支援とは</Link>
        {" ／ "}
        <Link href="/guide/itsukara/" className="link">→ 療育はいつから</Link>
        {" ／ "}
        <Link href="/guide/kougaku-tsusho/" className="link">→ 高額障害児通所給付費とは</Link>
        {" ／ "}
        <Link href="/area/" className="link">→ エリアから事業所を探す</Link>
      </p>
      <SourceNote />
    </main>
  );
}
