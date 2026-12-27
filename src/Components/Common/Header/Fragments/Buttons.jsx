import { TbShoppingCart, TbUser } from "react-icons/tb";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { useAuthContext } from "@/Context/useAuthContext";
import { useCartContext } from "@/Context/useCartContext";
import { toFa } from "@/lib/format";

// Header actions reflect session state; compact mode keeps only the cart.
const Buttons = ({ compact = false }) => {
  const { user, isLoading, logout } = useAuthContext();
  const { count } = useCartContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("از حساب خود خارج شدید");
    navigate("/");
  };

  return (
    <div className="flex items-center gap-2.5 text-sm">
      {!compact &&
        (isLoading ? (
          <span className="h-11 w-32 animate-pulse rounded-full bg-brand-50" aria-hidden="true" />
        ) : user ? (
          <>
            <Link to="/account" className="flex h-11 max-w-36 items-center gap-1.5 truncate rounded-full bg-brand-50 px-4 font-bold text-brand-800 transition-colors hover:bg-brand-100">
              <TbUser aria-hidden="true" className="shrink-0 text-base" />
              <span className="truncate">{user.name || user.phone || "حساب من"}</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="h-11 rounded-full border border-line bg-surface px-4 font-medium text-ink-soft transition-colors hover:border-accent-200 hover:text-accent-600"
            >
              خروج
            </button>
          </>
        ) : (
          <Link
            to="/auth"
            className="flex h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-4 font-bold text-ink transition-colors hover:border-brand-300 hover:text-brand-700"
          >
            <TbUser aria-hidden="true" className="text-base" />
            ورود | ثبت‌نام
          </Link>
        ))}
      <Link
        to="/cart"
        aria-label={count > 0 ? `سبد خرید، ${toFa(count)} کالا` : "سبد خرید"}
        className="relative flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-brand-300 hover:text-brand-700"
      >
        <TbShoppingCart aria-hidden="true" className="text-xl" />
        {count > 0 ? (
          <span className="absolute -top-1 -left-1 flex size-5 items-center justify-center rounded-full bg-accent-500 text-[11px] font-bold text-white">
            {toFa(count)}
          </span>
        ) : null}
      </Link>
    </div>
  );
};

export default Buttons;
