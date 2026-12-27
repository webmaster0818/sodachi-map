import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

// 土曜の利用時間を公表している放課後等デイサービスの割合（00:00-00:00 は時間なしとして除く）
const H = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest && f.svc === "houday");
const satPct = Math.round((H.filter((f) => f.sat && f.sat !== "00:00-00:00").length / H.length) * 100);

export const metadata: Metadata = {
  title: "受給者証の再発行｜なくしたとき・破れたときの手続きと4自治体の窓口",
  description:
    "通所受給者証をなくしたり破いたりしたときは、有効期間内であれば市区町村に再交付を申請できます。申請書に書く内容、破損時に添えるもの、江戸川区・杉並区・木津川市・港区の申請方法、手元にない間の利用、見つかったときの返還を法令と公式資料で整理しました。",
  alternates: { canonical: "/guide/jukyushasho-saihakko/" },
};

const faqs = [
  {
    "q": "再発行に手数料はかかりますか？",
    "a": "今回確認した江戸川区・杉並区・木津川市・港区の案内には、手数料の記載はありませんでした。郵送で申請する場合の切手代などは、自治体にご確認ください。"
  },
  {
    "q": "即日で受け取れますか？",
    "a": "自治体によって異なります。江戸川区は申請の受付後2週間ほどで郵送すると案内しています。次の利用日が近い場合は、窓口での受け取りができるかを電話でお尋ねください。"
  },
  {
    "q": "子どもが複数の事業所を利用しています。全部に連絡が必要ですか？",
    "a": "受給者証は利用のたびに事業所へ提示するものとされています。再交付を受けたら、利用しているすべての事業所に新しい受給者証を見せてください。"
  },
  {
    "q": "療育手帳をなくした場合も同じ手続きですか？",
    "a": "別の手続きです。たとえば京都府は、療育手帳の再交付に写真と専用の申請書が必要と案内しています。お住まいの市区町村の障害福祉の窓口にご確認ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 受給者証の再発行
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">受給者証の再発行（なくしたとき・破れたとき）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>通所受給者証をなくしたときは、有効期間内であれば、お住まいの市区町村に再交付を申請できます。</strong>
        破れたり汚れたりした場合も同じ手続きです。窓口のほか、郵送や電子申請を受け付けている自治体もあり、江戸川区は申請の受付から2週間ほどで郵送すると案内しています。利用中の事業所には、なくしたことを早めにお伝えください。
      </p>

      <h2 className="mt-10 text-xl font-bold">再発行までの手順</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>事業所に連絡する</strong>：面談や契約の際に預けたままになっていないかを確かめ、次の利用日の扱いを相談します。</li>
        <li>・<strong>市区町村の窓口に確認する</strong>：受給者証を交付した市区町村の、障害福祉や子ども発達の担当課に問い合わせます。申請書の様式、持ち物、郵送や電子申請の可否を聞きます。</li>
        <li>・<strong>再交付申請書を出す</strong>：破れたり汚れたりした場合は、今の受給者証を添えます。</li>
        <li>・<strong>新しい受給者証を受け取り、事業所に見せる</strong>：利用しているすべての事業所に提示します。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">申請書に書く内容は施行規則で決まっている</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">児童福祉法施行規則 第18条の6は、通所受給者証を破り、汚し、または失った保護者から、有効期間内に再交付の申請があったときは、市町村は受給者証を交付しなければならないと定めています。申請書に書く内容は次のとおりです。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・保護者の氏名、居住地、生年月日、個人番号（マイナンバー）、連絡先</li>
        <li>・子どもの氏名、生年月日、個人番号、保護者との続柄</li>
        <li>・申請の理由（紛失・破損など）</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">個人番号の確認書類や本人確認書類が必要かどうかは、市区町村にご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">4つの自治体の申請方法</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>自治体</th><th className={th}>申請の方法</th><th className={th}>受け取りまで・注意点</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>江戸川区（東京都）</th><td className={td}>窓口、郵送、電子申請（マイナンバーカードを持っている場合）。児童通所受給者証も対象</td><td className={td}>申請の受付後、2週間ほどで郵送</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>杉並区（東京都）</th><td className={td}>区の申請フォームから申請</td><td className={td}>期間の記載なし。問い合わせ先は障害者施策課児童支援係</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>木津川市（京都府）</th><td className={td}>社会福祉課の窓口</td><td className={td}>紛失・破損のほか、冊子の記入欄がすべて埋まった場合も新しいものを渡す</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>港区（東京都）</th><td className={td}>各総合支所の窓口（障害福祉サービスの受給者証についての案内）</td><td className={td}>印鑑と、持っている障害者手帳を持参。破損の場合はその受給者証も持参</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">港区の案内は障害福祉サービスの受給者証についてのもので、児童の通所受給者証とは持ち物が異なる可能性があります。木津川市の資料は、受給者証の送付に添える案内文です。ファイル名の日付が2019年8月のため、現在の扱いは市にご確認ください。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">江戸川区の2026年12月23日更新のページでは、マイナポータルの緊急メンテナンスにより、ぴったりサービスからの電子申請は利用できず、再開時期は未定とされています。ほかの自治体でもぴったりサービスを使う手続きは影響を受ける可能性があるため、急ぐ場合は窓口か郵送をご確認ください。</p>

      <h2 className="mt-10 text-xl font-bold">手元にない間も利用できるか</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">児童福祉法 第21条の5の7は、通所の支援を受けるときは事業所に受給者証を提示することとし、「緊急の場合その他やむを得ない事由のある場合」を例外としています。施行規則 第18条の19では、提示は利用の都度とされています。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">支給の決定そのものは、受給者証をなくしても取り消されるものではありません。ただし、紛失が例外にあたるかどうかは条文だけでは判断できません。再交付までの利用と請求の扱いは、事業所と市区町村の両方にご確認ください。受給者証の写しがあると、番号や有効期間を伝えやすくなります。</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">公表データに載っている放課後等デイサービスのうち、{satPct}%は土曜の利用時間を公表しています（{INDEX.surveyedAt}時点）。市区町村の窓口が閉まっている土曜に気づいた場合も、先に事業所へ連絡できることがあります。電話番号は<Link href="/area/" className="link">エリアから探す</Link>の事業所一覧で確認できます。</p>

      <h2 className="mt-10 text-xl font-bold">再発行とは別の手続きになる場合</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className={th}>状況</th><th className={th}>必要な手続き</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>なくした、破れた、汚れた（有効期間内）</th><td className={td}>再交付の申請</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>有効期間が切れる、または切れた</th><td className={td}><Link href="/guide/jukyushasho-koushin/" className="link">更新の申請</Link></td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>利用日数（支給量）を増やしたい</th><td className={td}>支給量の変更の申請。日数の考え方は<Link href="/guide/nissuu/" className="link">受給者証の日数</Link></td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>氏名や住所など、記載内容が変わった</th><td className={td}>受給者証を添えて、変更の届出</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className={`${td} text-left`}>別の市区町村へ引っ越す</th><td className={td}>転出先の市区町村への新しい申請。支給の決定は保護者の居住地の市区町村が行うため</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl font-bold">再発行のあとに確認したいこと</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>記載内容</strong>：有効期間、支給量、上限月額が前の受給者証と同じかを確かめます。</li>
        <li>・<strong>事業所の記入欄</strong>：事業所は、契約した支援の内容と量を受給者証に記載することになっています。新しい受給者証に契約内容の記入が必要かを、事業所にお尋ねください。</li>
        <li>・<strong>前の受給者証が見つかったとき</strong>：施行規則により、速やかに市町村へ返還する必要があります。</li>
        <li>・<strong>写しの保管</strong>：コピーや写真を残しておくと、次になくしたときの手続きに役立ちます。個人情報が載っているため、保管場所にご注意ください。</li>
      </ul>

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
        <li>・児童福祉法 第21条の5の5・第21条の5の7（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月28日確認）</li>
        <li>・児童福祉法施行規則 第18条の6・第18条の18・第18条の19（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/323M40000100011" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月28日確認）</li>
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第13条（e-Gov 法令API） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月28日確認）</li>
        <li>・江戸川区「電子申請ができる手続き一覧」（2026年12月23日更新） <a href="https://www.city.edogawa.tokyo.jp/e041/kenko/fukushikaigo/shogaisha/service/fukushi/denshi.html" target="_blank" rel="noopener noreferrer" className="link">city.edogawa.tokyo.jp</a>（2026年12月28日確認）</li>
        <li>・杉並区「障害児通所支援」（2026年9月18日更新） <a href="https://www.city.suginami.tokyo.jp/s036/28294.html" target="_blank" rel="noopener noreferrer" className="link">city.suginami.tokyo.jp</a>（2026年12月28日確認）</li>
        <li>・木津川市「障害福祉サービス及び通所支援に係る受給者証等の送付について」 <a href="https://www.city.kizugawa.lg.jp/cmsfiles/contents/0000001/1045/20190805-205928.pdf" target="_blank" rel="noopener noreferrer" className="link">city.kizugawa.lg.jp（PDF）</a>（2026年12月28日確認）</li>
        <li>・京都府「療育手帳の申請手続について」（2026年10月1日更新） <a href="https://www.pref.kyoto.jp/kateisien-sogo/chiteki/tecyou1.html" target="_blank" rel="noopener noreferrer" className="link">pref.kyoto.jp</a>（2026年12月28日確認）</li>
        <li>・港区 よくある質問（受給者証の紛失・2026年4月1日更新） <a href="https://www.city.minato.tokyo.jp/shougaifukushi/kuse/kocho/faq/fukushi/036.html" target="_blank" rel="noopener noreferrer" className="link">city.minato.tokyo.jp</a>（2026年12月28日確認）</li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/guide/jukyushasho-koushin/" className="link">→ 受給者証の更新</Link>
        {" ／ "}
        <Link href="/guide/nissuu/" className="link">→ 受給者証の日数</Link>
        {" ／ "}
        <Link href="/guide/ryoiku-center/" className="link">→ 療育センターとは</Link>
      </p>
      <SourceNote />
    </main>
  );
}
