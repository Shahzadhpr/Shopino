import { useEffect, useState } from "react";
import { Link } from "react-router";
import { TbArrowLeft, TbFlame } from "react-icons/tb";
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
    <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1.5 text-xs font-black text-white">
          <TbFlame aria-hidden="true" />
          پیشنهاد شگفت‌انگیز
        </span>
        <span className="rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white tabular-nums" dir="ltr">
          {formatCountdown(seconds)}
        </span>
      </div>

      <Link key={product.id} to={`/product/${product.id}`} className="group mt-4 block animate-fade-up">
        <div className="relative overflow-hidden rounded-xl bg-brand-50">
          <ProductImage
            src={product.image}
            alt={product.name}
            width={800}
            height={600}
            loading="eager"
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 right-3 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-black text-white">
            {toFa(product.discount)}٪ تخفیف
          </span>
        </div>
        <h3 className="mt-4 line-clamp-1 text-base font-black text-ink">{product.name}</h3>
        <div className="mt-2 flex items-end justify-between">
          <span className="text-sm text-muted line-through">{formatPrice(product.price)}</span>
          <p className="flex items-center gap-1 text-lg font-black text-brand-700">
            {formatPrice(discountedPrice(product.price, product.discount))}
            <span className="text-xs font-medium text-muted">تومان</span>
          </p>
        </div>
      </Link>

      <div className="mt-4">
        <div className="h-2 overflow-hidden rounded-full bg-brand-50" role="progressbar" aria-valuenow={soldPercent} aria-valuemin={0} aria-valuemax={100} aria-label="میزان فروش پیشنهاد">
          <div className="h-full rounded-full bg-linear-to-l from-accent-500 to-accent-400 transition-all duration-700" style={{ width: `${soldPercent}%` }} />
        </div>
        <p className="mt-2 text-xs font-bold text-accent-600">{toFa(soldPercent)}٪ از موجودی این پیشنهاد فروخته شد</p>
      </div>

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
    </article>
  );
};

// Asymmetric hero: rotating teal banner panel (2/3) + amazing offer (1/3).
const HeroSection = ({ amazingProducts = [], isLoading }) => {
  const [bannerIndex, setBannerIndex] = useRotatingIndex(SAMPLE_BANNERS.length, 6500);
  const banner = SAMPLE_BANNERS[bannerIndex];
  const stats = [
    [SAMPLE_CATEGORIES.length, "دسته‌بندی"],
    [SAMPLE_PRODUCTS.length, "کالای منتخب"],
    [SAMPLE_SELLERS.length, "فروشنده"],
  ];

  if (isLoading) {
    return (
      <section className="container mt-6 grid gap-5 lg:grid-cols-3" aria-label="در حال بارگذاری">
        <BlockSkeleton className="h-[380px] rounded-[28px] lg:col-span-2" />
        <BlockSkeleton className="h-[380px] rounded-[28px]" />
      </section>
    );
  }

  return (
    <section className="container mt-6 grid gap-5 lg:grid-cols-3" aria-label="پیشنهادهای شاپینو">
      <div className="relative overflow-hidden rounded-[28px] bg-linear-to-l from-brand-800 via-brand-700 to-brand-500 shadow-card lg:col-span-2">
        <div className="absolute -top-24 -left-24 size-72 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-32 left-1/3 size-80 rounded-full border-[28px] border-white/10" aria-hidden="true" />
        <div className="absolute top-10 left-10 hidden size-24 rounded-full bg-accent-500/30 blur-2xl lg:block" aria-hidden="true" />

        <div key={banner.id} className="relative flex min-h-[380px] animate-fade-up flex-col justify-center gap-5 p-7 text-white sm:p-10 lg:p-12">
          <span className="w-max rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold backdrop-blur">{banner.badge}</span>
          <h1 className="max-w-xl text-3xl leading-snug font-black sm:text-4xl lg:text-[44px] lg:leading-tight">{banner.title}</h1>
          <p className="max-w-lg text-sm leading-7 text-brand-50/90 sm:text-base sm:leading-8">{banner.subtitle}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={banner.href}
              className="flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-black text-white shadow-pop transition-colors hover:bg-accent-600"
            >
              {banner.ctaText}
              <TbArrowLeft aria-hidden="true" />
            </Link>
            <a
              href="#categories"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              دسته‌بندی‌ها
            </a>
          </div>
          <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-5">
            {stats.map(([value, label]) => (
              <div key={label} className="flex items-baseline gap-1.5">
                <dt className="order-2 text-xs text-brand-50/80">{label}</dt>
                <dd className="order-1 text-xl font-black">{toFa(value)}+</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="absolute bottom-6 left-7 flex gap-1.5 sm:left-10 lg:left-12">
          {SAMPLE_BANNERS.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-label={`بنر ${itemIndex + 1}`}
              onClick={() => setBannerIndex(itemIndex)}
              className={`h-2 rounded-full transition-all duration-300 ${itemIndex === bannerIndex ? "w-7 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>

      <AmazingCard products={amazingProducts} />
    </section>
  );
};

export default HeroSection;
