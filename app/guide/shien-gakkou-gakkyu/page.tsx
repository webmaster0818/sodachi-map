import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";
import S from "@/data/school-stats.json";

// 学校の学びの場の集計（文部科学省の調査・scripts/build-school-stats.py）
const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const N = S.nation;
const rate = (r: { gakkyu: number; gakkoShoChu: number }) => r.gakkyu / (r.gakkyu + r.gakkoShoChu);
const byRate = [...S.prefs].sort((a, b) => rate(b) - rate(a));
const sumG = S.prefs.reduce((s, r) => s + r.gakkyu, 0);
const sumS = S.prefs.reduce((s, r) => s + r.gakkoShoChu, 0);
// 放課後等デイサービスの事業所数（WAM NET 公表データ・最新の版）
const houday = new Map(INDEX.prefs.map((x) => [x.pref, { slug: x.slug, count: loadPref(x.slug).filter((f) => f.svc === "houday" && !f.notInLatest).length }]));

export const metadata: Metadata = {
  title: "特別支援学校と特別支援学級の違い｜対象・1学級の人数・決め方と都道府県別の人数",
  description:
    "特別支援学校は障害の程度が法令の基準に当たる子どものための学校、特別支援学級は小・中学校などに置かれる少人数の学級です。対象、1学級の人数、学ぶ内容、決め方の違いと、都道府県別の在籍者数を文部科学省の資料から整理しました。",
  alternates: { canonical: "/guide/shien-gakkou-gakkyu/" },
};

const faqs = [
  {
    "q": "療育手帳がないと、特別支援学校や特別支援学級に入れませんか？",
    "a": "対象かどうかは、手帳の有無ではなく、障害の状態や必要な支援の内容などから総合的に判断されます。国の基準にも、手帳を持っていることは挙げられていません。提出する書類は、お住まいの教育委員会にご確認ください。"
  },
  {
    "q": "特別支援学級の子どもは、通常の学級でも授業を受けられますか？",
    "a": "交流及び共同学習として、通常の学級で授業を受けることがあります。ただし文部科学省は、原則として週の授業時数の半分以上を目安に、特別支援学級で授業を行うこととしています。大半の時間を通常の学級で過ごせる場合は、学びの場の変更を検討することとされています。"
  },
  {
    "q": "高校にも特別支援学級はありますか？",
    "a": "学校教育法では高等学校にも特別支援学級を置くことができるとされていますが、文部科学省の資料に、高等学校の特別支援学級の在籍者は計上されていません。中学校卒業後は、特別支援学校の高等部や、通級による指導を行う高等学校などが選択肢になります。"
  },
  {
    "q": "特別支援学校は遠くても通えますか？",
    "a": "通学の方法は学校によって異なり、スクールバスの運行や寄宿舎の有無にも差があります。見学の際に、自宅からの経路と所要時間、放課後の送迎とあわせてご確認ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 特別支援学校と特別支援学級の違い
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">特別支援学校と特別支援学級の違い</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>特別支援学校は、障害の程度が法令の基準に当たる子どもを対象とした独立した学校です。特別支援学級は、地域の小学校・中学校などの中に置かれる少人数の学級です。</strong>
        1学級の人数の基準は、特別支援学校の小・中学部が6人（重複障害の学級は3人）、特別支援学級が8人です。どちらで学ぶかは、保護者の意見を聴いたうえで、市区町村の教育委員会が判断します。
      </p>

      <h2 className={h2}>特別支援学校と特別支援学級の比較</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>項目</th><th className={th}>特別支援学校</th><th className={th}>特別支援学級</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>置かれる場所</th><td className={td}>独立した学校。幼稚部・小学部・中学部・高等部がある（学校によって異なる）</td><td className={td}>地域の小学校・中学校・義務教育学校など</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>対象</th><td className={td}>視覚障害・聴覚障害・知的障害・肢体不自由・病弱（身体虚弱を含む）で、障害の程度が学校教育法施行令第22条の3に当たる子ども</td><td className={td}>知的障害・肢体不自由・病弱と身体虚弱・弱視・難聴・言語障害・自閉症と情緒障害の子ども</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>1学級の人数の基準</th><td className={td}>小・中学部6人、高等部8人（重複障害の学級は3人）</td><td className={td}>8人</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>1学級の平均人数</th><td className={td}>{(N.gakkoShoChuNin / N.gakkoShoChuKumi).toFixed(1)}人（小・中学部）</td><td className={td}>{(N.gakkyuNin / N.gakkyuKumi).toFixed(1)}人</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>学ぶ内容</th><td className={td}>小・中学校などに準ずる教育と、障害による困難を克服し自立を図るための指導（自立活動）</td><td className={td}>障害の状態に応じた特別の教育課程。自立活動を取り入れる</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>通常の学級との関わり</th><td className={td}>居住する地域の学校との交流及び共同学習</td><td className={td}>同じ学校の通常の学級との交流及び共同学習。週の授業時数の半分以上は特別支援学級で学ぶことが原則</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>全国の設置数</th><td className={td}>{n(N.gakkoKou)}校（分校を含む）</td><td className={td}>{n(N.gakkyuKou)}校に設置</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>在籍者数</th><td className={td}>{n(N.gakkoShoChuNin)}人（小・中学部。幼稚部と高等部を含めると{n(N.gakkoNin)}人）</td><td className={td}>{n(N.gakkyuNin)}人</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>平均人数は、文部科学省の資料にある在籍者数を学級数で割り、当サイトで計算しました。人数と学校数は{S.zaisekiAt}時点の国公私立の合計です。</p>

      <h2 className={h2}>対象となる障害の程度の違い</h2>
      <p className={p}>知的障害と肢体不自由を例に、国の基準を比べると次のとおりです。特別支援学校の基準は政令、特別支援学級の基準は文部科学省の通知に示されています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>障害</th><th className={th}>特別支援学校</th><th className={th}>特別支援学級</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>知的障害</th><td className={td}>他人との意思疎通が困難で、日常生活で頻繁に援助を必要とする程度。または、その程度には達しないものの、社会生活への適応が著しく困難なもの</td><td className={td}>他人との意思疎通に軽度の困難があり、日常生活で一部援助が必要で、社会生活への適応が困難である程度</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>肢体不自由</th><td className={td}>補装具を使っても、歩行や筆記など日常生活の基本的な動作が不可能または困難な程度。または、常時の医学的な観察指導を必要とする程度</td><td className={td}>補装具によっても、歩行や筆記など日常生活の基本的な動作に軽度の困難がある程度</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>自閉症や情緒障害は、特別支援学級の対象に含まれています。特別支援学校の対象として法令に挙げられている5つの障害には、発達障害の区分がありません。知的障害などをあわせ持ち、その程度が基準に当たる場合に、特別支援学校の対象になります。</p>
      <p className={p}>基準に当たる場合でも、必ず特別支援学校に入学するわけではありません。教育上必要な支援の内容や地域の体制なども含めて、総合的に判断されます。</p>

      <h2 className={h2}>特別支援学級には自閉症・情緒障害の学級が多い</h2>
      <p className={p}>特別支援学級の在籍者{n(N.gakkyuNin)}人のうち、自閉症・情緒障害の学級が{n(N.gakkyuJiheiJocho)}人（{pct(N.gakkyuJiheiJocho, N.gakkyuNin)}%）、知的障害の学級が{n(N.gakkyuChiteki)}人（{pct(N.gakkyuChiteki, N.gakkyuNin)}%）です。この2つで全体の{pct(N.gakkyuJiheiJocho + N.gakkyuChiteki, N.gakkyuNin)}%を占めます。学区の学校に希望する種類の学級がないこともあるため、設置の状況を教育委員会に確認する必要があります。</p>
      <p className={p}>自治体独自の取り扱いもあります。三鷹市の自閉症・情緒障害の学級は小学2年生から6年生が対象で、入学前のお子さんは、原則として入学後の様子を踏まえて相談すると案内されています。</p>

      <h2 className={h2}>都道府県別：特別支援学級と特別支援学校の在籍者数</h2>
      <p className={p}>公立の特別支援学級（小・中・義務教育学校）と、公立の特別支援学校（小・中学部）の在籍者を合わせた人数のうち、特別支援学級で学ぶ割合を計算しました。全国では{pct(sumG, sumG + sumS)}%です。もっとも高いのは{byRate[0].pref}（{pct(byRate[0].gakkyu, byRate[0].gakkyu + byRate[0].gakkoShoChu)}%）、もっとも低いのは{byRate[46].pref}（{pct(byRate[46].gakkyu, byRate[46].gakkyu + byRate[46].gakkoShoChu)}%）でした。</p>
      <div className="mt-3 max-h-[560px] overflow-auto">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>都道府県</th><th className={th}>特別支援学級</th><th className={th}>特別支援学校（小・中学部）</th><th className={th}>特別支援学級の割合</th><th className={th}>放課後等デイサービス</th></tr></thead>
          <tbody>
            {S.prefs.map((r) => {
              const h = houday.get(r.pref);
              return (<tr key={r.pref} className={tr}><th className={`${td} text-left`}>{r.pref}</th><td className={td}>{n(r.gakkyu)}人</td><td className={td}>{n(r.gakkoShoChu)}人</td><td className={td}>{pct(r.gakkyu, r.gakkyu + r.gakkoShoChu)}%</td><td className={td}>{h ? <Link href={`/area/${h.slug}/`} className="link">{n(h.count)}か所</Link> : "－"}</td></tr>);
            })}
          </tbody>
        </table>
      </div>
      <p className={p}>差の理由は、この資料からは分かりません。割合が低い東京都では、<Link href="/guide/tsukyu/" className="link">通級による指導</Link>の利用者が全国でもっとも多く、学びの場の使われ方が地域によって異なることがうかがえます。放課後等デイサービスの数は、公表データ（{INDEX.surveyedAt}時点）の件数です。</p>

      <h2 className={h2}>どちらにするかの決め方</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>就学相談を受ける</strong>：入学の前年度に、市区町村の教育委員会や園を通じて申し込みます。時期と流れは<Link href="/guide/shugaku-soudan/" className="link">就学相談の流れ</Link>で説明しています。</li>
        <li>・<strong>両方を見学する</strong>：学級の人数、教室の環境、通学の方法、放課後の過ごし方を確かめます。松山市は、特別支援学校と特別支援学級で迷っている場合に両方の見学をすすめています。</li>
        <li>・<strong>話し合って決める</strong>：専門家の意見も踏まえて話し合い、最終的に市区町村の教育委員会が決定します。</li>
      </ul>
      <p className={p}>入学後に、特別支援学級から特別支援学校へ、またはその反対に変わることもできます。文部科学省の通知は、学びの場は固定したものではなく、発達の程度や適応の状況に応じて柔軟に転学できることを、関係者の共通理解とすることが適当としています。</p>

      <h2 className={h2}>放課後等デイサービスはどちらでも利用できる</h2>
      <p className={p}>放課後等デイサービスの対象は、在籍する学校や学級の種類では決まりません。特別支援学校、特別支援学級、通常の学級のいずれに通っていても、市区町村から通所受給者証の交付を受ければ利用できます。学校への迎えに対応する範囲は事業所ごとに異なるため、通う学校の名前を伝えて確認すると確実です。申請の手順は<Link href="/guide/" className="link">受給者証の取り方</Link>をご覧ください。</p>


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
        <li>・文部科学省「特別支援教育資料（令和6年度）第一部 データ編」（2024年5月1日時点・当サイトで集計） <a href="https://www.mext.go.jp/content/20260127-mxt_tokubetu02-000046924-2r.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「2．特別支援教育の現状」 <a href="https://www.mext.go.jp/a_menu/shotou/tokubetu/002.htm" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月25日確認）</li>
        <li>・学校教育法 第72条・第75条・第81条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000026" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月25日確認）</li>
        <li>・学校教育法施行令 第2条・第5条・第11条・第14条・第18条の2・第22条の3（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/328CO0000000340" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月25日確認）</li>
        <li>・文部科学省「障害のある児童生徒等に対する早期からの一貫した支援について（通知）」（平成25年10月4日） <a href="https://www.mext.go.jp/a_menu/shotou/tokubetu/material/1340331.htm" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月25日確認）</li>
        <li>・文部科学省「特別支援学級及び通級による指導の適切な運用について（通知）」（令和4年4月27日） <a href="https://www.mext.go.jp/content/20220428-mxt_tokubetu01-100002908_1.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「特別支援学級及び通級による指導の適切な運用について（通知）Q&amp;A」 <a href="https://www.mext.go.jp/content/20221102-mxt_tokubetu02-100002908_1.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「障害のある子供の教育支援の手引」第1編・第2編（令和3年6月） <a href="https://www.mext.go.jp/content/20210629-mxt_tokubetu01-000016487_01.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「令和6年度通級による指導実施状況調査結果」（令和8年7月・2025年3月31日時点） <a href="https://www.mext.go.jp/content/20260708-mxt_tokubetu02-000051133_01.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・三鷹市教育委員会「小学校就学相談説明会」資料 <a href="https://www.city.mitaka.lg.jp/c_service/117/attached/attach_117292_3.pdf" target="_blank" rel="noopener noreferrer" className="link">city.mitaka.lg.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・松山市教育委員会「就学に向けた相談の流れ」（令和8年度） <a href="https://www.city.matsuyama.ehime.jp/kurashi/kosodate/gakkokyoiku/tokubetusienn.files/r8soudannagare.pdf" target="_blank" rel="noopener noreferrer" className="link">city.matsuyama.ehime.jp（PDF）</a>（2026年12月25日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/tsukyu/" className="link">→ 通級とは</Link>
        {" ／ "}
        <Link href="/guide/shugaku-soudan/" className="link">→ 就学相談とは</Link>
        {" ／ "}
        <Link href="/guide/gouriteki-hairyo/" className="link">→ 学校の合理的配慮とは</Link>
        {" ／ "}
        <Link href="/guide/koukousei/" className="link">→ 放課後等デイサービスと高校生</Link>
      </p>
      <SourceNote />
    </main>
  );
}
