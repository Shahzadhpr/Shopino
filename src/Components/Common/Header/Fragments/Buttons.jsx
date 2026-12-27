import { HiShoppingCart } from "react-icons/hi2";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { useAuthContext } from "@/Context/useAuthContext";
import { useCartContext } from "@/Context/useCartContext";
import { toFa } from "@/lib/format";

// Header actions reflect session state: login link vs. user + logout.
const Buttons = () => {
  const { user, isLoading, logout } = useAuthContext();
  const { count } = useCartContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("از حساب خود خارج شدید");
    navigate("/");
  };

  return (
    <div className="flex-ic gap-3 text-sm">
      <Link
        to="/cart"
        aria-label="سبد خرید"
        className="relative flex size-10 items-center justify-center rounded-lg border border-slate-200">
        <HiShoppingCart className="text-xl text-slate-700" />
        {count > 0 ? (
          <span className="absolute -top-1.5 -left-1.5 flex size-5 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
            {toFa(count)}
          </span>
        ) : null}
      </Link>
      {isLoading ? (
        <span className="h-10 w-28 animate-pulse rounded-md bg-sky-100" aria-hidden="true" />
      ) : user ? (
        <>
          <span className="max-w-32 truncate rounded-md bg-sky-50 px-3 py-2 font-bold text-slate-700">
            {user.name || user.phone || "حساب من"}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md bg-[#2A2D53] px-4 py-2 text-white">
            خروج
          </button>
        </>
      ) : (
        <Link to="/auth" className="rounded-md bg-[#2A2D53] px-4 py-2 text-white">
          ورود | ثبت نام
        </Link>
      )}
      <Link to="/contact-us" className="rounded-md bg-[#FF5F55] px-4 py-2 text-white">
        تماس با ما
      </Link>
    </div>
  );
};

export default Buttons;
