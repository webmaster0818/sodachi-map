import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX } from "@/lib/data";
import S from "@/data/nyusho-stats.json";

// 障害児入所施設の数（WAM NET・scripts/build-nyusho-stats.py）
const slugOf = Object.fromEntries(INDEX.prefs.map((x) => [x.pref, x.slug]));
const few = S.prefs.filter((x) => x.fukushi === 1).map((x) => x.pref);
const fewI = S.prefs.filter((x) => x.iryo === 1).map((x) => x.pref);

export const metadata: Metadata = {
  title: "障害児入所施設とは｜福祉型と医療型の違い・費用・都道府県別の施設数",
  description:
    "障害児入所施設は、障害のある子どもが生活しながら支援を受ける児童福祉施設です。福祉型と医療型の違い、措置と契約、児童相談所での手続き、費用の上限月額、入所できる年齢、都道府県別の施設数を、公的資料と公表データで整理しました。",
  alternates: { canonical: "/guide/nyusho-shisetsu/" },
};

const faqs = [
  {
    "q": "放課後等デイサービスの受給者証で入所できますか？",
    "a": "入所できません。放課後等デイサービスは市区町村が交付する通所受給者証、入所は都道府県などが交付する入所受給者証を使います。入所を希望する場合は、児童相談所への申請が必要です。"
  },
  {
    "q": "短い期間だけ預けることはできますか？",
    "a": "数日間の宿泊であれば、短期入所（ショートステイ）が選択肢になります。申請先は市区町村で、入所とは別の制度です。"
  },
  {
    "q": "入所中の面会や外泊はできますか？",
    "a": "入所の理由や施設によって扱いが異なります。契約による入所を考えている場合は、面会、外泊、行事への参加について、見学のときに施設へ確認してください。"
  },
  {
    "q": "空きのある施設はどこで分かりますか？",
    "a": "宮城県は、施設の所在地や空き状況を児童相談所に相談するよう案内しています。ほかの地域でも、まず住んでいる地域を担当する児童相談所に確認してください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 障害児入所施設
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">障害児入所施設とは（福祉型と医療型の違い・費用・施設数）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>障害児入所施設は、障害のある子どもが施設で生活しながら、日常生活や自立に必要な支援を受ける児童福祉施設です。</strong>福祉型と、治療も行う医療型があります。2026年4月1日時点で、18歳未満の子ども4,893人が福祉型に、2,226人が医療型に入所しています（こども家庭庁の速報値）。契約で入所する場合は、児童相談所に申請して支給決定を受けます。
      </p>

      <h2 className={h2}>福祉型と医療型の違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>比べる点</th><th className={th}>福祉型</th><th className={th}>医療型</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>支援の内容</th><td className={td}>保護、日常生活の基本的な動作や、自立に必要な知識・技能を身につけるための支援</td><td className={td}>福祉型の支援に加えて、治療を行う</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>施設の区分（主な対象）</th><td className={td}>知的障害児、自閉症児、盲児、ろうあ児、肢体不自由児</td><td className={td}>自閉症児、肢体不自由児、重症心身障害児</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>児童指導員・保育士の配置基準</th><td className={td}>知的障害児・自閉症児・盲児・ろうあ児の施設は子ども4人に1人以上、肢体不自由児の施設は3.5人に1人以上</td><td className={td}>自閉症児の施設は6.7人に1人以上、肢体不自由児の施設は乳幼児10人・少年20人に1人以上</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>医療型と同じ支援は、国が指定する国立病院機構などの医療機関（指定発達支援医療機関）でも行われています。福祉型では、施設の区分と異なる障害のある子どもが入所していることもあります。</p>

      <h2 className={h2}>入所している子どもの人数と、措置・契約の割合</h2>
      <p className={p}>入所の方法には2つあります。「契約」は、保護者が申請して支給決定を受け、施設と契約する方法です。「措置」は、虐待や養育が難しいなどの事情があるときに、都道府県などの判断で入所する方法です。こども家庭庁の速報値（2026年4月1日時点）は次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>区分</th><th className={th}>福祉型</th><th className={th}>医療型</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>指定事業所数</th><td className={td}>225か所</td><td className={td}>212か所</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>18歳未満の子ども</th><td className={td}>4,893人</td><td className={td}>2,226人</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>うち措置</th><td className={td}>3,525人（72％）</td><td className={td}>747人（34％）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>うち契約</th><td className={td}>1,361人（28％）</td><td className={td}>1,479人（66％）</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>18歳以上で入所を続けている人</th><td className={td}>90人</td><td className={td}>108人</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>割合は、18歳未満の子どもの人数に対して当サイトで計算しました。福祉型は、資料の措置と契約の合計が子どもの人数より7人少なくなっています。医療型の数字には、指定発達支援医療機関が含まれます。福祉型は措置、医療型は契約による入所が多く、役割の違いが表れています。</p>
      <p className={p}>国民健康保険団体連合会の実績では、福祉型を契約で利用する子どもは2012年度の月平均1,870人から2025年度の1,250人へ、医療型は2,122人から1,640人へ減っています。</p>

      <h2 className={h2}>入所までの手続き（契約の場合）</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1. 相談する</strong>：児童相談所のほか、市区町村の障害福祉や子育て支援の窓口でも相談できます</li>
        <li>・<strong>2. 児童相談所に申請する</strong>：熊本県の医療型施設では、申請書、世帯全員の住民票と課税証明書、健康保険証の写し、手帳の写しなどを求めています。必要な書類は地域や施設によって異なります</li>
        <li>・<strong>3. 調査を受ける</strong>：子どもの心身の状況や、家庭の状況について確認があります。決定にあたっては児童相談所長の意見を聴くことが法律で定められています</li>
        <li>・<strong>4. 入所受給者証を受け取る</strong>：入所給付決定を受けると、期間が記載された受給者証が交付されます。医療型では、医療の受給者証も交付されます</li>
        <li>・<strong>5. 施設と契約して入所する</strong>：費用や生活の決まりについて説明を受け、契約します</li>
      </ul>
      <p className={p}>医療型では、施設の外来を受診し、診察の結果をもとに入所の方針が決まる場合があります。熊本県の施設には、子どもだけで入る単独入所と、保護者と一緒に入る家族入所があります。受給者証の種類は<Link href="/guide/jukyushasho-shurui/" className="link">受給者証の種類</Link>で整理しています。</p>

      <h2 className={h2}>費用：上限月額は通所と異なる</h2>
      <p className={p}>契約で入所する場合の利用者負担は原則1割で、世帯の所得に応じた上限月額があります。市町村民税の所得割が28万円未満の世帯の上限は、通所より高い9,300円です。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>世帯の所得の区分</th><th className={th}>入所の上限月額</th><th className={th}>通所の上限月額（参考）</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>生活保護・市町村民税が非課税</th><td className={td}>0円</td><td className={td}>0円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>市町村民税の所得割28万円未満</th><td className={td}>9,300円</td><td className={td}>4,600円</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>上記以外</th><td className={td}>3万7,200円</td><td className={td}>3万7,200円</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>満3歳になって初めての4月1日から就学までの3年間は、入所の利用者負担も無償化の対象です。食費や光熱水費などの実費は別にかかり、所得に応じた軽減があります。医療型では医療費の負担もあります。熊本県の医療型施設は、医療・福祉サービスの負担金と食費を合わせて月0円〜4万5,000円と案内しています。</p>
      <p className={p}>措置で入所した場合は、都道府県などが、保護者の負担能力に応じて費用の全部または一部を徴収することができます。金額は児童相談所に確認してください。通所の費用は<Link href="/guide/#cost" className="link">かかるお金（上限月額）</Link>をご覧ください。</p>

      <h2 className={h2}>何歳まで入所できるか</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>年齢</th><th className={th}>扱い</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>18歳になるまで</th><td className={td}>原則の対象年齢</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>18歳から20歳になるまで</th><td className={td}>引き続き入所しなければ福祉を損なうおそれがあると認められた場合は、継続できる</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>20歳から23歳になるまで</th><td className={td}>障害福祉サービスなどを使っても自立した生活が著しく難しいと認められた場合は、継続できる</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>大人になってからの生活の場は、障害者支援施設やグループホームなどに移ります。準備には時間がかかるため、早い時期から施設や児童相談所、相談支援事業所と話し合うことが大切です。<Link href="/guide/sotsugyo-shinro/" className="link">特別支援学校の卒業後の進路</Link>も参考になります。</p>

      <h2 className={h2}>都道府県別の施設数</h2>
      <p className={p}>公表データ（{S.surveyedAt}時点）に載っている施設を、当サイトで都道府県別に数えました。福祉型は{S.fukushi}か所、医療型は{S.iryo}か所で、すべての都道府県に両方の施設があります。福祉型が1か所だけの地域は{few.join("・")}、医療型が1か所だけの地域は{fewI.join("・")}です。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[300px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>都道府県</th><th className={th}>福祉型</th><th className={th}>医療型</th></tr></thead>
          <tbody>
            {S.prefs.map((r) => (<tr key={r.pref} className={tr}><th className={`${td} min-w-[5.5rem] text-left`}><Link href={`/area/${slugOf[r.pref]}/`} className="link">{r.pref}</Link></th><td className={td}>{r.fukushi}</td><td className={td}>{r.iryo}</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>同じ市区町村にあり、名称か事業所番号が同じ登録は1か所として数えました。登録を基にした数のため、上の速報値（福祉型225か所・医療型212か所）とは一致しません。盲児・ろうあ児を主な対象とする福祉型は全国に6か所ずつしかなく、住んでいる地域から離れた施設に入所する例があると、国の資料は指摘しています。</p>

      <h2 className={h2}>短期入所・放課後等デイサービスとの違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>比べる点</th><th className={th}>障害児入所施設</th><th className={th}>短期入所</th><th className={th}>放課後等デイサービス</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>使い方</th><td className={td}>施設で生活する</td><td className={td}>数日間泊まる</td><td className={td}>学校の後や休みの日に通う</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>申請先</th><td className={td}>児童相談所</td><td className={td}>市区町村</td><td className={td}>市区町村</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>根拠になる法律</th><td className={td}>児童福祉法</td><td className={td}>障害者総合支援法</td><td className={td}>児童福祉法</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>家庭での生活を続けながら休息の時間をつくりたい場合は、<Link href="/guide/tanki-nyusho/" className="link">短期入所</Link>や<Link href="/guide/nicchu-ichiji/" className="link">日中一時支援</Link>を先に検討する方法もあります。</p>

      <h2 className={h2}>今後の見直し</h2>
      <p className={p}>こども家庭庁の検討会は2026年4月に報告書をまとめ、福祉型の名称の変更（例として「こども発達支援ホーム」）や、障害の種別ごとに分かれた施設の区分の統一などを方向性として示しました。2026年10月時点では検討の段階で、決まった内容ではありません。</p>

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
        <li>・厚生労働省・こども家庭庁「障害児支援に係る報酬・基準について」（障害福祉報酬改定検討チーム 第65回・令和8年10月5日） <a href="https://www.mhlw.go.jp/content/12401000/001755910.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・児童福祉法（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月31日確認）</li>
        <li>・児童福祉法施行令（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/323CO0000000074" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月31日確認）</li>
        <li>・宮城県「障害児入所支援（障害児入所給付）のサービスを利用するには」（令和5年度） <a href="https://www.pref.miyagi.jp/documents/43478/r5service_4_21.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.miyagi.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・熊本県こども総合療育センター「入所のお手続き」 <a href="https://www.pref.kumamoto.jp/soshiki/41/109636.html" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp</a>（2026年12月31日確認）</li>
        <li>・熊本県「こども総合療育センターに入所される児童の保護者の方へ（家族入所用）」 <a href="https://www.pref.kumamoto.jp/uploaded/attachment/226365.pdf" target="_blank" rel="noopener noreferrer" className="link">pref.kumamoto.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・こども家庭庁「3歳から5歳までの障害のある子どもたちのための児童発達支援等の利用者負担が無償化されます」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/fbea17f8-33d0-4a70-8ea6-84f3402bad73/f9e036e2/20230929_policies_kokoseido_mushouka-new_01.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月31日確認）</li>
        <li>・WAM NET 障害福祉サービス等情報公表システム オープンデータ（福祉型・医療型障害児入所施設・2026年9月末時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a>（2026年12月31日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/tanki-nyusho/" className="link">→ 障害児の短期入所</Link>
        {" ／ "}
        <Link href="/guide/jukyushasho-shurui/" className="link">→ 受給者証の種類</Link>
        {" ／ "}
        <Link href="/guide/sotsugyo-shinro/" className="link">→ 特別支援学校の卒業後の進路</Link>
        {" ／ "}
        <Link href="/guide/iryoteki-care/" className="link">→ 医療的ケア児とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
