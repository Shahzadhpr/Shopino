import { Link } from "react-router";
import { TbCircleCheck, TbHome, TbMapPin, TbTruckDelivery } from "react-icons/tb";
import ProductImage from "@/Components/Common/ProductImage";
import { formatPrice, toFa } from "@/lib/format";

// Sample order success state: code, items, address and payable total.
const OrderSuccess = ({ order }) => (
  <main className="container my-10 lg:my-14">
    <div className="mx-auto max-w-2xl space-y-5 rounded-3xl border border-line bg-surface p-6 text-center shadow-soft sm:p-8">
      <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <TbCircleCheck className="text-5xl" aria-hidden="true" />
      </span>
      <div className="space-y-2">
        <h1 className="text-xl font-bold text-ink">سفارش نمونه شما ثبت شد</h1>
        <p className="text-sm leading-7 text-muted">
          این یک سفارش نمایشی است و پرداختی انجام نشده. کد سفارش شما:
        </p>
        <p className="inline-block rounded-full bg-ink px-4 py-1.5 text-sm font-bold tracking-wide text-white" dir="ltr">
          {order.id}
        </p>
      </div>

      <ul className="space-y-2 text-right">
        {order.items.map((item) => (
          <li
            key={`${item.productId}:${item.sellerId}`}
            className="flex items-center gap-3 rounded-2xl bg-canvas px-3.5 py-2.5"
          >
            <span className="size-11 shrink-0 overflow-hidden rounded-xl bg-brand-50">
              <ProductImage src={item.image} alt={item.name} className="h-full w-full object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-ink">{item.name}</span>
              <span className="text-[11px] font-medium text-muted">
                {item.sellerName} · {toFa(item.quantity)} عدد
              </span>
            </span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-2 text-right sm:grid-cols-2">
        <p className="flex items-start gap-2 rounded-2xl bg-brand-50 px-3.5 py-3 text-xs leading-6 font-medium text-brand-800">
          <TbMapPin className="mt-0.5 shrink-0 text-lg text-brand-600" aria-hidden="true" />
          تحویل به {order.customer.fullName} — {order.shippingAddress.city}، {order.shippingAddress.address}
        </p>
        <p className="flex items-start gap-2 rounded-2xl bg-accent-50 px-3.5 py-3 text-xs leading-6 font-medium text-accent-700">
          <TbTruckDelivery className="mt-0.5 shrink-0 text-lg text-accent-500" aria-hidden="true" />
          {order.deliveryTitle} · {order.etaDays} · {order.paymentTitle}
        </p>
      </div>

      <p className="flex items-center justify-center gap-1.5 text-base font-bold text-ink">
        مبلغ سفارش: {formatPrice(order.total)}
        <span className="text-xs font-medium text-muted">تومان</span>
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-700"
      >
        <TbHome aria-hidden="true" />
        ادامه خرید
      </Link>
    </div>
  </main>
);

export default OrderSuccess;
