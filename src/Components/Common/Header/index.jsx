import React, { useState } from "react";
import { Link } from "react-router";
import Buttons from "./Fragments/Buttons";
import {TbBooks, TbHome, TbInfoCircle, TbPhoneCall, TbMenu2, TbX,} from "react-icons/tb";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", icon: <TbHome />, label: "خانه" },
    { to: "/articles", icon: <TbBooks />, label: "مقالات" },
    { to: "/about-us", icon: <TbInfoCircle />, label: "درباره ما" },
    { to: "/contact-us", icon: <TbPhoneCall />, label: "تماس با ما" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 bg-white border-b border-slate-200 w-full h-[60px]">
      <nav className="container h-full mx-auto px-4 flex items-center justify-between">
        {/* Brand/Logo - mobile */}
        <Link
          to="/"
          className="md:hidden text-slate-800 font-bold text-lg"
        >
          شاپینو
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-3 text-slate-800 font-medium">
          {navLinks.map((link, index) => (
            <React.Fragment key={link.to}>
              <Link
                to={link.to}
                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>

              {index < navLinks.length - 1 && (
                <div className="w-px h-4 bg-black/10" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Desktop buttons */}
        <div className="hidden md:block">
          <Buttons />
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-800 text-2xl p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <TbX /> : <TbMenu2 />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-[60px] left-0 w-full bg-white border-b border-slate-200 shadow-lg transition-all duration-300 overflow-hidden ${
          isOpen
            ? "max-h-[400px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col p-4 gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-slate-800 font-medium p-3 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}

          <div className="border-t border-slate-200 my-2" />

          <div className="flex justify-center">
            <Buttons />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;