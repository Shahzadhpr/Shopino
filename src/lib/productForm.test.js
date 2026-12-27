import { describe, expect, it } from "vitest";
import {
  buildProductFormData,
  objectToPairs,
  pairsToObject,
  slugify,
  validateImageFiles,
} from "./productForm";

describe("slugify", () => {
  it("builds latin and Persian slugs", () => {
    expect(slugify("iPhone 15 Pro!")).toBe("iphone-15-pro");
    expect(slugify("گوشی موبایل")).toBe("گوشی-موبایل");
    expect(slugify("  --a__b-- ")).toBe("a-b");
  });
});

describe("key/value pairs", () => {
  it("round-trips and skips blank rows", () => {
    const pairs = [
      { key: "رنگ", value: "آبی" },
      { key: "", value: "x" },
      { key: "وزن", value: "" },
    ];
    expect(pairsToObject(pairs)).toEqual({ رنگ: "آبی" });
    expect(objectToPairs({ رنگ: "آبی" })).toEqual([{ key: "رنگ", value: "آبی" }]);
  });
});

describe("validateImageFiles", () => {
  it("rejects bad type, oversize, and overflow", () => {
    const files = [
      { name: "a.gif", type: "image/gif", size: 10 },
      { name: "b.jpg", type: "image/jpeg", size: 6 * 1024 * 1024 },
      { name: "c.png", type: "image/png", size: 100 },
    ];
    const { valid, errors } = validateImageFiles(files);
    expect(valid.map((f) => f.name)).toEqual(["c.png"]);
    expect(errors).toHaveLength(2);
    expect(validateImageFiles(files.slice(2), 8).valid).toEqual([]);
  });
});

describe("buildProductFormData", () => {
  const values = {
    name: "گوشی",
    slug: "phone",
    description: "توضیح",
    subCategory: "c3",
    sellers: [{ id: "s1", price: 100, stock: 2 }],
    filterValues: { storage: "128GB" },
    customPairs: [{ key: "رنگ", value: "آبی" }],
    discount: 10,
    images: [{ file: new File(["x"], "a.jpg", { type: "image/jpeg" }) }, { existingUrl: "/old.jpg" }],
  };

  it("matches the documented multipart fields on create", () => {
    const formData = buildProductFormData(values);
    expect(formData.get("name")).toBe("گوشی");
    expect(JSON.parse(formData.get("sellers"))).toEqual([{ id: "s1", price: 100, stock: 2 }]);
    expect(JSON.parse(formData.get("customFields"))).toEqual({ رنگ: "آبی" });
    expect(formData.get("discount")).toBeNull();
    expect(formData.getAll("images")).toHaveLength(1);
  });

  it("adds discount only on update", () => {
    expect(buildProductFormData(values, { isEdit: true }).get("discount")).toBe("10");
  });
});
