import { Link } from "react-router";

// 403 page shown when a logged-in user lacks the required role.
const ForbiddenPage = () => (
  <main className="container flex min-h-[60dvh] flex-col items-center justify-center gap-4 py-16 text-center">
    <p className="text-7xl font-black text-blue-600">۴۰۳</p>
    <h1 className="text-xl font-bold text-slate-800">دسترسی به این بخش مجاز نیست</h1>
    <p className="max-w-md text-sm text-slate-500">
      حساب شما اجازه مشاهده این صفحه را ندارد. اگر فکر می‌کنید اشتباهی رخ داده، با پشتیبانی در تماس باشید.
    </p>
    <Link
      to="/"
      className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700">
      بازگشت به خانه
    </Link>
  </main>
);

export default ForbiddenPage;
