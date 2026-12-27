// Shared order rendering bits for admin, seller and buyer panels.
import { Link } from "react-router";
import { formatPrice, toFa } from "@/lib/format";
import { ORDER_STATUS, productById } from "@/lib/panelData";
import { Badge } from "./ui";

// Persian date label for an ISO timestamp.
export const faDate = (iso) =>
  new Date(iso).toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });

// Status pill for one order.
export const OrderStatusBadge = ({ status }) => {
  const meta = ORDER_STATUS[status] ?? { label: status, tone: "slate" };
  return <Badge tone={meta.tone}>{meta.label}</Badge>;
};

// Compact item list with product thumbnails linking to the product page.
export const OrderItems = ({ order, sellerNameById }) => (
  <ul className="flex flex-col gap-2">
    {order.items.map((item) => {
      const product = productById(item.productId);
      return (
        <li key={`${item.productId}-${item.sellerId}`} className="flex items-center gap-2.5">
          <img
            src={`${import.meta.env.BASE_URL}assets/products/${item.productId}.svg`}
            alt=""
            width="40"
            height="40"
            loading="lazy"
            className="size-10 shrink-0 rounded-xl border border-line object-cover"
          />
          <span className="min-w-0 flex-1">
            <Link to={`/product/${item.productId}`} className="block truncate text-sm font-semibold text-ink hover:text-brand-700">
              {product?.name ?? item.productId}
            </Link>
            <span className="block text-xs text-muted">
              {sellerNameById ? `${sellerNameById(item.sellerId)} — ` : ""}
              {toFa(item.quantity)} عدد × {formatPrice(item.price)} تومان
            </span>
          </span>
        </li>
      );
    })}
  </ul>
);
