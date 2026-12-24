import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";

export const metadata: Metadata = {
  title: "就学相談とは｜申込みから就学通知までの流れと4市の日程比較（令和9年度入学）",
  description:
    "就学相談は、障害や発達の心配があるお子さんの入学先と必要な支援を、保護者と教育委員会が一緒に検討する相談です。法令で決まっている10月〜1月の期限と、三鷹市・新潟市・松山市・岡山市の申込時期や結果の伝え方の違いを整理しました。",
  alternates: { canonical: "/guide/shugaku-soudan/" },
};

const faqs = [
  {
    "q": "就学相談は必ず受けなければいけませんか？",
    "a": "通常の学級への入学だけを考えている場合に、就学相談を義務づける規定は、このページで確認した法令にはありません。一方、三鷹市は、特別支援学校や特別支援学級を検討している方は必ず申し込むよう案内しています。必要な手続きはお住まいの教育委員会にご確認ください。"
  },
  {
    "q": "就学相談を受けると、特別支援学級に決まってしまいますか？",
    "a": "相談を受けたことで入学先が決まるわけではありません。通常の学級や通級による指導も含めて検討します。最終的な決定は教育委員会が行いますが、文部科学省は、本人と保護者の意向を最大限尊重するとしています。"
  },
  {
    "q": "申込みの時期を過ぎてしまった場合はどうすればよいですか？",
    "a": "早めに教育委員会へ電話でご相談ください。松山市のように相談の機会を年2回と決めている市もあり、扱いは自治体によって異なります。文部科学省の手引は、就学通知の時期を過ぎても検討が続く場合があることを前提に、速やかに手続きを進めるよう求めています。"
  },
  {
    "q": "中学校に入学するときも就学相談はありますか？",
    "a": "中学校への進学時にも相談があります。岡山市は、新中学1年生の審議結果を在籍する小学校から連絡すると案内しています。小学6年生になる前後に、在籍する小学校へご相談ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 就学相談とは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">就学相談とは（申込みから就学通知までの流れ）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>就学相談とは、障害や発達の心配があるお子さんについて、どの学校・学級で学ぶか、どのような支援が必要かを、保護者と市区町村の教育委員会が一緒に検討する相談です。</strong>
        入学の前年度、年長の時期に行われます。このページで比べた4市では、申込みや資料の締切が6月から10月初めにありました。入学先の通知は、法令により1月末までに届きます。申込みの時期は市区町村ごとに異なるため、年長になる前後に、お住まいの教育委員会の案内をご確認ください。
      </p>

      <h2 className={h2}>就学相談で検討する4つの学びの場</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>学びの場</th><th className={th}>内容</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>通常の学級</th><td className={td}>一人ひとりの障害に配慮しながら、通常の教育課程で学ぶ</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>通級による指導</th><td className={td}>通常の学級に在籍し、一部の時間だけ特別の指導を受ける（<Link href="/guide/tsukyu/" className="link">通級とは</Link>）</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>特別支援学級</th><td className={td}>小・中学校などに置かれた、1学級8人を基準とする少人数の学級で学ぶ</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>特別支援学校</th><td className={td}>障害の程度が法令の基準に当たる子どもを対象とした学校で学ぶ（<Link href="/guide/shien-gakkou-gakkyu/" className="link">特別支援学校と特別支援学級の違い</Link>）</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>法令で決まっている時期</h2>
      <p className={p}>入学の手続きには、全国共通の期限があります。令和9年4月に入学する場合の日付は次のとおりです。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>期限</th><th className={th}>行われること</th><th className={th}>根拠</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>2026年10月31日まで</th><td className={td}>市区町村の教育委員会が、入学予定者の名簿（学齢簿）を作成する</td><td className={td}>学校教育法施行令第2条</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>2026年11月30日まで</th><td className={td}>就学時健康診断を行う（就学の手続きに支障がない場合は12月31日まで）</td><td className={td}>学校保健安全法施行令第1条</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>2026年12月31日まで</th><td className={td}>特別支援学校に就学する子どもの氏名などを、市区町村が都道府県の教育委員会に通知する</td><td className={td}>学校教育法施行令第11条</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>2027年1月31日まで</th><td className={td}>保護者に入学期日を通知する。小・中学校は市区町村、都道府県立の特別支援学校は都道府県の教育委員会が通知する</td><td className={td}>学校教育法施行令第5条・第14条</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>就学時健康診断は秋に行われるため、健診で初めて相談すると、見学や検討に使える期間が短くなります。新潟市は、学びの場の選択と準備には時間がかかる場合が多いとして、健診より前の相談をすすめています。</p>

      <h2 className={h2}>4市の就学相談の日程（令和9年4月入学）</h2>
      <p className={p}>公式の案内で日程を確認できた4市を比べました。申込みの方法も、保護者が直接申し込む市と、通っている園を通じて書類を出す市に分かれています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>市</th><th className={th}>申込み・提出</th><th className={th}>相談と審議</th><th className={th}>結果と通知</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} text-left`}>東京都三鷹市</th><td className={td}>3月2日〜7月31日に、専用フォームから申込み</td><td className={td}>4月から面談と園での行動観察、5月から医師の面接、7月から集団での行動観察と就学支援委員会</td><td className={td}>9月から審議結果の説明、12月末から入学通知</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>新潟市</th><td className={td}>就学相談会は4月9日から、オンラインで申込み</td><td className={td}>5月中旬と7月下旬に相談会、5〜11月に個別相談。特別支援学校・特別支援学級を希望する場合は10月初めに申請し、11月に就学支援委員会</td><td className={td}>1月に入学する学校のお知らせ</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>愛媛県松山市</th><td className={td}>園などに申請書を提出。締切は夏の相談会が6月、秋の相談会が8月</td><td className={td}>7月と10月の年2回</td><td className={td}>夏の結果は9月、秋の結果は11月に通知。1月に就学通知</td></tr>
            <tr className={tr}><th className={`${td} text-left`}>岡山市</th><td className={td}>園を通じて就学相談票などを提出。10月1日に市の教育委員会必着</td><td className={td}>5月ごろから希望先の学校などで教育相談。提出後に市の会議で検討</td><td className={td}>特別支援学校は1月末に県の教育委員会が通知。特別支援学級は1月25〜29日、通級は3月8〜12日に、保護者が就学予定校へ問い合わせて確認</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>いずれも令和8年度に行われる相談の日程です。次の年度の日程は変わることがあります。就学相談の対象も市によって異なり、松山市では、特別支援学校・特別支援学級を検討している年長児と、診断または療育などを受けていて通級を検討している年長児が対象です。</p>

      <h2 className={h2}>就学相談の流れ</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>情報を集める</strong>：教育委員会の案内を確認し、学校公開や説明会の日程を調べます。</li>
        <li>・<strong>申し込む</strong>：教育委員会に直接申し込むか、通っている園を通じて書類を提出します。</li>
        <li>・<strong>面談と行動観察</strong>：保護者との面談のほか、相談員が園での様子を観察することがあります。発達検査や医師の面接を行う市もあります。</li>
        <li>・<strong>見学・体験</strong>：検討している学校や学級を見学します。特別支援学校と特別支援学級で迷っている場合、松山市は両方の見学をすすめています。</li>
        <li>・<strong>専門家による審議</strong>：就学支援委員会や教育支援委員会などで、教育・医学・心理などの専門家が意見を出し合います。</li>
        <li>・<strong>話し合いと決定</strong>：審議の結果をもとに、保護者と教育委員会が話し合い、最終的に市区町村の教育委員会が決定します。</li>
      </ul>

      <h2 className={h2}>用意しておくとよいもの</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・母子健康手帳（三鷹市は初回の面談に必要と案内しています）</li>
        <li>・発達検査の結果。岡山市では、特別支援学校・特別支援学級・情緒の通級指導教室を希望する場合に、発達検査の結果や診断書などが必要で、検査結果には有効期間があると案内しています</li>
        <li>・障害者手帳や、服薬している薬の名前が分かるもの（お持ちの場合）</li>
        <li>・児童発達支援などを利用している場合は、<Link href="/guide/kobetsu-shien-keikaku/" className="link">個別支援計画</Link>など、支援の内容が分かる書類</li>
      </ul>
      <p className={p}>文部科学省の通知は、障害児通所支援の事業所が作成した個別支援計画や、<Link href="/guide/soudan-shien/" className="link">障害児支援利用計画</Link>などを、就学後の支援の引き継ぎに有効に活用することが適当としています。どの書類を提出できるかは、相談の窓口にご確認ください。</p>

      <h2 className={h2}>保護者の意見はどのように扱われるか</h2>
      <p className={p}>学校教育法施行令第18条の2は、障害の程度が特別支援学校の基準に当たる子どもについて、就学先を通知する前に、保護者と専門家の意見を聴くよう教育委員会に求めています。文部科学省は、本人と保護者の意向を最大限尊重しながら、市区町村の教育委員会が判断するものと説明しています。</p>
      <p className={p}>意見が一致しない場合について、文部科学省の手引は、都道府県の教育支援委員会などで調整する方法や、体験入学をしたうえで改めて検討する方法を例に挙げています。</p>

      <h2 className={h2}>入学した後の変更</h2>
      <p className={p}>就学先は、一度決めたら変えられないものではありません。文部科学省の手引は、入学後も発達の程度や適応の状況に応じて、転学や学びの場の変更ができるとしています。変更を希望する場合は、在籍する学校に相談します。</p>

      <h2 className={h2}>放課後の過ごし方もあわせて検討する</h2>
      <p className={p}>就学すると、障害児通所支援は児童発達支援から放課後等デイサービスに変わります。入学先が決まる1月以降は、事業所の見学や申込みを進める時期と重なります。通学先への送迎に対応しているかは事業所によって異なるため、候補の学校が絞られた段階で確認しておくと選びやすくなります（<Link href="/guide/sougei/" className="link">放課後等デイサービスの送迎</Link>）。</p>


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
        <li>・学校教育法施行令 第2条・第5条・第11条・第14条・第18条の2・第22条の3（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/328CO0000000340" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月25日確認）</li>
        <li>・学校保健安全法施行令 第1条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/333CO0000000174" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月25日確認）</li>
        <li>・文部科学省「5. 障害のある子供の就学先決定について」 <a href="https://www.mext.go.jp/a_menu/shotou/shugaku/detail/1422234.htm" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月25日確認）</li>
        <li>・文部科学省「障害のある子供の教育支援の手引」第1編・第2編（令和3年6月） <a href="https://www.mext.go.jp/content/20210629-mxt_tokubetu01-000016487_01.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「障害のある児童生徒等に対する早期からの一貫した支援について（通知）」（平成25年10月4日） <a href="https://www.mext.go.jp/a_menu/shotou/tokubetu/material/1340331.htm" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月25日確認）</li>
        <li>・文部科学省「特別支援学級及び通級による指導の適切な運用について（通知）Q&amp;A」 <a href="https://www.mext.go.jp/content/20221102-mxt_tokubetu02-100002908_1.pdf" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・文部科学省「2．特別支援教育の現状」 <a href="https://www.mext.go.jp/a_menu/shotou/tokubetu/002.htm" target="_blank" rel="noopener noreferrer" className="link">mext.go.jp</a>（2026年12月25日確認）</li>
        <li>・三鷹市教育委員会「就学相談」（令和9年度入学） <a href="https://www.city.mitaka.lg.jp/c_service/117/attached/attach_117292_10.pdf" target="_blank" rel="noopener noreferrer" className="link">city.mitaka.lg.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・三鷹市教育委員会「小学校就学相談説明会」資料 <a href="https://www.city.mitaka.lg.jp/c_service/117/attached/attach_117292_3.pdf" target="_blank" rel="noopener noreferrer" className="link">city.mitaka.lg.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・新潟市教育委員会「就学相談会（春季・夏季）のご案内」（令和9年度入学） <a href="https://www.city.niigata.lg.jp/kosodate/gakko/sho_chu_school/tokubetu/2025soudannkai.files/R8annai.pdf" target="_blank" rel="noopener noreferrer" className="link">city.niigata.lg.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・松山市教育委員会「就学に向けた相談の流れ」（令和8年度） <a href="https://www.city.matsuyama.ehime.jp/kurashi/kosodate/gakkokyoiku/tokubetusienn.files/r8soudannagare.pdf" target="_blank" rel="noopener noreferrer" className="link">city.matsuyama.ehime.jp（PDF）</a>（2026年12月25日確認）</li>
        <li>・岡山市教育委員会「岡山市における就学相談スケジュール」 <a href="https://www.city.okayama.jp/shisei/cmsfiles/contents/0000071/71014/R8yotei.pdf" target="_blank" rel="noopener noreferrer" className="link">city.okayama.jp（PDF）</a>（2026年12月25日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/tsukyu/" className="link">→ 通級とは</Link>
        {" ／ "}
        <Link href="/guide/shien-gakkou-gakkyu/" className="link">→ 特別支援学校と特別支援学級の違い</Link>
        {" ／ "}
        <Link href="/guide/itsukara/" className="link">→ 療育はいつから・何歳まで</Link>
      </p>
      <SourceNote />
    </main>
  );
}
