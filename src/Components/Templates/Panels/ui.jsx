// Reusable panel primitives: cards, stat tiles, pill badges, charts and a
// responsive table that becomes cards on mobile. Teal/coral pill geometry.
import { TbSearch } from "react-icons/tb";
import { toFa } from "@/lib/format";

// Shared pill input style for panel forms.
export const inputCls =
  "h-11 w-full rounded-full border border-line bg-canvas px-4 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-brand-400 focus:bg-surface focus:ring-4 focus:ring-brand-600/15";

// Primary teal pill button.
export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-brand-600 px-5 text-sm font-bold text-white shadow-soft transition-colors hover:bg-brand-700 disabled:opacity-50";

// Soft outline pill button.
export const btnSoft =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700";

// Coral pill button for destructive/attention actions.
export const btnCoral =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-accent-500 px-4 text-sm font-bold text-white shadow-soft transition-colors hover:bg-accent-600";

// Compact Toman label for stat tiles (exact amounts stay in tables).
export const compactToman = (value) => {
  const amount = Number(value) || 0;
  if (Math.abs(amount) >= 1e9) return `${toFa((amount / 1e9).toFixed(1))} میلیارد`;
  if (Math.abs(amount) >= 1e6) return `${toFa((amount / 1e6).toFixed(1))} میلیون`;
  return toFa(amount);
};

// White rounded panel card.
export const PanelCard = ({ className = "", children }) => (
  <section className={`w-full min-w-0 overflow-hidden rounded-3xl border border-line bg-surface shadow-soft ${className}`}>{children}</section>
);

// Page heading with title, subtitle and optional action slot.
export const PageHead = ({ title, subtitle, action }) => (
  <div className="mb-5 flex flex-wrap items-center gap-3">
    <div className="min-w-0 flex-1">
      <h1 className="text-xl font-bold text-ink sm:text-2xl">{title}</h1>
      {subtitle ? <p className="mt-1 text-sm text-muted">{subtitle}</p> : null}
    </div>
    {action}
  </div>
);

// Headline statistic tile with icon chip and optional trend note.
export const StatCard = ({ icon: Icon, label, value, note, coral = false }) => (
  <PanelCard className="flex items-center gap-3.5 p-4 sm:p-5">
    <span
      className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${
        coral ? "bg-accent-50 text-accent-600" : "bg-brand-50 text-brand-700"
      }`}
    >
      <Icon aria-hidden="true" />
    </span>
    <span className="min-w-0">
      <span className="block truncate text-lg font-bold text-ink sm:text-xl">{value}</span>
      <span className="block text-xs text-muted sm:text-sm">{label}</span>
      {note ? <span className="mt-0.5 block text-[11px] font-semibold text-brand-600">{note}</span> : null}
    </span>
  </PanelCard>
);

// Pill badge tones used across statuses and tags.
const TONES = {
  teal: "bg-brand-50 text-brand-700 border-brand-100",
  coral: "bg-accent-50 text-accent-700 border-accent-100",
  amber: "bg-amber-50 text-amber-700 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  sky: "bg-sky-50 text-sky-700 border-sky-200",
  violet: "bg-violet-50 text-violet-700 border-violet-200",
  slate: "bg-slate-100 text-slate-600 border-slate-200",
};

// Small status/tag pill.
export const Badge = ({ tone = "teal", children }) => (
  <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${TONES[tone] ?? TONES.teal}`}>
    {children}
  </span>
);

// Search pill with icon.
export const SearchBox = ({ value, onChange, placeholder = "جست‌وجو…", label = "جست‌وجو" }) => (
  <label className="relative block w-full sm:w-72">
    <span className="sr-only">{label}</span>
    <TbSearch aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-lg text-muted" />
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className={`${inputCls} pr-11`}
    />
  </label>
);

// Horizontal filter pills (scrollable on mobile, never wraps awkwardly).
export const FilterPills = ({ options, value, onChange, label }) => (
  <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 py-1" role="group" aria-label={label}>
    {options.map((option) => (
      <button
        key={option.id}
        type="button"
        aria-pressed={value === option.id}
        onClick={() => onChange(option.id)}
        className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
          value === option.id
            ? "border-brand-600 bg-brand-600 text-white shadow-soft"
            : "border-line bg-surface text-ink-soft hover:border-brand-300 hover:text-brand-700"
        }`}
      >
        {option.label}
        {option.count !== undefined ? <span className="mr-1.5 text-xs opacity-80">{toFa(option.count)}</span> : null}
      </button>
    ))}
  </div>
);

// Empty-state block for lists with no rows.
export const EmptyState = ({ title, description }) => (
  <div className="px-4 py-12 text-center">
    <p className="font-bold text-ink">{title}</p>
    {description ? <p className="mt-1 text-sm text-muted">{description}</p> : null}
  </div>
);

// Responsive data table: real <table> on md+, stacked cards below.
// columns: [{key,label,render(row)}]; renderCard(row) for the mobile card.
export const ResponsiveTable = ({ columns, rows, rowKey, renderCard, empty }) => {
  if (!rows.length) return empty ?? <EmptyState title="موردی پیدا نشد" description="فیلتر یا جست‌وجو را تغییر دهید." />;
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line text-right text-xs text-muted">
              {columns.map((column) => (
                <th key={column.key} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={rowKey(row)} className="border-b border-line/60 transition-colors last:border-0 hover:bg-brand-50/50">
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 align-middle text-ink-soft">
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-col gap-3 p-3 md:hidden">
        {rows.map((row) => (
          <li key={rowKey(row)} className="rounded-2xl border border-line bg-canvas/60 p-4">
            {renderCard(row)}
          </li>
        ))}
      </ul>
    </>
  );
};

// CSS bar chart; values stay readable as text above each bar.
export const BarChart = ({ title, series, formatValue = toFa, coralLast = true }) => {
  const max = Math.max(...series.map((point) => point.value), 1);
  return (
    <PanelCard className="p-5">
      <h2 className="mb-4 font-bold text-ink">{title}</h2>
      <ul className="flex items-end gap-2 sm:gap-3" aria-label={title}>
        {series.map((point, index) => (
          <li key={point.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <span className="max-w-full truncate text-[11px] font-bold text-brand-700">{formatValue(point.value)}</span>
            <span className="flex h-32 w-full items-end rounded-full bg-brand-50 p-1 sm:h-40">
              <span
                className={`w-full rounded-full transition-all duration-500 ${
                  coralLast && index === series.length - 1
                    ? "bg-gradient-to-t from-accent-600 to-accent-400"
                    : "bg-gradient-to-t from-brand-700 to-brand-400"
                }`}
                style={{ height: `${Math.max(6, Math.round((point.value / max) * 100))}%` }}
              />
            </span>
            <span className="text-xs text-muted">{point.label}</span>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
};

// Donut chart built from conic-gradient segments with a legend.
export const DonutChart = ({ title, segments }) => {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;
  let cursor = 0;
  const stops = segments
    .map((segment) => {
      const start = (cursor / total) * 360;
      cursor += segment.value;
      const end = (cursor / total) * 360;
      return `${segment.color} ${start}deg ${end}deg`;
    })
    .join(", ");
  return (
    <PanelCard className="p-5">
      <h2 className="mb-4 font-bold text-ink">{title}</h2>
      <div className="flex flex-wrap items-center gap-5">
        <div
          role="img"
          aria-label={`${title}: ${segments.map((s) => `${s.label} ${toFa(s.value)}`).join("، ")}`}
          className="relative size-36 shrink-0 rounded-full"
          style={{ background: `conic-gradient(${stops})` }}
        >
          <span className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-surface text-center">
            <span className="text-xl font-bold text-ink">{toFa(total)}</span>
            <span className="text-[11px] text-muted">مجموع</span>
          </span>
        </div>
        <ul className="flex min-w-40 flex-1 flex-col gap-2 text-sm">
          {segments.map((segment) => (
            <li key={segment.label} className="flex items-center gap-2">
              <span className="size-3 shrink-0 rounded-full" style={{ background: segment.color }} aria-hidden="true" />
              <span className="flex-1 text-ink-soft">{segment.label}</span>
              <span className="font-bold text-ink">{toFa(segment.value)}</span>
              <span className="w-12 text-left text-xs text-muted">{toFa(Math.round((segment.value / total) * 100))}٪</span>
            </li>
          ))}
        </ul>
      </div>
    </PanelCard>
  );
};

// Labeled form field with inline Persian error text.
export const Field = ({ label, error, children, className = "" }) => (
  <label className={`block ${className}`}>
    <span className="mb-1.5 block text-xs font-bold text-ink-soft">{label}</span>
    {children}
    {error ? (
      <span role="alert" className="mt-1.5 block text-xs font-semibold text-accent-700">
        {error}
      </span>
    ) : null}
  </label>
);

// Avatar chip with the first letter of a display name.
export const Avatar = ({ name, coral = false }) => (
  <span
    aria-hidden="true"
    className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
      coral ? "bg-gradient-to-br from-accent-400 to-accent-600" : "bg-gradient-to-br from-brand-500 to-brand-700"
    }`}
  >
    {String(name ?? "؟").trim().charAt(0) || "؟"}
  </span>
);
