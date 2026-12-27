import { TbMinus, TbPlus } from "react-icons/tb";
import { toFa } from "@/lib/format";

// Quantity stepper capped by seller stock (minus disabled at one).
const Entity = ({ count, stock = 0, onCountChange }) => (
  <div className="flex items-center gap-2 rounded-full border border-line bg-surface p-1 shadow-soft">
    <button
      type="button"
      aria-label="کاهش تعداد"
      disabled={count <= 1}
      onClick={() => onCountChange(count - 1)}
      className="flex size-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-brand-50 hover:text-brand-700 disabled:opacity-35"
    >
      <TbMinus aria-hidden="true" />
    </button>
    <p className="min-w-14 text-center text-sm font-bold text-ink">{toFa(count)} عدد</p>
    <button
      type="button"
      aria-label="افزایش تعداد"
      disabled={stock > 0 && count >= stock}
      onClick={() => onCountChange(count + 1)}
      className="flex size-8 items-center justify-center rounded-full text-ink-soft transition hover:bg-brand-50 hover:text-brand-700 disabled:opacity-35"
    >
      <TbPlus aria-hidden="true" />
    </button>
  </div>
);

export default Entity;
