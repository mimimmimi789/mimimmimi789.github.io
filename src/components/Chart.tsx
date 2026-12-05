import type { Locale, ProjectChart } from "@/types/content";
import { t } from "@/lib/i18n";

// 색상: 범주형 2색(검증 완료: 파랑 #2b6be6, 주황 #d97a1f), 발산형은 파랑–회색–주황
const C1 = "#2b6be6";
const C2 = "#d97a1f";
const fmt = (v: number) => (Math.abs(v) < 1 ? v.toString() : v.toLocaleString("en-US"));

function divergingColor(v: number, max: number) {
  const t = Math.min(Math.abs(v) / max, 1);
  const [r, g, b] = v >= 0 ? [0xd9, 0x7a, 0x1f] : [0x2b, 0x6b, 0xe6];
  const n = [0xf1, 0xf3, 0xf5];
  const mix = (a: number, z: number) => Math.round(z + (a - z) * t);
  return `rgb(${mix(r, n[0])},${mix(g, n[1])},${mix(b, n[2])})`;
}

function DataTable({ chart, locale }: { chart: ProjectChart; locale: Locale }) {
  const L = t(locale).chart;
  const head =
    chart.type === "bar" ? [L.item, chart.unit ?? L.value] : [L.item, ...((chart.type === "heatmap" ? chart.columns : chart.series) ?? [])];
  const body =
    chart.type === "bar"
      ? (chart.items ?? []).map((i) => [i.label, fmt(i.value)])
      : ((chart.type === "heatmap" ? chart.rows : chart.groups) ?? []).map((r) => [r.label, ...r.values.map(fmt)]);
  return (
    <details className="mt-3 text-xs text-slate-500">
      <summary className="cursor-pointer select-none hover:text-brand-600">{L.table}</summary>
      <div className="table-wrap mt-2">
        <table>
          <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{body.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

function Bars({ chart }: { chart: ProjectChart }) {
  const items = chart.items ?? [];
  const max = chart.max ?? Math.max(...items.map((i) => i.value)) * 1.1;
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i.label} className="grid grid-cols-1 gap-1 sm:grid-cols-[minmax(0,14rem)_1fr] sm:items-center sm:gap-3">
          <span className={`text-sm ${i.highlight ? "font-semibold text-ink" : "text-slate-600"}`}>{i.label}</span>
          <div className="flex items-center gap-2">
            <div className="h-6 flex-1 rounded-r bg-slate-100/70">
              <div
                className="group relative h-full rounded-r"
                style={{ width: `${(i.value / max) * 100}%`, background: i.highlight ? C1 : "#9db8ee" }}
                title={`${i.label}: ${fmt(i.value)}${chart.unit ? ` ${chart.unit}` : ""}`}
              />
            </div>
            <span className="w-20 shrink-0 text-right text-sm text-ink tabular-nums">{fmt(i.value)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function GroupedBars({ chart }: { chart: ProjectChart }) {
  const groups = chart.groups ?? [];
  const series = chart.series ?? [];
  const max = chart.max ?? Math.max(...groups.flatMap((g) => g.values)) * 1.1;
  const colors = [C1, C2];
  return (
    <div>
      <ul className="mb-4 flex flex-wrap gap-4 text-xs text-slate-600" aria-label="Legend">
        {series.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: colors[i] }} />{s}
          </li>
        ))}
      </ul>
      <ul className="space-y-4">
        {groups.map((g) => (
          <li key={g.label} className="grid grid-cols-1 gap-1 sm:grid-cols-[6rem_1fr] sm:items-center sm:gap-3">
            <span className="text-sm font-medium text-ink">{g.label}</span>
            <div className="space-y-[2px]">
              {g.values.map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="h-5 flex-1 rounded-r bg-slate-100/70">
                    <div className="h-full rounded-r" style={{ width: `${(v / max) * 100}%`, background: colors[i] }} title={`${g.label} · ${series[i]}: ${fmt(v)}${chart.unit ? ` ${chart.unit}` : ""}`} />
                  </div>
                  <span className="w-14 shrink-0 text-right text-xs text-ink tabular-nums">{fmt(v)}{chart.unit === "%" ? "%" : ""}</span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Heatmap({ chart }: { chart: ProjectChart }) {
  const cols = chart.columns ?? [];
  const rows = chart.rows ?? [];
  const max = chart.max ?? Math.max(...rows.flatMap((r) => r.values.map(Math.abs)));
  return (
    <div>
      <div className="inline-grid gap-[2px] text-xs" style={{ gridTemplateColumns: `5rem repeat(${cols.length}, minmax(3.5rem, 5rem))` }}>
        <span />
        {cols.map((c) => <span key={c} className="py-1 text-center font-semibold text-slate-600">{c}</span>)}
        {rows.map((r) => (
          <div key={r.label} className="contents">
            <span className="flex items-center pr-2 font-medium text-ink">{r.label}</span>
            {r.values.map((v, i) => (
              <span
                key={i}
                className="flex h-9 items-center justify-center rounded text-ink tabular-nums"
                style={{ background: divergingColor(v, max) }}
                title={`${r.label} · ${cols[i]}: ${v}`}
              >
                {v.toFixed(2)}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500" aria-hidden>
        <span>−{max.toFixed(2)}</span>
        <span className="h-2 w-32 rounded" style={{ background: `linear-gradient(90deg, ${C1}, #f1f3f5, ${C2})` }} />
        <span>+{max.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default function Chart({ chart, locale }: { chart: ProjectChart; locale: Locale }) {
  return (
    <figure className="not-prose my-8 rounded-2xl border border-slate-200/60 bg-white/80 p-4 sm:p-6">
      <figcaption className="mb-4">
        <p className="text-sm font-medium text-ink">{chart.title}</p>
        {chart.unit && chart.type !== "heatmap" && <p className="text-xs text-slate-500">{t(locale).chart.unit}: {chart.unit}</p>}
      </figcaption>
      <div className="overflow-x-auto">
        {chart.type === "bar" && <Bars chart={chart} />}
        {chart.type === "grouped-bar" && <GroupedBars chart={chart} />}
        {chart.type === "heatmap" && <Heatmap chart={chart} />}
      </div>
      {chart.caption && <p className="mt-4 text-xs leading-5 text-slate-500">{chart.caption}</p>}
      <DataTable chart={chart} locale={locale} />
    </figure>
  );
}
