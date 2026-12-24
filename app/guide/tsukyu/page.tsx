import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import S from "@/data/school-stats.json";

// 学校の学びの場の集計（文部科学省の調査・scripts/build-school-stats.py）
const n = (v: number) => v.toLocaleString();
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const N = S.nation;
const byTako = [...S.prefs].sort((a, b) => b.tako / b.tsukyu - a.tako / a.tsukyu);
const byJunkai = [...S.prefs].sort((a, b) => b.junkai / b.tsukyu - a.junkai / a.tsukyu);

export const metadata: Metadata = {
  title: "通級とは｜通級指導教室の対象・時間・通い方と都道府県別の自校通級の割合",
  description:
    "通級（通級による指導）は、通常の学級に在籍しながら、障害に応じた特別の指導を別の時間に受ける仕組みです。対象となる障害、週1〜8単位時間の目安、自校通級・他校通級・巡回指導の違いと、都道府県別の割合を文部科学省の最新の調査から整理しました。",
  alternates: { canonical: "/guide/tsukyu/" },
};

const faqs = [
  {
    "q": "通級と特別支援学級は何が違いますか？",
    "a": "在籍する学級が違います。通級は通常の学級に在籍したまま、決まった時間だけ特別の指導を受けます。特別支援学級は、その学級に在籍して学びます。文部科学省は、特別支援学級に在籍する児童生徒について、原則として週の授業時数の半分以上を目安に特別支援学級で授業を行うこととしています。"
  },
  {
    "q": "診断がなくても通級を利用できますか？",
    "a": "文部科学省の通知は、対象とするかどうかを医学的な診断の有無だけにとらわれず、総合的に判断するよう求めています。一方で、発達検査の結果や診断書の提出を求める自治体もあります。必要な書類は学校または教育委員会にご確認ください。"
  },
  {
    "q": "高校でも通級を受けられますか？",
    "a": "平成30年度から、高等学校でも通級による指導が行われています。令和6年度の利用者は国公私立の合計で2,930人です。実施している学校は限られるため、進学先を選ぶ際に、志望校または教育委員会へご確認ください。"
  },
  {
    "q": "通級はいつまで続けられますか？",
    "a": "一律の年数の決まりは、このページで確認した法令と通知にはありません。学びの場は固定されたものではなく、発達の程度や適応の状況に応じて見直すものとされています。終了や継続の時期は、学校と相談しながら決めることになります。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 通級とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">通級とは（通級指導教室の対象・時間・通い方）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>通級（通級による指導）とは、小学校・中学校・高等学校などの通常の学級に在籍しながら、障害に応じた特別の指導を受ける仕組みです。</strong>
        その指導を行う場が、一般に「通級指導教室」と呼ばれています。ほとんどの授業は在籍する学級で受け、小・中学校では週1〜8単位時間程度を通級にあてます。通級を利用している児童生徒は全国で{n(N.tsukyu)}人です（{S.tsukyuAt}時点）。
      </p>

      <h2 className={h2}>通級で受ける指導の内容</h2>
      <p className={p}>通級で行うのは、特別支援学校の「自立活動」に相当する指導です。文部科学省の手引は、障害による学習上・生活上の困難を改善・克服することを目的とし、教科の遅れを補うための指導ではないと説明しています。同省の調査資料には、次のような例が挙げられています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>発音の困難さ</strong>：口や舌の体操などを通して、自分の発音を意識して明瞭に話せるように指導する</li>
        <li>・<strong>読みの困難さ</strong>：カードなどを用いて、文字や単語、文を流暢に読めるように指導する</li>
        <li>・<strong>筆記の困難さ</strong>：ICT端末のキーボード入力やフリック入力など、自分に合った学び方ができるように指導する</li>
      </ul>

      <h2 className={h2}>対象となる児童生徒</h2>
      <p className={p}>学校教育法施行規則第140条と文部科学省の通知が、対象となる障害を定めています。通常の学級での学習におおむね参加でき、一部で特別な指導を必要とすることが前提です。実際に利用している人数は、次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>障害の種類</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
          <tbody>
            {Object.entries(N.shougai).map(([k, v]) => (<tr key={k} className={tr}><th className={`${td} text-left`}>{k}</th><td className={td}>{n(v)}人</td><td className={td}>{pct(v, N.tsukyu)}%</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>知的障害は、通級の対象に含まれていません。文部科学省の手引は、生活に結びつく具体的な内容を継続して指導する必要があり、一定の時間だけ取り出して行う指導にはなじまないためと説明しています。</p>
      <p className={p}>対象とするかどうかは、医学的な診断の有無だけで決めず、総合的に判断するよう通知で示されています。ただし、申込みの際に発達検査の結果や診断書を求める自治体もあります。</p>

      <h2 className={h2}>通級の時間数の目安</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>区分</th><th className={th}>標準となる時間数</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>小・中学校（言語障害・自閉症・情緒障害・弱視・難聴など）</th><td className={td}>年間35〜280単位時間（週1〜8単位時間程度）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>小・中学校（学習障害・注意欠陥多動性障害）</th><td className={td}>年間10〜280単位時間（下限は月1単位時間程度）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>高等学校</th><td className={td}>年間7単位を超えない範囲で、卒業に必要な単位に加えられる</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>通級の時間は、放課後など授業のない時間に加える方法と、ほかの授業の一部に替える方法があります。授業に替える場合は、その時間の学習内容をどのように補うかを、在籍する学級の担任に確認しておくと安心です。</p>

      <h2 className={h2}>自校通級・他校通級・巡回指導の違い</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>通い方</th><th className={th}>内容</th><th className={th}>利用者数</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>自校通級</th><td className={td}>在籍する学校の通級指導教室で受ける</td><td className={td}>{n(N.jiko)}人（{pct(N.jiko, N.tsukyu)}%）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>他校通級</th><td className={td}>別の学校の通級指導教室に通う</td><td className={td}>{n(N.tako)}人（{pct(N.tako, N.tsukyu)}%）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>巡回指導</th><td className={td}>通級の担当教員が、在籍する学校を訪れて指導する</td><td className={td}>{n(N.junkai)}人（{pct(N.junkai, N.tsukyu)}%）</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>在籍する学校に通級指導教室がない場合は、他校通級や巡回指導が選択肢になります。他校通級では移動の時間がかかり、保護者の送迎が必要になることもあります。文部科学省は、児童生徒の負担などを踏まえ、自校通級と巡回指導を一層推進することが望ましいとしています。</p>

      <h2 className={h2}>通い方の割合は都道府県で大きく異なる</h2>
      <p className={p}>調査結果をもとに、当サイトで都道府県別の割合を計算しました。他校通級の割合がもっとも高いのは{byTako[0].pref}（{pct(byTako[0].tako, byTako[0].tsukyu)}%）、もっとも低いのは{byTako[46].pref}（{pct(byTako[46].tako, byTako[46].tsukyu)}%）です。巡回指導の割合は{byJunkai[0].pref}（{pct(byJunkai[0].junkai, byJunkai[0].tsukyu)}%）と{byJunkai[1].pref}（{pct(byJunkai[1].junkai, byJunkai[1].tsukyu)}%）で高くなっています。人数は国公私立の小・中・高等学校の合計です。</p>
      <div className="mt-3 max-h-[560px] overflow-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>都道府県</th><th className={th}>利用者数</th><th className={th}>自校通級</th><th className={th}>他校通級</th><th className={th}>巡回指導</th></tr></thead>
          <tbody>
            {S.prefs.map((r) => (<tr key={r.pref} className={tr}><th className={`${td} text-left`}>{r.pref}</th><td className={td}>{n(r.tsukyu)}人</td><td className={td}>{pct(r.jiko, r.tsukyu)}%</td><td className={td}>{pct(r.tako, r.tsukyu)}%</td><td className={td}>{pct(r.junkai, r.tsukyu)}%</td></tr>))}
          </tbody>
        </table>
      </div>
      <p className={p}>同じ県の中でも市区町村によって設置の状況は異なります。お子さんの学校でどの通い方になるかは、学校または教育委員会にご確認ください。</p>

      <h2 className={h2}>利用者数の推移</h2>
      <p className={p}>通級を利用する児童生徒は、平成29年度の{n(N.h29)}人から令和6年度の{n(N.tsukyu)}人へ、約{(N.tsukyu / N.h29).toFixed(1)}倍に増えました。前の年度からは{n(N.tsukyu - N.r5)}人増えています。令和6年度の内訳は、小学校{n(N.sho)}人、中学校{n(N.chu)}人、高等学校{n(N.kou)}人です。平成30年度から高等学校と国立・私立学校が調査の対象に加わり、令和2年度からは調査の基準日も変わっているため、増加の幅は目安としてご覧ください。</p>

      <h2 className={h2}>通級を利用するまでの流れ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>在籍する学校に相談する</strong>：担任または特別支援教育コーディネーターが窓口になります。入学前の場合は、市区町村の<Link href="/guide/shugaku-soudan/" className="link">就学相談</Link>で相談します。</li>
        <li>・<strong>校内委員会などで必要性を検討する</strong>：学校での様子や検査の結果などをもとに検討されます。</li>
        <li>・<strong>教育委員会などが判断する</strong>：本人と保護者の意見、専門家の意見などを踏まえて決まります。</li>
        <li>・<strong>指導の開始</strong>：通級の担当教員と在籍する学級の担任が、情報を共有しながら進めます。</li>
      </ul>
      <p className={p}>手続きの名称や時期は自治体によって異なります。たとえば松山市では、入学前に通級を希望した場合の受け入れ調整を、3月中旬から4月下旬に行うと案内しています。</p>

      <h2 className={h2}>通級と放課後等デイサービスの違い</h2>
      <p className={p}>通級は学校の教育課程の中で行われる指導で、放課後等デイサービスは児童福祉法にもとづく福祉のサービスです。申込先も、通級は学校や教育委員会、放課後等デイサービスは市区町村の福祉の窓口と分かれています。放課後等デイサービスの利用には通所受給者証が必要ですが、川崎市のように、通級指導教室の在籍証明書を申請時の確認書類として認めている自治体もあります（<Link href="/guide/gray-zone/" className="link">グレーゾーンと療育</Link>）。</p>
      <p className={p}>放課後に通級を受ける日は、放課後等デイサービスの送迎の時刻と重なることがあります。両方を利用する場合は、通級の曜日と時間が決まった段階で事業所に伝えておくと、調整がしやすくなります。</p>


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
        <li>・文部科学省「令和6年度通級による指導実施状況調査結果」（令和8年7月・2025年3月31日時点） <a href="https://www.mext.go.jp/content/20260708-mxt_tokubetu02-000051133_01.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「障害に応じた通級による指導の手引 解説とQ&amp;A（改訂第3版）」より抜粋（平成5年文部省告示第7号を含む） <a href="https://www.mext.go.jp/tsukyu-guide/institutional/index.html" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月25日確認）</li>
        <li>・文部科学省「障害のある児童生徒等に対する早期からの一貫した支援について（通知）」（平成25年10月4日） <a href="https://www.mext.go.jp/a_menu/shotou/tokubetu/material/1340331.htm" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月25日確認）</li>
        <li>・文部科学省「特別支援学級及び通級による指導の適切な運用について（通知）」（令和4年4月27日） <a href="https://www.mext.go.jp/content/20220428-mxt_tokubetu01-100002908_1.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「特別支援学級及び通級による指導の適切な運用について（通知）Q&amp;A」 <a href="https://www.mext.go.jp/content/20221102-mxt_tokubetu02-100002908_1.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・学校教育法施行規則 第140条・第141条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322M40000080011" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月25日確認）</li>
        <li>・松山市教育委員会「就学に向けた相談の流れ」（令和8年度） <a href="https://www.city.matsuyama.ehime.jp/kurashi/kosodate/gakkokyoiku/tokubetusienn.files/r8soudannagare.pdf" target="_blank" rel="noopener noreferrer" className="link">city.matsuyama.ehime.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・岡山市教育委員会「岡山市における就学相談スケジュール」 <a href="https://www.city.okayama.jp/shisei/cmsfiles/contents/0000071/71014/R8yotei.pdf" target="_blank" rel="noopener noreferrer" className="link">city.okayama.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・川崎市 障害児通所支援の申請に必要な書類の一覧（利用対象の確認方法を含む） <a href="https://www.city.kawasaki.jp/350/cmsfiles/contents/0000178/178378/hitsuyouichiran.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kawasaki.jp（PDF）</a>（2026年12月16日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/shien-gakkou-gakkyu/" className="link">→ 特別支援学校と特別支援学級の違い</Link>
        {" ／ "}
        <Link href="/guide/shugaku-soudan/" className="link">→ 就学相談とは</Link>
        {" ／ "}
        <Link href="/guide/gray-zone/" className="link">→ グレーゾーンと療育</Link>
      </p>
      <SourceNote />
    </main>
  );
}
