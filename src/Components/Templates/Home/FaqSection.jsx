import { Link } from "react-router";
import {
  TbArrowLeft,
  TbBuildingStore,
  TbHeadset,
  TbRotateClockwise2,
  TbShieldCheck,
  TbTruckDelivery,
} from "react-icons/tb";
import Accordion from "@/Components/Common/Accordion";
import { LogoMark } from "@/Components/Common/Logo";
import { SAMPLE_FAQS } from "@/data/sampleCatalog";

// Trust points summarized under the store intro inside the side card.
const TRUST_POINTS = [
  { Icon: TbBuildingStore, label: "چند فروشنده، یک سبد" },
  { Icon: TbTruckDelivery, label: "ارسال سریع سراسری" },
  { Icon: TbRotateClockwise2, label: "بازگشت ۷ روزه کالا" },
  { Icon: TbShieldCheck, label: "پرداخت امن و شفاف" },
];

// FAQ block: centered heading, balanced accordion + store-intro side card.
const FaqSection = () => (
  <section id="faq" className="container my-14 scroll-mt-36" aria-label="پرسش‌های متداول">
    <div className="rounded-[32px] border border-line bg-linear-to-b from-brand-50/80 via-surface to-surface p-5 shadow-soft sm:p-8 lg:p-10">
      <header className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-surface px-3.5 py-1.5 text-xs font-bold text-brand-700 shadow-soft">
          <TbHeadset aria-hidden="true" className="text-base text-accent-500" />
          پشتیبانی شاپینو
        </span>
        <h2 className="mt-4 text-2xl font-bold text-ink sm:text-[28px]">پرسش‌های متداول</h2>
        <p className="mt-2.5 text-sm leading-7 text-muted">
          پاسخ سؤال‌های پرتکرار خرید از فروشگاه اینترنتی شاپینو؛ اگر پاسخ‌تان را پیدا
          نکردید، از صفحه تماس با ما در کنار شما هستیم.
        </p>
      </header>

      <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
        <div className="min-w-0">
          <Accordion options={SAMPLE_FAQS} />
        </div>

        <aside className="relative flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-linear-to-b from-brand-700 via-brand-800 to-ink p-6 text-white shadow-card sm:p-8">
          <span
            aria-hidden="true"
            className="absolute -top-20 -left-16 size-56 rounded-full bg-white/10"
          />
          <span
            aria-hidden="true"
            className="absolute -right-24 -bottom-28 size-64 rounded-full border-[24px] border-white/10"
          />
          <div className="relative flex flex-1 flex-col">
            <div className="flex items-center gap-3">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-soft">
                <LogoMark className="size-10" />
              </span>
              <div>
                <h3 className="text-xl font-bold">فروشگاه اینترنتی شاپینو</h3>
                <p className="mt-1 text-xs font-medium text-brand-100/85">
                  بازار چندفروشنده‌ی کالای دیجیتال و خانه
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-8 text-brand-50/92">
              شاپینو بازار اینترنتی چندفروشنده‌ای است؛ از گوشی موبایل و لپ‌تاپ تا لوازم
              خانه و گیمینگ، هر کالا با قیمت چند فروشنده، مشخصات کامل و دیدگاه واقعی
              خریداران عرضه می‌شود تا انتخابی مطمئن داشته باشید.
            </p>
            <p className="mt-3 text-sm leading-8 text-brand-50/92">
              قیمت‌ها شفاف‌اند، ارسال سریع است و تا ۷ روز می‌توانید کالای مغایر را بدون
              قید و شرط برگردانید.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
              {TRUST_POINTS.map(({ Icon, label }) => (
                <li
                  key={label}
                  className="flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-[13px] font-semibold backdrop-blur"
                >
                  <Icon aria-hidden="true" className="shrink-0 text-lg text-accent-200" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
              <Link
                to="/products"
                className="group flex min-h-11 items-center gap-2 rounded-full bg-accent-500 py-2 pr-5 pl-2 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:bg-accent-600 active:scale-[0.98]"
              >
                مشاهده محصولات
                <span
                  aria-hidden="true"
                  className="flex size-7 items-center justify-center rounded-full bg-white/25 transition-transform duration-300 group-hover:-translate-x-0.5"
                >
                  <TbArrowLeft />
                </span>
              </Link>
              <Link
                to="/contact-us"
                className="flex min-h-11 items-center gap-2 rounded-full border border-white/35 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <TbHeadset aria-hidden="true" className="text-lg" />
                تماس با پشتیبانی
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default FaqSection;
