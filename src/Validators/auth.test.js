import { describe, expect, it } from "vitest";
import { registerSchema, sendOtpSchema, verifyOtpSchema } from "./auth";

// Auth validators accept only Iranian mobiles and 4-digit codes.
describe("auth validators", () => {
  it("accepts a valid mobile number", () => {
    expect(sendOtpSchema.safeParse({ phone: "09123456789" }).success).toBe(true);
  });

  it("rejects short, landline, and non-numeric numbers", () => {
    for (const phone of ["0912345678", "02112345678", "09abcdefghi", ""]) {
      expect(sendOtpSchema.safeParse({ phone }).success).toBe(false);
    }
  });

  it("accepts a plain-text register name and rejects markup", () => {
    const base = { phone: "09123456789" };
    expect(registerSchema.safeParse({ ...base, name: "سارا محمدی" }).success).toBe(true);
    expect(registerSchema.safeParse({ ...base, name: "Sara Mohammadi" }).success).toBe(true);
    for (const name of ["<script>alert(1)</script>", "سارا123", "س", ""]) {
      expect(registerSchema.safeParse({ ...base, name }).success).toBe(false);
    }
  });

  it("accepts a 4-digit OTP and rejects other lengths", () => {
    const base = { phone: "09123456789" };
    expect(verifyOtpSchema.safeParse({ ...base, otp: "1234" }).success).toBe(true);
    expect(verifyOtpSchema.safeParse({ ...base, otp: "123" }).success).toBe(false);
    expect(verifyOtpSchema.safeParse({ ...base, otp: "12345" }).success).toBe(false);
  });
});
