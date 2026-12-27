import http from "./http";

// Unwrap the API envelope ({ data: ... }) tolerantly.
const unwrap = (data) => data?.data ?? data ?? {};

// Clamp a rating into the 0..5 star range the UI renders.
export const clampRating = (value) => {
  const rating = Number(value);
  if (!Number.isFinite(rating)) return 0;
  return Math.min(5, Math.max(0, rating));
};

// Normalize one comment; author contact details are never exposed in the UI.
export const normalizeComment = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const author = raw.user ?? raw.author ?? raw.userId;
  const authorName =
    typeof author === "object" && author !== null
      ? author.name ?? author.fullName ?? "کاربر شاپینو"
      : "کاربر شاپینو";
  const replies = Array.isArray(raw.replies) ? raw.replies : [];
  return {
    id: raw._id ?? raw.id ?? null,
    content: typeof raw.content === "string" ? raw.content : "",
    rating: clampRating(raw.rating),
    authorName: String(authorName),
    createdAt: raw.createdAt ?? null,
    replies: replies.map(normalizeComment).filter(Boolean),
  };
};

// Fetch one cursor page of product comments (limit + opaque cursor).
export const getComments = async (productId, { limit = 10, cursor = null } = {}) => {
  const params = { productId, limit };
  if (cursor) params.cursor = cursor;
  const { data } = await http.get("/v1/comments/", { params });
  const payload = unwrap(data);
  const list = payload.comments ?? payload.items ?? [];
  const pagination = payload.pagination ?? {};
  return {
    comments: Array.isArray(list) ? list.map(normalizeComment).filter(Boolean) : [],
    nextCursor: pagination.nextCursor ?? null,
    hasNextPage: Boolean(pagination.hasNextPage ?? pagination.nextCursor),
  };
};

// Submit a comment; the API requires a logged-in session cookie.
export const createComment = async ({ productId, content, rating }) => {
  const { data } = await http.post("/v1/comments/", {
    productId,
    content: String(content).trim(),
    rating: clampRating(rating),
  });
  const payload = unwrap(data);
  return normalizeComment(payload.comment ?? payload);
};
