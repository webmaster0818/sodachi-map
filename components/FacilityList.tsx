import Link from "next/link";
import type { Facility } from "@/lib/data";
import { SVC_LABEL } from "@/lib/data";
import SHOT_DATES from "@/lib/shot-dates.json";
import { hasFacilityPage, anchorId, shotOf } from "@/lib/facility";

// 事業所の一覧表示。公表データにある値だけを出し、無い項目は「—」にする。
// 「おすすめ」「人気」のような当サイトの評価は付けない(公表データに無いため)。
//
// 2026-10-21 施主指示「業者紹介する際は必ず画像をバランス良く配置」により表からカードに変更。
// 事業所の写真は著作権と子どもの写り込みの問題があるため使わず、サービス種別ごとに
// 当サイトで作成したイメージ画像(人物なし)を置く。写真を掲載できる事業所が出たら photo を差し替える。
//
// 2026-11-27 施主了承: 公式サイトのトップ画面を撮影できた事業所は、イメージ画像の代わりにその画面を出す
// (public/shots/<hash>.webp・対応表は lib/shots.json。キー=事業所番号|種別|事業所名)。
// 撮影できなかった・別のページが写った・事業所名も法人名もページに無かった事業所はイメージ画像のまま。
// 2026-11-30 施主「さらに進めて」: 注記を「公式サイトの画面」に変更。子どもの写真（顔・姿）が写っている画面は目視で外し、イメージ画像に戻した。
// 2026-11-30 東京23区を追加（第2弾）。撮影日は市ごとに違うので、画像ごとの撮影日（lib/shot-dates.json・ハッシュ→YYYY-MM-DD）を出す。
const shotDates = SHOT_DATES as Record<string, string>;
const jpDate = (d: string) => {
  const [y, m, day] = d.split("-").map(Number);
  return `${y}年${m}月${day}日`;
};

const PHOTO: Record<Facility["svc"], { src: string; alt: string }> = {
  houday: { src: "/img/fac-houkago", alt: "放課後等デイサービスの室内のイメージ(当サイトで作成した画像)" },
  jihatsu: { src: "/img/fac-jihatsu", alt: "児童発達支援の室内のイメージ(当サイトで作成した画像)" },
};

// anchor: 個別ページを作らない事業所へのリンク先として、カードに id（f-<番号>-<種別>）を付ける。同じページで複数回出す一覧には付けない（id 重複を避ける）
export default function FacilityList({ items, limit, anchor }: { items: Facility[]; limit?: number; anchor?: boolean }) {
  const list = limit ? items.slice(0, limit) : items;
  if (list.length === 0) {
    return <p className="mt-3 rounded-lg border border-[var(--line-strong)] bg-white p-4 text-sm">該当する事業所は、公表データの範囲では見つかりませんでした。</p>;
  }
  return (
    <div className="mt-4">
      <ul className="grid gap-3">
        {list.map((f) => {
          const ph = PHOTO[f.svc];
          const late = f.end !== null && f.end >= 18;
          const shot = shotOf(f);
          return (
            <li key={f.id + f.name} className="sm-fac" id={anchor ? anchorId(f, items) : undefined}>
              {shot ? (
                <figure className="sm-fac-shot">
                  {f.url ? (
                    <a href={f.url} target="_blank" rel="nofollow noopener noreferrer" className="sm-fac-photo is-shot">
                      <img src={`/shots/${shot}.webp`} alt={`${f.name}の公式サイトの画面`} loading="lazy" width={320} height={200} />
                    </a>
                  ) : (
                    <span className="sm-fac-photo is-shot">
                      <img src={`/shots/${shot}.webp`} alt={`${f.name}の公式サイトの画面`} loading="lazy" width={320} height={200} />
                    </span>
                  )}
                  <figcaption>公式サイトの画面（{jpDate(shotDates[shot])}撮影）</figcaption>
                </figure>
              ) : (
                <figure className="sm-fac-photo">
                  <picture>
                    <source srcSet={`${ph.src}.webp`} type="image/webp" />
                    <img src={`${ph.src}.jpg`} alt={ph.alt} loading="lazy" width={168} height={126} />
                  </picture>
                  <figcaption>イメージ</figcaption>
                </figure>
              )}
              <div className="min-w-0">
                <p className="jm-tag jm-tag-on">{SVC_LABEL[f.svc]}</p>
                <p className="sm-fac-name mt-1">{f.name}</p>
                {f.notInLatest && (
                  <p className="mt-1 text-xs font-bold text-[#b42318]">最新の公開データ（{f.notInLatest}）には掲載されていません（掲載内容は{f.shownVersion}のものです）</p>
                )}
                {f.suspended && (
                  <p className="mt-1 text-xs font-bold text-[#b42318]">運営休止中（公式サイト等の休止の告知を{jpDate(f.suspended)}に確認）</p>
                )}
                <p className="sm-fac-meta">
                  {f.city}
                  {f.addr}
                  {f.tel && <> ／ {f.tel}</>}
                </p>
                <dl className="sm-fac-grid">
                  <div className={`sm-fac-cell${late ? " is-on" : ""}`}>
                    <dt>平日</dt>
                    <dd>{f.wd || "—"}</dd>
                  </div>
                  <div className={`sm-fac-cell${f.sat ? " is-on" : ""}`}>
                    <dt>土曜</dt>
                    <dd>{f.sat || "—"}</dd>
                  </div>
                  <div className="sm-fac-cell">
                    <dt>定休日</dt>
                    <dd>{f.off || "—"}</dd>
                  </div>
                  <div className="sm-fac-cell">
                    <dt>定員</dt>
                    <dd>{f.cap != null ? `${f.cap}名` : "—"}</dd>
                  </div>
                </dl>
                {(f.url || hasFacilityPage(f)) && (
                  <div className="sm-fac-actions">
                    {hasFacilityPage(f) && (
                      <Link href={`/facility/${f.id}/`} className="sm-mini-btn">詳しく見る</Link>
                    )}
                    {f.url && (
                      <a href={f.url} target="_blank" rel="nofollow noopener noreferrer" className="sm-mini-btn">公式サイトを見る</a>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {limit && items.length > limit && (
        <p className="mt-2 text-xs text-[var(--ink-soft)]">ほか{(items.length - limit).toLocaleString()}事業所</p>
      )}
    </div>
  );
}
