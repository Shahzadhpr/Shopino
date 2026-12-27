import { useState } from "react";
import { HiTrash } from "react-icons/hi2";

// Clear-cart button with an inline two-step confirmation.
const ClearBasket = ({ onClear }) => {
  const [confirming, setConfirming] = useState(false);
  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold text-red-500 transition hover:bg-red-50"
      >
        <HiTrash aria-hidden="true" />
        پاکسازی سبد خرید
      </button>
    );
  }
  return (
    <span className="flex items-center gap-2 text-sm">
      <span className="font-bold text-slate-600">همه حذف شود؟</span>
      <button
        type="button"
        onClick={() => {
          setConfirming(false);
          onClear();
        }}
        className="rounded-lg bg-red-500 px-3 py-1.5 font-bold text-white hover:bg-red-600"
      >
        بله، حذف کن
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="rounded-lg border border-sky-200 px-3 py-1.5 font-bold text-slate-600 hover:bg-sky-50"
      >
        انصراف
      </button>
    </span>
  );
};

export default ClearBasket;
