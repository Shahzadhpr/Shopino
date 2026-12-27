import { describe, expect, it } from "vitest";
import ContactUsSchema from "./ContactUS";
import { validateFields } from "./index";

const valid = {
  name: "سارا محمدی",
  phone: "09123456789",
  subject: "پیگیری سفارش",
  content: "سلام، سفارش من هنوز به دستم نرسیده است.",
};

// Contact schema mirrors the API contract and rejects markup.
describe("ContactUsSchema", () => {
  it("accepts a valid message and normalizes Persian digits", () => {
    const result = ContactUsSchema.safeParse({ ...valid, phone: "۰۹۱۲۳۴۵۶۷۸۹" });
    expect(result.success).toBe(true);
    expect(result.data.phone).toBe("09123456789");
  });

  it("rejects bad phone, short content, and HTML in fields", () => {
    expect(ContactUsSchema.safeParse({ ...valid, phone: "02112345678" }).success).toBe(false);
    expect(ContactUsSchema.safeParse({ ...valid, content: "سلام" }).success).toBe(false);
    expect(ContactUsSchema.safeParse({ ...valid, content: "<script>alert(1)</script> متن" }).success).toBe(false);
    expect(ContactUsSchema.safeParse({ ...valid, name: "س" }).success).toBe(false);
  });

  it("validateFields maps one Persian message per field", () => {
    const result = validateFields(ContactUsSchema, { name: "", phone: "1", subject: "", content: "" });
    expect(result.success).toBe(false);
    expect(Object.keys(result.errors).sort()).toEqual(["content", "name", "phone", "subject"]);
  });
});
