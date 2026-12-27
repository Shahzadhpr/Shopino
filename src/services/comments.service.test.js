import { describe, expect, it } from "vitest";
import { clampRating, normalizeComment } from "./comments.service";

// Comment normalizer must be defensive and never leak contact details.
describe("normalizeComment", () => {
  it("maps author, content and clamped rating", () => {
    const comment = normalizeComment({
      _id: "c1",
      content: "عالی بود",
      rating: 7,
      user: { name: "سارا", email: "sara@example.com", phone: "09120000000" },
      createdAt: "2026-12-27T00:00:00.000Z",
      replies: [{ _id: "r1", content: "ممنون", rating: 5, user: { name: "فروشگاه" } }],
    });
    expect(comment.authorName).toBe("سارا");
    expect(comment.rating).toBe(5);
    expect(comment.replies).toHaveLength(1);
    expect(JSON.stringify(comment)).not.toContain("sara@example.com");
    expect(JSON.stringify(comment)).not.toContain("09120000000");
  });

  it("defaults safely for sparse payloads", () => {
    expect(normalizeComment(null)).toBeNull();
    const empty = normalizeComment({});
    expect(empty.authorName).toBe("کاربر شاپینو");
    expect(empty.content).toBe("");
    expect(clampRating("bad")).toBe(0);
    expect(clampRating(-2)).toBe(0);
  });
});

// Sample comments power the demo product page with no backend at all.
import { createComment, getComments, sanitizeCommentText, summarizeComments } from "./comments.service";

describe("sample comments service", () => {
  it("returns sample reviews with a rating summary for a product", async () => {
    const page = await getComments("p-sonica-pro", { limit: 2 });
    expect(page.comments).toHaveLength(2);
    expect(page.hasNextPage).toBe(true);
    expect(page.summary.total).toBeGreaterThanOrEqual(4);
    expect(page.summary.average).toBeGreaterThan(0);
    const next = await getComments("p-sonica-pro", { limit: 2, cursor: page.nextCursor });
    expect(next.comments[0].id).not.toBe(page.comments[0].id);
  });

  it("sanitizes markup and contact details out of comment text", () => {
    const clean = sanitizeCommentText("<b>عالی</b> 09123456789 test@example.com");
    expect(clean).not.toContain("<");
    expect(clean).not.toContain("09123456789");
    expect(clean).not.toContain("test@example.com");
  });

  it("rejects empty comments and invalid ratings", async () => {
    await expect(createComment({ productId: "p-sonica-pro", content: " ", rating: 5 })).rejects.toThrow();
    await expect(createComment({ productId: "p-sonica-pro", content: "متن خوب", rating: 0 })).rejects.toThrow();
  });

  it("summarizes star distribution", () => {
    const summary = summarizeComments([{ rating: 5 }, { rating: 4 }, { rating: 5 }]);
    expect(summary.total).toBe(3);
    expect(summary.distribution[0]).toEqual({ star: 5, count: 2 });
  });
});
