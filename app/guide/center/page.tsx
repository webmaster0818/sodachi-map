import type { Metadata } from "next";
import Link from "next/link";
import SourceNote from "@/components/SourceNote";
import { INDEX, loadPref } from "@/lib/data";

const n = (v: number) => v.toLocaleString();
const all = INDEX.prefs.flatMap((p) => loadPref(p.slug)).filter((f) => !f.notInLatest);
// 公表データにセンターかどうかの項目が無いため、名称で分ける
const ji = all.filter((f) => f.svc === "jihatsu");
const isC = (f: (typeof ji)[number]) => f.name.replace(/[\s　]/g, "").includes("児童発達支援センター");
const C = ji.filter(isC);
const O = ji.filter((f) => !isC(f));
const pct = (a: number, b: number) => Math.round((a / b) * 100);
const stat = (L: typeof ji) => {
  const s = L.filter((f) => f.start !== null);
  const e = L.filter((f) => f.end !== null);
  const k = L.filter((f) => f.cap !== null);
  return {
    early: pct(s.filter((f) => f.start! <= 10).length, s.length),
    late: pct(e.filter((f) => f.end! >= 17).length, e.length),
    sat: pct(L.filter((f) => f.sat).length, L.length),
    cap: pct(k.filter((f) => f.cap! >= 20).length, k.length),
  };
};
const c = stat(C);
const o = stat(O);

export const metadata: Metadata = {
  title: "児童発達支援センターとは｜児童発達支援事業所との違い・4つの役割・職員と設備の基準",
  description:
    "児童発達支援センターは、児童福祉法第43条が定める地域の障害児支援の中核施設です。一般の児童発達支援事業所との違いを、役割・職員の配置・設備の基準で比べ、公表データから開所時間と定員の違いも集計しました。",
  alternates: { canonical: "/guide/center/" },
};

const faqs = [
  {
    "q": "児童発達支援センターと児童発達支援事業所は、どちらを選べばよいですか？",
    "a": "役割と設備が異なるため、優劣はありません。通える時間帯、送迎の有無、お子さんに必要な支援に対応しているかを見学で確認し、市区町村の窓口や相談支援事業所に相談して選ぶ方法があります。"
  },
  {
    "q": "福祉型と医療型の違いは何ですか？",
    "a": "以前は福祉型と医療型に分かれていましたが、2024年4月に一元化されました。現在の法律では、肢体不自由のあるお子さんへの治療をあわせて行うセンターもあります。治療を行う場合は、診療所として必要な設備を設けることになっています。"
  },
  {
    "q": "小学生も利用できますか？",
    "a": "こども家庭庁のガイドラインは、センターの発達支援・家族支援の機能について、未就学のお子さんに限らず学齢期のお子さんにも提供されるべきとしています。受け入れの範囲はセンターごとに異なるため、直接ご確認ください。"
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
        <Link href="/" className="link">ホーム</Link> ／ <Link href="/guide/" className="link">はじめての方へ</Link> ／ 児童発達支援センターとは
      </p>
      <h1 className="mt-3 text-2xl font-bold sm:text-3xl">児童発達支援センターとは（事業所との違い・4つの役割・基準）</h1>
      <p className="mt-3 rounded-xl bg-[var(--accent-soft)] p-4 text-sm leading-relaxed"><strong>児童発達支援センターは、お子さんが通って支援を受ける施設であると同時に、地域の障害児支援の中核を担う施設です。</strong>一般の児童発達支援事業所が主に通うお子さんと家族を支援するのに対し、センターは地域の事業所や保育所などへの助言、発達の相談も担います。国の調査では、2024年10月1日時点で全国に835か所あります。</p>

      <h2 className="mt-10 text-xl font-bold">児童発達支援事業所との違い</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">どちらも児童発達支援を行いますが、法令上の役割と、置かなければならない職員・設備が異なります。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">項目</th><th className="border-b border-[var(--line)] px-3 py-2">児童発達支援センター</th><th className="border-b border-[var(--line)] px-3 py-2">センター以外の事業所</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">役割</th><td className="px-3 py-2">通うお子さんと家族への支援に加え、地域の事業所・保育所などへの助言や援助、相談</td><td className="px-3 py-2">主に、通うお子さんと家族への支援</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">児童指導員・保育士</th><td className="px-3 py-2">お子さん4人に1人以上（児童指導員と保育士をそれぞれ1人以上）</td><td className="px-3 py-2">お子さん10人までに2人以上</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">嘱託医</th><td className="px-3 py-2">1人以上</td><td className="px-3 py-2">重症心身障害児を主に支援する事業所などを除き、定めなし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">栄養士・調理員</th><td className="px-3 py-2">必要（定員40人以下は栄養士、調理を全部委託する場合は調理員を置かないことができる）</td><td className="px-3 py-2">定めなし</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">設備</th><td className="px-3 py-2">発達支援室・遊戯室・屋外遊戯場・医務室・相談室・調理室・便所・静養室など</td><td className="px-3 py-2">発達支援室と、支援に必要な設備・備品</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">屋外遊戯場は、付近にある代わりの場所でもよいとされています。発達支援室は1室の定員がおおむね10人、広さは1人あたり2.47平方メートル以上と定められています。</p>

      <h2 className="mt-10 text-xl font-bold">センターに求められる4つの役割</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">こども家庭庁のガイドラインは、児童発達支援センターの中核機能として次の4つを挙げています。</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>専門性の高い発達支援・家族支援</strong>：地域で受け入れ先を見つけにくいお子さんも含め、多職種で連携して支援します。</li>
        <li>・<strong>地域の事業所への助言・援助</strong>：ほかの障害児通所支援事業所に、支援内容の助言や研修、事例検討の場を提供します。</li>
        <li>・<strong>保育所などでの受け入れの推進</strong>：保育所等訪問支援などを通じて、保育所や放課後児童クラブでの育ちを支えます。</li>
        <li>・<strong>発達の相談の入口</strong>：発達に不安を感じ始めた「気付き」の段階から、家族の相談に応じます。</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">国の手引きは、市町村または圏域に少なくとも1か所以上のセンターを設けることを基本としています。センターがない地域では、ほかの事業所が中核の役割を担う場合があります。</p>

      <h2 className="mt-10 text-xl font-bold">公表データで見る開所時間と定員の違い</h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">WAM NET の公表データには、センターかどうかを示す項目がありません。そこで当サイトでは、名称に「児童発達支援センター」を含む{n(C.length)}事業所と、それ以外の{n(O.length)}事業所を比べました（{INDEX.surveyedAt}時点）。</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead><tr className="bg-[var(--accent-soft)] text-left"><th className="border-b border-[var(--line)] px-3 py-2">項目</th><th className="border-b border-[var(--line)] px-3 py-2">名称に「児童発達支援センター」を含む</th><th className="border-b border-[var(--line)] px-3 py-2">それ以外</th></tr></thead>
          <tbody>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">平日10時までに始まる</th><td className="px-3 py-2">{c.early}%</td><td className="px-3 py-2">{o.early}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">平日17時以降まで開いている</th><td className="px-3 py-2">{c.late}%</td><td className="px-3 py-2">{o.late}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">土曜の時間を公表している</th><td className="px-3 py-2">{c.sat}%</td><td className="px-3 py-2">{o.sat}%</td></tr>
            <tr className="border-b border-[var(--line)] align-top"><th className="px-3 py-2 text-left">定員20人以上</th><td className="px-3 py-2">{c.cap}%</td><td className="px-3 py-2">{o.cap}%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">名称に「児童発達支援センター」を含む事業所は、午前から始まり、夕方早めに終わる傾向があります。仕事と両立する場合は、終了時刻と土曜の利用可否を先に確認すると、候補を絞りやすくなります。名称だけで分けた集計のため、この名称を使っていないセンターは「それ以外」に入っています。平日の割合は、時刻を読み取れた事業所を分母としています。定員の割合は、定員を公表している事業所を分母としています。</p>

      <h2 className="mt-10 text-xl font-bold">利用するまでの流れと費用</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        <li>・<strong>通って支援を受ける場合</strong>：一般の児童発達支援と同じく、市区町村の通所給付決定（受給者証）が必要です。流れは<Link href="/guide/" className="link">はじめての方へ</Link>で説明しています。</li>
        <li>・<strong>費用</strong>：原則1割の負担で、世帯の所得に応じた<Link href="/guide/#cost" className="link">上限月額</Link>があります。満3歳になって初めての4月1日から3年間は、利用者負担が無償です。食費などの実費は別にかかります。</li>
        <li>・<strong>探し方</strong>：お住まいの市区町村の障害福祉や子育ての窓口で、地域のセンターと相談の受付方法を確認できます。</li>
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
        <li>・児童福祉法 第6条の2の2・第43条（e-Gov 法令検索） <a href="https://laws.e-gov.go.jp/law/322AC0000000164" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月16日確認）</li>
        <li>・児童福祉法に基づく指定通所支援の事業等の人員、設備及び運営に関する基準 第5条・第6条・第9条・第10条（e-Gov 法令検索） <a href="https://laws.e-gov.go.jp/law/424M60000100015" target="_blank" rel="noopener noreferrer" className="link">laws.e-gov.go.jp</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「児童発達支援ガイドライン（令和6年7月）」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/863f5ecf/20241101_policies_shougaijishien_shisaku_guideline_tebiki_02.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「障害児支援施策の概要」（人員配置の比較） <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/32675809-3f98-486b-9c03-efc695ede0bb/39a24220/20251015_policies_shougaijishien_shisaku_34.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「地域における児童発達支援センター等を中核とした障害児支援体制整備の手引き」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7692b729-5944-45ee-bbd8-f0283126b7db/37c2ed48/20241101_policies_shougaijishien_shisaku_guideline_tebiki_21.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・厚生労働省「令和6年 社会福祉施設等調査の概況」（児童発達支援センターの施設数） <a href="https://www.mhlw.go.jp/toukei/saikin/hw/fukushi/24/dl/gaikyo.pdf" target="_blank" rel="noopener noreferrer" className="link">mhlw.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・こども家庭庁「幼児教育・保育の無償化」 <a href="https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/fbea17f8-33d0-4a70-8ea6-84f3402bad73/f9e036e2/20230929_policies_kokoseido_mushouka-new_01.pdf" target="_blank" rel="noopener noreferrer" className="link">cfa.go.jp（PDF）</a>（2026年12月16日確認）</li>
        <li>・WAM NET「障害福祉サービス等情報公表システム オープンデータ」放課後等デイサービス・児童発達支援（{INDEX.surveyedAt}時点） <a href="https://www.wam.go.jp/content/wamnet/pcpub/top/sfkopendata/" target="_blank" rel="noopener noreferrer" className="link">wam.go.jp</a></li>
      </ul>

      <p className="mt-8 text-sm">
        <Link href="/service/jidou-hattatsu/" className="link">→ 児童発達支援とは</Link>
        {" ／ "}
        <Link href="/guide/itsukara/" className="link">→ 療育はいつから・何歳まで</Link>
        {" ／ "}
        <Link href="/guide/hoikusho-houmon/" className="link">→ 保育所等訪問支援とは</Link>
        {" ／ "}
        <Link href="/guide/shien-program/" className="link">→ 支援プログラムの見方</Link>
      </p>
      <SourceNote />
    </main>
  );
}
