import { Suspense, lazy } from "react";
import { Link } from "react-router";
import {
  TbArrowLeft,
  TbHeadset,
  TbShieldCheck,
  TbShoppingBag,
  TbTruckDelivery,
  TbUsers,
} from "react-icons/tb";

import SectionTitle from "@/Components/Common/SectionTitle";
import Accordion from "@/Components/Common/Accordion";
import aboutUsData from "@/Components/Templates/AboutUS/settings/data";

// Leaflet stays in its own lazy chunk, shared with checkout/contact.
const StoreMap = lazy(() => import("@/Components/Common/StoreMap"));

const VALUES = [
  {
    icon: TbUsers,
    title: "چندفروشنده و شفاف",
    text: "قیمت، موجودی و فروشنده هر محصول را شفاف کنار هم می‌بینید و خودتان انتخاب می‌کنید.",
  },
  {
    icon: TbShieldCheck,
    title: "خرید امن",
    text: "پرداخت از درگاه امن بانکی انجام می‌شود و اطلاعات کارت شما نزد ما ذخیره نمی‌شود.",
  },
  {
    icon: TbTruckDelivery,
    title: "ارسال سراسری",
    text: "سفارش‌ها در سراسر کشور تحویل داده می‌شوند و ارسال سفارش‌های بالای ۵۰۰ هزار تومان رایگان است.",
  },
  {
    icon: TbHeadset,
    title: "پشتیبانی همیشگی",
    text: "تیم پشتیبانی شاپینو ۲۴ ساعته پاسخ‌گوی سؤال‌ها و پیگیری سفارش‌های شماست.",
  },
];

// About page: brand story, values, FAQ accordion, and store map.
const AboutUSPage = () => (
  <main id="about-us" className="container mt-24 mb-14 space-y-14 ">
    <section className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl bg-linear-to-l from-brand-700 via-brand-600 to-brand-400 p-6 text-white shadow-lg shadow-brand-200 md:p-10 lg:grid-cols-2">
      <div className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
          <TbShoppingBag aria-hidden="true" />
          فروشگاه اینترنتی شاپینو
        </span>
        <h1 className="text-3xl leading-snug font-bold md:text-4xl">
          خریدی شفاف، از چند فروشنده، در یک فروشگاه
        </h1>
        <p className="max-w-xl text-sm leading-8 text-brand-50">
          شاپینو بستری است که فروشنده‌های مختلف محصولاتشان را در آن عرضه می‌کنند تا شما بدون
          گشتن میان چند سایت، قیمت‌ها و موجودی‌ها را مقایسه کنید، نظر خریداران را بخوانید و با
          خیال راحت سفارش بدهید.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-700 duration-150 hover:bg-brand-50"
          >
            شروع خرید
            <TbArrowLeft aria-hidden="true" />
          </Link>
          <Link
            to="/blog"
            className="rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white duration-150 hover:bg-white/10"
          >
            خواندن مقالات
          </Link>
        </div>
      </div>
      <img
        src={`${import.meta.env.BASE_URL}assets/static/about-shopino.svg`}
        alt="تیم شاپینو در کنار مشتریان"
        loading="lazy"
        className="mx-auto w-full max-w-md object-contain drop-shadow-xl"
      />
    </section>

    <section className="space-y-6">
      <SectionTitle text="چرا شاپینو؟" description="چهار چیزی که تجربه خرید در شاپینو را متفاوت می‌کند." />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm duration-200 hover:-translate-y-1 hover:shadow-md hover:shadow-brand-100"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600">
              <Icon aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-bold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{text}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <SectionTitle
          text="پرسش‌های پرتکرار"
          description="پاسخ بیشتر سؤال‌های شما درباره خرید، ارسال، مرجوعی و فروشندگی اینجاست."
        />
        <Accordion options={aboutUsData} />
        <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
          <h3 className="font-bold text-ink">پاسخ‌تان را پیدا نکردید؟</h3>
          <p className="mt-1 text-sm leading-7 text-muted">
            از صفحه تماس با ما پیام بفرستید؛ تیم پشتیبانی در اسرع وقت پاسخ می‌دهد.
          </p>
          <Link
            to="/contact-us"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white duration-150 hover:bg-brand-700"
          >
            تماس با ما
            <TbArrowLeft aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="space-y-4">
        <SectionTitle
          text="فروشگاه ما کجاست؟"
          description="تهران، خیابان ولیعصر، پلاک ۱۲۳ — روی نقشه موقعیت فروشگاه و فاصله‌تان تا آن را ببینید."
        />
        <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-brand-100" role="status" aria-label="در حال بارگذاری نقشه" />}>
          <StoreMap />
        </Suspense>
      </div>
    </section>
  </main>
);

export default AboutUSPage;
