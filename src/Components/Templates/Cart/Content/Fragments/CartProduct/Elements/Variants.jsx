import { MdShoppingBag, MdVerified } from "react-icons/md";
import { toFa } from "@/lib/format";

// Cart item meta: seller name and remaining stock of that offer.
const Variants = ({ sellerName, stock = 0 }) => (
  <div className="space-y-2 text-slate-500 select-none">
    <p className="flex items-center gap-2 text-sm">
      <MdShoppingBag className="text-lg text-sky-500" aria-hidden="true" />
      {sellerName}
    </p>
    <p className="flex items-center gap-2 text-xs">
      <MdVerified className="text-lg text-sky-500" aria-hidden="true" />
      {stock > 0 ? `موجودی فروشنده: ${toFa(stock)} عدد` : "موجودی نامشخص"}
    </p>
  </div>
);

export default Variants;
