import { describe, expect, it } from "vitest";
import { categoryFormSchema, productFormSchema } from "./admin";

const validProduct = {
  name: "گوشی موبایل",
  slug: "mobile-phone",
  description: "توضیح ساده",
  subCategory: "c3",
  sellerId: "s1",
  price: "1000000",
  stock: "5",
  discount: "10",
};

describe("productFormSchema", () => {
  it("accepts and coerces a valid form", () => {
    const result = productFormSchema.safeParse(validProduct);
    expect(result.success).toBe(true);
    expect(result.data.price).toBe(1000000);
  });

  it("rejects HTML, bad slug, and invalid numbers", () => {
    expect(productFormSchema.safeParse({ ...validProduct, name: "<script>x</script>" }).success).toBe(false);
    expect(productFormSchema.safeParse({ ...validProduct, slug: "bad slug!" }).success).toBe(false);
    expect(productFormSchema.safeParse({ ...validProduct, price: 0 }).success).toBe(false);
    expect(productFormSchema.safeParse({ ...validProduct, stock: -1 }).success).toBe(false);
    expect(productFormSchema.safeParse({ ...validProduct, discount: 95 }).success).toBe(false);
    expect(productFormSchema.safeParse({ ...validProduct, subCategory: "" }).success).toBe(false);
  });
});

describe("categoryFormSchema", () => {
  it("validates title and slug", () => {
    expect(categoryFormSchema.safeParse({ title: "موبایل", slug: "mobile", description: "" }).success).toBe(true);
    expect(categoryFormSchema.safeParse({ title: "م", slug: "mobile" }).success).toBe(false);
  });
});
