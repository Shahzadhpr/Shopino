import { z } from "zod";

// Plain text only: markup never belongs in names/descriptions we render.
const hasNoHtml = (value) => !/<[^>]*>/.test(value);

const plainText = (min, max, label) =>
  z
    .string()
    .trim()
    .min(min, `${label} حداقل ${min} حرف باشد`)
    .max(max, `${label} حداکثر ${max} حرف باشد`)
    .refine(hasNoHtml, { message: `${label} نباید شامل کد HTML باشد` });

// Product create/edit form schema (mirrors POST/PATCH /v1/products).
export const productFormSchema = z.object({
  name: plainText(3, 120, "نام محصول"),
  slug: z
    .string()
    .trim()
    .min(2, "اسلاگ حداقل ۲ حرف باشد")
    .max(120, "اسلاگ حداکثر ۱۲۰ حرف باشد")
    .regex(/^[a-z0-9\u0600-\u06FF]+(?:-[a-z0-9\u0600-\u06FF]+)*$/, "اسلاگ فقط حرف، عدد و خط تیره باشد"),
  description: plainText(0, 5000, "توضیحات").optional().default(""),
  subCategory: z.string().min(1, "دسته‌بندی نهایی را انتخاب کنید"),
  sellerId: z.string().min(1, "فروشنده را انتخاب کنید"),
  price: z.coerce.number().int("قیمت باید عدد صحیح باشد").positive("قیمت باید بزرگ‌تر از صفر باشد"),
  stock: z.coerce.number().int("موجودی باید عدد صحیح باشد").min(0, "موجودی نمی‌تواند منفی باشد"),
  discount: z.coerce.number().min(0, "تخفیف نمی‌تواند منفی باشد").max(90, "تخفیف حداکثر ۹۰ درصد است"),
});

// Category create/edit form schema (mirrors POST/PUT /v1/category[/sub]).
export const categoryFormSchema = z.object({
  title: plainText(2, 80, "عنوان دسته"),
  slug: z
    .string()
    .trim()
    .min(2, "اسلاگ حداقل ۲ حرف باشد")
    .max(80, "اسلاگ حداکثر ۸۰ حرف باشد")
    .regex(/^[a-z0-9\u0600-\u06FF]+(?:-[a-z0-9\u0600-\u06FF]+)*$/, "اسلاگ فقط حرف، عدد و خط تیره باشد"),
  description: plainText(0, 1000, "توضیحات").optional().default(""),
});
