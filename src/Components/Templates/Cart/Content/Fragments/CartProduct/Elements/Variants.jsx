import { TbBuildingStore, TbPackage } from "react-icons/tb";
import { toFa } from "@/lib/format";

// Cart item meta: seller name and remaining stock of that offer.
const Variants = ({ sellerName, stock = 0 }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted">
    <span className="flex items-center gap-1.5">
      <TbBuildingStore className="text-base text-brand-600" aria-hidden="true" />
      {sellerName}
    </span>
    <span className={`flex items-center gap-1.5 ${stock > 0 && stock <= 5 ? "font-semibold text-accent-600" : ""}`}>
      <TbPackage className="text-base text-brand-600" aria-hidden="true" />
      {stock > 0 ? `موجودی فروشنده: ${toFa(stock)} عدد` : "موجودی نامشخص"}
    </span>
  </div>
);

export default Variants;
