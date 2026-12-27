import { z } from "zod";

// Iranian mobile: 09 followed by nine digits (digits normalized upstream).
const phoneField = z
  .string()
  .trim()
  .regex(/^09\d{9}$/, { message: "شماره موبایل معتبر نمی‌باشد" });

// Plain-text display name: letters, spaces and ZWNJ only, never markup.
const nameField = z
  .string()
  .trim()
  .min(2, { message: "نام و نام خانوادگی را کامل وارد کنید" })
  .max(40, { message: "نام واردشده بیش از حد طولانی است" })
  .regex(/^[\p{L}\s‌]+$/u, { message: "نام فقط می‌تواند شامل حروف باشد" });

// Login step one: phone only.
export const sendOtpSchema = z.object({ phone: phoneField });

// Register step one: display name plus phone.
export const registerSchema = z.object({ name: nameField, phone: phoneField });

// Step two for both flows: phone plus the 4-digit code.
export const verifyOtpSchema = z.object({
  phone: phoneField,
  otp: z.string().trim().regex(/^\d{4}$/, { message: "کد تایید باید ۴ رقمی باشد" }),
});
