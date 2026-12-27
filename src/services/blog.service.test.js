import { describe, expect, it } from "vitest";
import { filterArticles, getBlogPost, getBlogPosts, getRelatedPosts } from "./blog.service";

// Local blog source: filtering, lookup, and related ordering.
describe("blog service", () => {
  it("lists all articles and filters by category", async () => {
    const all = await getBlogPosts();
    expect(all.length).toBeGreaterThanOrEqual(6);
    const tech = await getBlogPosts({ category: "فناوری" });
    expect(tech.length).toBeGreaterThan(0);
    expect(tech.every((a) => a.category === "فناوری")).toBe(true);
  });

  it("searches title and tags, empty when nothing matches", async () => {
    expect((await getBlogPosts({ search: "باتری" })).length).toBe(1);
    expect(await getBlogPosts({ search: "چنین چیزی نیست xyz" })).toEqual([]);
    expect(filterArticles([], { search: "x" })).toEqual([]);
  });

  it("finds a post by id and returns null for unknown ids", async () => {
    const post = await getBlogPost("safe-online-payment");
    expect(post.title).toContain("پرداخت");
    expect(await getBlogPost("nope")).toBeNull();
  });

  it("related posts exclude the current article", async () => {
    const related = await getRelatedPosts("safe-online-payment", 3);
    expect(related).toHaveLength(3);
    expect(related.some((a) => a.id === "safe-online-payment")).toBe(false);
  });
});
