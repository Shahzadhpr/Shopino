import { Link, Outlet } from "react-router";
import { TbArrowRight, TbShieldCheck, TbTruckDelivery } from "react-icons/tb";
import Logo from "@/Components/Common/Logo";
import ScrollToTop from "@/Components/Common/ScrollToTop";

// Themed auth shell: teal/coral backdrop, real logo, pill back-home link.
const AuthLayout = () => (
  <>
  <ScrollToTop />
  <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-canvas px-4 py-8 sm:px-6">
    <span
      aria-hidden="true"
      className="absolute -top-32 -right-32 size-96 rounded-full bg-brand-100/80 blur-3xl"
    />
    <span
      aria-hidden="true"
      className="absolute -bottom-40 -left-32 size-96 rounded-full bg-accent-100/80 blur-3xl"
    />
    <span
      aria-hidden="true"
      className="absolute top-1/3 left-[8%] hidden size-40 rounded-full border-[22px] border-brand-50 lg:block"
    />
    <div className="relative w-full max-w-md">
      <div className="mb-5 flex items-center justify-between gap-3">
        <Link to="/" aria-label="شاپینو — صفحه اصلی" className="shrink-0">
          <Logo markClassName="size-11" />
        </Link>
        <Link
          to="/"
          className="flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-brand-700 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50"
        >
          <TbArrowRight aria-hidden="true" className="text-base" />
          بازگشت به فروشگاه
        </Link>
      </div>
      <div className="rounded-[28px] border border-line bg-surface p-6 shadow-card sm:p-8">
        <Outlet />
      </div>
      <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-center text-xs font-medium text-muted">
        <span className="flex items-center gap-1.5">
          <TbShieldCheck aria-hidden="true" className="text-base text-brand-600" />
          خرید امن و شفاف
        </span>
        <span className="flex items-center gap-1.5">
          <TbTruckDelivery aria-hidden="true" className="text-base text-accent-500" />
          ارسال سریع به سراسر کشور
        </span>
      </p>
    </div>
  </div>
</>
);

export default AuthLayout;