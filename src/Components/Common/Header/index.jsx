import { useState } from "react";
import { Link, NavLink } from "react-router";
import { TbBooks, TbHome, TbInfoCircle, TbMenu2, TbPhoneCall, TbX } from "react-icons/tb";
import Buttons from "./Fragments/Buttons";
import MegaMenu, { MobileCategories } from "./Fragments/MegaMenu";

// Storefront header: brand, nav, API mega menu, account/cart actions.
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { to: "/", icon: <TbHome aria-hidden="true" />, label: "خانه" },
    { to: "/blog", icon: <TbBooks aria-hidden="true" />, label: "مقالات" },
    { to: "/about-us", icon: <TbInfoCircle aria-hidden="true" />, label: "درباره ما" },
    { to: "/contact-us", icon: <TbPhoneCall aria-hidden="true" />, label: "تماس با ما" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 h-[60px] w-full border-b border-sky-100 bg-white/95 backdrop-blur">
      <nav className="container mx-auto flex h-full items-center justify-between px-4" aria-label="ناوبری اصلی">
        <Link to="/" className="flex items-center gap-2 font-black text-blue-700">
          <img src="/assets/icon/shopino-icon.svg" alt="" className="size-8" />
          <span className="text-lg">شاپینو</span>
        </Link>

        <div className="hidden items-center gap-4 font-medium text-slate-800 lg:flex">
          <MegaMenu />
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-1 transition-colors hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
              }
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          <Buttons />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="p-2 text-2xl text-slate-800 lg:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
        >
          {isOpen ? <TbX aria-hidden="true" /> : <TbMenu2 aria-hidden="true" />}
        </button>
      </nav>

      {isOpen ? (
        <div className="absolute top-[60px] left-0 max-h-[calc(100dvh-60px)] w-full overflow-y-auto border-b border-sky-100 bg-white shadow-lg lg:hidden">
          <div className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 rounded-lg p-3 font-medium text-slate-800 hover:bg-sky-50"
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
            <MobileCategories onNavigate={() => setIsOpen(false)} />
            <div className="mt-2 flex justify-center border-t border-sky-100 pt-4">
              <Buttons />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
