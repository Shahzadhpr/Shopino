import { TbInfoCircle } from "react-icons/tb";

// Purchase notice shown above the offers in the buy sidebar.
const NoticeDescription = () => (
  <div className="flex items-start gap-2.5 rounded-2xl bg-brand-50 p-3.5 text-xs leading-6 text-brand-800">
    <TbInfoCircle className="mt-0.5 shrink-0 text-lg text-brand-600" aria-hidden="true" />
    <p>قیمت و موجودی بر اساس فروشنده انتخاب‌شده است؛ ارزان‌ترین پیشنهاد موجود به‌صورت پیش‌فرض انتخاب شده.</p>
  </div>
);

export default NoticeDescription;
