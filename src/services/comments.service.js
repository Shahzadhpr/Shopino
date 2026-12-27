import { SAMPLE_COMMENTS, SAMPLE_CURRENT_USER } from "@/data/sampleCommunity";

// Comments service: sample reviews plus locally added ones (demo, no backend).
// The async signature mirrors a real API so the UI stays unchanged later.

export const LOCAL_COMMENTS_KEY = "shopino-sample-comments-v1";
const MAX_LOCAL_COMMENTS = 50;

// Small simulated latency so loading skeletons behave like a real fetch.
const delay = () =>
  new Promise((resolve) => setTimeout(resolve, import.meta.env.MODE === "test" ? 0 : 120));

// Clamp a rating into the 0..5 star range the UI renders.
export const clampRating = (value) => {
  const rating = Number(value);
  if (!Number.isFinite(rating)) return 0;
  return Math.min(5, Math.max(0, rating));
};

// Plain text only: strip markup, control chars and contact details.
export const sanitizeCommentText = (value, maxLength = 1000) =>
  String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/[<>]/g, "")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "•••")
    .replace(/(?:\+?98|0)?9\d{9}/g, "•••")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);

// Normalize one comment; author contact details are never exposed in the UI.
export const normalizeComment = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const author = raw.user ?? raw.author ?? raw.userId;
  const authorName =
    raw.authorName ??
    (typeof author === "object" && author !== null
      ? author.name ?? author.fullName ?? "کاربر شاپینو"
      : "کاربر شاپینو");
  const replies = Array.isArray(raw.replies) ? raw.replies : [];
  return {
    id: raw._id ?? raw.id ?? null,
    productId: raw.productId ?? null,
    title: sanitizeCommentText(raw.title ?? "", 80),
    content: sanitizeCommentText(raw.content ?? ""),
    rating: clampRating(raw.rating),
    authorName: sanitizeCommentText(authorName, 60) || "کاربر شاپینو",
    verifiedPurchase: Boolean(raw.verifiedPurchase),
    helpfulCount: Math.max(0, Number(raw.helpfulCount) || 0),
    isLocal: Boolean(raw.isLocal),
    createdAt: raw.createdAt ?? null,
    replies: replies.map(normalizeComment).filter(Boolean),
  };
};

// Read locally added comments; corrupt storage degrades to an empty list.
const readLocalComments = (storage = globalThis.localStorage) => {
  try {
    const parsed = JSON.parse(storage?.getItem(LOCAL_COMMENTS_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeComment).filter((comment) => comment?.productId && comment.content);
  } catch {
    return [];
  }
};

// Persist locally added comments, newest first and capped in size.
const writeLocalComments = (comments, storage = globalThis.localStorage) => {
  try {
    storage?.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(comments.slice(0, MAX_LOCAL_COMMENTS)));
  } catch {
    // Private mode: the comment still shows for this session via state.
  }
};

// All comments for one product: local additions first, then sample reviews.
const commentsFor = (productId, sort = "newest") => {
  const local = readLocalComments().filter((comment) => comment.productId === productId);
  const sample = SAMPLE_COMMENTS.filter((comment) => comment.productId === productId)
    .map(normalizeComment)
    .filter(Boolean);
  const all = [...local, ...sample];
  if (sort === "rating") return all.sort((a, b) => b.rating - a.rating);
  if (sort === "helpful") return all.sort((a, b) => b.helpfulCount - a.helpfulCount);
  return all.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
};

// Rating summary (average, total, per-star counts) for the comments header.
export const summarizeComments = (comments = []) => {
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: comments.filter((comment) => Math.round(comment.rating) === star).length,
  }));
  const total = comments.length;
  const average = total
    ? Math.round((comments.reduce((sum, comment) => sum + comment.rating, 0) / total) * 10) / 10
    : 0;
  return { average, total, distribution };
};

// Fetch one cursor page of product comments (cursor is a plain offset).
export const getComments = async (productId, { limit = 10, cursor = null, sort = "newest" } = {}) => {
  await delay();
  const all = commentsFor(productId, sort);
  const offset = Math.max(0, Math.floor(Number(cursor)) || 0);
  const pageSize = Math.min(20, Math.max(1, Math.floor(Number(limit)) || 10));
  const page = all.slice(offset, offset + pageSize);
  const nextOffset = offset + page.length;
  return {
    comments: page,
    summary: summarizeComments(all),
    nextCursor: nextOffset < all.length ? String(nextOffset) : null,
    hasNextPage: nextOffset < all.length,
  };
};

// Add a comment locally after plain-text validation; returns the saved copy.
export const createComment = async ({ productId, content, rating, title = "", authorName }) => {
  await delay();
  const text = sanitizeCommentText(content);
  if (!productId) throw new Error("محصول مشخص نیست");
  if (text.length < 3) throw new Error("متن نظر را کامل‌تر بنویسید");
  const stars = Math.round(clampRating(rating));
  if (stars < 1) throw new Error("امتیاز را انتخاب کنید");
  const comment = normalizeComment({
    id: `local-${Date.now()}`,
    productId,
    title,
    content: text,
    rating: stars,
    authorName: sanitizeCommentText(authorName || SAMPLE_CURRENT_USER.name, 60),
    verifiedPurchase: false,
    isLocal: true,
    createdAt: new Date().toISOString(),
  });
  writeLocalComments([comment, ...readLocalComments()]);
  return comment;
};
