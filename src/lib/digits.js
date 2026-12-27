// Convert Persian/Arabic digits to English so validators and API see ASCII.
export const normalizeDigits = (value = "") =>
  String(value)
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

// Keep only digits (after normalization), capped at maxLength.
export const onlyDigits = (value = "", maxLength = Infinity) =>
  normalizeDigits(value).replace(/\D/g, "").slice(0, maxLength);
