import { z } from "zod";
import { SAMPLE_CITIES, SAMPLE_DELIVERY_METHODS, SAMPLE_PAYMENT_METHODS } from "@/data/sampleCommunity";
import { normalizeDigits } from "@/lib/digits";

// Plain text only: reject angle brackets so fields can never carry markup.
const plainText = (label, min, max) =>
  z
    .string()
    .trim()
    .min(min, { message: `${label} باید حداقل ${min} کاراکتر باشد` })
    .max(max, { message: `${label} نباید بیشتر از ${max} کاراکتر باشد` })
    .refine((value) => !/[<>]/.test(value), {
      message: `${label} نباید شامل کاراکترهای < یا > باشد`,
    });

// Checkout schema for the local sample order (customer, address, delivery).
const CheckoutSchema = z.object({
  fullName: plainText("نام و نام‌خانوادگی", 3, 60),
  phone: z
    .string()
    .transform((value) => normalizeDigits(value).replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^09\d{9}$/, { message: "شماره موبایل معتبر نمی‌باشد" })),
  cityId: z
    .string()
    .refine((value) => SAMPLE_CITIES.some((city) => city.id === value), {
      message: "شهر را انتخاب کنید",
    }),
  address: plainText("آدرس دقیق", 10, 300),
  postalCode: z
    .string()
    .transform((value) => normalizeDigits(value).replace(/\D/g, ""))
    .pipe(z.string().regex(/^\d{10}$/, { message: "کد پستی باید ۱۰ رقم باشد" })),
  deliveryMethod: z
    .string()
    .refine((value) => SAMPLE_DELIVERY_METHODS.some((method) => method.id === value), {
      message: "روش ارسال را انتخاب کنید",
    }),
  paymentMethod: z
    .string()
    .refine((value) => SAMPLE_PAYMENT_METHODS.some((method) => method.id === value), {
      message: "روش پرداخت را انتخاب کنید",
    }),
  coordinates: z
    .object({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    })
    .nullable()
    .optional()
    .default(null),
  note: z
    .string()
    .trim()
    .max(200, { message: "توضیح سفارش نباید بیشتر از ۲۰۰ کاراکتر باشد" })
    .refine((value) => !/[<>]/.test(value), {
      message: "توضیح سفارش نباید شامل کاراکترهای < یا > باشد",
    })
    .optional()
    .default(""),
});

export default CheckoutSchema;
