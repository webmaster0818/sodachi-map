import research from "@/data/research.json";

// 事業所の公式サイトで当サイトが確認した内容（2026-12-21〜・施主 mi26rock「調査した内容をページに反映・送迎など」）。
// 公式サイトに書いてあることだけを、出典URL・引用・確認日つきで出す。書いていない項目は「公式サイトでは確認できませんでした」。
type Field = { value: string; quote: string; source: string } | null;
type Entry = { checked: string; status: "ok" | "url_ng"; fields: Record<string, Field> };

const ROWS: { key: string; label: string }[] = [
  { key: "sougei", label: "送迎" },
  { key: "sougeiArea", label: "送迎の範囲" },
  { key: "sougeiTime", label: "送迎の時間・条件" },
  { key: "target", label: "対象" },
  { key: "program", label: "活動の内容" },
  { key: "vacancy", label: "空き状況" },
  { key: "visit", label: "見学・体験" },
  { key: "cost", label: "おやつ代などの実費" },
];

const jp = (d: string) => {
  const [y, m, day] = d.split("-").map(Number);
  return `${y}年${m}月${day}日`;
};

export function hasResearch(id: string) {
  const e = (research as Record<string, Entry>)[id];
  return !!e && e.status === "ok";
}

export default function FacilityResearch({ id, name }: { id: string; name: string }) {
  const e = (research as Record<string, Entry>)[id];
  if (!e || e.status !== "ok") return null;
  const found = ROWS.filter((r) => e.fields[r.key]);
  return (
    <section aria-labelledby="research-h">
      <h2 id="research-h" className="jm-h2 mt-10">送迎・対象・活動内容（公式サイトで確認）</h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
        {name}の公式サイトに書かれている内容を、当サイトが{jp(e.checked)}に確認してまとめました。
        書かれていなかった項目は「公式サイトでは確認できませんでした」としています。変わることがあるため、利用の前に事業所へ直接ご確認ください。
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="sm-fp-table">
          <tbody>
            {ROWS.map((r) => {
              const f = e.fields[r.key];
              return (
                <tr key={r.key}>
                  <th scope="row">{r.label}</th>
                  <td className={f ? "" : "is-none"}>
                    {f ? (
                      <>
                        {f.value}
                        <span className="mt-1 block text-xs text-[var(--ink-soft)]">
                          公式サイトの記載：「{f.quote}」（<a href={f.source} target="_blank" rel="nofollow noopener noreferrer" className="link break-all">出典</a>）
                        </span>
                      </>
                    ) : (
                      "公式サイトでは確認できませんでした"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {found.length === 0 && (
        <p className="mt-2 text-xs text-[var(--ink-soft)]">公式サイトには、上の項目についての記載が見つかりませんでした。</p>
      )}
    </section>
  );
}
