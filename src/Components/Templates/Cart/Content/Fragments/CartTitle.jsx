import { toFa } from "@/lib/format";

// Cart heading with the total item count.
const CartTitle = ({ productsLength = 0 }) => (
  <div className="flex items-center gap-2">
    <h1 className="text-lg font-black text-slate-800">سبد خرید شما</h1>
    <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-blue-600">
      {toFa(productsLength)} محصول
    </span>
  </div>
);

export default CartTitle;
