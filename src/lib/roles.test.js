import { describe, expect, it } from "vitest";
import { getUserRole, isAdminUser } from "./roles";

describe("getUserRole", () => {
  it("normalizes role casing and whitespace", () => {
    expect(getUserRole({ role: " ADMIN " })).toBe("admin");
    expect(getUserRole({ role: "Seller" })).toBe("seller");
  });

  it("accepts type, roles array, and isAdmin shapes", () => {
    expect(getUserRole({ type: "admin" })).toBe("admin");
    expect(getUserRole({ roles: ["user", "admin"] })).toBe("admin");
    expect(getUserRole({ isAdmin: true })).toBe("admin");
  });

  it("defaults plain users and rejects guests", () => {
    expect(getUserRole({ name: "x" })).toBe("user");
    expect(getUserRole({ isAdmin: false })).toBe("user");
    expect(getUserRole(null)).toBeNull();
    expect(isAdminUser({ role: "user" })).toBe(false);
    expect(isAdminUser(null)).toBe(false);
  });
});
