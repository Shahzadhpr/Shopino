import { useEffect, useState } from "react";
import { Link } from "react-router";
import { TbArrowLeft, TbFlame, TbTruckDelivery } from "react-icons/tb";
import ProductImage from "@/Components/Common/ProductImage";
import { BlockSkeleton } from "@/Components/Common/Skeleton";
import { SAMPLE_BANNERS, SAMPLE_CATEGORIES, SAMPLE_PRODUCTS, SAMPLE_SELLERS } from "@/data/sampleCatalog";
import { discountedPrice, formatPrice, toFa } from "@/lib/format";

// Seconds left until local midnight, for the amazing-offer countdown.
const secondsToMidnight = () => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((midnight - now) / 1000));
};

// Format a countdown as HH:MM:SS with Persian digits.
const formatCountdown = (total) => {
  const pad = (value) => String(value).padStart(2, "0");
  const text = `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
  return text.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);
};

// Rotate an index through a list on an interval, pausing for a single item.
const useRotatingIndex = (length, intervalMs) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (length < 2) return undefined;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % length), intervalMs);
    return () => clearInterval(timer);
  }, [length, intervalMs]);
  return [index % Math.max(1, length), setIndex];
};

// Amazing-offer side card: rotating discounted product with a live countdown.
const AmazingCard = ({ products }) => {
  const [index, setIndex] = useRotatingIndex(products.length, 5500);
  const [seconds, setSeconds] = useState(secondsToMidnight);
  useEffect(() => {
    const timer = setInterval(() => setSeconds(secondsToMidnight()), 1000);
    return () => clearInterval(timer);
  }, []);
  const product = products[index];
  if (!product) return null;
  const soldPercent = Math.min(92, 35 + (product.salesCount % 55));

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface shadow-soft">
      <div className="flex items-center justify-between gap-3 bg-linear-to-l from-brand-800 via-brand-600 to-accent-500 px-5 py-3.5 text-white">
        <span className="flex items-center gap-1.5 text-sm font-bold">
          <TbFlame aria-hidden="true" className="text-lg" />
          پیشنهاد شگفت‌انگیز
        </span>
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold tabular-nums backdrop-blur" dir="ltr">
          {formatCountdown(seconds)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link key={product.id} to={`/product/${product.id}`} className="group block animate-fade-up">
          <div className="relative overflow-hidden rounded-2xl bg-brand-50">
            <ProductImage
              src={product.image}
              alt={product.name}
              width={1200}
              height={900}
              loading="eager"
              className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute top-3 right-3 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-bold text-white shadow-soft">
              {toFa(product.discount)}٪ تخفیف
            </span>
          </div>
          <h3 className="mt-4 line-clamp-2 min-h-12 text-[15px] leading-6 font-semibold text-ink">
            {product.name}
          </h3>
          <div className="mt-2 flex items-end justify-between gap-2">
            <span className="text-sm text-muted line-through">{formatPrice(product.price)}</span>
            <p className="flex items-center gap-1 text-lg font-bold text-brand-700">
              {formatPrice(discountedPrice(product.price, product.discount))}
              <span className="text-xs font-medium text-muted">تومان</span>
            </p>
          </div>
        </Link>

        <div className="mt-4">
          <div
            className="h-2 overflow-hidden rounded-full bg-brand-50"
            role="progressbar"
            aria-valuenow={soldPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="میزان فروش پیشنهاد"
          >
            <div
              className="h-full rounded-full bg-linear-to-l from-accent-500 to-accent-400 transition-all duration-700"
              style={{ width: `${soldPercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs font-semibold text-accent-600">
            {toFa(soldPercent)}٪ از موجودی این پیشنهاد فروخته شد
          </p>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-4 flex h-11 items-center justify-center gap-2 rounded-full bg-brand-600 text-sm font-bold text-white transition-colors hover:bg-brand-700"
        >
          مشاهده محصول
          <TbArrowLeft aria-hidden="true" />
        </Link>

        {products.length > 1 ? (
          <div className="mt-auto flex justify-center gap-1.5 pt-4">
            {products.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                aria-label={`پیشنهاد ${itemIndex + 1}`}
                onClick={() => setIndex(itemIndex)}
                className={`h-2 rounded-full transition-all duration-300 ${itemIndex === index ? "w-7 bg-accent-500" : "w-2 bg-line hover:bg-brand-300"}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
};

// Asymmetric hero: rotating banner panel with product visual (2/3) + offer (1/3).
const HeroSection = ({ amazingProducts = [], isLoading }) => {
  const [bannerIndex, setBannerIndex] = useRotatingIndex(SAMPLE_BANNERS.length, 6500);
  const banner = SAMPLE_BANNERS[bannerIndex];
  const stats = [
    [SAMPLE_CATEGORIES.length, "دسته‌بندی اصلی"],
    [SAMPLE_PRODUCTS.length, "کالای منتخب"],
    [SAMPLE_SELLERS.length, "فروشنده"],
  ];

  if (isLoading) {
    return (
      <section className="container mt-6 grid gap-5 lg:grid-cols-3" aria-label="در حال بارگذاری">
        <BlockSkeleton className="h-[420px] rounded-[28px] lg:col-span-2" />
        <BlockSkeleton className="h-[420px] rounded-[28px]" />
      </section>
    );
  }

  return (
    <section className="container mt-6 grid gap-5 lg:grid-cols-3" aria-label="پیشنهادهای شاپینو">
      <div className="relative overflow-hidden rounded-[28px] bg-linear-to-l from-brand-900 via-brand-700 to-brand-500 shadow-card lg:col-span-2">
        <div className="absolute -top-28 -left-20 size-80 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-40 left-1/4 size-96 rounded-full border-[30px] border-white/10" aria-hidden="true" />
        <div className="absolute top-8 left-8 hidden size-28 rounded-full bg-accent-500/30 blur-2xl lg:block" aria-hidden="true" />
        <svg className="absolute inset-y-0 left-0 hidden h-full w-1/2 opacity-25 sm:block" viewBox="0 0 400 420" preserveAspectRatio="none" aria-hidden="true">
          <path d="M60 420 V140 a120 120 0 0 1 240 0 V420" fill="none" stroke="#ffffff" strokeWidth="26" />
          <path d="M-10 420 V190 a95 95 0 0 1 190 0 V420" fill="none" stroke="#ffffff" strokeWidth="14" opacity="0.6" />
        </svg>

        <div
          key={banner.id}
          className="relative grid min-h-[420px] animate-fade-up items-center gap-8 p-7 pb-14 text-white sm:p-10 sm:pb-14 lg:grid-cols-[1.12fr_0.88fr] lg:p-12 lg:pb-14"
        >
          <div className="flex flex-col items-start gap-5">
            <span className="flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent-400" aria-hidden="true" />
              {banner.badge}
            </span>
            <h1 className="max-w-xl text-[28px] leading-snug font-bold sm:text-4xl lg:text-[42px] lg:leading-tight">
              {banner.title}
            </h1>
            <p className="max-w-lg text-sm leading-7 text-brand-50/90 sm:text-base sm:leading-8">
              {banner.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={banner.href}
                className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-800 shadow-pop transition-colors hover:bg-brand-50"
              >
                {banner.ctaText}
                <TbArrowLeft aria-hidden="true" />
              </Link>
              <a
                href="#categories"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                دسته‌بندی‌ها
              </a>
            </div>
            <dl className="mt-1 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-5">
              {stats.map(([value, label]) => (
                <div key={label} className="flex items-baseline gap-1.5">
                  <dt className="order-2 text-xs text-brand-50/80">{label}</dt>
                  <dd className="order-1 text-xl font-bold">{toFa(value)}+</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="overflow-hidden rounded-[24px] shadow-pop ring-1 ring-white/30">
              <ProductImage
                src={banner.image}
                alt={banner.imageAlt ?? banner.title}
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-5 flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2.5 text-ink shadow-pop backdrop-blur">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-lg text-brand-700">
                <TbTruckDelivery aria-hidden="true" />
              </span>
              <span className="text-xs leading-5">
                <span className="block font-bold">ارسال سریع سراسری</span>
                <span className="text-muted">رایگان بالای ۵۰۰ هزار تومان</span>
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-7 flex gap-1.5 sm:left-10 lg:left-12">
          {SAMPLE_BANNERS.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-label={`بنر ${itemIndex + 1}`}
              aria-current={itemIndex === bannerIndex ? "true" : undefined}
              onClick={() => setBannerIndex(itemIndex)}
              className={`h-2 rounded-full transition-all duration-300 ${itemIndex === bannerIndex ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>

      <AmazingCard products={amazingProducts} />
    </section>
  );
};

export default HeroSection;
