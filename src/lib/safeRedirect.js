// Allow only same-site absolute paths; anything else falls back (open-redirect proof).
export const safeRedirectPath = (target, fallback = "/") => {
  if (typeof target !== "string") return fallback;
  const value = target.trim();
  if (!value.startsWith("/")) return fallback;
  // Reject protocol-relative (//host), backslash tricks, and control chars.
  if (value.startsWith("//") || value.includes("\\")) return fallback;
  if (/[\u0000-\u001f\u007f\s]/.test(value)) return fallback;
  try {
    // Reject encoded separators that decode into // or /\ after navigation.
    const decoded = decodeURIComponent(value);
    if (decoded.startsWith("//") || decoded.includes("\\")) return fallback;
    if (/[\u0000-\u001f\u007f\s]/.test(decoded)) return fallback;
    const url = new URL(value, "https://shopino.local");
    if (url.origin !== "https://shopino.local") return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
};
