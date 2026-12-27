import { Suspense, lazy } from "react";
import { Link } from "react-router";
import { TbCheck, TbClockHour4, TbLoader2, TbMail, TbMapPin, TbPhone } from "react-icons/tb";

import SectionTitle from "@/Components/Common/SectionTitle";
import InputField from "@/Components/Templates/ContactUS/InputField";
import useContactUs from "@/lib/Hooks/useContactUs";

// Leaflet stays in its own lazy chunk, shared with checkout.
const StoreMap = lazy(() => import("@/Components/Common/StoreMap"));

const INFO_CARDS = [
  { icon: TbMapPin, title: "نشانی فروشگاه", text: "تهران، خیابان ولیعصر، پلاک ۱۲۳" },
  { icon: TbClockHour4, title: "پشتیبانی", text: "پاسخ‌گویی ۲۴ ساعته در هفت روز هفته" },
  { icon: TbMail, title: "پیام آنلاین", text: "از فرم همین صفحه پیام بفرستید؛ با شماره موبایل شما پاسخ می‌دهیم" },
];

// Contact page: validated form -> POST /v1/contact-us/, plus store map.
const ContactUSPage = () => {
  const { form, errors, status, isSubmitting, cooldownLeft, onChangeHandler, submitHandler } =
    useContactUs();

  return (
    <main className="container mt-24 mb-14 space-y-12 " id="contact-us">
      <SectionTitle
        text="تماس با ما"
        description="سؤال، پیشنهاد یا مشکلی در سفارش دارید؟ فرم زیر را کامل کنید تا تیم پشتیبانی شاپینو در اسرع وقت پاسخ بدهد."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {INFO_CARDS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-sky-100 bg-sky-50/50 p-5">
            <span className="flex size-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
              <Icon aria-hidden="true" />
            </span>
            <h3 className="mt-3 font-extrabold text-slate-800">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">{text}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-8 rounded-3xl border border-sky-100 bg-white p-5 shadow-sm md:p-8 lg:grid-cols-5">
        <form onSubmit={submitHandler} noValidate className="space-y-5 lg:col-span-3">
          <p className="text-sm text-slate-500">
            برای پاسخ‌گویی بهتر، همه فیلدها را کامل کنید. شماره موبایل فقط برای پاسخ به همین پیام
            استفاده می‌شود.
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InputField
              label="نام و نام خانوادگی"
              name="name"
              value={form.name}
              onChange={onChangeHandler}
              error={errors.name}
              placeholder="مثال: سارا محمدی"
              autoComplete="name"
              maxLength={60}
            />
            <InputField
              label="شماره موبایل"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={onChangeHandler}
              error={errors.phone}
              placeholder="مثال: 09123456789"
              autoComplete="tel"
              inputMode="numeric"
              maxLength={11}
              dir="ltr"
            />
          </div>

          <InputField
            label="موضوع پیام"
            name="subject"
            value={form.subject}
            onChange={onChangeHandler}
            error={errors.subject}
            placeholder="مثال: پیگیری مرجوعی محصول"
            maxLength={80}
          />

          <div className="space-y-2">
            <label htmlFor="contact-message" className="block text-xs font-medium text-slate-500">
              متن پیام:
            </label>
            <textarea
              id="contact-message"
              name="content"
              value={form.content}
              onChange={onChangeHandler}
              maxLength={1000}
              aria-invalid={Boolean(errors.content)}
              aria-describedby={errors.content ? "contact-message-error" : undefined}
              className={`min-h-36 w-full rounded-xl border bg-white px-4 py-3 text-sm leading-7 duration-150 focus:ring-4 focus:outline-none ${
                errors.content
                  ? "border-red-300 focus:ring-red-200/60"
                  : "border-sky-100 focus:border-sky-300 focus:ring-sky-400/30"
              }`}
              placeholder="مثال: قصد مرجوعی محصول سفارش اخیرم را دارم و نیاز به راهنمایی دارم…"
            />
            <div className="flex items-center justify-between text-xs">
              {errors.content ? (
                <p id="contact-message-error" role="alert" className="text-red-600">
                  {errors.content}
                </p>
              ) : (
                <span className="text-slate-400">حداقل ۱۰ کاراکتر بنویسید</span>
              )}
              <span className="text-slate-400">
                {form.content.length.toLocaleString("fa-IR")} / {(1000).toLocaleString("fa-IR")}
              </span>
            </div>
          </div>

          {/* Honeypot: hidden from people, tempting for spam bots. */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="contact-website">وب‌سایت</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              value={form.website}
              onChange={onChangeHandler}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {status === "success" ? (
            <p role="status" className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              <TbCheck aria-hidden="true" className="text-lg" />
              پیام شما ثبت شد؛ پاسخ را به شماره موبایل‌تان ارسال می‌کنیم.
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
            <Link to="/" className="px-3 py-2 font-medium text-slate-500 hover:text-blue-600">
              بازگشت به خانه
            </Link>
            <button
              type="submit"
              disabled={isSubmitting || cooldownLeft > 0}
              className="flex min-w-36 items-center justify-center gap-2 rounded-xl bg-linear-to-t from-blue-600 to-sky-500 px-5 py-3 font-bold text-white duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <TbLoader2 aria-hidden="true" className="animate-spin text-lg" />
                  در حال ارسال…
                </>
              ) : cooldownLeft > 0 ? (
                `ارسال مجدد تا ${cooldownLeft.toLocaleString("fa-IR")} ثانیه دیگر`
              ) : (
                <>
                  <TbPhone aria-hidden="true" className="text-lg" />
                  ثبت و ارسال پیام
                </>
              )}
            </button>
          </div>
        </form>

        <div className="lg:col-span-2">
          <img
            src={`${import.meta.env.BASE_URL}assets/static/contact-shopino.svg`}
            alt="پشتیبانی شاپینو پاسخ‌گوی پیام شماست"
            loading="lazy"
            className="mx-auto w-full max-w-md object-contain"
          />
        </div>
      </div>

      <section className="space-y-5">
        <SectionTitle
          text="مراجعه حضوری"
          description="می‌توانید حضوری به فروشگاه شاپینو در تهران، خیابان ولیعصر، پلاک ۱۲۳ مراجعه کنید. روی نقشه، موقعیت فروشگاه و فاصله‌تان تا آن را ببینید."
        />
        <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-sky-100" role="status" aria-label="در حال بارگذاری نقشه" />}>
          <StoreMap />
        </Suspense>
      </section>
    </main>
  );
};

export default ContactUSPage;
