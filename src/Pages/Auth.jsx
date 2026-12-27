import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useAuth } from "@/lib/Hooks/useAuth";
import { useAuthContext } from "@/Context/useAuthContext";
import { safeRedirectPath } from "@/lib/safeRedirect";
import Loading from "@/Components/Common/Loading.jsx";

// OTP login page: phone step, then code step with countdown and resend.
const Auth = () => {
  const {
    phone,
    otp,
    isSentOtp,
    isSubmitting,
    handlePhoneChange,
    handleOtpChange,
    handleSubmit,
    changePhone,
    getFormattedTime,
    isExpired,
    resendOtp,
  } = useAuth();
  const { user, isLoading } = useAuthContext();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Already logged in: skip the form and honor only safe internal redirects.
  useEffect(() => {
    if (!isLoading && user) {
      navigate(safeRedirectPath(searchParams.get("redirect")), { replace: true });
    }
  }, [isLoading, user, navigate, searchParams]);

  if (isLoading) return <Loading />;

  const submitDisabled = isSubmitting || (isSentOtp && isExpired);

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
      <header className="flex flex-col items-center justify-center gap-2 text-center">
        <h1 className="text-xl font-bold text-zinc-800">خوش برگشتید</h1>
        <p className="text-sm font-bold text-neutral-500">ثبت‌نام یا ورود</p>
      </header>

      <div className="space-y-3">
        {isSentOtp ? (
          <>
            <label htmlFor="otp" className="block text-xs text-neutral-600">
              کد تایید ارسال‌شده به <span dir="ltr">{phone}</span> را وارد کنید
            </label>
            <input
              id="otp"
              value={otp}
              onChange={handleOtpChange}
              className="auth-input text-center tracking-[0.5em]"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              dir="ltr"
              placeholder="----"
              autoFocus
            />
            <div className="mt-3 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={changePhone}
                className="text-slate-500 hover:text-blue-600 hover:underline">
                ویرایش شماره
              </button>
              {isExpired ? (
                <button
                  type="button"
                  onClick={resendOtp}
                  disabled={isSubmitting}
                  className="font-bold text-blue-600 hover:underline">
                  ارسال مجدد کد
                </button>
              ) : (
                <p className="text-neutral-500">
                  اعتبار کد <span dir="ltr">{getFormattedTime()}</span>
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <label htmlFor="phone" className="block text-xs text-neutral-600">
              لطفا شماره موبایل خود را وارد کنید
            </label>
            <input
              id="phone"
              value={phone}
              onChange={handlePhoneChange}
              className="auth-input"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              placeholder="09xxxxxxxxx"
              autoFocus
            />
          </>
        )}
      </div>

      <footer className="flex flex-col items-center justify-center space-y-3">
        <button
          type="submit"
          disabled={submitDisabled}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-500/30 duration-150 hover:bg-blue-700">
          {isSubmitting && (
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {isSentOtp ? "تایید و ورود" : "ارسال کد تایید"}
        </button>
        <div className="mt-2 space-y-2 text-center">
          <p className="text-xs text-zinc-500">
            شما با ثبت‌نام، قوانین وب‌سایت را قبول می‌کنید.
          </p>
          <Link className="mx-auto block max-w-max text-xs text-blue-500" to="/">
            بازگشت به خانه
          </Link>
        </div>
      </footer>
    </form>
  );
};

export default Auth;
