import { useState } from "react";
import { Link, Outlet } from "react-router";
import { TbMenu2, TbShieldCheck } from "react-icons/tb";
import AdminSidebar from "@/Components/Templates/Admin/AdminSidebar";
import Drawer from "@/Components/Templates/Dashboard/common/Drawer";

// Admin shell: sticky sidebar on desktop, drawer navigation on mobile.
const AdminLayout = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-dvh bg-sky-50/60">
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 border-l border-sky-100 bg-white p-4 lg:block">
        <AdminSidebar />
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-sky-100 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <Link to="/admin" className="flex items-center gap-2 font-black text-slate-800">
            <span className="flex size-9 items-center justify-center rounded-xl bg-blue-600 text-lg text-white">
              <TbShieldCheck />
            </span>
            پنل مدیریت شاپینو
          </Link>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="باز کردن منوی مدیریت"
            className="flex size-10 items-center justify-center rounded-xl bg-sky-50 text-xl text-blue-700">
            <TbMenu2 />
          </button>
        </header>

        <main className="mx-auto w-full max-w-7xl p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      <Drawer title="پنل مدیریت" isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
        <AdminSidebar onNavigate={() => setIsDrawerOpen(false)} />
      </Drawer>
    </div>
  );
};

export default AdminLayout;
