import Accordion from "@/Components/Common/Accordion";
import SectionTitle from "@/Components/Common/SectionTitle";

// Frequently asked questions shown on the home page.
const FAQ_ITEMS = [
  { id: 1, label: "چطور در شاپینو خرید کنم؟", content: "محصول موردنظرتان را انتخاب کنید، آن را به سبد خرید اضافه کنید و بعد از ورود با شماره موبایل و کد یک‌بارمصرف، نشانی ارسال را روی نقشه مشخص و سفارش را ثبت کنید." },
  { id: 2, label: "هزینه ارسال چقدر است؟", content: "هزینه ارسال بر اساس نشانی و وزن سفارش محاسبه می‌شود و پیش از پرداخت در فاکتور سبد خرید به‌همراه مالیات نمایش داده می‌شود." },
  { id: 3, label: "امکان بازگشت کالا وجود دارد؟", content: "در صورت مغایرت کالا با توضیحات صفحه محصول، می‌توانید از طریق صفحه تماس با ما درخواست بازگشت ثبت کنید تا تیم پشتیبانی راهنمایی‌تان کند." },
  { id: 4, label: "چطور از وضعیت سفارشم مطلع شوم؟", content: "بعد از ثبت سفارش، وضعیت آن در پنل کاربری قابل مشاهده است و تغییرات مهم از طریق پیامک اطلاع‌رسانی می‌شود." },
];

// Trust strip, FAQ accordion, and the SEO text block.
const SEOSection = () => (
  <section className="container my-12">
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        ["ارسال سریع", "ارسال به سراسر کشور در کوتاه‌ترین زمان"],
        ["پرداخت امن", "درگاه پرداخت امن بانکی و فاکتور شفاف"],
        ["پشتیبانی پاسخگو", "پاسخگویی تیم شاپینو در تمام روزهای هفته"],
      ].map(([title, text]) => (
        <div key={title} className="rounded-2xl border border-sky-100 bg-sky-50/50 p-5">
          <h3 className="font-black text-blue-700">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{text}</p>
        </div>
      ))}
    </div>
    <div className="mt-12 grid gap-8 lg:grid-cols-2">
      <div>
        <SectionTitle text="پرسش‌های متداول" description="پاسخ سؤال‌های پرتکرار خرید از شاپینو" />
        <div className="mt-6">
          <Accordion options={FAQ_ITEMS} />
        </div>
      </div>
      <div className="rounded-2xl border border-sky-100 bg-white p-6 text-sm leading-8 text-slate-500">
        <h3 className="mb-3 text-lg font-black text-slate-800">فروشگاه اینترنتی شاپینو</h3>
        <p>
          شاپینو فروشگاه اینترنتی کالای دیجیتال است؛ از گوشی موبایل و لپ‌تاپ تا لوازم جانبی و
          هدفون، همه با قیمت شفاف، مشخصات کامل و دیدگاه واقعی خریداران عرضه می‌شوند تا انتخابی
          مطمئن داشته باشید.
        </p>
        <p className="mt-3">
          قیمت هر محصول از چند فروشنده نمایش داده می‌شود و می‌توانید ارزان‌ترین پیشنهاد موجود را
          به سبد خرید اضافه کنید.
        </p>
      </div>
    </div>
  </section>
);

export default SEOSection;
