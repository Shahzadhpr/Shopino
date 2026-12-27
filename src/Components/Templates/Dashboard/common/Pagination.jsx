import clsx from "clsx";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import { toFa } from "@/lib/format";

// Build a compact page window: 1 … 4 5 6 … 12.
export const pageWindow = (page, totalPages) => {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = [1, page - 1, page, page + 1, totalPages].filter(
    (value, index, list) => value >= 1 && value <= totalPages && list.indexOf(value) === index,
  );
  const window = [];
  pages.sort((a, b) => a - b).forEach((value, index) => {
    if (index > 0 && value - pages[index - 1] > 1) window.push("…");
    window.push(value);
  });
  return window;
};

// Controlled server-side pagination shared by every admin table.
const Pagination = ({ page = 1, totalPages = 1, totalItems = null, itemLabel = "رکورد", onPageChange }) => {
  const safeTotal = Math.max(1, Number(totalPages) || 1);
  const safePage = Math.min(safeTotal, Math.max(1, Number(page) || 1));
  const goTo = (next) => {
    const target = Math.min(safeTotal, Math.max(1, next));
    if (target !== safePage) onPageChange?.(target);
  };

  const buttonClass =
    "flex size-9 items-center justify-center rounded-lg border border-sky-100 bg-white text-sm text-slate-600 transition hover:border-sky-300 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="صفحه‌بندی">
      <p className="text-xs text-slate-500">
        صفحه {toFa(safePage)} از {toFa(safeTotal)}
        {totalItems != null && (
          <>
            {" "}
            — مجموع {toFa(totalItems)} {itemLabel}
          </>
        )}
      </p>
      <div className="flex items-center gap-1.5">
        {/* In RTL, "previous" points right. */}
        <button type="button" className={buttonClass} disabled={safePage <= 1} onClick={() => goTo(safePage - 1)} aria-label="صفحه قبلی">
          <TbChevronRight className="size-5" />
        </button>
        {pageWindow(safePage, safeTotal).map((value, index) =>
          value === "…" ? (
            <span key={`gap-${index}`} className="px-1 text-slate-400" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={value}
              type="button"
              onClick={() => goTo(value)}
              aria-current={value === safePage ? "page" : undefined}
              className={clsx(
                buttonClass,
                value === safePage && "border-blue-600 bg-blue-600 font-bold text-white hover:text-white",
              )}>
              {toFa(value)}
            </button>
          ),
        )}
        <button type="button" className={buttonClass} disabled={safePage >= safeTotal} onClick={() => goTo(safePage + 1)} aria-label="صفحه بعدی">
          <TbChevronLeft className="size-5" />
        </button>
      </div>
    </nav>
  );
};

export default Pagination;
