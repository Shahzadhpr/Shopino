import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";

import { validate } from "@/Validators";
import { sendOtpSchema, verifyOtpSchema } from "@/Validators/auth";
import * as authService from "@/services/auth.service";
import { useAuthContext } from "@/Context/useAuthContext";
import { onlyDigits } from "@/lib/digits";
import { safeRedirectPath } from "@/lib/safeRedirect";
import useCountdown from "./useCountdown";

// OTP login flow: send code, countdown-gated resend, verify, safe redirect.
export const useAuth = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isSentOtp, setIsSentOtp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshUser } = useAuthContext();

  const { getFormattedTime, isExpired, restart } = useCountdown(120);

  // Normalize Persian/Arabic digits while typing.
  const handlePhoneChange = (e) => setPhone(onlyDigits(e.target.value, 11));
  const handleOtpChange = (e) => setOtp(onlyDigits(e.target.value, 4));

  // Go back to editing the phone number.
  const changePhone = () => {
    setIsSentOtp(false);
    setOtp("");
  };

  const sendOtp = async () => {
    if (!validate(sendOtpSchema, { phone })) return false;
    const toastId = toast.loading("در حال ارسال کد…");
    try {
      await authService.sendOtp(phone);
      setIsSentOtp(true);
      restart();
      toast.success("کد تایید ارسال شد", { id: toastId });
      return true;
    } catch (err) {
      toast.error(err.message || "ارسال کد ناموفق بود", { id: toastId });
      return false;
    }
  };

  // Resend is allowed only after the previous code expires.
  const resendOtp = async () => {
    if (!isExpired || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await sendOtp();
    } finally {
      setIsSubmitting(false);
    }
  };

  const login = async () => {
    if (!validate(verifyOtpSchema, { phone, otp })) return;
    const toastId = toast.loading("در حال بررسی کد…");
    try {
      await authService.verifyOtp(phone, otp);
      await refreshUser();
      toast.success("با موفقیت وارد شدید", { id: toastId });
      // Only same-site paths are honored (open-redirect proof).
      navigate(safeRedirectPath(searchParams.get("redirect")), { replace: true });
    } catch (err) {
      toast.error(err.message || "ورود ناموفق بود", { id: toastId });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
  };
};
