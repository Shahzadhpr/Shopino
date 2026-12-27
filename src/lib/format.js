// Format a Toman amount with Persian digits and thousands separators.
export const formatPrice = (value) => {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  return amount.toLocaleString("fa-IR");
};

// Format any number with Persian digits.
export const toFa = (value) => Number(value || 0).toLocaleString("fa-IR");
