import { TbInbox, TbRefresh, TbWifiOff } from "react-icons/tb";

// Page title row shared by every admin section.
export const AdminPageHeader = ({ title, description, action }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="text-xl font-black text-slate-800">{title}</h1>
      {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
    </div>
    {action}
  </div>
);

// White card surface used across the admin area.
export const AdminCard = ({ children, className = "" }) => (
  <section className={`overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm ${className}`}>
    {children}
  </section>
);

// Skeleton rows while an admin list loads.
export const AdminTableSkeleton = ({ rows = 5 }) => (
  <div className="space-y-3 p-4" role="status" aria-label="در حال بارگذاری">
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="flex animate-pulse items-center gap-3">
        <div className="size-11 shrink-0 rounded-xl bg-sky-100" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-2/5 rounded bg-sky-100" />
          <div className="h-3 w-1/4 rounded bg-sky-50" />
        </div>
        <div className="h-8 w-20 rounded-lg bg-sky-100" />
      </div>
    ))}
  </div>
);

// Empty state for lists with no records yet.
export const AdminEmpty = ({ title = "موردی یافت نشد", description, action }) => (
  <div className="flex flex-col items-center gap-2 px-4 py-14 text-center">
    <span className="flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-2xl text-blue-600">
      <TbInbox />
    </span>
    <p className="font-bold text-slate-700">{title}</p>
    {description && <p className="max-w-sm text-sm leading-6 text-slate-500">{description}</p>}
    {action}
  </div>
);

// Error state with a retry action; never shows raw server internals.
export const AdminError = ({ error, onRetry }) => (
  <div className="flex flex-col items-center gap-2 px-4 py-14 text-center" role="alert">
    <span className="flex size-14 items-center justify-center rounded-2xl bg-red-50 text-2xl text-red-500">
      <TbWifiOff />
    </span>
    <p className="font-bold text-slate-700">بارگذاری انجام نشد</p>
    <p className="max-w-sm text-sm leading-6 text-slate-500">
      {error?.message || "ارتباط با سرور برقرار نشد؛ دوباره تلاش کنید."}
    </p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700">
        <TbRefresh className="size-4" />
        تلاش دوباره
      </button>
    )}
  </div>
);
