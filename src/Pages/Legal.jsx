// Privacy policy and terms pages, linked from the footer. Demo content
// for the Shopino marketplace template — a real shop replaces the text
// with its own reviewed legal copy.
import { Link } from "react-router";
import { TbFileText, TbShieldLock } from "react-icons/tb";

// Shared legal page shell: branded header card + numbered sections.
const LegalPage = ({ icon: Icon, title, intro, sections, other }) => (
  <main className="container py-8 lg:py-12">
    <div className="mx-auto max-w-3xl">
      <header className="rounded-3xl bg-gradient-to-l from-brand-800 via-brand-700 to-brand-600 p-6 text-white shadow-card sm:p-8">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-white/15 text-3xl">
          <Icon aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">{title}</h1>
        <p className="mt-2 leading-8 text-white/85">{intro}</p>
        <p className="mt-3 text-xs font-semibold text-white/70">آخرین به‌روزرسانی: دی ۱۴۰۵ — متن نمونه‌ی فروشگاه نمایشی شاپینو</p>
      </header>

      <div className="mt-5 flex flex-col gap-4">
        {sections.map((section, index) => (
          <section key={section.title} className="rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6">
            <h2 className="flex items-center gap-2.5 font-extrabold text-ink">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                {new Intl.NumberFormat("fa-IR").format(index + 1)}
              </span>
              {section.title}
            </h2>
            <p className="mt-3 text-sm leading-8 text-ink-soft">{section.text}</p>
          </section>
        ))}
      </div>

      <p className="mt-6 flex flex-wrap gap-2">
        <Link to={other.href} className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700">
          {other.label}
        </Link>
        <Link to="/contact-us" className="inline-flex min-h-11 items-center rounded-full bg-brand-50 px-5 py-2.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-100">
          تماس با ما
        </Link>
      </p>
    </div>
  </main>
);

// Privacy policy page (/privacy).
export const PrivacyPage = () => (
  <LegalPage
    icon={TbShieldLock}
    title="حریم خصوصی شاپینو"
    intro="اطلاعات شما نزد ما امانت است؛ اینجا شفاف می‌گوییم چه اطلاعاتی، چرا و چطور نگهداری می‌شود."
    other={{ href: "/terms", label: "قوانین و مقررات" }}
    sections={[
      { title: "چه اطلاعاتی جمع می‌کنیم؟", text: "هنگام ثبت‌نام و خرید فقط اطلاعات لازم برای انجام سفارش را می‌گیریم: نام، شماره موبایل، نشانی ارسال و سابقه‌ی سفارش‌ها. اطلاعات کارت بانکی هرگز در شاپینو ذخیره نمی‌شود و پرداخت فقط از درگاه امن بانکی انجام می‌شود." },
      { title: "اطلاعات شما کجا استفاده می‌شود؟", text: "اطلاعات فقط برای پردازش و ارسال سفارش، پشتیبانی، اطلاع‌رسانی وضعیت خرید و — با رضایت شما — پیشنهادهای مرتبط استفاده می‌شود. اطلاعات شخصی به هیچ شخص یا شرکت دیگری فروخته یا واگذار نمی‌شود." },
      { title: "فروشنده‌ها چه چیزی می‌بینند؟", text: "در بازارگاه چندفروشنده‌ی شاپینو، هر فروشنده فقط نام و نشانی لازم برای ارسال همان سفارش خودش را می‌بیند و به اطلاعات دیگر خریدار یا سفارش‌های فروشنده‌های دیگر دسترسی ندارد." },
      { title: "امنیت و نگهداری", text: "دسترسی به اطلاعات محدود و نقش‌محور است؛ شماره‌ها در پنل‌ها ماسک‌شده نمایش داده می‌شوند و مدارک فروشندگان فقط برای بررسی تایید فروشندگی استفاده و نزد مدیریت نگهداری می‌شود." },
      { title: "حقوق شما", text: "هر زمان می‌توانید از بخش حساب کاربری اطلاعات‌تان را ببینید و اصلاح کنید یا از طریق تماس با ما درخواست حذف حساب و اطلاعات‌تان را ثبت کنید؛ درخواست‌ها در سریع‌ترین زمان بررسی می‌شوند." },
      { title: "کوکی‌ها", text: "شاپینو برای نگه‌داشتن سبد خرید و ورود شما از کوکی‌های ضروری استفاده می‌کند. این نسخه‌ی نمایشی هیچ داده‌ی واقعی‌ای جمع‌آوری نمی‌کند و اطلاعات نمونه فقط در مرورگر خودتان می‌ماند." },
    ]}
  />
);

// Terms and rules page (/terms).
export const TermsPage = () => (
  <LegalPage
    icon={TbFileText}
    title="قوانین و مقررات شاپینو"
    intro="قوانین خرید از بازارگاه چندفروشنده‌ی شاپینو؛ شفاف، کوتاه و بدون بند پنهان."
    other={{ href: "/privacy", label: "حریم خصوصی" }}
    sections={[
      { title: "بازارگاه چندفروشنده یعنی چه؟", text: "شاپینو یک بازارگاه است: هر کالا می‌تواند چند فروشنده با قیمت و موجودی متفاوت داشته باشد. هنگام خرید، فروشنده‌ی هر کالا در سبد و فاکتور مشخص است و مسئولیت ارسال همان کالا با همان فروشنده است؛ شاپینو بر کیفیت و زمان‌بندی نظارت می‌کند." },
      { title: "ثبت و پرداخت سفارش", text: "سفارش پس از پرداخت موفق یا انتخاب پرداخت در محل قطعی می‌شود. قیمت نهایی شامل مالیات و هزینه‌ی ارسال، پیش از پرداخت در فاکتور نمایش داده می‌شود و مبلغ دیگری از شما گرفته نمی‌شود." },
      { title: "ارسال و تحویل", text: "زمان ارسال هر کالا در صفحه‌ی همان کالا نوشته شده است. اگر سفارشی از چند فروشنده باشد، ممکن است در چند بسته و زمان متفاوت به دست‌تان برسد و وضعیت هر بسته جداگانه قابل پیگیری است." },
      { title: "بازگشت کالا", text: "کالای سالم و استفاده‌نشده تا ۷ روز پس از تحویل قابل بازگشت است. کالای معیوب یا مغایر با توضیحات، بدون هزینه برگردانده می‌شود و مبلغ آن به کیف پول یا حساب شما برمی‌گردد." },
      { title: "قوانین فروشندگان", text: "فروشنده پس از بررسی مدارک توسط مدیریت تایید می‌شود، موظف به درج قیمت و موجودی واقعی، ارسال به‌موقع و پاسخ‌گویی است و از فروش موفق او کمیسیون بازارگاه کسر می‌شود. تخلف می‌تواند به تعلیق فروشگاه منجر شود." },
      { title: "حساب کاربری", text: "مسئولیت نگه‌داری از حساب و کد ورود با شماست. شاپینو هرگز کد تایید یا اطلاعات بانکی را از طریق تماس یا پیام درخواست نمی‌کند؛ هر درخواستی از این جنس کلاهبرداری است." },
    ]}
  />
);
