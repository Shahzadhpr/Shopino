import { Link } from "react-router";

// 404 page for unknown routes.
const NotFoundPage = () => (
  <main className="container flex min-h-[60dvh] flex-col items-center justify-center gap-4 py-16 text-center">
    <p className="text-7xl font-black text-blue-600">۴۰۴</p>
    <h1 className="text-xl font-bold text-slate-800">صفحه موردنظر پیدا نشد</h1>
    <p className="max-w-md text-sm text-slate-500">
      نشانی واردشده وجود ندارد یا جابه‌جا شده است.
    </p>
    <Link
      to="/"
      className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-700">
      بازگشت به خانه
    </Link>
  </main>
);

export default NotFoundPage;
