import { useState } from "react";
import { TbTrash } from "react-icons/tb";

// Clear-cart button with an inline two-step confirmation.
const ClearBasket = ({ onClear }) => {
  const [confirming, setConfirming] = useState(false);
  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-accent-600 shadow-soft transition-colors hover:border-accent-200 hover:bg-accent-50"
      >
        <TbTrash aria-hidden="true" />
        پاک‌سازی سبد
      </button>
    );
  }
  return (
    <span className="flex shrink-0 flex-wrap items-center gap-2 text-sm">
      <span className="text-xs font-semibold text-ink-soft">همه حذف شود؟</span>
      <button
        type="button"
        onClick={() => {
          setConfirming(false);
          onClear();
        }}
        className="rounded-full bg-accent-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-600"
      >
        بله، حذف کن
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:bg-canvas"
      >
        انصراف
      </button>
    </span>
  );
};

export default ClearBasket;
