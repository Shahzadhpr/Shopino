import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router";
import { TbBooks, TbFlame, TbGift, TbHome, TbInfoCircle, TbLayoutGrid, TbMenu2, TbBuildingStore, TbPercentage, TbPhoneCall, TbSearch, TbShoppingCart, TbTruckDelivery, TbUser, TbX } from "react-icons/tb";
import Logo from "@/Components/Common/Logo";
import { useCartContext } from "@/Context/useCartContext";
import { toFa } from "@/lib/format";
import Buttons from "./Fragments/Buttons";
import MegaMenu, { MobileCategories } from "./Fragments/MegaMenu";

// Pill search that routes to the product listing with a ?q= query.
const SearchForm = ({ className = "", onSubmitDone }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const handleSubmit = (event) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
    onSubmitDone?.();
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={className}>
      <div className="relative">
      <TbSearch aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-lg text-muted" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="جست‌وجو در شاپینو…"
        aria-label="جست‌وجوی محصول"
        className="h-11 w-full rounded-full border border-line bg-surface pr-11 pl-24 text-sm text-ink shadow-soft transition-colors placeholder:text-muted focus:border-brand-300"
      />
      <button
        type="submit"
        className="absolute top-1/2 left-1.5 h-8 -translate-y-1/2 rounded-full bg-brand-600 px-4 text-xs font-bold text-white transition-colors hover:bg-brand-700"
      >
        جست‌وجو
      </button>
      </div>
    </form>
  );
};

// Sticky minimal header: logo, search, mega menu + nav row, cart/auth actions.
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCartContext();
  const navLinks = [
    { to: "/", icon: <TbHome aria-hidden="true" />, label: "فروشگاه" },
    { to: "/products?sort=discount&discount=1", icon: <TbFlame aria-hidden="true" />, label: "شگفت‌انگیز" },
    { to: "/products?sort=bestselling", icon: <TbGift aria-hidden="true" />, label: "پرفروش‌ترین‌ها" },
    { to: "/blog", icon: <TbBooks aria-hidden="true" />, label: "وبلاگ" },
    { to: "/about-us", icon: <TbInfoCircle aria-hidden="true" />, label: "درباره ما" },
    { to: "/contact-us", icon: <TbPhoneCall aria-hidden="true" />, label: "تماس با ما" },
    { to: "/seller/register", icon: <TbBuildingStore aria-hidden="true" />, label: "فروشنده شوید" },
  ];

  // A soft shadow appears once the page scrolls under the sticky header.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-soft" : ""
      }`}
    >
      <div className="container">
        <div className="flex items-center gap-3 py-3 sm:gap-5">
          <Link to="/" aria-label="شاپینو — صفحه اصلی" className="shrink-0">
            <Logo />
          </Link>
          <SearchForm className="mx-auto hidden w-full max-w-xl flex-1 md:block" />
          <div className="mr-auto flex items-center gap-2 md:mr-0">
            <div className="hidden lg:block">
              <Buttons />
            </div>
            <div className="lg:hidden">
              <Buttons compact />
            </div>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-xl text-ink lg:hidden"
              aria-expanded={isOpen}
              aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
            >
              {isOpen ? <TbX aria-hidden="true" /> : <TbMenu2 aria-hidden="true" />}
            </button>
          </div>
        </div>

        <SearchForm className="pb-3 md:hidden" onSubmitDone={() => setIsOpen(false)} />

        <nav
          aria-label="ناوبری اصلی"
          className="mb-3 hidden items-center gap-1.5 overflow-x-auto whitespace-nowrap rounded-full bg-gradient-to-l from-brand-700 to-brand-600 px-2.5 py-1.5 shadow-soft lg:flex"
        >
          <MegaMenu />
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-white/15 font-bold text-white"
                    : "font-semibold text-white/85 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
          <span className="mr-auto flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-xs font-medium text-white/80 xl:flex">
              <TbTruckDelivery aria-hidden="true" className="text-base text-accent-200" />
              ارسال سریع به سراسر کشور
            </span>
            <NavLink
              to="/products?sort=discount&discount=1"
              className="flex min-h-11 items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <TbPercentage aria-hidden="true" />
              پیشنهادهای امروز
            </NavLink>
          </span>
        </nav>
      </div>

      {isOpen ? (
        <div className="absolute top-full left-0 max-h-[calc(100dvh-8rem)] w-full overflow-y-auto border-b border-line bg-canvas shadow-pop lg:hidden">
          <div className="container flex flex-col gap-1 py-4">
            <Link
              to="/auth/register"
              onClick={() => setIsOpen(false)}
              className="mb-2 flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 font-bold text-white shadow-soft transition-colors hover:bg-brand-700"
            >
              <TbUser aria-hidden="true" />
              ورود | ثبت‌نام
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 rounded-xl p-3 font-medium text-ink transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
            <MobileCategories onNavigate={() => setIsOpen(false)} />
          </div>
        </div>
      ) : null}
    </header>
      {/* Floating pill bottom navigation for mobile. */}
      <nav
        aria-label="ناوبری موبایل"
        className="fixed inset-x-4 bottom-3 z-50 flex items-center justify-around rounded-full bg-ink/92 px-2 py-2 text-white shadow-pop backdrop-blur-md lg:hidden"
      >
        <NavLink to="/" end className={({ isActive }) => `flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[11px] font-semibold ${isActive ? "text-accent-400" : "text-white/85"}`}>
          <TbHome aria-hidden="true" className="text-xl" />
          خانه
        </NavLink>
        <button
          type="button"
          onClick={() => { setIsOpen(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85"
        >
          <TbLayoutGrid aria-hidden="true" className="text-xl" />
          دسته‌بندی
        </button>
        <NavLink to="/cart" className={({ isActive }) => `relative flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[11px] font-semibold ${isActive ? "text-accent-400" : "text-white/85"}`}>
          <TbShoppingCart aria-hidden="true" className="text-xl" />
          سبد خرید
          {count > 0 ? (
            <span className="absolute -top-0.5 left-1 flex size-4.5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-white">
              {toFa(count)}
            </span>
          ) : null}
        </NavLink>
        <NavLink to="/account" className={({ isActive }) => `flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[11px] font-semibold ${isActive ? "text-accent-400" : "text-white/85"}`}>
          <TbUser aria-hidden="true" className="text-xl" />
          حساب من
        </NavLink>
      </nav>
    </>
  );
};

export default Header;
