import { BiInfoCircle } from "react-icons/bi";

// Purchase notice shown above the price in the buy sidebar.
const NoticeDescription = () => (
  <div className="flex items-start gap-2.5 rounded-xl border-r-4 border-sky-400 bg-sky-50 p-3.5 text-xs leading-6 text-sky-800">
    <BiInfoCircle className="mt-0.5 shrink-0 text-lg" aria-hidden="true" />
    <p>قیمت و موجودی بر اساس فروشنده انتخاب‌شده محاسبه می‌شود و هنگام ثبت سفارش دوباره بررسی خواهد شد.</p>
  </div>
);

export default NoticeDescription;
