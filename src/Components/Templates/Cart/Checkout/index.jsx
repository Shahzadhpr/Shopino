import { Suspense, lazy, useEffect, useState } from "react";
import { Link } from "react-router";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { toast } from "sonner";
import { useCartContext } from "@/Context/useCartContext";
import { onlyDigits } from "@/lib/digits";
import { formatPrice, toFa } from "@/lib/format";
import { createCheckout, getCities } from "@/services/cart.service";

// Leaflet is heavy; load the map only when the checkout panel renders.
const LocationPicker = lazy(() => import("./LocationPicker"));

// One invoice row (label + Toman amount).
const InvoiceRow = ({ label, amount, strong = false, accent = false }) => (
  <div className="flex items-center justify-between">
    <p className={`text-sm ${strong ? "font-black text-slate-800" : "font-bold text-slate-600"} ${accent ? "text-blue-600" : ""}`}>
      {label}
    </p>
    <p className={`flex items-center gap-1 ${strong ? "text-lg font-black text-slate-900" : "text-sm font-medium text-slate-700"} ${accent ? "text-blue-600" : ""}`}>
      {formatPrice(amount)}
      <span className="text-xs font-normal text-slate-400">تومان</span>
    </p>
  </div>
);

// Invoice with 9% VAT plus checkout basics: address, city, map location.
const Checkout = () => {
  const { invoice, isGuest, refreshCart } = useCartContext();
  const [cities, setCities] = useState([]);
  const [citiesError, setCitiesError] = useState(false);
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [cityId, setCityId] = useState("");
  const [coordinates, setCoordinates] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  // City options come from the location API (checkout needs a numeric cityId).
  useEffect(() => {
    let cancelled = false;
    getCities()
      .then((list) => {
        if (!cancelled) setCities(list);
      })
      .catch(() => {
        if (!cancelled) setCitiesError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Fill coordinates from the device GPS when the user allows it.
  const locateMe = () => {
    if (!navigator.geolocation) {
      toast.error("موقعیت‌یابی در این مرورگر پشتیبانی نمی‌شود");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({ lat: position.coords.latitude, lng: position.coords.longitude });
        setIsLocating(false);
        toast.success("موقعیت شما روی نقشه مشخص شد");
      },
      () => {
        setIsLocating(false);
        toast.error("دسترسی به موقعیت ممکن نشد؛ روی نقشه انتخاب کنید");
      },
      { timeout: 10000 },
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (address.trim().length < 10) return toast.error("آدرس دقیق را کامل بنویسید");
    if (postalCode.length !== 10) return toast.error("کد پستی باید ۱۰ رقم باشد");
    if (!cityId) return toast.error("شهر را انتخاب کنید");
    setIsSubmitting(true);
    try {
      const { paymentUrl } = await createCheckout({
        address: address.trim(),
        postalCode,
        cityId,
        coordinates,
      });
      if (paymentUrl) {
        toast.success("در حال انتقال به درگاه پرداخت…");
        window.location.assign(paymentUrl);
        return;
      }
      toast.success("سفارش شما ثبت شد");
      await refreshCart();
    } catch (err) {
      toast.error(err.message || "ثبت سفارش ناموفق بود");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-sky-100 bg-white px-3.5 text-sm focus:border-sky-400";

  return (
    <aside className="h-max space-y-4 lg:sticky lg:top-24">
      <section className="space-y-3.5 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50">
        <h2 className="text-base font-black text-slate-800">صورتحساب</h2>
        <InvoiceRow label={`قیمت محصولات (${toFa(invoice.count)} کالا)`} amount={invoice.gross} />
        {invoice.discountAmount > 0 ? (
          <InvoiceRow label="تخفیف" amount={-invoice.discountAmount} accent />
        ) : null}
        <InvoiceRow label="مالیات بر ارزش افزوده (۹٪)" amount={invoice.tax} accent />
        <div className="h-px bg-sky-100" />
        <InvoiceRow label="مبلغ قابل پرداخت" amount={invoice.total} strong />
      </section>

      {isGuest ? (
        <section className="space-y-3 rounded-2xl border border-sky-100 bg-sky-50/60 p-5">
          <h2 className="text-base font-black text-slate-800">تکمیل خرید</h2>
          <p className="text-sm leading-7 text-slate-500">
            سبد شما روی همین دستگاه ذخیره شده است. برای ثبت سفارش وارد حساب شوید؛ سبدتان به
            حساب منتقل می‌شود.
          </p>
          <Link
            to={`/auth?redirect=${encodeURIComponent("/cart")}`}
            className="flex h-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700"
          >
            ورود و تکمیل خرید
          </Link>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-50"
        >
          <h2 className="text-base font-black text-slate-800">آدرس تحویل</h2>
          <div>
            <label htmlFor="checkout-city" className="mb-1.5 block text-xs font-bold text-slate-500">
              شهر
            </label>
            <select
              id="checkout-city"
              value={cityId}
              onChange={(event) => setCityId(event.target.value)}
              className={inputClass}
            >
              <option value="">{cities.length ? "انتخاب شهر" : "در حال دریافت شهرها…"}</option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
            {citiesError ? (
              <p className="mt-1.5 text-xs text-red-500">دریافت فهرست شهرها ناموفق بود؛ صفحه را تازه کنید.</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="checkout-address" className="mb-1.5 block text-xs font-bold text-slate-500">
              آدرس دقیق
            </label>
            <textarea
              id="checkout-address"
              value={address}
              onChange={(event) => setAddress(event.target.value.slice(0, 300))}
              rows={3}
              placeholder="خیابان، کوچه، پلاک، واحد…"
              className="w-full rounded-xl border border-sky-100 bg-white p-3.5 text-sm focus:border-sky-400"
            />
          </div>
          <div>
            <label htmlFor="checkout-postal" className="mb-1.5 block text-xs font-bold text-slate-500">
              کد پستی
            </label>
            <input
              id="checkout-postal"
              value={postalCode}
              onChange={(event) => setPostalCode(onlyDigits(event.target.value, 10))}
              inputMode="numeric"
              dir="ltr"
              placeholder="1234567890"
              className={`${inputClass} text-left tracking-widest`}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">موقعیت روی نقشه</span>
              <button
                type="button"
                onClick={locateMe}
                disabled={isLocating}
                className="flex items-center gap-1.5 rounded-lg border border-sky-200 px-2.5 py-1.5 text-xs font-bold text-blue-600 transition hover:bg-sky-50"
              >
                <FaLocationCrosshairs aria-hidden="true" />
                {isLocating ? "در حال یافتن…" : "موقعیت من"}
              </button>
            </div>
            <Suspense fallback={<div className="h-56 animate-pulse rounded-xl bg-sky-100" />}>
              <LocationPicker coordinates={coordinates} onPick={setCoordinates} />
            </Suspense>
            <p className="text-[11px] text-slate-400">
              {coordinates
                ? "موقعیت تحویل روی نقشه مشخص شد."
                : "برای تحویل دقیق‌تر، روی نقشه کلیک کنید یا «موقعیت من» را بزنید."}
            </p>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700"
          >
            {isSubmitting ? (
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : null}
            ثبت سفارش و پرداخت
          </button>
        </form>
      )}
    </aside>
  );
};

export default Checkout;
