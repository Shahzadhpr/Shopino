import { Suspense, lazy, useMemo, useState } from "react";
import { TbCurrentLocation, TbReceipt, TbShieldCheck } from "react-icons/tb";
import { toast } from "sonner";
import { useCartContext } from "@/Context/useCartContext";
import {
  SAMPLE_CITIES,
  SAMPLE_DELIVERY_METHODS,
  SAMPLE_PAYMENT_METHODS,
} from "@/data/sampleCommunity";
import { onlyDigits } from "@/lib/digits";
import { formatPrice, toFa } from "@/lib/format";
import { calculateInvoice, FREE_SHIPPING_THRESHOLD } from "@/services/cart.service";
import { createSampleOrder } from "@/services/orders.service";
import { validateFields } from "@/Validators";
import CheckoutSchema from "@/Validators/checkout";

// Leaflet is heavy; load the themed map only when checkout renders.
const LocationPicker = lazy(() => import("./LocationPicker"));

// One invoice row (label + Toman amount).
const InvoiceRow = ({ label, amount, strong = false, accent = false }) => (
  <div className="flex items-center justify-between gap-3">
    <p className={`text-sm ${strong ? "font-bold text-ink" : "font-medium text-ink-soft"}`}>
      {label}
    </p>
    <p
      className={`flex items-center gap-1 whitespace-nowrap ${
        strong ? "text-lg font-bold text-ink" : "text-sm font-semibold text-ink-soft"
      } ${accent ? "text-brand-700" : ""}`}
    >
      {amount < 0 ? "−" : ""}
      {formatPrice(Math.abs(amount))}
      <span className="text-xs font-medium text-muted">تومان</span>
    </p>
  </div>
);

// Labeled field wrapper with inline validation error.
const Field = ({ id, label, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink-soft">
      {label}
    </label>
    {children}
    {error ? (
      <p role="alert" className="mt-1.5 text-xs font-medium text-accent-600">
        {error}
      </p>
    ) : null}
  </div>
);

// Checkout: invoice with tax/shipping, validated form, map, sample order.
const Checkout = ({ onOrderPlaced }) => {
  const { items, clearCart } = useCartContext();
  const [values, setValues] = useState({
    fullName: "",
    phone: "",
    cityId: "",
    address: "",
    postalCode: "",
    deliveryMethod: "standard",
    paymentMethod: "online",
    note: "",
  });
  const [coordinates, setCoordinates] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const invoice = useMemo(
    () => calculateInvoice(items, { deliveryMethod: values.deliveryMethod }),
    [items, values.deliveryMethod],
  );
  const city = SAMPLE_CITIES.find((entry) => entry.id === values.cityId) ?? null;
  const freeShippingLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - invoice.net);

  const setValue = (field, value) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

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
    const formValues = { ...values, coordinates };
    const result = validateFields(CheckoutSchema, formValues);
    if (!result.success) {
      setErrors(result.errors);
      toast.error("اطلاعات فرم را کامل و درست وارد کنید");
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    try {
      const order = await createSampleOrder(formValues, items);
      clearCart({ silent: true });
      onOrderPlaced(order);
      toast.success("سفارش نمونه ثبت شد");
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      toast.error(err.message || "ثبت سفارش ناموفق بود");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `h-11 w-full rounded-2xl border bg-surface px-3.5 text-sm text-ink transition focus:border-brand-400 ${
      errors[field] ? "border-accent-400" : "border-line"
    }`;

  return (
    <aside className="h-max space-y-4 lg:sticky lg:top-36">
      <section className="space-y-3.5 rounded-3xl border border-line bg-surface p-5 shadow-soft">
        <h2 className="flex items-center gap-2 text-base font-bold text-ink">
          <span className="flex size-8 items-center justify-center rounded-full bg-brand-50 text-brand-700">
            <TbReceipt aria-hidden="true" />
          </span>
          صورتحساب
        </h2>
        <InvoiceRow label={`قیمت محصولات (${toFa(invoice.count)} کالا)`} amount={invoice.gross} />
        {invoice.discountAmount > 0 ? (
          <InvoiceRow label="تخفیف" amount={-invoice.discountAmount} accent />
        ) : null}
        <InvoiceRow label="مالیات بر ارزش افزوده (۹٪)" amount={invoice.tax} />
        <InvoiceRow
          label="هزینه ارسال"
          amount={invoice.shipping}
          accent={invoice.shipping === 0}
        />
        {values.deliveryMethod === "standard" && freeShippingLeft > 0 ? (
          <p className="rounded-2xl bg-accent-50 px-3.5 py-2.5 text-xs leading-6 font-medium text-accent-700">
            با {formatPrice(freeShippingLeft)} تومان خرید بیشتر، ارسال عادی رایگان می‌شود.
          </p>
        ) : null}
        <div className="h-px bg-line" />
        <InvoiceRow label="مبلغ قابل پرداخت" amount={invoice.total} strong />
      </section>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4 rounded-3xl border border-line bg-surface p-5 shadow-soft"
      >
        <h2 className="text-base font-bold text-ink">اطلاعات تحویل</h2>
        <Field id="checkout-name" label="نام و نام‌خانوادگی" error={errors.fullName}>
          <input
            id="checkout-name"
            value={values.fullName}
            onChange={(event) => setValue("fullName", event.target.value.slice(0, 60))}
            placeholder="مثلاً سارا محمدی"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            className={inputClass("fullName")}
          />
        </Field>
        <Field id="checkout-phone" label="شماره موبایل" error={errors.phone}>
          <input
            id="checkout-phone"
            value={values.phone}
            onChange={(event) => setValue("phone", onlyDigits(event.target.value, 11))}
            inputMode="tel"
            dir="ltr"
            placeholder="09123456789"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputClass("phone")} text-left tracking-widest`}
          />
        </Field>
        <Field id="checkout-city" label="شهر" error={errors.cityId}>
          <select
            id="checkout-city"
            value={values.cityId}
            onChange={(event) => {
              setValue("cityId", event.target.value);
              setCoordinates(null);
            }}
            aria-invalid={Boolean(errors.cityId)}
            className={inputClass("cityId")}
          >
            <option value="">انتخاب شهر</option>
            {SAMPLE_CITIES.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.name} — {entry.province}
              </option>
            ))}
          </select>
        </Field>
        <Field id="checkout-address" label="آدرس دقیق" error={errors.address}>
          <textarea
            id="checkout-address"
            value={values.address}
            onChange={(event) => setValue("address", event.target.value.slice(0, 300))}
            rows={3}
            placeholder="خیابان، کوچه، پلاک، واحد…"
            autoComplete="street-address"
            aria-invalid={Boolean(errors.address)}
            className={`w-full rounded-2xl border bg-surface p-3.5 text-sm leading-7 text-ink transition focus:border-brand-400 ${
              errors.address ? "border-accent-400" : "border-line"
            }`}
          />
        </Field>
        <Field id="checkout-postal" label="کد پستی" error={errors.postalCode}>
          <input
            id="checkout-postal"
            value={values.postalCode}
            onChange={(event) => setValue("postalCode", onlyDigits(event.target.value, 10))}
            inputMode="numeric"
            dir="ltr"
            placeholder="1234567890"
            autoComplete="postal-code"
            aria-invalid={Boolean(errors.postalCode)}
            className={`${inputClass("postalCode")} text-left tracking-widest`}
          />
        </Field>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-ink-soft">روش ارسال</legend>
          <div className="space-y-2">
            {SAMPLE_DELIVERY_METHODS.map((method) => (
              <label
                key={method.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 transition ${
                  values.deliveryMethod === method.id
                    ? "border-brand-600 bg-brand-50 ring-2 ring-brand-600/15"
                    : "border-line hover:border-brand-300"
                }`}
              >
                <input
                  type="radio"
                  name="delivery-method"
                  value={method.id}
                  checked={values.deliveryMethod === method.id}
                  onChange={() => setValue("deliveryMethod", method.id)}
                  className="mt-1 accent-brand-600"
                />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-ink">{method.title}</span>
                  <span className="mt-0.5 block text-[11px] leading-5 font-medium text-muted">
                    {method.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
          {errors.deliveryMethod ? (
            <p role="alert" className="mt-1.5 text-xs font-medium text-accent-600">{errors.deliveryMethod}</p>
          ) : null}
        </fieldset>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-soft">موقعیت روی نقشه (اختیاری)</span>
            <button
              type="button"
              onClick={locateMe}
              disabled={isLocating}
              className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50"
            >
              <TbCurrentLocation aria-hidden="true" />
              {isLocating ? "در حال یافتن…" : "موقعیت من"}
            </button>
          </div>
          <Suspense fallback={<div className="h-60 animate-pulse rounded-3xl bg-brand-50" />}>
            <LocationPicker
              coordinates={coordinates}
              center={city ? { lat: city.lat, lng: city.lng } : null}
              onPick={setCoordinates}
            />
          </Suspense>
          <p className="text-[11px] leading-5 font-medium text-muted">
            {coordinates
              ? "موقعیت تحویل روی نقشه مشخص شد."
              : "برای تحویل دقیق‌تر، شهر را انتخاب کنید و روی نقشه کلیک کنید."}
          </p>
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-ink-soft">روش پرداخت</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {SAMPLE_PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 transition ${
                  values.paymentMethod === method.id
                    ? "border-brand-600 bg-brand-50 ring-2 ring-brand-600/15"
                    : "border-line hover:border-brand-300"
                }`}
              >
                <input
                  type="radio"
                  name="payment-method"
                  value={method.id}
                  checked={values.paymentMethod === method.id}
                  onChange={() => setValue("paymentMethod", method.id)}
                  className="mt-1 accent-brand-600"
                />
                <span>
                  <span className="block text-sm font-semibold text-ink">{method.title}</span>
                  <span className="mt-0.5 block text-[11px] leading-5 font-medium text-muted">
                    {method.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <Field id="checkout-note" label="توضیح سفارش (اختیاری)" error={errors.note}>
          <input
            id="checkout-note"
            value={values.note}
            onChange={(event) => setValue("note", event.target.value.slice(0, 200))}
            placeholder="مثلاً عصر تحویل داده شود"
            className={inputClass("note")}
          />
        </Field>

        <button
          type="submit"
          disabled={isSubmitting || !items.length}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent-500 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-accent-600 disabled:bg-line disabled:text-muted"
        >
          {isSubmitting ? (
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : null}
          ثبت سفارش نمونه
        </button>
        <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-muted">
          <TbShieldCheck className="text-base text-brand-600" aria-hidden="true" />
          نسخه نمایشی است؛ پرداختی انجام نمی‌شود و اطلاعات فقط روی همین دستگاه می‌ماند.
        </p>
      </form>
    </aside>
  );
};

export default Checkout;
