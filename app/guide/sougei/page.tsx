import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

// 公表データの備考欄（memo）に「送迎」の記載がある行を数える（最新版のみ）
const n = (v: number) => v.toLocaleString();
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest);
const noted = all.filter((f) => f.memo.includes("送迎"));
const EXCL = /除 ?く|除外|含まない|含まれない|含みません|含まれていません|含まれていない|含まれておりません|含まれません/;
const excluded = noted.filter((f) => EXCL.test(f.memo)).length;
const included = noted.filter((f) => !EXCL.test(f.memo) && /送迎時間[をも]含/.test(f.memo)).length;
const family = noted.filter((f) => /家族|保護者/.test(f.memo)).length;
const C = {
  all: all.length,
  houday: all.filter((f) => f.svc === "houday").length,
  jihatsu: all.filter((f) => f.svc === "jihatsu").length,
  noted: noted.length,
  notedHouday: noted.filter((f) => f.svc === "houday").length,
  notedJihatsu: noted.filter((f) => f.svc === "jihatsu").length,
};

export const metadata: Metadata = {
  title: "放課後等デイサービスの送迎｜費用の目安・範囲の確かめ方・安全装置の義務",
  description:
    "放課後等デイサービスの送迎は、実施の有無も範囲も事業所ごとに異なります。送迎加算（片道54単位）による費用の目安、支援プログラムでの確かめ方、乗り降りの所在確認と安全装置の義務を、法令と公的資料から整理しました。",
  alternates: { canonical: "/guide/sougei/" },
};

const KIJUN = "https://laws.e-gov.go.jp/law/424M60000100015";
const HYOGO = "https://web.pref.hyogo.lg.jp/kf10/universal/documents/r7setumeisiryo_shougaiji.pdf";
const SUGINAMI = "https://www.city.suginami.tokyo.jp/documents/20029/zidou.pdf";
const GUIDELINE =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/def1acaf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_06.pdf";
const WAM = "https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/";

const faqs = [
  { q: "放課後等デイサービスの送迎は無料ですか？", a: "送迎を行った事業所には「送迎加算」が算定され、その1割が利用者負担に含まれます。重症心身障害児を主に支援する事業所などを除き、1回54単位です。1単位を10円とした計算では、片道の利用者負担は約54円です。利用者負担には世帯の所得に応じた月額の上限があり、上限に達した後は追加の負担はありません。" },
  { q: "どの事業所でも送迎をしてもらえますか？", a: "送迎の有無は事業所ごとに異なります。事業所が公表する「支援プログラム」には送迎実施の有無を記載する項目があるため、事業所のホームページなどで確認できます。対応できる地域や時間は、事業所に直接ご確認ください。" },
  { q: "学校まで迎えに来てもらえますか？", a: "送迎加算は、居宅だけでなく学校などと事業所の間の送迎も対象です。実際に学校へ迎えに行くかどうかは事業所によって異なります。通っている学校が対象に入るか、下校時刻が変わる日も対応できるかを確認してください。" },
  { q: "保護者が送迎することはできますか？", a: "公表データの備考欄には、保護者の送迎があれば通常より早い時間や遅い時間も利用できると記載している事業所があります。対応は事業所ごとに異なるため、見学の際にご確認ください。" },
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 放課後等デイサービスの送迎
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">放課後等デイサービスの送迎（費用の目安・範囲の確かめ方・安全装置）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        <strong>送迎の有無と範囲は事業所ごとに異なり、すべての事業所が行っているわけではありません。</strong>送迎を利用したときの負担は、1単位を10円とした計算で片道約54円で、世帯の所得に応じた月額の上限に含まれます。実施の有無は、事業所が公表する「支援プログラム」で確認できます。
      </p>

      <h2 className="mt-10 text-xl font-bold">送迎にかかる費用の目安</h2>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        事業所が車両で居宅や学校などとの間の送迎を行うと、基本の報酬に「送迎加算」が加わります。保護者は、加算を含む費用の原則1割を負担します。
      </p>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">項目</th><th className="border-b border-[var(--line)] px-3 py-2">内容</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">送迎加算</th><td className="px-3 py-2">1回54単位（児童発達支援センターと、重症心身障害児を主に支援する事業所を除く）。片道ごとに数える</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">片道の利用者負担</th><td className="px-3 py-2">約54円（54単位×10円×1割）</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">往復の利用者負担</th><td className="px-3 py-2">約108円</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">月10日、往復で利用した場合</th><td className="px-3 py-2">約1,080円</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">徒歩での送迎</th><td className="px-3 py-2">送迎加算の対象外</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">同じ敷地内や隣接する敷地との送迎</th><td className="px-3 py-2">7割の単位数で算定</td></tr>
          </tbody>
        </table>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        円の金額は、1単位を10円とした当サイトの計算例です。1単位の単価は地域によって異なります。重症心身障害児や医療的ケア児の送迎には、別の単位数が定められています。利用者負担には世帯の所得に応じた<Link href="/guide/#cost" className="link">上限月額</Link>があり、送迎加算の分もこの上限に含まれます。
      </p>

      <h2 className="mt-10 text-xl font-bold">送迎の有無と範囲の確かめ方</h2>

      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>支援プログラムを見る</strong>：児童発達支援と放課後等デイサービスの事業所は、支援内容を示す「支援プログラム」を作成し、公表することになっています。こども家庭庁の手引きは、記載項目の一つに「送迎実施の有無」を挙げています。2025年4月からは、公表していない事業所の報酬を減らす仕組みも適用されています。</li>
        <li>・<strong>範囲を聞く</strong>：自宅と学校のどちらに対応しているか、対象の地域、乗車時間の目安を確認します。</li>
        <li>・<strong>時間を聞く</strong>：学校へ迎えに来る時刻、自宅に着く時刻、短縮授業や長期休暇の日の対応を確認します。</li>
        <li>・<strong>利用時間との関係を聞く</strong>：公表されている利用時間に、送迎の時間が含まれているかどうかを確認します。</li>
        <li>・<strong>連絡方法を決める</strong>：ガイドラインは、送迎時の対応を事前に保護者と調整しておくことを事業所に求めています。急な欠席や、迎えの場所が変わるときの連絡先を決めておきます。</li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">公表データの備考欄に見る送迎の記載</h2>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        WAM NET の公表データには、送迎の有無を示す項目がありません。備考欄に「送迎」の記載があるのは、放課後等デイサービス{n(C.houday)}事業所のうち{n(C.notedHouday)}事業所、児童発達支援{n(C.jihatsu)}事業所のうち{n(C.notedJihatsu)}事業所だけでした（{INDEX.surveyedAt}時点）。<strong>記載がない事業所が送迎を行っていないという意味ではありません。</strong>
      </p>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">備考欄の内容</th><th className="border-b border-[var(--line)] px-3 py-2">事業所数</th><th className="border-b border-[var(--line)] px-3 py-2">確認したいこと</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">利用時間に送迎の時間を含まない</th><td className="px-3 py-2">{n(excluded)}</td><td className="px-3 py-2">利用時間の前後に、送迎にかかる時間を足して予定を立てる</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">利用時間に送迎の時間を含む</th><td className="px-3 py-2">{n(included)}</td><td className="px-3 py-2">事業所で過ごす時間は、公表されている時間より短くなる</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">家族・保護者による送迎に触れている</th><td className="px-3 py-2">{n(family)}</td><td className="px-3 py-2">早い時間や遅い時間の利用は、家族の送迎が条件になる場合がある</td></tr>
          </tbody>
        </table>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        備考欄に「送迎」の記載がある{n(C.noted)}事業所を、当サイトで内容別に数えました。複数に当てはまる事業所と、どれにも当てはまらない事業所があります。
      </p>

      <h2 className="mt-10 text-xl font-bold">乗り降りの確認と安全装置は法令上の義務</h2>

      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        放課後等デイサービスの送迎には、国の基準（平成24年厚生労働省令第15号）第40条の3が準用されます。
      </p>

      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>所在の確認</strong>：自動車で移動するときは、乗車と降車の際に、点呼などの確実な方法でお子さんの所在を確認しなければなりません。</li>
        <li>・<strong>安全装置</strong>：送迎用の自動車を日常的に運行するときは、ブザーなど、車内の見落としを防ぐ装置を備え、降車時の確認に使わなければなりません。座席が2列までの車など、見落としのおそれが少ないものは除かれます。</li>
        <li>・<strong>経過措置の終了</strong>：装置の設置が難しい場合の経過措置は令和6年3月末までで、現在は終了しています。</li>
      </ul>

      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed">
        見学の際は、送迎車の座席が何列か、3列以上の車に安全装置が付いているか、乗り降りの確認を誰がどのように記録しているかを聞くと、安全管理の状況が分かります。
      </p>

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
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第40条の3・第70条・第71条（e-Gov 法令検索） <a href={KIJUN} target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月16日確認）</li>
        <li>・兵庫県 障害児支援の事業者向け説明資料（令和8年4月作成・送迎加算の単位数と支援プログラム未公表減算） <a href={HYOGO} target="_blank" rel="noopener noreferrer" className="link">pref.hyogo.lg.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・杉並区「令和6年度報酬改定に伴い、新設・改定された加算について」（令和7年3月・送迎加算の対象と敷地内の扱い） <a href={SUGINAMI} target="_blank" rel="noopener noreferrer" className="link">city.suginami.tokyo.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「放課後等デイサービスガイドライン（令和6年7月）」と別添「支援プログラムの作成及び公表の手引き」 <a href={GUIDELINE} target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点） <a href={WAM} target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/service/houkago-day/" className="link">→ 放課後等デイサービスとは</Link>
        {" ／ "}
        <Link href="/guide/natsuyasumi/" className="link">→ 放課後等デイサービスの夏休み</Link>
        {" ／ "}
        <Link href="/guide/gray-zone/" className="link">→ グレーゾーンと療育</Link>
        {" ／ "}
        <Link href="/late/" className="link">→ 18時以降まで開いている事業所</Link>
      </p>
      <SourceNote />
    </main>
  );
}
