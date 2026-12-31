import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";

export const metadata: Metadata = {
  title: "放課後等デイサービスの苦情はどこに相談する？｜4つの相談先と受付件数",
  description:
    "放課後等デイサービスへの苦情は、事業所の受付窓口、第三者委員、市区町村、都道府県の運営適正化委員会に相談できます。それぞれの役割とできないこと、伝える前の準備、全国の受付件数を公的資料で整理しました。",
  alternates: { canonical: "/guide/kujou/" },
};

const faqs = [
  {
    "q": "苦情を伝えると、利用を断られることはありますか？",
    "a": "国の基準は、正当な理由なくサービスの提供を拒んではならないと定めています。苦情を申し出たあとに利用を断られた場合は、理由の説明を求め、市区町村に相談してください。"
  },
  {
    "q": "匿名で相談できますか？",
    "a": "横浜市福祉調整委員会は、匿名でも相談を受け付けています。ただし、匿名の場合は、事業所に具体的な対応を求められない可能性があると案内しています。ほかの窓口の扱いは、それぞれに確認してください。"
  },
  {
    "q": "運営適正化委員会の連絡先はどこで分かりますか？",
    "a": "都道府県の社会福祉協議会に置かれています。事業所の重要事項説明書のほか、都道府県の社会福祉協議会のホームページで確認できます。"
  },
  {
    "q": "事業所の対応に法令違反があると思うときは、どこに伝えますか？",
    "a": "事業所を指定した都道府県や指定都市などが、調査や指導の権限を持っています。担当の部署が分からない場合は、市区町村の障害児支援の窓口に尋ねてください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 苦情の相談先
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスの苦情の相談先（4つの窓口と受付件数）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>まず事業所の苦情受付窓口に伝え、話しにくいときや解決しないときは、第三者委員、市区町村、都道府県の運営適正化委員会に相談できます。</strong>連絡先は、契約のときに受け取る重要事項説明書で確認します。運営適正化委員会が2025年度に受け付けた放課後等デイサービスの苦情は、全国で316件でした（暫定値）。
      </p>

      <h2 className={h2}>4つの相談先と役割</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[660px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>相談先</th><th className={th}>できること</th><th className={th}>知っておきたいこと</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>事業所の苦情受付窓口</th><td className={td}>事実の確認、説明、改善</td><td className={td}>国の基準で、窓口の設置などの対応と、苦情の内容の記録が義務付けられている</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>第三者委員</th><td className={td}>中立の立場での確認、話し合いの調整や助言</td><td className={td}>事業所の従業員ではない人が務める。置いていない事業所もある</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>市区町村の障害児支援の窓口</th><td className={td}>制度の相談、支給決定に関する相談</td><td className={td}>受給者証を交付した市区町村に連絡する</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>運営適正化委員会</th><td className={td}>相談、助言、事情の調査、解決のあっせん</td><td className={td}>都道府県の社会福祉協議会に置かれている。あっせんには双方の同意が必要</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>国の補助による調査（2025年3月）では、第三者委員を設置していると答えた放課後等デイサービスは32.2％でした。同じ調査の保育所は91.6％です。第三者委員がいるかどうかは、重要事項説明書か事業所への問い合わせで確認できます。</p>

      <h2 className={h2}>相談の進め方</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>1. 記録をまとめる</strong>：いつ、どこで、何があったかを、連絡帳やメールなどと一緒に整理します。けががある場合は、写真や受診の記録も残します。</li>
        <li>・<strong>2. 望む対応を決める</strong>：説明がほしいのか、やり方を変えてほしいのか、再発を防ぐ方法を知りたいのかを決めておくと、話が進みやすくなります。</li>
        <li>・<strong>3. 事業所に伝える</strong>：送迎のときの立ち話ではなく、苦情受付担当者か管理者との面談を申し込みます。回答の時期も確認します。</li>
        <li>・<strong>4. 外部の窓口に相談する</strong>：事業所の回答に納得できないときや、直接話しにくいときは、第三者委員、市区町村、運営適正化委員会に相談します。事業所に話す前でも相談できます。</li>
      </ul>
      <p className={p}><strong>暴力や暴言など、虐待が疑われる場合は、この順番にこだわる必要はありません。</strong>市区町村の窓口や児童相談所に、早めに連絡してください。児童相談所の虐待対応ダイヤルは「189」です。</p>

      <h2 className={h2}>全国の受付件数：放課後等デイサービスは316件</h2>
      <p className={p}>全国社会福祉協議会の集計によると、運営適正化委員会が受け付けた放課後等デイサービスの苦情は、次のように増えています。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>年度</th><th className={th}>放課後等デイサービス</th><th className={th}>福祉サービス全体に占める割合</th></tr></thead>
          <tbody>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>2021年度</th><td className={td}>207件</td><td className={td}>4.3％</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>2022年度</th><td className={td}>261件</td><td className={td}>5.4％</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>2023年度</th><td className={td}>307件</td><td className={td}>5.9％</td></tr>
            <tr className={tr}><th className={`${td} min-w-[6.5rem] text-left`}>2025年度（暫定値）</th><td className={td}>316件</td><td className={td}>5.6％</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>2024年度の件数は、今回の確認では放課後等デイサービスの内訳を確かめられなかったため、載せていません。2025年度の件数を、2026年3月末の公表データにある24,822事業所で割ると、100事業所あたり約1.3件です（当サイトの計算）。事業所や市区町村に直接寄せられた苦情は含まれないため、苦情の全体を示す数字ではありません。</p>
      <p className={p}>2023年度の児童分野の苦情766件では、申し出た人の84.9％が家族でした。福祉サービス全体の苦情の内容は、「職員の接遇」が44.2％、「サービスの質や量」が19.8％、「説明・情報提供」が10.9％です。</p>

      <h2 className={h2}>運営適正化委員会に相談した後の流れ</h2>
      <p className={p}>2023年度に、福祉サービス全体で最初の相談だけで終わった苦情は4,250件ありました。対応の内容は、助言が54.2％、専門機関などの紹介や伝達が24.0％です。継続して対応した苦情は921件で、終わるまでの日数は平均31日、中央値は22日でした。</p>
      <p className={p}>不当な行為が行われているおそれがあると認めた場合、委員会は都道府県知事に通知します。2023年度の通知は15件でした。都道府県知事などは、基準に違反した事業者に改善を勧告したり、指定を取り消したりする権限を持っています。</p>

      <h2 className={h2}>市が独自の窓口を置いている例（横浜市）</h2>
      <p className={p}>横浜市には、市内の福祉保健サービスについて相談や苦情の申立てができる福祉調整委員会があり、放課後等デイサービスも対象です。相談は匿名でもできます。申立てをすると、委員が面談し、必要に応じて事業者に改善を申し入れます。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>できないこと</strong>：改善の強制、法令違反かどうかの決定、事業者との話し合いへの同席、行政処分</li>
        <li>・<strong>対象にならない主な内容</strong>：裁判で争っていること、1年以上前の出来事、損害賠償や職員の処分を求めること</li>
        <li>・<strong>かかる期間</strong>：委員の面談から結果の通知まで30日以上</li>
      </ul>
      <p className={p}>こうした独自の窓口がない自治体もあります。まず、受給者証を交付した市区町村に問い合わせてください。</p>

      <h2 className={h2}>事業所を変えることも選択肢になる</h2>
      <p className={p}>話し合いを続けても不安が残る場合は、別の事業所を利用する方法もあります。支給日数の範囲内での追加や変更の手続きは、<Link href="/guide/heisa/" className="link">事業所が閉鎖するときの手続き</Link>で紹介している四日市市の例が参考になります。次の事業所を選ぶときは、<Link href="/guide/jikohyouka/" className="link">自己評価の公表結果</Link>で、相談や申入れへの対応についての保護者の回答も確認できます。</p>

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
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第14条・第50条・第71条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2027年1月1日確認）</li>
        <li>・児童福祉法 第21条の5の23・第21条の5の24（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2027年1月1日確認）</li>
        <li>・社会福祉法 第82条〜第86条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/326AC0000000045" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2027年1月1日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン」（令和6年7月） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・全国社会福祉協議会「Action Report」第317号（2026年7月15日・令和7年度の苦情受付状況の暫定値） <a href="https://shakyo.or.jp/hassin/ActR/2026/v317-0715.pdf" target="_blank" rel="noopener noreferrer" className="link">shakyo.or.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・全国社会福祉協議会「苦情受付・解決の状況 令和5年度都道府県運営適正化委員会事業 実績報告」 <a href="https://www.shakyo.or.jp/tsuite/jigyo/research/riyosha/unteki/2023unteki.pdf" target="_blank" rel="noopener noreferrer" className="link">shakyo.or.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・日本能率協会総合研究所「社会福祉事業者における苦情解決体制のあり方に関する調査研究報告書」（令和7年3月・厚生労働省の補助事業） <a href="https://www.mhlw.go.jp/content/12200000/001605398.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・横浜市「福祉調整委員会に意見を聞く（苦情申立て制度）」 <a href="https://www.city.yokohama.lg.jp/kenko-iryo-fukushi/fukushi-kaigo/chiikifukushi/chosei/moshitate.html" target="_blank" rel="noopener noreferrer" className="link">city.yokohama.lg.jp</a>（2027年1月1日確認）</li>
        <li>・横浜市福祉調整委員会 相談の案内 <a href="https://www.city.yokohama.lg.jp/kenko-iryo-fukushi/fukushi-kaigo/chiikifukushi/chosei/sodan.html" target="_blank" rel="noopener noreferrer" className="link">city.yokohama.lg.jp</a>（2027年1月1日確認）</li>
        <li>・堺市「障害児通所支援事業者等 集団指導資料」（令和8年度） <a href="https://www.city.sakai.lg.jp/kosodate/hughug/shogai/jigyoshashitei/shuudanshidou.files/R8.pdf" target="_blank" rel="noopener noreferrer" className="link">city.sakai.lg.jp（PDF）</a>（2027年1月1日確認）</li>
        <li>・こども家庭庁「児童相談所虐待対応ダイヤル『189』について」 <a href="https://www.cfa.go.jp/policies/jidougyakutai/gyakutai-taiou-dial" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp</a>（2027年1月1日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/jikohyouka/" className="link">→ 放課後等デイサービスの自己評価</Link>
        {" ／ "}
        <Link href="/guide/heisa/" className="link">→ 事業所が閉鎖するとき</Link>
        {" ／ "}
        <Link href="/guide/soudan-shien/" className="link">→ 障害児相談支援とは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
