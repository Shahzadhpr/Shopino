import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEMO_ACCOUNTS,
  DEMO_OTP_CODE,
  demoAccountForPhone,
  extractUser,
  getMe,
  logout,
  sendOtp,
  verifyOtp,
} from "./auth.service";

describe("extractUser", () => {
  it("unwraps an API-style envelope down to the user", () => {
    const user = extractUser({ status: 200, success: true, data: { user: { role: "admin" } } });
    expect(user.role).toBe("admin");
  });

  it("accepts flatter payload shapes", () => {
    expect(extractUser({ user: { role: "user" } }).role).toBe("user");
    expect(extractUser({ data: { role: "seller" } }).role).toBe("seller");
    expect(extractUser(null)).toBeNull();
  });
});

// Demo auth: local sample-code flow, no SMS, no backend, role always "user".
describe("demo auth service", () => {
  let store;

  beforeEach(() => {
    store = new Map();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key) => store.get(key) ?? null,
        setItem: (key, value) => store.set(key, value),
        removeItem: (key) => store.delete(key),
      },
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  it("sends the sample code only for a valid mobile", async () => {
    await expect(sendOtp("09123456789")).resolves.toMatchObject({ demo: true, code: DEMO_OTP_CODE });
    await expect(sendOtp("123")).rejects.toThrow();
  });

  it("rejects a wrong code and accepts the sample code", async () => {
    await expect(verifyOtp("09123456789", "9999")).rejects.toThrow();
    const user = await verifyOtp("09123456789", DEMO_OTP_CODE, { name: "سارا محمدی" });
    expect(user).toMatchObject({ name: "سارا محمدی", phone: "09123456789", role: "user", isDemo: true });
    await expect(getMe()).resolves.toMatchObject({ name: "سارا محمدی", role: "user" });
    await logout();
    await expect(getMe()).resolves.toBeNull();
  });

  it("maps the ready-made demo accounts to their panels", async () => {
    expect(DEMO_ACCOUNTS.map((a) => [a.role, a.phone, a.route])).toEqual([
      ["admin", "09120000001", "/admin"],
      ["seller", "09120000002", "/seller"],
      ["buyer", "09120000003", "/account"],
    ]);
    for (const account of DEMO_ACCOUNTS) {
      const user = await verifyOtp(account.phone, DEMO_OTP_CODE);
      expect(user).toMatchObject({ role: account.role, route: account.route, name: account.name });
      await expect(getMe()).resolves.toMatchObject({ role: account.role, route: account.route });
      await logout();
    }
    expect(demoAccountForPhone("09123456789")).toBeNull();
  });

  it("never trusts a tampered stored role or phone", async () => {
    store.set(
      "shopino-demo-user",
      JSON.stringify({ name: "مهاجم", phone: "09123456789", role: "admin" }),
    );
    await expect(getMe()).resolves.toMatchObject({ role: "user" });
    store.set("shopino-demo-user", JSON.stringify({ name: "x", phone: "not-a-phone" }));
    await expect(getMe()).resolves.toBeNull();
    store.set("shopino-demo-user", "{broken json");
    await expect(getMe()).resolves.toBeNull();
  });
});
