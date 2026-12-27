import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import ContactUsSchema from "@/Validators/ContactUS";
import { validateFields } from "@/Validators";
import { sendContactUsMessage } from "@/services/contactUs.service";
import { onlyDigits } from "@/lib/digits";

const EMPTY_FORM = { name: "", phone: "", subject: "", content: "", website: "" };
const COOLDOWN_MS = 30000;

// Contact form state machine: idle -> submitting -> success/error, with cooldown.
const useContactUs = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const cooldownUntilRef = useRef(0);

  // Tick the post-success cooldown down once per second.
  useEffect(() => {
    if (!cooldownLeft) return undefined;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((cooldownUntilRef.current - Date.now()) / 1000));
      setCooldownLeft(left);
    }, 500);
    return () => clearInterval(timer);
  }, [cooldownLeft]);

  const onChangeHandler = useCallback((event) => {
    const { name, value } = event.target;
    const nextValue = name === "phone" ? onlyDigits(value, 11) : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    setStatus((prev) => (prev === "error" || prev === "success" ? "idle" : prev));
  }, []);

  const submitHandler = useCallback(
    async (event) => {
      event?.preventDefault();
      if (status === "submitting") return;

      // Honeypot: real users never see/fill this field; bots do.
      if (form.website) {
        toast.error("ارسال پیام ممکن نیست؛ لطفاً دوباره تلاش کنید");
        return;
      }
      if (Date.now() < cooldownUntilRef.current) {
        toast.error("پیام قبلی ارسال شده است؛ کمی صبر کنید و دوباره تلاش کنید");
        return;
      }

      const result = validateFields(ContactUsSchema, form);
      if (!result.success) {
        setErrors(result.errors);
        setStatus("error");
        toast.error(result.firstMessage || "لطفاً خطاهای فرم را برطرف کنید");
        const firstField = Object.keys(result.errors)[0];
        document.querySelector(`[name="${firstField}"]`)?.focus();
        return;
      }

      setErrors({});
      setStatus("submitting");
      const promise = sendContactUsMessage(result.data);
      toast.promise(promise, {
        loading: "در حال ارسال پیام…",
        success: "پیام شما با موفقیت ارسال شد؛ به‌زودی پاسخ می‌دهیم",
        error: (error) =>
          error?.status === 429
            ? "تعداد پیام‌ها زیاد شده است؛ کمی بعد دوباره تلاش کنید"
            : error?.message || "ارسال پیام با شکست مواجه شد",
      });
      try {
        await promise;
        setForm(EMPTY_FORM);
        setStatus("success");
        cooldownUntilRef.current = Date.now() + COOLDOWN_MS;
        setCooldownLeft(COOLDOWN_MS / 1000);
      } catch {
        setStatus("error");
      }
    },
    [form, status],
  );

  return {
    form,
    errors,
    status,
    isSubmitting: status === "submitting",
    cooldownLeft,
    onChangeHandler,
    onchangeHandler: onChangeHandler,
    submitHandler,
  };
};

export default useContactUs;
