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
