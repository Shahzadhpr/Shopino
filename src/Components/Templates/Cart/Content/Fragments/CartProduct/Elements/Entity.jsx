import { FaMinus, FaPlus } from "react-icons/fa6";
import { toFa } from "@/lib/format";

// Quantity stepper capped by seller stock (minus disabled at one).
const Entity = ({ count, stock = 0, onCountChange }) => {
  const buttonCSS =
    "flex size-8 items-center justify-center rounded-lg border border-sky-200 bg-white text-slate-600 transition hover:border-sky-400 hover:text-blue-600";
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="کاهش تعداد"
        disabled={count <= 1}
        onClick={() => onCountChange(count - 1)}
        className={buttonCSS}
      >
        <FaMinus aria-hidden="true" />
      </button>
      <p className="min-w-14 text-center text-sm font-bold text-slate-700">
        {toFa(count)} عدد
      </p>
      <button
        type="button"
        aria-label="افزایش تعداد"
        disabled={stock > 0 && count >= stock}
        onClick={() => onCountChange(count + 1)}
        className={buttonCSS}
      >
        <FaPlus aria-hidden="true" />
      </button>
    </div>
  );
};

export default Entity;
