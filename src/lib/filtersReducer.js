// Reducer for category filter definitions edited in the admin form.
export const EMPTY_FILTER = {
  name: "",
  slug: "",
  description: "",
  type: "selectbox",
  optionsText: "",
  required: false,
};

// Convert stored API filters into editor rows (options become comma text).
export const filtersToRows = (filters = []) =>
  (Array.isArray(filters) ? filters : []).map((filter) => ({
    name: filter?.name || "",
    slug: filter?.slug || "",
    description: filter?.description || "",
    type: filter?.type === "radio" ? "radio" : "selectbox",
    optionsText: Array.isArray(filter?.options) ? filter.options.join("، ") : "",
    required: Boolean(filter?.required),
  }));

// Convert editor rows back into the API filter shape, dropping blank rows.
export const rowsToFilters = (rows = []) =>
  rows
    .filter((row) => row.name.trim() && row.slug.trim())
    .map((row) => ({
      name: row.name.trim(),
      slug: row.slug.trim(),
      description: row.description.trim(),
      type: row.type === "radio" ? "radio" : "selectbox",
      options: row.optionsText
        .split(/[،,]/)
        .map((option) => option.trim())
        .filter(Boolean),
      required: Boolean(row.required),
    }));

// Validate editor rows; returns a Persian message or null.
export const validateFilterRows = (rows = []) => {
  const slugs = new Set();
  for (const row of rows) {
    const started = row.name.trim() || row.slug.trim() || row.optionsText.trim();
    if (!started) continue;
    if (!row.name.trim() || !row.slug.trim()) return "برای هر فیلتر، نام و اسلاگ را کامل کنید";
    if (slugs.has(row.slug.trim())) return `اسلاگ فیلتر «${row.slug.trim()}» تکراری است`;
    slugs.add(row.slug.trim());
    const options = row.optionsText.split(/[،,]/).map((o) => o.trim()).filter(Boolean);
    if (options.length < 2) return `فیلتر «${row.name.trim()}» حداقل دو گزینه می‌خواهد`;
  }
  return null;
};

// Filter rows state transitions: reset/add/remove/update.
export const filtersReducer = (state, action) => {
  switch (action.type) {
    case "reset":
      return action.rows;
    case "add":
      return [...state, { ...EMPTY_FILTER }];
    case "remove":
      return state.filter((_, index) => index !== action.index);
    case "update":
      return state.map((row, index) =>
        index === action.index ? { ...row, [action.field]: action.value } : row,
      );
    default:
      return state;
  }
};
