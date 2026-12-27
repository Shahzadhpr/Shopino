import { Link, Outlet } from "react-router";

// Centered auth shell on a soft blue/sky backdrop with brand mark.
const AuthLayout = () => {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-gradient-to-b from-sky-50 via-white to-blue-50 px-4 py-8 sm:px-6">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex flex-col items-center gap-2">
          <img src="/assets/icon/shopino-icon.svg" alt="شاپینو" className="size-14" />
          <span className="text-lg font-black text-slate-800">شاپینو</span>
        </Link>
        <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xl shadow-sky-100 sm:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
