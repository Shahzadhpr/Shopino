// Format a Toman amount with Persian digits and thousands separators.
export const formatPrice = (value) => {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  return amount.toLocaleString("fa-IR");
};

// Format any number with Persian digits.
export const toFa = (value) => Number(value || 0).toLocaleString("fa-IR");

// Apply a percentage discount, rounded to whole Toman.
export const discountedPrice = (price, discount) => {
  const amount = Number(price) || 0;
  const percent = Math.min(100, Math.max(0, Number(discount) || 0));
  return Math.round(amount * (1 - percent / 100));
};
