import { FaShoppingBasket } from "react-icons/fa";
import { Link } from "react-router";

// Empty-cart state with a path back to shopping.
export function EmptyBasket() {
  return (
    <main className="container my-14">
      <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-sky-100 bg-white px-6 py-14 text-center shadow-sm shadow-sky-50">
        <span className="flex size-24 items-center justify-center rounded-full bg-sky-50 text-blue-600">
          <FaShoppingBasket className="text-5xl" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-xl font-black text-slate-800">سبد خرید شما خالی است</h1>
        <p className="mt-2 max-w-md text-sm leading-7 text-slate-500">
          هنوز محصولی به سبد اضافه نکرده‌اید؛ از صفحه اصلی جدیدترین محصولات را ببینید.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700"
        >
          مشاهده محصولات
        </Link>
      </div>
    </main>
  );
}
