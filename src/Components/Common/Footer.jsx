import { Link } from "react-router";
import {
  TbBrandInstagram,
  TbBrandTelegram,
  TbBrandWhatsapp,
  TbHeadset,
  TbMail,
  TbMapPin,
  TbPhone,
  TbShieldCheck,
  TbTruckDelivery,
} from "react-icons/tb";
import Logo from "@/Components/Common/Logo";
import { SAMPLE_CATEGORIES } from "@/data/sampleCatalog";

// Footer link columns keep the existing destinations.
const COLUMNS = [
  {
    title: "خدمات مشتریان",
    links: [
      { label: "پیگیری سفارش", href: "/account/orders" },
      { label: "حساب کاربری من", href: "/account" },
      { label: "علاقه‌مندی‌ها", href: "/account/favorites" },
      { label: "رویه‌های بازگرداندن کالا", href: "#" },
      { label: "شیوه‌های پرداخت", href: "#" },
      { label: "راهنمای خرید", href: "#" },
      { label: "سوالات متداول", href: "#" },
    ],
  },
  {
    title: "دسترسی سریع",
    links: [
      { label: "درباره ما", href: "/about-us" },
      { label: "تماس با ما", href: "/contact-us" },
      { label: "فروشنده شوید", href: "/seller/register" },
      { label: "پنل فروشنده", href: "/seller" },
      { label: "پنل مدیریت (نمایشی)", href: "/admin" },
      { label: "قوانین و مقررات", href: "/terms" },
      { label: "حریم خصوصی", href: "/privacy" },
    ],
  },
];

// Existing social destinations, rendered as minimal icon circles.
const SOCIALS = [
  { label: "اینستاگرام", href: "https://instagram.com/shahzad.hassanpour", Icon: TbBrandInstagram },
  { label: "تلگرام", href: "https://t.me/Shahzad_hpr", Icon: TbBrandTelegram },
  { label: "واتساپ", href: "https://wa.me/989112874119", Icon: TbBrandWhatsapp },
];

// Trust strip replaces the old placeholder badge images.
const TRUST_ITEMS = [
  { Icon: TbShieldCheck, title: "پرداخت امن", text: "درگاه بانکی و فاکتور شفاف" },
  { Icon: TbTruckDelivery, title: "ارسال سریع", text: "ارسال به سراسر کشور" },
  { Icon: TbHeadset, title: "پشتیبانی پاسخگو", text: "پاسخگویی در تمام روزهای هفته" },
];

// Colored rounded panel footer inside the container: brand, links, contact, credit.
export default function Footer() {
  return (
    <footer dir="rtl" className="pt-4">
      <div className="container">
        <div className="rounded-t-[2rem] bg-ink px-4 pt-10 sm:px-6 sm:pt-12 text-white sm:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.85fr_1.15fr_1.1fr]">
          <div className="space-y-4">
            <Link to="/" aria-label="شاپینو — صفحه اصلی" className="inline-block">
              <Logo tone="light" />
            </Link>
            <p className="max-w-xs text-sm leading-7 text-white/65">
              شاپینو بازار اینترنتی چندفروشنده است؛ قیمت چند فروشنده را کنار هم
              مقایسه کنید و با خیال راحت آنلاین خرید کنید.
            </p>
            <div className="flex gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-lg text-white/75 transition-colors hover:border-accent-400 hover:text-accent-400"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="space-y-4">
              <h3 className="text-sm font-bold text-white">{column.title}</h3>
              <ul className="space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-white/65 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="دسته‌بندی‌ها" className="space-y-4">
            <h3 className="text-sm font-bold text-white">دسته‌بندی‌ها</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm lg:grid-cols-1 xl:grid-cols-2">
              {SAMPLE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(category.id)}`}
                    className="flex min-h-11 items-center gap-1.5 rounded-lg px-1 whitespace-nowrap text-white/65 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-accent-400" aria-hidden="true" />
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white">اطلاعات تماس</h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-center gap-2.5">
                <TbPhone aria-hidden="true" className="shrink-0 text-lg text-accent-400" />
                <span dir="ltr">+989112874119</span>
              </li>
              <li className="flex items-center gap-2.5">
                <TbMail aria-hidden="true" className="shrink-0 text-lg text-accent-400" />
                <span className="break-all">shahzadhassanpuor@gmail.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <TbMapPin aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-accent-400" />
                <span>تهران، خیابان ولیعصر، پلاک ۱۲۳</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-3">
          {TRUST_ITEMS.map(({ Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3 rounded-full bg-white/5 px-5 py-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-600/25 text-xl text-brand-200">
                <Icon aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-white">{title}</span>
                <span className="block text-xs text-white/60">{text}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 py-5 text-center text-xs text-white/60 sm:flex-row sm:text-right">
          <p>
            تمامی حقوق این وب‌سایت متعلق به <span className="font-bold text-white">فروشگاه شاپینو</span> می‌باشد © ۱۴۰۵
          </p>
          {/* Developer credit line. */}
          <p>
            توسعه‌دهنده:{" "}
            <a href="https://www.linkedin.com/in/hassanpourshahzad/" target="_blank" rel="noreferrer" className="font-bold text-accent-400 underline-offset-4 transition-colors hover:text-accent-200 hover:underline">
              شهزاد حسن‌پور
            </a>
          </p>
        </div>
        </div>
      </div>
      {/* Spacer so the mobile floating nav never covers the footer. */}
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </footer>
  );
}
