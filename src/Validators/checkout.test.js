import { describe, expect, it } from "vitest";
import { validateFields } from "./index";
import CheckoutSchema from "./checkout";

const valid = {
  fullName: "سارا محمدی",
  phone: "۰۹۱۲۳۴۵۶۷۸۹",
  cityId: "tehran",
  address: "خیابان ولیعصر، کوچه بهار، پلاک ۱۲، واحد ۳",
  postalCode: "۱۲۳۴۵۶۷۸۹۰",
  deliveryMethod: "standard",
  paymentMethod: "online",
  note: "",
  coordinates: { lat: 35.72, lng: 51.41 },
};

// Checkout validation: Persian digits normalize, junk is rejected per field.
describe("CheckoutSchema", () => {
  it("accepts a valid form and normalizes Persian digits", () => {
    const result = validateFields(CheckoutSchema, valid);
    expect(result.success).toBe(true);
    expect(result.data.phone).toBe("09123456789");
    expect(result.data.postalCode).toBe("1234567890");
  });

  it("reports field errors for bad phone, city and postal code", () => {
    const result = validateFields(CheckoutSchema, {
      ...valid,
      phone: "123",
      cityId: "nowhere",
      postalCode: "12",
      address: "کوتاه",
    });
    expect(result.success).toBe(false);
    expect(result.errors.phone).toBeTruthy();
    expect(result.errors.cityId).toBeTruthy();
    expect(result.errors.postalCode).toBeTruthy();
    expect(result.errors.address).toBeTruthy();
  });

  it("rejects markup in plain-text fields and out-of-range coordinates", () => {
    const markup = validateFields(CheckoutSchema, { ...valid, fullName: "<script>x</script>" });
    expect(markup.success).toBe(false);
    const coords = validateFields(CheckoutSchema, { ...valid, coordinates: { lat: 999, lng: 0 } });
    expect(coords.success).toBe(false);
  });
});
