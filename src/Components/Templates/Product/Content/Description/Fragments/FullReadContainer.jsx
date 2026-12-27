import { TbChevronDown, TbChevronUp } from "react-icons/tb";

// Collapsible long-text container with a fade and read-more pill toggle.
const FullReadContainer = ({ children, isOpen, onToggle, showToggle = true }) => (
  <div className="relative">
    <div className={isOpen ? "" : "max-h-40 overflow-hidden"}>{children}</div>
    {showToggle && !isOpen ? (
      <div className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-gradient-to-t from-white via-white/85 to-transparent pb-1">
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white shadow-soft transition-colors hover:bg-brand-700"
        >
          خواندن کامل
          <TbChevronDown aria-hidden="true" />
        </button>
      </div>
    ) : showToggle ? (
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50"
        >
          خلاصه‌سازی
          <TbChevronUp aria-hidden="true" />
        </button>
      </div>
    ) : null}
  </div>
);

export default FullReadContainer;
