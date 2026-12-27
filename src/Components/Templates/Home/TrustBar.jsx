import { TbHeadset, TbRotateClockwise, TbShieldCheck, TbTruckDelivery } from "react-icons/tb";

// Trust strip: shipping, returns, secure payment, and support promises.
const TRUST_ITEMS = [
  { icon: TbTruckDelivery, title: "ارسال سریع", text: "ارسال به سراسر کشور، رایگان بالای ۵۰۰ هزار تومان" },
  { icon: TbRotateClockwise, title: "ضمانت بازگشت", text: "۷ روز بازگشت بدون قید و شرط کالا" },
  { icon: TbShieldCheck, title: "پرداخت امن", text: "درگاه پرداخت امن بانکی و فاکتور شفاف" },
  { icon: TbHeadset, title: "پشتیبانی پاسخگو", text: "پاسخگویی تیم شاپینو در تمام روزهای هفته" },
];

const TrustBar = () => (
  <section className="container my-14" aria-label="مزیت‌های خرید از شاپینو">
    <ul className="grid grid-cols-1 gap-4 rounded-[28px] border border-line bg-surface p-5 shadow-soft sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
      {TRUST_ITEMS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3.5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-700">
            <Icon aria-hidden="true" />
          </span>
          <span>
            <span className="block font-black text-ink">{title}</span>
            <span className="mt-1 block text-xs leading-6 text-muted">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default TrustBar;
