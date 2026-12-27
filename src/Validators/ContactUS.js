import { z } from "zod";
import { normalizeDigits } from "@/lib/digits";

// Plain text only: reject angle brackets so messages can never carry markup.
const plainText = (label, min, max) =>
  z
    .string()
    .trim()
    .min(min, { message: `${label} باید حداقل ${min} کاراکتر باشد` })
    .max(max, { message: `${label} نباید بیشتر از ${max} کاراکتر باشد` })
    .refine((value) => !/[<>]/.test(value), {
      message: `${label} نباید شامل کاراکترهای < یا > باشد`,
    });

// Contact form schema matching POST /v1/contact-us/ (name, phone, subject, content).
const ContactUsSchema = z.object({
  name: plainText("نام و نام‌خانوادگی", 3, 60),
  phone: z
    .string()
    .transform((value) => normalizeDigits(value).replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^09\d{9}$/, { message: "شماره موبایل معتبر نمی‌باشد" })),
  subject: plainText("موضوع پیام", 3, 80),
  content: plainText("متن پیام", 10, 1000),
});

export default ContactUsSchema;
