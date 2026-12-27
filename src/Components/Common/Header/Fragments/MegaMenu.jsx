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
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 rounded-full bg-accent-500 px-4 py-2 text-sm font-bold text-white shadow-soft transition-colors hover:bg-accent-600"
      >
        <TbLayoutGrid aria-hidden="true" />
        <span>دسته‌بندی‌ها</span>
        <TbChevronDown aria-hidden="true" className={`duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div className="absolute top-full right-0 z-50 mt-3 flex w-[min(720px,90vw)] overflow-hidden rounded-3xl border border-line bg-surface shadow-pop">
          <ul className="w-52 shrink-0 divide-y divide-line/60 bg-brand-50/60 py-2">
            {isLoading ? (
              <li className="px-4 py-3 text-sm text-muted">در حال بارگذاری…</li>
            ) : categories.length ? (
              categories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(category.id)}
                    onFocus={() => setActiveId(category.id)}
                    className={`w-full px-4 py-3 text-right text-sm font-bold ${
                      active?.id === category.id ? "bg-surface text-brand-700" : "text-ink-soft hover:text-brand-700"
                    }`}
                  >
                    {category.title}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-4 py-3 text-sm text-muted">دسته‌بندی‌ای ثبت نشده است</li>
            )}
          </ul>

          <div className="grid max-h-96 flex-1 grid-cols-2 content-start gap-x-6 gap-y-4 overflow-y-auto p-5">
            {active?.subCategories?.length ? (
              active.subCategories.map((sub) => (
                <div key={sub.id}>
                  <Link
                    to={categoryHref(sub)}
                    onClick={() => setOpen(false)}
                    className="text-sm font-black text-ink transition-colors hover:text-brand-700"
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
                            className="text-sm text-muted transition-colors hover:text-brand-700"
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
                className="text-sm font-bold text-brand-700"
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
  if (isLoading) return <p className="px-3 py-2 text-sm text-muted">در حال بارگذاری دسته‌بندی‌ها…</p>;
  if (!categories.length) return null;
  return (
    <div className="px-3 py-2">
      <p className="mb-2 text-xs font-black text-muted">دسته‌بندی‌ها</p>
      <ul className="space-y-1">
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              to={categoryHref(category)}
              onClick={onNavigate}
              className="block rounded-xl px-3 py-2 text-sm font-bold text-ink transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {category.title}
            </Link>
            {category.subCategories?.map((sub) => (
              <Link
                key={sub.id}
                to={categoryHref(sub)}
                onClick={onNavigate}
                className="block rounded-xl px-6 py-1.5 text-sm text-muted transition-colors hover:bg-brand-50 hover:text-brand-700"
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
