import { describe, expect, it } from "vitest";
import { categoryOptions, findCategoryPath, flattenCategories } from "./categoryTree";

const tree = [
  {
    id: "c1",
    title: "موبایل",
    subCategories: [
      { id: "c2", title: "گوشی", subCategories: [{ id: "c3", title: "آیفون", subCategories: [] }] },
    ],
  },
  { id: "c5", title: "لپ‌تاپ", subCategories: [] },
];

describe("categoryTree", () => {
  it("finds the cascade path to a leaf", () => {
    expect(findCategoryPath(tree, "c3")).toEqual(["c1", "c2", "c3"]);
    expect(findCategoryPath(tree, "c5")).toEqual(["c5"]);
    expect(findCategoryPath(tree, "missing")).toEqual([]);
  });

  it("returns children for a cascade level", () => {
    expect(categoryOptions(tree).map((n) => n.id)).toEqual(["c1", "c5"]);
    expect(categoryOptions(tree, "c1").map((n) => n.id)).toEqual(["c2"]);
    expect(categoryOptions(tree, "c3")).toEqual([]);
  });

  it("flattens with title paths and depth", () => {
    const flat = flattenCategories(tree);
    expect(flat.find((n) => n.id === "c3").path).toEqual(["موبایل", "گوشی", "آیفون"]);
    expect(flat.find((n) => n.id === "c3").depth).toBe(2);
  });
});
