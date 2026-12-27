import Accordion from "@/Components/Common/Accordion";
import SectionTitle from "@/Components/Common/SectionTitle";
import { SAMPLE_FAQS } from "@/data/sampleCatalog";

// FAQ accordion beside a short about-Shopino text block.
const FaqSection = () => (
  <section id="faq" className="container my-14 scroll-mt-36">
    <div className="grid items-start gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <SectionTitle text="پرسش‌های متداول" description="پاسخ سؤال‌های پرتکرار خرید از شاپینو" />
        <div className="mt-6">
          <Accordion options={SAMPLE_FAQS} />
        </div>
      </div>
      <div className="rounded-[28px] bg-linear-to-b from-brand-700 to-brand-800 p-7 text-white shadow-card lg:col-span-2">
        <h3 className="text-xl font-black">فروشگاه اینترنتی شاپینو</h3>
        <p className="mt-4 text-sm leading-8 text-brand-50/90">
          شاپینو بازار اینترنتی چندفروشنده‌ای است؛ از گوشی موبایل و لپ‌تاپ تا لوازم خانه و
          گیمینگ، هر کالا با قیمت چند فروشنده، مشخصات کامل و دیدگاه واقعی خریداران عرضه
          می‌شود تا انتخابی مطمئن داشته باشید.
        </p>
        <p className="mt-3 text-sm leading-8 text-brand-50/90">
          قیمت‌ها شفاف‌اند، ارسال سریع است و تا ۷ روز می‌توانید کالای مغایر را بدون قید و
          شرط برگردانید.
        </p>
      </div>
    </div>
  </section>
);

export default FaqSection;
