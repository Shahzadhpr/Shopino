import { FaChevronDown, FaChevronUp } from "react-icons/fa6";

// Collapsible long-text container with a fade and read-more toggle.
const FullReadContainer = ({ children, isOpen, onToggle }) => (
  <div className="relative">
    <div className={isOpen ? "" : "max-h-40 overflow-hidden"}>{children}</div>
    {!isOpen ? (
      <div className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-gradient-to-t from-white via-white/85 to-transparent pb-1">
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
        >
          خواندن کامل
          <FaChevronDown aria-hidden="true" />
        </button>
      </div>
    ) : (
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-1.5 rounded-lg border border-sky-200 px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-sky-50"
        >
          خلاصه‌سازی
          <FaChevronUp aria-hidden="true" />
        </button>
      </div>
    )}
  </div>
);

export default FullReadContainer;
