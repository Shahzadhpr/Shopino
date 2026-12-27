import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";

import { validateFields } from "@/Validators";
import { registerSchema, sendOtpSchema, verifyOtpSchema } from "@/Validators/auth";
import * as authService from "@/services/auth.service";
import { useAuthContext } from "@/Context/useAuthContext";
import { onlyDigits } from "@/lib/digits";
import { safeRedirectPath } from "@/lib/safeRedirect";
import useCountdown from "./useCountdown";

// Wrong-code attempts allowed before the shopper must request a new code.
const MAX_ATTEMPTS = 5;

// Demo OTP flow for login/register: send, countdown resend, verify, redirect.
export const useAuth = (mode = "login") => {
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});
  const [attempts, setAttempts] = useState(0);
  const [isSentOtp, setIsSentOtp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshUser } = useAuthContext();

  const { getFormattedTime, isExpired, restart } = useCountdown(120);
  const isLocked = attempts >= MAX_ATTEMPTS;

  // Normalize Persian/Arabic digits while typing; clear the field error.
  const handleNameChange = (event) => {
    setName(event.target.value.slice(0, 40));
    setErrors((prev) => ({ ...prev, name: undefined }));
  };
  const handlePhoneChange = (event) => {
    setPhone(onlyDigits(event.target.value, 11));
    setErrors((prev) => ({ ...prev, phone: undefined }));
  };
  const handleOtpChange = (event) => {
    setOtp(onlyDigits(event.target.value, 4));
    setErrors((prev) => ({ ...prev, otp: undefined }));
  };

  // One-tap fill of a ready-made demo account (admin/seller/buyer).
  const fillDemoAccount = (account) => {
    setPhone(account.phone);
    if (isRegister) setName(account.name);
    setOtp("");
    setAttempts(0);
    setIsSentOtp(false);
    setErrors({});
  };

  // Fill the displayed sample code with one tap (demo convenience).
  const fillDemoCode = () => {
    setOtp(authService.DEMO_OTP_CODE);
    setErrors((prev) => ({ ...prev, otp: undefined }));
  };

  // Go back to editing the phone number (and name on register).
  const changePhone = () => {
    setIsSentOtp(false);
    setOtp("");
    setAttempts(0);
    setErrors({});
  };

  const sendOtp = async () => {
    const schema = isRegister ? registerSchema : sendOtpSchema;
    const { success, errors: fieldErrors } = validateFields(schema, { name, phone });
    if (!success) {
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    const toastId = toast.loading("در حال آماده‌سازی کد نمایشی…");
    try {
      await authService.sendOtp(phone);
      setIsSentOtp(true);
      setAttempts(0);
      restart();
      toast.success("کد نمایشی آماده است", {
        id: toastId,
        description: "پیامکی ارسال نمی‌شود؛ کد نمونه روی همین صفحه نمایش داده شده است.",
      });
      return true;
    } catch (err) {
      toast.error(err.message || "ارسال کد ناموفق بود", { id: toastId });
      return false;
    }
  };

  // Resend is allowed only after expiry or after too many wrong attempts.
  const resendOtp = async () => {
    if ((!isExpired && !isLocked) || isSubmitting) return;
    setIsSubmitting(true);
    try {
      setOtp("");
      await sendOtp();
    } finally {
      setIsSubmitting(false);
    }
  };

  const login = async () => {
    const { success, errors: fieldErrors } = validateFields(verifyOtpSchema, { phone, otp });
    if (!success) {
      setErrors(fieldErrors);
      return;
    }
    if (isLocked) {
      setErrors({ otp: "تلاش‌های ناموفق زیاد شد؛ کد جدید بگیرید" });
      return;
    }
    const toastId = toast.loading("در حال بررسی کد…");
    try {
      const user = await authService.verifyOtp(phone, otp, { name: isRegister ? name : "" });
      await refreshUser();
      toast.success(isRegister ? "ثبت‌نام نمایشی انجام شد" : "با موفقیت وارد شدید", {
        id: toastId,
        description: "به فروشگاه اینترنتی شاپینو خوش آمدید.",
      });
      // Only same-site paths are honored (open-redirect proof); demo
      // accounts land on their panel when no redirect was requested.
      const redirect = searchParams.get("redirect");
      navigate(redirect ? safeRedirectPath(redirect) : user.route || "/", { replace: true });
    } catch (err) {
      setAttempts((prev) => prev + 1);
      setErrors({ otp: err.message || "کد تایید نادرست است" });
      toast.error(err.message || "ورود ناموفق بود", { id: toastId });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      if (isSentOtp) {
        await login();
      } else {
        await sendOtp();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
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
  };
};
