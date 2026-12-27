// Shared shell for the three demo panels (admin / seller / buyer).
// Role separation is UI-only here: the switcher is clearly labeled as a
// demo, data is fictional sample data, and mutations stay in local state.
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import {
  TbArticle,
  TbBuildingStore,
  TbCategory,
  TbChartBar,
  TbClipboardList,
  TbHeadset,
  TbHeart,
  TbHome,
  TbLayoutDashboard,
  TbMapPin,
  TbPackage,
  TbReceipt,
  TbShieldCheck,
  TbShoppingBag,
  TbUser,
  TbUsers,
  TbWallet,
} from "react-icons/tb";
import Logo, { LogoMark } from "@/Components/Common/Logo";
import ScrollToTop from "@/Components/Common/ScrollToTop";
import { isAdminPreviewEnabled } from "@/lib/adminPreview";
import { DEMO_ROLES } from "@/lib/panelData";
import { Avatar, Badge } from "./ui";

// Navigation per demo role; each panel only exposes its own sections.
export const PANEL_NAV = {
  admin: [
    { to: "/admin", label: "نمای کلی", icon: TbLayoutDashboard, end: true },
    { to: "/admin/products", label: "محصولات", icon: TbPackage },
    { to: "/admin/categories", label: "دسته‌بندی‌ها", icon: TbCategory },
    { to: "/admin/sellers", label: "فروشندگان", icon: TbBuildingStore },
    { to: "/admin/users", label: "کاربران", icon: TbUsers },
    { to: "/admin/orders", label: "سفارش‌ها", icon: TbClipboardList },
    { to: "/admin/articles", label: "مقاله‌های مجله", icon: TbArticle },
    { to: "/admin/tickets", label: "تیکت‌های پشتیبانی", icon: TbHeadset },
  ],
  seller: [
    { to: "/seller", label: "داشبورد فروشگاه", icon: TbLayoutDashboard, end: true },
    { to: "/seller/products", label: "کالاهای من", icon: TbPackage },
    { to: "/seller/orders", label: "سفارش‌ها", icon: TbClipboardList },
    { to: "/seller/sales", label: "فروش و گزارش", icon: TbChartBar },
    { to: "/seller/wallet", label: "کیف پول", icon: TbWallet },
    { to: "/seller/tickets", label: "پشتیبانی و تیکت‌ها", icon: TbHeadset },
  ],
  buyer: [
    { to: "/account", label: "حساب من", icon: TbUser, end: true },
    { to: "/account/orders", label: "سفارش‌های من", icon: TbReceipt },
    { to: "/account/favorites", label: "علاقه‌مندی‌ها", icon: TbHeart },
    { to: "/account/addresses", label: "آدرس‌ها", icon: TbMapPin },
    { to: "/account/tickets", label: "پشتیبانی و تیکت‌ها", icon: TbHeadset },
  ],
};

// Demo identity shown in each panel sidebar (sample accounts only).
const IDENTITIES = {
  admin: { name: "مدیر نمونه شاپینو", sub: "پنل مدیریت بازارگاه", coral: true },
  seller: { name: "تک‌لند", sub: "فروشنده‌ی نمونه — تهران", coral: false },
  buyer: { name: "سارا محمدی", sub: "خریدار نمونه — تهران", coral: false },
};

// Clearly-labeled demo role switcher: presentation only, not real auth.
export const DemoRoleSwitcher = ({ role }) => {
  const navigate = useNavigate();
  return (
    <div className="rounded-3xl border border-dashed border-accent-200 bg-accent-50/70 p-3">
      <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-accent-700">
        <TbShieldCheck aria-hidden="true" className="text-base" />
        حالت نمایشی — تعویض نقش برای ارائه
      </p>
      <div className="flex rounded-full border border-line bg-surface p-1" role="group" aria-label="تعویض نقش نمایشی">
        {DEMO_ROLES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={role === item.id}
            onClick={() => navigate(item.path)}
            className={`min-h-10 flex-1 rounded-full text-sm font-bold transition-colors ${
              role === item.id ? "bg-brand-600 text-white shadow-soft" : "text-ink-soft hover:text-brand-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-[11px] leading-5 text-muted">
        داده‌ها نمونه و خیالی‌اند؛ ورود واقعی و سرور در نسخه‌ی نمایشی وجود ندارد و تغییرات فقط در همین مرورگر می‌مانند.
      </p>
    </div>
  );
};

// Sidebar navigation list (desktop) with pill active states.
const SideNav = ({ role }) => (
  <nav aria-label="ناوبری پنل" className="flex flex-col gap-1.5">
    {PANEL_NAV[role].map((item) => (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        className={({ isActive }) =>
          `flex min-h-11 items-center gap-2.5 rounded-full px-4 text-sm transition-colors ${
            isActive
              ? "bg-brand-600 font-bold text-white shadow-soft"
              : "font-semibold text-ink-soft hover:bg-brand-50 hover:text-brand-700"
          }`
        }
      >
        <item.icon aria-hidden="true" className="text-lg" />
        {item.label}
      </NavLink>
    ))}
  </nav>
);

// Panel layout: sticky sidebar on desktop, top bar + scroll nav on mobile.
const PanelShell = ({ role }) => {
  const identity = IDENTITIES[role];
  return (
    <div className="min-h-dvh bg-canvas">
      <ScrollToTop />
      <div className="mx-auto flex w-full max-w-[1320px] gap-5 px-3 py-4 sm:px-5 lg:py-6">
        <aside className="sticky top-6 hidden h-fit w-72 shrink-0 flex-col gap-4 lg:flex">
          <div className="rounded-3xl border border-line bg-surface p-5 shadow-soft">
            <Link to="/" aria-label="بازگشت به فروشگاه شاپینو" className="inline-block">
              <Logo />
            </Link>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-brand-50/70 p-3">
              <Avatar name={identity.name} coral={identity.coral} />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-ink">{identity.name}</span>
                <span className="block truncate text-xs text-muted">{identity.sub}</span>
              </span>
              <Badge tone="coral">نمونه</Badge>
            </div>
            <div className="mt-4">
              <SideNav role={role} />
            </div>
            <div className="mt-4 flex flex-col gap-1.5 border-t border-line pt-4">
              <Link to="/" className="flex min-h-11 items-center gap-2.5 rounded-full px-4 text-sm font-semibold text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-700">
                <TbHome aria-hidden="true" className="text-lg" /> بازگشت به فروشگاه
              </Link>
              {role !== "seller" ? (
                <Link to="/seller/register" className="flex min-h-11 items-center gap-2.5 rounded-full px-4 text-sm font-semibold text-accent-700 transition-colors hover:bg-accent-50">
                  <TbBuildingStore aria-hidden="true" className="text-lg" /> فروشنده شوید
                </Link>
              ) : null}
            </div>
          </div>
          <DemoRoleSwitcher role={role} />
        </aside>

        <div className="min-w-0 flex-1">
          <header className="mb-4 rounded-3xl border border-line bg-surface p-4 shadow-soft lg:hidden">
            <div className="flex items-center gap-3">
              <Link to="/" aria-label="بازگشت به فروشگاه شاپینو" className="shrink-0">
                <span className="flex items-center gap-2"><LogoMark className="size-10 shrink-0" /><span className="hidden text-lg font-bold text-ink min-[420px]:block">شاپینو</span></span>
              </Link>
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <Avatar name={identity.name} coral={identity.coral} />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-ink">{identity.name}</span>
                  <span className="block truncate text-xs text-muted">{identity.sub}</span>
                </span>
              </div>
              <Link to="/" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-lg text-ink-soft" aria-label="بازگشت به فروشگاه">
                <TbShoppingBag aria-hidden="true" />
              </Link>
            </div>
            <nav aria-label="ناوبری پنل" className="scrollbar-none -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 py-1">
              {PANEL_NAV[role].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm whitespace-nowrap transition-colors ${
                      isActive
                        ? "border-brand-600 bg-brand-600 font-bold text-white shadow-soft"
                        : "border-line bg-canvas font-semibold text-ink-soft"
                    }`
                  }
                >
                  <item.icon aria-hidden="true" className="text-base" />
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-3">
              <DemoRoleSwitcher role={role} />
            </div>
          </header>

          {isAdminPreviewEnabled() ? (
            <p role="status" className="mb-4 rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs font-bold text-amber-800">
              پرچم پیش‌نمایش ادمین (VITE_ADMIN_PREVIEW) فعال است؛ پنل نمایشی بدون آن هم با داده‌ی نمونه دیده می‌شود.
            </p>
          ) : null}
          <main className="min-w-0 pb-10">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default PanelShell;
