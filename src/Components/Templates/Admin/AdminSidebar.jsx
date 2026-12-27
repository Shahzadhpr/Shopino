import { Link, useNavigate } from "react-router";
import { TbCategory, TbLayoutDashboard, TbUsers, TbLogout, TbPackage, TbShieldCheck, TbBuildingStore } from "react-icons/tb";
import { useAuthContext } from "@/Context/useAuthContext";
import NavItem from "@/Components/Templates/Dashboard/common/Sidebar/fragments/NavLinks/item";

// Admin sections; each phase appends its own interactive link here.
const ADMIN_LINKS = [
  { label: "نمای کلی", href: "/admin", icon: <TbLayoutDashboard />, end: true },
  { label: "محصولات", href: "/admin/products", icon: <TbPackage /> },
  { label: "دسته‌بندی‌ها", href: "/admin/categories", icon: <TbCategory /> },
  { label: "کاربران", href: "/admin/users", icon: <TbUsers /> },
];

// Mask the middle of the admin phone so screenshots never leak it.
const maskPhone = (phone) => {
  const value = String(phone || "");
  return value.length >= 7 ? `${value.slice(0, 4)}***${value.slice(-3)}` : value;
};

// Sidebar content shared by the desktop rail and the mobile drawer.
const AdminSidebar = ({ onNavigate }) => {
  const { user, logout } = useAuthContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    onNavigate?.();
    await logout();
    navigate("/auth", { replace: true });
  };

  return (
    <div className="flex h-full flex-col">
      <Link to="/admin" onClick={onNavigate} className="flex items-center gap-3 px-2 py-1">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-blue-600 text-2xl text-white shadow-lg shadow-blue-500/30">
          <TbShieldCheck />
        </span>
        <span>
          <span className="block font-black text-slate-800">پنل مدیریت</span>
          <span className="block text-xs text-slate-400">شاپینو</span>
        </span>
      </Link>

      <div className="mt-5 flex items-center gap-3 rounded-2xl bg-sky-50 p-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-black text-blue-700">
          {(user?.name || user?.fullName || "م").trim().charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-slate-700">
            {user?.name || user?.fullName || "مدیر شاپینو"}
          </span>
          <span className="block text-xs text-slate-400" dir="ltr">
            {maskPhone(user?.phone) || "مدیر سیستم"}
          </span>
        </span>
      </div>

      <nav className="mt-5 flex-1 space-y-1.5" aria-label="بخش‌های مدیریت">
        {ADMIN_LINKS.map((link) => (
          <NavItem key={link.href} {...link} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="space-y-1.5 border-t border-sky-100 pt-4">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl p-1.5 text-sm text-slate-600 transition hover:bg-sky-50">
          <span className="flex size-10 items-center justify-center rounded-lg bg-sky-100 text-xl text-blue-700">
            <TbBuildingStore />
          </span>
          بازگشت به فروشگاه
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl p-1.5 text-start text-sm text-red-600 transition hover:bg-red-50">
          <span className="flex size-10 items-center justify-center rounded-lg bg-red-50 text-xl">
            <TbLogout />
          </span>
          خروج از حساب
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
