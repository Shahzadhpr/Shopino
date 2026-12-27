// Pure helpers for the admin product form: slug, key/value pairs, images, FormData.

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_IMAGES = 8;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Build a URL slug from a product/category name (Persian letters kept).
export const slugify = (value = "") =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9\u0600-\u06FF-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

// Convert editor rows [{key, value}] into a plain object, skipping blanks.
export const pairsToObject = (pairs = []) => {
  const result = {};
  for (const pair of pairs) {
    const key = String(pair?.key || "").trim();
    const value = String(pair?.value || "").trim();
    if (key && value) result[key] = value;
  }
  return result;
};

// Convert a stored object back into editor rows.
export const objectToPairs = (object = {}) =>
  Object.entries(object || {}).map(([key, value]) => ({ key, value: String(value ?? "") }));

// Validate picked image files; returns { valid, errors } with Persian messages.
export const validateImageFiles = (files = [], existingCount = 0) => {
  const errors = [];
  const valid = [];
  for (const file of files) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      errors.push(`«${file.name}» فرمت مجاز نیست؛ فقط JPG، PNG یا WebP`);
    } else if (file.size > MAX_IMAGE_BYTES) {
      errors.push(`«${file.name}» بزرگ‌تر از ۵ مگابایت است`);
    } else if (existingCount + valid.length >= MAX_IMAGES) {
      errors.push(`حداکثر ${MAX_IMAGES} تصویر می‌توانید انتخاب کنید`);
      break;
    } else {
      valid.push(file);
    }
  }
  return { valid, errors };
};

// Build the multipart payload documented for POST/PATCH /v1/products.
export const buildProductFormData = (values, { isEdit = false } = {}) => {
  const formData = new FormData();
  formData.append("name", values.name.trim());
  formData.append("slug", values.slug.trim());
  formData.append("description", (values.description || "").trim());
  formData.append("subCategory", values.subCategory);
  formData.append("sellers", JSON.stringify(values.sellers));
  formData.append("filterValues", JSON.stringify(values.filterValues || {}));
  formData.append("customFields", JSON.stringify(pairsToObject(values.customPairs)));
  // Discount exists only on the update schema in the API spec.
  if (isEdit) formData.append("discount", String(Number(values.discount) || 0));
  // Only newly picked files are sent; omitting images keeps existing ones.
  for (const image of values.images || []) {
    if (image.file) formData.append("images", image.file);
  }
  return formData;
};
