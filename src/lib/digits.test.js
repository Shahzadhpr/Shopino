import { describe, expect, it } from "vitest";
import { normalizeDigits, onlyDigits } from "./digits";

// Persian/Arabic keypad digits must become ASCII before validation.
describe("digits", () => {
  it("normalizes Persian and Arabic digits", () => {
    expect(normalizeDigits("۰۹۱۲۳۴۵۶۷۸۹")).toBe("09123456789");
    expect(normalizeDigits("٠١٢٣")).toBe("0123");
    expect(normalizeDigits("09۱2")).toBe("0912");
  });

  it("strips non-digits and caps length", () => {
    expect(onlyDigits("۰۹۱۲ ۳۴۵-۶۷۸۹", 11)).toBe("09123456789");
    expect(onlyDigits("۱۲۳۴۵", 4)).toBe("1234");
    expect(onlyDigits("abc")).toBe("");
  });
});
