// Branded 404 page for unknown routes: Shopino logo, friendly copy and
// quick ways back into the shop instead of a dead end.
import { Link } from "react-router";
import { TbArrowRight, TbHome, TbSearch, TbShoppingBag } from "react-icons/tb";
import { LogoMark } from "@/Components/Common/Logo";

const NotFoundPage = () => (
  <main className="container flex min-h-[70dvh] flex-col items-center justify-center py-14 text-center">
    <div className="relative">
      <div aria-hidden="true" className="absolute inset-0 -z-10 scale-150 rounded-full bg-brand-100/70 blur-2xl" />
      <LogoMark className="size-24 drop-shadow-xl sm:size-28" />
      <span className="absolute -top-3 -left-6 rounded-full bg-accent-500 px-3 py-1 text-sm font-black text-white shadow-lg shadow-accent-500/40">
        ۴۰۴
      </span>
    </div>

    <h1 className="mt-7 text-2xl font-black text-ink sm:text-3xl">این قفسه خالیه!</h1>
    <p className="mt-3 max-w-md leading-8 text-muted">
      صفحه‌ای که دنبالش بودی پیدا نشد؛ شاید نشانی جابه‌جا شده یا کالا از قفسه برداشته شده.
      نگران نباش، بقیه‌ی فروشگاه سر جاشه.
    </p>

    <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
      <Link
        to="/"
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-700"
      >
        <TbHome aria-hidden="true" className="text-lg" />
        بازگشت به صفحه اصلی
      </Link>
      <Link
        to="/products"
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-accent-500/30 transition-colors hover:bg-accent-600"
      >
        <TbShoppingBag aria-hidden="true" className="text-lg" />
        دیدن همه‌ی کالاها
      </Link>
      <Link
        to="/blog"
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-bold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
      >
        <TbSearch aria-hidden="true" className="text-lg" />
        مجله‌ی شاپینو
      </Link>
    </div>

    <button
      type="button"
      onClick={() => window.history.back()}
      className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-muted transition-colors hover:text-brand-700"
    >
      <TbArrowRight aria-hidden="true" />
      برگرد به صفحه‌ی قبلی
    </button>
  </main>
);

export default NotFoundPage;
