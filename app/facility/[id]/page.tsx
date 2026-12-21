import type { Metadata } from "next";
import Link from "next/link";
import { INDEX, loadPref, SVC_LABEL, fmtHour, type Facility } from "@/lib/data";
import { facilityPages, hasFacilityPage, shotDate, distanceKm, pagesInCity, nearbyLoners, anchorId } from "@/lib/facility";
import SourceNote from "@/components/SourceNote";
import FacilityResearch from "@/components/FacilityResearch";
import { facilityIndexed, NOINDEX } from "@/lib/index-policy";

// 事業所の個別ページ（試作・2026-12-02 施主 mi26rock「各事業所のホームページを作成してください」への A 案）。
// 公表データに書かれている値と、当サイトが撮影した公式サイトの画面（撮影日つき）だけを出す。
// 口コミ・評価・順位・推測の文章は載せない。欠けている項目は「公表データに記載なし」と書く。

const NONE = "公表データに記載なし";
const SITE = "https://houday-sagashi.com";

export function generateStaticParams() {
  return [...facilityPages().keys()].map((id) => ({ id }));
}

const jpDate = (d: string) => {
  const [y, m, day] = d.split("-").map(Number);
  return `${y}年${m}月${day}日`;
};

function svcNames(rows: Facility[]) {
  return rows.map((f) => SVC_LABEL[f.svc]).join("・");
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const fp = facilityPages().get(id);
  if (!fp) return {};
  const f = fp.rows[0];
  const sat = fp.rows.find((r) => r.sat)?.sat;
  const parts = [
    `平日${f.wd || "の時間帯は記載なし"}`,
    sat ? `土曜${sat}` : "土曜の時間帯は記載なし",
    f.cap != null ? `定員${f.cap}名` : "",
  ].filter(Boolean);
  const where = fp.sameName ? `${fp.city}・事業所番号${id}` : fp.city;
  let description = `${fp.pref}${fp.city}の${svcNames(fp.rows)}「${f.name}」の公表データです。${parts.join("、")}。定休日・所在地・運営法人と、${fp.city}の同じサービスの事業所との比較を掲載しています（${INDEX.surveyedAt}時点）。`;
  if (description.length > 150) {
    description = `${fp.pref}${fp.city}の${svcNames(fp.rows)}「${f.name}」の公表データです。${parts.join("、")}。定休日・所在地と、${fp.city}の事業所との比較を掲載しています。`;
  }
  return {
    title: `${f.name}（${where}）の利用時間・土曜・定員`,
    description,
    alternates: { canonical: `/facility/${id}/` },
    ...(facilityIndexed(id) ? {} : { robots: NOINDEX }),
  };
}

/** 種別ごとに値が違う場合は両方を出す */
const SHORT: Record<Facility["svc"], string> = { houday: "放デイ", jihatsu: "児発" };
function Val({ rows, get, short }: { rows: Facility[]; get: (f: Facility) => string; short?: boolean }) {
  const vals = rows.map(get);
  // 全角・半角の違いだけなら同じ値として1つにまとめる（届出の表記ゆれ）
  if (new Set(vals.map((v) => v.normalize("NFKC"))).size <= 1) return <>{vals[0] || NONE}</>;
  return (
    <>
      {rows.map((f, i) => (
        <span key={f.svc} className="block">
          <span className="text-[var(--ink-3)]">{short ? SHORT[f.svc] : SVC_LABEL[f.svc]}：</span>
          {vals[i] || NONE}
        </span>
      ))}
    </>
  );
}

function cityAnchor(prefSlug: string, f: Facility) {
  const list = loadPref(prefSlug).filter((x) => x.city === f.city);
  return `/area/${prefSlug}/${encodeURIComponent(f.city)}/#${anchorId(f, list)}`;
}

export default async function FacilityPageView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fp = facilityPages().get(id);
  if (!fp) return null;
  const { rows, pref, prefSlug, city } = fp;
  const head = rows[0];
  const date = shotDate(fp.shot);
  const url = rows.find((f) => f.url)?.url || "";
  const tel = rows.find((f) => f.tel)?.tel || "";
  const cityUrl = `/area/${prefSlug}/${encodeURIComponent(city)}/`;
  const cityItems = loadPref(prefSlug).filter((x) => x.city === city);
  const both = rows.length > 1;

  const hourRows: { label: string; get: (f: Facility) => string; hl?: (f: Facility) => boolean }[] = [
    { label: "平日", get: (f) => f.wd, hl: (f) => f.end !== null && f.end >= 18 },
    { label: "土曜", get: (f) => f.sat, hl: (f) => !!f.sat },
    { label: "日曜", get: (f) => f.sun },
    { label: "祝日", get: (f) => f.hol },
    { label: "定休日", get: (f) => f.off },
    { label: "定員", get: (f) => (f.cap != null ? `${f.cap}名` : "") },
    { label: "平日の終了時刻", get: (f) => (f.end !== null ? fmtHour(f.end) : "") },
  ];
  if (rows.some((f) => f.memo)) hourRows.push({ label: "備考", get: (f) => f.memo });

  const crumbs = [
    { name: "ホーム", url: "/" },
    { name: "エリア", url: "/area/" },
    { name: pref, url: `/area/${prefSlug}/` },
    { name: city, url: cityUrl },
    { name: head.name, url: `/facility/${id}/` },
  ];
  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE}${c.url}` })),
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <nav aria-label="パンくずリスト" className="text-xs text-[var(--ink-soft)]">
        {crumbs.slice(0, -1).map((c) => (
          <span key={c.url}>
            <Link href={c.url} className="link">{c.name}</Link> ／{" "}
          </span>
        ))}
        <span>{head.name}</span>
      </nav>

      <div className="sm-fp-head mt-3">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-1.5">
            {rows.map((f) => (
              <span key={f.svc} className="jm-tag jm-tag-on">{SVC_LABEL[f.svc]}</span>
            ))}
          </div>
          <h1 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">{head.name}</h1>
          <p className="mt-1 text-sm text-[var(--ink-2)]">{pref}{city}</p>
          {rows.filter((f) => f.notInLatest).map((f) => (
            <p key={`nl-${f.svc}`} className="mt-2 text-sm font-bold text-[#b42318]">
              {both ? `${SVC_LABEL[f.svc]}：` : ""}最新の公開データ（{f.notInLatest}）には掲載されていません。このページの{both ? "この種別の" : ""}内容は{f.shownVersion}の公表データです。
            </p>
          ))}
          {rows.filter((f) => f.suspended).map((f) => (
            <p key={f.svc} className="mt-2 text-sm font-bold text-[#b42318]">
              {both ? `${SVC_LABEL[f.svc]}：` : ""}運営休止中（公式サイト等の休止の告知を{jpDate(f.suspended!)}に確認）
            </p>
          ))}

          <dl className="sm-fp-key mt-4">
            <div className={rows.some((f) => f.end !== null && f.end >= 18) ? "is-on" : ""}>
              <dt>平日</dt>
              <dd><Val short rows={rows} get={(f) => f.wd} /></dd>
            </div>
            <div className={rows.some((f) => f.sat) ? "is-on" : ""}>
              <dt>土曜</dt>
              <dd><Val short rows={rows} get={(f) => f.sat} /></dd>
            </div>
            <div>
              <dt>定員</dt>
              <dd><Val short rows={rows} get={(f) => (f.cap != null ? `${f.cap}名` : "")} /></dd>
            </div>
          </dl>

          {(url || tel) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {url && <a href={url} target="_blank" rel="nofollow noopener noreferrer" className="jm-btn jm-btn-primary !min-h-[44px] !text-sm">
                公式サイトを見る
              </a>}
              {tel && (
                <a href={`tel:${tel.replace(/[^\d+]/g, "")}`} className="jm-btn jm-btn-ghost !min-h-[44px] !text-sm">
                  電話 {tel}
                </a>
              )}
            </div>
          )}
        </div>

        <figure className="sm-fp-shot">
          {url ? (
            <a href={url} target="_blank" rel="nofollow noopener noreferrer" className="sm-fac-photo is-shot">
              <img src={`/shots/${fp.shot}.webp`} alt={`${head.name}の公式サイトの画面`} width={640} height={400} />
            </a>
          ) : (
            <span className="sm-fac-photo is-shot">
              <img src={`/shots/${fp.shot}.webp`} alt={`${head.name}の公式サイトの画面`} width={640} height={400} />
            </span>
          )}
          <figcaption>公式サイトの画面（当サイトが{jpDate(date)}に撮影）</figcaption>
        </figure>
      </div>

      <h2 className="jm-h2 mt-10">利用できる時間帯・定休日・定員</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        事業所が障害福祉サービス等情報公表制度に基づいて届け出た内容です（{rows.every((f) => f.notInLatest) ? head.shownAt : INDEX.surveyedAt}時点）。
        {both && "放課後等デイサービスと児童発達支援で届出の内容が異なる場合があるため、種別ごとに掲載しています。"}
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="sm-fp-table">
          {both && (
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">項目</span></th>
                {rows.map((f) => <th key={f.svc} scope="col">{SVC_LABEL[f.svc]}</th>)}
              </tr>
            </thead>
          )}
          <tbody>
            {hourRows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {rows.map((f) => {
                  const v = r.get(f);
                  return (
                    <td key={f.svc} className={!v ? "is-none" : r.hl?.(f) ? "is-on" : ""}>{v || NONE}</td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FacilityResearch id={id} name={head.name} />

      <h2 className="jm-h2 mt-10">事業所の基本情報</h2>
      <dl className="sm-fp-info mt-3">
        <div><dt>事業所名</dt><dd><Val rows={rows} get={(f) => f.name} /></dd></div>
        <div><dt>サービスの種類</dt><dd>{svcNames(rows)}</dd></div>
        <div><dt>事業所番号</dt><dd>{id}</dd></div>
        <div><dt>運営法人</dt><dd><Val rows={rows} get={(f) => f.corp} /></dd></div>
        <div><dt>所在地</dt><dd><Val rows={rows} get={(f) => (f.addr ? `${pref}${f.city}${f.addr}` : "")} /></dd></div>
        <div><dt>電話番号</dt><dd><Val rows={rows} get={(f) => f.tel} /></dd></div>
        <div>
          <dt>公式サイト</dt>
          <dd>
            {url ? (
              <a href={url} target="_blank" rel="nofollow noopener noreferrer" className="link break-all">{url}</a>
            ) : rows.some((f) => f.linkRemoved) ? (
              "確認できませんでした（公表データのURLが事業所のサイトとして開けなかったため、リンクを掲載していません）"
            ) : NONE}
          </dd>
        </div>
      </dl>
      {fp.branches.length > 0 && (
        <div className="mt-3 rounded-lg border border-[var(--line-strong)] bg-white p-4 text-xs leading-relaxed text-[var(--ink-2)]">
          <p className="font-bold">同じ事業所番号（{id}）で公表されている別の名称・所在地</p>
          <p className="mt-1 text-[var(--ink-soft)]">公表データでは、次の拠点も同じ事業所番号で届け出られています。このページには掲載していません。</p>
          <ul className="mt-2 space-y-1">
            {fp.branches.map((b, i) => (
              <li key={i}>
                <Link href={cityAnchor(prefSlug, b)} className="link">{b.name}</Link>（{SVC_LABEL[b.svc]}・{pref}{b.city}{b.addr}）
              </li>
            ))}
          </ul>
        </div>
      )}

      {rows.map((f) => {
        const same = cityItems.filter((x) => x.svc === f.svc);
        const timed = same.filter((x) => x.end !== null);
        const late = same.filter((x) => x.end !== null && x.end >= 18).length;
        const sat = same.filter((x) => x.sat).length;
        const atLeast = f.end !== null ? timed.filter((x) => x.end! >= f.end!).length : 0;
        const near = same
          .filter((x, i, a) => !(x.id === f.id && x.name === f.name && x.addr === f.addr) && a.findIndex((y) => y.id === x.id && y.name === x.name && y.addr === x.addr) === i) // 同じ内容の行が2件ある事業所がある（世田谷区 1351200793 など）
          .map((x) => ({ x, d: distanceKm(f, x) }))
          .sort((a, b) => (a.d ?? Infinity) - (b.d ?? Infinity))
          .slice(0, 6);
        // 市区町村内に6件ない場合は、同じ都道府県の隣接地域から近い順に補う（市区町村名を添える）
        const outside = near.length < 6
          ? loadPref(prefSlug)
              .filter((x, i, a) => x.svc === f.svc && x.city !== city && a.findIndex((y) => y.id === x.id && y.svc === x.svc && y.name === x.name && y.addr === x.addr) === i)
              .map((x) => ({ x, d: distanceKm(f, x) }))
              .filter((v) => v.d !== null)
              .sort((a, b) => a.d! - b.d!)
              .slice(0, 6 - near.length)
          : [];
        const nearAll = [...near, ...outside];
        return (
          <section key={f.svc}>
            <h2 className="jm-h2 mt-10">{city}の{SVC_LABEL[f.svc]}との比較</h2>
            <p className="mt-3 text-sm leading-relaxed">
              {city}の{SVC_LABEL[f.svc]}は<strong>{same.length}事業所</strong>です。
              このうち平日18時以降まで開いているのは<strong>{late}事業所</strong>、土曜に開いているのは<strong>{sat}事業所</strong>です。
              {f.end !== null ? (
                <>
                  平日の時間帯を公表している{timed.length}事業所のうち、この事業所の平日の終了時刻（{fmtHour(f.end)}）と同じか、それより遅くまで開いているのは、この事業所を含めて<strong>{atLeast}事業所</strong>です。
                </>
              ) : (
                <>この事業所は平日の時間帯が公表データに記載されていないため、終了時刻の比較には含めていません。</>
              )}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              <div className="rounded-xl border border-[var(--line-strong)] bg-white p-3 sm:p-4">
                <p className="text-xs text-[var(--ink-soft)]">{city}の事業所数</p>
                <p className="text-2xl font-bold">{same.length}</p>
              </div>
              <div className="rounded-xl border border-[var(--line-strong)] bg-white p-3 sm:p-4">
                <p className="text-xs text-[var(--ink-soft)]">18時以降まで</p>
                <p className="text-2xl font-bold text-[var(--accent)]">{late}</p>
              </div>
              <div className="rounded-xl border border-[var(--line-strong)] bg-white p-3 sm:p-4">
                <p className="text-xs text-[var(--ink-soft)]">土曜に開いている</p>
                <p className="text-2xl font-bold text-[var(--accent)]">{sat}</p>
              </div>
            </div>

            {nearAll.length > 0 && (
              <>
                <h3 className="jm-h3 mt-6">近くの{SVC_LABEL[f.svc]}（{outside.length ? `${city}と周辺` : `${city}内`}・{nearAll.length}件）</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-soft)]">
                  公表データの緯度経度から求めた直線距離が近い順に掲載しています。道のりや送迎の範囲とは異なります。
                </p>
                <ul className="sm-fp-near mt-3">
                  {nearAll.map(({ x, d }) => (
                    <li key={x.id + x.svc}>
                      <Link href={hasFacilityPage(x) ? `/facility/${x.id}/` : cityAnchor(prefSlug, x)}>
                        <span className="sm-fp-near-name">{x.name}{x.city !== city && <span className="ml-1 text-xs font-normal text-[var(--ink-3)]">（{x.city}）</span>}</span>
                        <span className="sm-fp-near-meta">
                          {d !== null ? `約${d.toFixed(1)}km（直線）` : "距離の算出不可"}
                          {" ／ "}平日 {x.wd || "記載なし"}{" ／ "}土曜 {x.sat || "記載なし"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        );
      })}

      {(() => {
        const peers = pagesInCity(prefSlug, city).filter((x) => x.id !== id);
        if (!peers.length) return null;
        return (
          <>
            <h2 className="jm-h2 mt-10">{city}で公式サイトの画面を確認できる事業所（{peers.length}件）</h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-soft)]">
              当サイトが公式サイトの画面を撮影し、個別ページを掲載している事業所です。掲載の順番は公表データの並びで、評価による順位ではありません。
            </p>
            <ul className="sm-fp-peers mt-3">
              {peers.map((x) => (
                <li key={x.id}>
                  <Link href={`/facility/${x.id}/`} className="jm-link">{x.rows[0].name}</Link>
                  <span className="jm-count whitespace-nowrap">{[...new Set(x.rows.map((r) => SHORT[r.svc]))].join("・")}</span>
                </li>
              ))}
            </ul>
          </>
        );
      })()}

      {nearbyLoners(id).length > 0 && (
        <>
          <h2 className="jm-h2 mt-10">周辺の市区町村で公式サイトの画面を確認できる事業所</h2>
          <ul className="sm-fp-peers mt-3">
            {nearbyLoners(id).map((x) => (
              <li key={x.id}>
                <Link href={`/facility/${x.id}/`} className="jm-link">{x.rows[0].name}</Link>
                <span className="jm-count whitespace-nowrap">{x.city}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2 className="jm-h2 mt-10">ほかの事業所を探す</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link href={cityUrl} className="sm-mini-btn">{city}の全事業所<span className="ml-1 text-xs font-normal text-[var(--ink-soft)]">{cityItems.length}</span></Link>
        <Link href={`/area/${prefSlug}/`} className="sm-mini-btn">{pref}の市区町村一覧</Link>
        <Link href="/late/" className="sm-mini-btn">18時以降まで開いている事業所</Link>
        <Link href="/saturday/" className="sm-mini-btn">土曜に開いている事業所</Link>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-[var(--ink-soft)]">
        このページの時間帯・定員・所在地などは、{INDEX.source}（{INDEX.surveyedAt}時点）の記載を転記したものです。
        公式サイトの画面は当サイトが{jpDate(date)}に撮影しました。空き状況は公表データに含まれていないため掲載していません。
        利用を検討される際は、事業所へ直接ご確認ください。
      </p>
      <SourceNote />
    </main>
  );
}
