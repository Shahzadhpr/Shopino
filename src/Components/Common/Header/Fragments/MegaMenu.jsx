import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { TbChevronDown, TbChevronLeft, TbLayoutGrid } from "react-icons/tb";
import { CATEGORY_ICONS } from "@/Components/Common/categoryIcons";
import useCategories from "@/lib/Hooks/useCategories";

// Category link target: product listing filtered by that (sub)category.
export const categoryHref = (category) => `/products?category=${encodeURIComponent(category.id)}`;

// Desktop mega menu over the full tree: roots, subs and leaf links.
const MegaMenu = () => {
  const { categories, isLoading } = useCategories();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  // Click-to-toggle menu: outside click or Escape closes it, never hover.
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold shadow-soft transition-colors ${
          open ? "bg-accent-500 text-white hover:bg-accent-600" : "bg-white text-brand-800 hover:bg-brand-50"
        }`}
      >
        <TbLayoutGrid aria-hidden="true" />
        <span className="whitespace-nowrap">دسته‌بندی محصولات</span>
        <TbChevronDown aria-hidden="true" className={`duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div className="absolute top-full right-0 z-50 mt-3 flex w-[min(880px,94vw)] overflow-hidden rounded-3xl border border-line bg-surface shadow-pop">
          <ul className="w-56 shrink-0 divide-y divide-line/60 bg-brand-50/60 py-2">
            {isLoading ? (
              <li className="px-4 py-3 text-sm text-muted">در حال بارگذاری…</li>
            ) : categories.length ? (
              categories.map((category) => {
                const Icon = CATEGORY_ICONS[category.iconKey];
                const isActive = active?.id === category.id;
                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveId(category.id)}
                      onFocus={() => setActiveId(category.id)}
                      onClick={() => setActiveId(category.id)}
                      aria-pressed={isActive}
                      className={`flex min-h-12 w-full cursor-pointer items-center gap-2.5 px-4 py-3 text-right text-sm font-semibold transition-colors ${
                        isActive ? "bg-surface text-brand-700" : "text-ink-soft hover:text-brand-700"
                      }`}
                    >
                      <span
                        className="flex size-8 shrink-0 items-center justify-center rounded-xl text-base text-white"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${category.gradient?.[0] ?? "#0f766e"}, ${category.gradient?.[1] ?? "#14b8a6"})`,
                        }}
                      >
                        {Icon ? <Icon aria-hidden="true" /> : null}
                      </span>
                      <span className="flex-1 whitespace-nowrap">{category.title}</span>
                      <TbChevronLeft aria-hidden="true" className={isActive ? "text-brand-600" : "text-muted/50"} />
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-4 py-3 text-sm text-muted">دسته‌بندی‌ای ثبت نشده است</li>
            )}
          </ul>

          <div className="max-h-[26rem] flex-1 overflow-y-auto p-5">
            {active ? (
              <>
                <Link
                  to={categoryHref(active)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-sm font-bold whitespace-nowrap text-brand-700 transition-colors hover:bg-brand-50 hover:text-brand-800"
                >
                  همه محصولات {active.title}
                  <TbChevronLeft aria-hidden="true" />
                </Link>
                <div className="mt-4 grid grid-cols-2 content-start gap-x-6 gap-y-5 xl:grid-cols-3">
                  {active.subCategories?.map((sub) => (
                    <div key={sub.id}>
                      <Link
                        to={categoryHref(sub)}
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-sm font-bold whitespace-nowrap text-ink transition-colors hover:bg-brand-50 hover:text-brand-700"
                      >
                        <span className="h-4 w-1 rounded-full bg-accent-500" aria-hidden="true" />
                        {sub.title}
                      </Link>
                      {sub.subCategories?.length ? (
                        <ul className="mt-1 space-y-0.5 pr-2.5">
                          {sub.subCategories.map((leaf) => (
                            <li key={leaf.id}>
                              <Link
                                to={categoryHref(leaf)}
                                onClick={() => setOpen(false)}
                                className="flex min-h-11 items-center rounded-xl px-2 text-sm whitespace-nowrap text-muted transition-colors hover:bg-brand-50 hover:text-brand-700"
                              >
                                {leaf.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
};

// Mobile category tree inside the drawer: collapsible roots, subs and leaves.
export const MobileCategories = ({ onNavigate }) => {
  const { categories, isLoading } = useCategories();
  if (isLoading) return <p className="px-3 py-2 text-sm text-muted">در حال بارگذاری دسته‌بندی‌ها…</p>;
  if (!categories.length) return null;
  return (
    <div className="px-3 py-2">
      <p className="mb-2 text-xs font-bold text-muted">دسته‌بندی‌ها</p>
      <ul className="space-y-1">
        {categories.map((category) => {
          const Icon = CATEGORY_ICONS[category.iconKey];
          return (
            <li key={category.id}>
              <details className="group rounded-2xl">
                <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand-50 active:bg-brand-100 [&::-webkit-details-marker]:hidden">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-xl text-base text-white"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${category.gradient?.[0] ?? "#0f766e"}, ${category.gradient?.[1] ?? "#14b8a6"})`,
                    }}
                  >
                    {Icon ? <Icon aria-hidden="true" /> : null}
                  </span>
                  <span className="flex-1 whitespace-nowrap">{category.title}</span>
                  <TbChevronDown aria-hidden="true" className="text-muted transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="pr-11 pb-2">
                  <Link
                    to={categoryHref(category)}
                    onClick={onNavigate}
                    className="flex min-h-11 items-center rounded-lg px-2 py-1.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50 active:bg-brand-100"
                  >
                    همه محصولات {category.title}
                  </Link>
                  {category.subCategories?.map((sub) => (
                    <div key={sub.id} className="mt-1">
                      <Link
                        to={categoryHref(sub)}
                        onClick={onNavigate}
                        className="flex min-h-11 items-center rounded-lg px-2 py-1.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-700 active:bg-brand-100"
                      >
                        {sub.title}
                      </Link>
                      <div className="flex flex-wrap gap-1.5 px-2 pb-1">
                        {sub.subCategories?.map((leaf) => (
                          <Link
                            key={leaf.id}
                            to={categoryHref(leaf)}
                            onClick={onNavigate}
                            className="flex min-h-11 items-center rounded-full border border-line bg-surface px-4 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 active:bg-brand-100"
                          >
                            {leaf.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MegaMenu;
