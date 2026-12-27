import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { TbInfoCircle, TbPhone, TbSparkles, TbUser } from "react-icons/tb";
import { useAuth } from "@/lib/Hooks/useAuth";
import { useAuthContext } from "@/Context/useAuthContext";
import { safeRedirectPath } from "@/lib/safeRedirect";
import { DEMO_ACCOUNTS, DEMO_OTP_CODE } from "@/services/auth.service";
import Loading from "@/Components/Common/Loading.jsx";

// Persian digits without thousand separators, for the sample code chip.
const faDigits = (value) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

// Demo auth page (login/register): phone step, then sample-code step.
const Auth = ({ mode = "login" }) => {
  const isRegister = mode === "register";
  const {
    name,
    phone,
    otp,
    errors,
    isSentOtp,
    isSubmitting,
    isLocked,
    handleNameChange,
    handlePhoneChange,
    handleOtpChange,
    fillDemoCode,
    fillDemoAccount,
    handleSubmit,
    changePhone,
    getFormattedTime,
    isExpired,
    resendOtp,
  } = useAuth(mode);
  const { user, isLoading } = useAuthContext();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect");
  const tabSuffix = redirect ? `?redirect=${encodeURIComponent(redirect)}` : "";

  // Already logged in: skip the form and honor only safe internal redirects.
  useEffect(() => {
    if (!isLoading && user) {
      navigate(safeRedirectPath(redirect), { replace: true });
    }
  }, [isLoading, user, navigate, redirect]);

  if (isLoading) return <Loading />;

  const submitDisabled = isSubmitting || (isSentOtp && (isExpired || isLocked));
  const errorText = (field) =>
    errors[field] ? (
      <p role="alert" className="mt-1.5 px-2 text-xs font-semibold text-accent-600">
        {errors[field]}
      </p>
    ) : null;

  return (
    <div>
      <header className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3.5 py-1.5 text-xs font-bold text-accent-600">
          <TbSparkles aria-hidden="true" className="text-base" />
          نسخه نمایشی فروشگاه
        </span>
        <h1 className="mt-4 text-[22px] font-bold text-ink">
          {isRegister ? "ساخت حساب در شاپینو" : "خوش برگشتید"}
        </h1>
        <p className="mt-2 text-sm leading-7 text-muted">
          {isRegister
            ? "با نام و شماره موبایل، حساب نمایشی خود را بسازید."
            : "با شماره موبایل و کد یک‌بارمصرف وارد حساب شوید."}
        </p>
      </header>

      <nav
        aria-label="ورود یا ثبت‌نام"
        className="mt-6 grid grid-cols-2 gap-1 rounded-full border border-line bg-canvas p-1"
      >
        <Link
          to={`/auth${tabSuffix}`}
          aria-current={!isRegister ? "page" : undefined}
          className={`flex min-h-11 items-center justify-center rounded-full text-sm font-bold transition-colors ${
            isRegister ? "text-muted hover:text-brand-700" : "bg-brand-600 text-white shadow-soft"
          }`}
        >
          ورود
        </Link>
        <Link
          to={`/auth/register${tabSuffix}`}
          aria-current={isRegister ? "page" : undefined}
          className={`flex min-h-11 items-center justify-center rounded-full text-sm font-bold transition-colors ${
            isRegister ? "bg-brand-600 text-white shadow-soft" : "text-muted hover:text-brand-700"
          }`}
        >
          ثبت‌نام
        </Link>
      </nav>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        {isSentOtp ? (
          <div>
            <label htmlFor="otp" className="block px-2 text-[13px] font-semibold text-ink-soft">
              کد تایید را وارد کنید
            </label>
            <p className="mt-1 px-2 text-xs leading-6 text-muted">
              برای شماره <span dir="ltr" className="font-semibold text-ink-soft">{phone}</span>
            </p>
            <input
              id="otp"
              value={otp}
              onChange={handleOtpChange}
              className="auth-input text-center text-lg font-bold tracking-[0.55em]"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              dir="ltr"
              placeholder="----"
              aria-invalid={Boolean(errors.otp)}
              autoFocus
            />
            {errorText("otp")}
            <div className="mt-3 flex items-start gap-2.5 rounded-3xl border border-brand-100 bg-brand-50 px-4 py-3 text-[13px] leading-7 text-brand-800">
              <TbInfoCircle aria-hidden="true" className="mt-1 shrink-0 text-lg text-brand-600" />
              <p>
                این نسخه <strong>نمایشی</strong> است و پیامکی ارسال نمی‌شود. کد نمونه:{" "}
                <button
                  type="button"
                  onClick={fillDemoCode}
                  className="rounded-full bg-white px-2.5 py-0.5 font-bold text-brand-700 shadow-soft transition-colors hover:bg-brand-600 hover:text-white"
                  aria-label={`پر کردن کد نمونه ${faDigits(DEMO_OTP_CODE)}`}
                >
                  {faDigits(DEMO_OTP_CODE)}
                </button>{" "}
                (برای پر شدن خودکار روی کد بزنید)
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-[13px]">
              <button
                type="button"
                onClick={changePhone}
                className="min-h-10 rounded-full px-2 font-semibold text-muted transition-colors hover:text-brand-700"
              >
                ویرایش شماره
              </button>
              {isExpired || isLocked ? (
                <button
                  type="button"
                  onClick={resendOtp}
                  disabled={isSubmitting}
                  className="min-h-10 rounded-full px-2 font-bold text-accent-600 transition-colors hover:text-accent-700"
                >
                  دریافت کد جدید
                </button>
              ) : (
                <p className="text-muted">
                  اعتبار کد <span dir="ltr" className="font-bold text-brand-700">{getFormattedTime()}</span>
                </p>
              )}
            </div>
          </div>
        ) : (
          <>
            {isRegister ? (
              <div>
                <label htmlFor="name" className="block px-2 text-[13px] font-semibold text-ink-soft">
                  نام و نام خانوادگی
                </label>
                <div className="relative">
                  <TbUser
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-lg text-muted"
                  />
                  <input
                    id="name"
                    value={name}
                    onChange={handleNameChange}
                    className="auth-input pr-11"
                    type="text"
                    autoComplete="name"
                    placeholder="مثلاً سارا محمدی"
                    aria-invalid={Boolean(errors.name)}
                    autoFocus
                  />
                </div>
                {errorText("name")}
              </div>
            ) : null}
            <div>
              <label htmlFor="phone" className="block px-2 text-[13px] font-semibold text-ink-soft">
                شماره موبایل
              </label>
              <div className="relative">
                <TbPhone
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-lg text-muted"
                />
                <input
                  id="phone"
                  value={phone}
                  onChange={handlePhoneChange}
                  className="auth-input pr-11 text-left font-semibold tracking-wider"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  dir="ltr"
                  placeholder="09xxxxxxxxx"
                  aria-invalid={Boolean(errors.phone)}
                  autoFocus={!isRegister}
                />
              </div>
              {errorText("phone")}
              <p className="mt-2 px-2 text-xs leading-6 text-muted">
                در نسخه نمایشی پیامکی ارسال نمی‌شود و شماره‌ای ذخیره نمی‌شود؛ هر شماره
                معتبر موبایل را می‌توانید وارد کنید.
              </p>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={submitDisabled}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-linear-to-l from-brand-700 to-brand-600 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:from-brand-800 hover:to-brand-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
          ) : null}
          {isSentOtp ? (isRegister ? "تایید و ساخت حساب" : "تایید و ورود") : "دریافت کد تایید"}
        </button>
        <p className="px-2 text-center text-xs leading-6 text-muted">
          با ادامه، <span className="font-semibold text-brand-700">قوانین فروشگاه شاپینو</span> را
          می‌پذیرید.
        </p>
      </form>

      {/* Ready-made demo accounts: one tap fills the phone, code is 1111. */}
      <section aria-label="حساب‌های نمایشی آماده" className="mt-6 rounded-3xl border border-dashed border-brand-200 bg-brand-50/60 p-4">
        <h2 className="text-center text-sm font-bold text-brand-800">حساب‌های نمایشی آماده</h2>
        <p className="mt-1 text-center text-xs leading-6 text-muted">
          روی هر حساب بزنید تا شماره‌اش پر شود؛ بعد «دریافت کد تایید» و کد نمونه{" "}
          <span dir="ltr" className="font-bold text-brand-700">{DEMO_OTP_CODE}</span> را وارد کنید.
          شماره‌ها ساختگی‌اند و پیامکی ارسال نمی‌شود.
        </p>
        <div className="mt-3 grid gap-2">
          {DEMO_ACCOUNTS.map((account) => (
            <button
              key={account.role}
              type="button"
              onClick={() => fillDemoAccount(account)}
              className="flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-2 text-right shadow-soft transition-colors hover:border-brand-300 hover:bg-brand-50"
              aria-label={`پر کردن حساب نمایشی ${account.label} با شماره ${account.phone}`}
            >
              <span>
                <span className="block text-sm font-bold text-ink">{account.label}</span>
                <span className="block text-[11px] text-muted">
                  ورود به پنل <span dir="ltr">{account.route}</span>
                </span>
              </span>
              <span dir="ltr" className="text-sm font-bold tracking-wider text-brand-700">
                {account.phone}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Auth;
