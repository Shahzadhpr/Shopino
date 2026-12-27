import { useState } from "react";
import { Link } from "react-router";
import { TbChevronDown, TbLayoutGrid } from "react-icons/tb";
import useCategories from "@/lib/Hooks/useCategories";

// Category link target: product listing filtered by that (sub)category.
export const categoryHref = (category) => `/?subCategory=${encodeURIComponent(category.id)}#products`;

// Desktop mega menu built from the categories API tree (category/sub/leaf).
const MegaMenu = () => {
  const { categories, isLoading } = useCategories();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1 rounded-lg px-2 py-1 font-medium text-slate-800 hover:text-blue-600"
      >
        <TbLayoutGrid aria-hidden="true" />
        <span>دسته‌بندی‌ها</span>
        <TbChevronDown aria-hidden="true" className={`duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div className="absolute top-full right-0 z-50 mt-2 flex w-[min(720px,90vw)] overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-xl shadow-sky-100">
          <ul className="w-52 shrink-0 divide-y divide-sky-50 bg-sky-50/60 py-2">
            {isLoading ? (
              <li className="px-4 py-3 text-sm text-slate-400">در حال بارگذاری…</li>
            ) : categories.length ? (
              categories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(category.id)}
                    onFocus={() => setActiveId(category.id)}
                    className={`w-full px-4 py-3 text-right text-sm font-bold ${
                      active?.id === category.id ? "bg-white text-blue-700" : "text-slate-600"
                    }`}
                  >
                    {category.title}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-4 py-3 text-sm text-slate-400">دسته‌بندی‌ای ثبت نشده است</li>
            )}
          </ul>

          <div className="grid max-h-96 flex-1 grid-cols-2 content-start gap-x-6 gap-y-4 overflow-y-auto p-5">
            {active?.subCategories?.length ? (
              active.subCategories.map((sub) => (
                <div key={sub.id}>
                  <Link
                    to={categoryHref(sub)}
                    onClick={() => setOpen(false)}
                    className="text-sm font-black text-slate-800 hover:text-blue-600"
                  >
                    {sub.title}
                  </Link>
                  {sub.subCategories?.length ? (
                    <ul className="mt-2 space-y-1.5">
                      {sub.subCategories.map((leaf) => (
                        <li key={leaf.id}>
                          <Link
                            to={categoryHref(leaf)}
                            onClick={() => setOpen(false)}
                            className="text-sm text-slate-500 hover:text-blue-600"
                          >
                            {leaf.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))
            ) : active ? (
              <Link
                to={categoryHref(active)}
                onClick={() => setOpen(false)}
                className="text-sm font-bold text-blue-600"
              >
                مشاهده محصولات {active.title}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
};

// Mobile category list rendered inside the header drawer.
export const MobileCategories = ({ onNavigate }) => {
  const { categories, isLoading } = useCategories();
  if (isLoading) return <p className="px-3 py-2 text-sm text-slate-400">در حال بارگذاری دسته‌بندی‌ها…</p>;
  if (!categories.length) return null;
  return (
    <div className="px-3 py-2">
      <p className="mb-2 text-xs font-black text-slate-400">دسته‌بندی‌ها</p>
      <ul className="space-y-1">
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              to={categoryHref(category)}
              onClick={onNavigate}
              className="block rounded-lg px-2 py-2 text-sm font-bold text-slate-700 hover:bg-sky-50"
            >
              {category.title}
            </Link>
            {category.subCategories?.map((sub) => (
              <Link
                key={sub.id}
                to={categoryHref(sub)}
                onClick={onNavigate}
                className="block rounded-lg px-5 py-1.5 text-sm text-slate-500 hover:bg-sky-50"
              >
                {sub.title}
              </Link>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MegaMenu;
