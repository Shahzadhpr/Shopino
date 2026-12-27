import { describe, expect, it } from "vitest";
import { buildCategoryFormData, buildSubCategoryPayload, filterCategoryTree } from "./categoryForm";

const values = {
  title: "موبایل",
  slug: "mobile",
  description: "توضیح",
  parentId: "c1",
  filterRows: [
    { name: "حافظه", slug: "storage", description: "", type: "selectbox", optionsText: "128GB، 256GB", required: true },
  ],
};

describe("category payloads", () => {
  it("builds multipart root payload with JSON filters", () => {
    const formData = buildCategoryFormData(values);
    expect(formData.get("title")).toBe("موبایل");
    expect(JSON.parse(formData.get("filters"))[0].options).toEqual(["128GB", "256GB"]);
    expect(formData.get("icon")).toBeNull();
  });

  it("builds JSON sub payload with parent", () => {
    const payload = buildSubCategoryPayload(values);
    expect(payload.parent).toBe("c1");
    expect(payload.filters[0].required).toBe(true);
  });

  it("filters the tree keeping ancestors of matches", () => {
    const tree = [
      { id: "c1", title: "موبایل", slug: "mobile", subCategories: [{ id: "c2", title: "آیفون", slug: "iphone", subCategories: [] }] },
      { id: "c5", title: "لپ‌تاپ", slug: "laptop", subCategories: [] },
    ];
    const result = filterCategoryTree(tree, "آیفون");
    expect(result).toHaveLength(1);
    expect(result[0].subCategories[0].id).toBe("c2");
    expect(filterCategoryTree(tree, "")).toBe(tree);
  });
});
