import { TbShoppingBag } from "react-icons/tb";
import { Link } from "react-router";

// Empty-cart state with a path back to shopping.
export function EmptyBasket() {
  return (
    <main className="container my-14">
      <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-line bg-surface px-6 py-14 text-center shadow-soft">
        <span className="flex size-24 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <TbShoppingBag className="text-5xl" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-xl font-bold text-ink">سبد خرید شما خالی است</h1>
        <p className="mt-2 max-w-md text-sm leading-7 text-muted">
          هنوز محصولی به سبد اضافه نکرده‌اید؛ از صفحه اصلی جدیدترین محصولات و پیشنهادهای شگفت‌انگیز را ببینید.
        </p>
        <Link
          to="/#offers"
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-700"
        >
          مشاهده پیشنهادها
        </Link>
      </div>
    </main>
  );
}
