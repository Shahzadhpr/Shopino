import { describe, expect, it } from "vitest";
import { normalizeContactPayload } from "./contactUs.service";

// Payload builder whitelists API fields and drops the honeypot.
describe("normalizeContactPayload", () => {
  it("trims, normalizes digits, and drops extra fields", () => {
    const payload = normalizeContactPayload({
      name: "  سارا ",
      phone: "۰۹۱۲ ۳۴۵-۶۷۸۹",
      subject: " موضوع ",
      content: " متن پیام ",
      website: "spam",
      role: "admin",
    });
    expect(payload).toEqual({
      name: "سارا",
      phone: "09123456789",
      subject: "موضوع",
      content: "متن پیام",
    });
  });
});
