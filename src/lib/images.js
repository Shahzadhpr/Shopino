// Local fallback shown whenever an API image cannot be loaded.
export const FALLBACK_IMAGE = "/assets/static/shopino-fallback.svg";

// Resolve an API image value (absolute URL or bare file name) to a safe URL.
export const resolveImageUrl = (image) => {
  if (typeof image !== "string" || !image.trim()) return FALLBACK_IMAGE;
  const value = image.trim();
  // Only http(s) absolute URLs are trusted; anything else is treated as a file name.
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("/assets/")) return value;
  const apiBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
  const imageBase = (import.meta.env.VITE_IMAGE_BASE_URL || "").replace(/\/$/, "");
  const fileName = value.replace(/^\/+/, "");
  if (imageBase) return `${imageBase}/${fileName}`;
  return apiBase ? `${apiBase}/uploads/${fileName}` : FALLBACK_IMAGE;
};
