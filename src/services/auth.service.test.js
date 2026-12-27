import { describe, expect, it } from "vitest";
import { extractUser } from "./auth.service";

describe("extractUser", () => {
  it("unwraps the live API envelope so the role is readable", () => {
    const user = extractUser({ status: 200, success: true, data: { user: { role: "admin" } } });
    expect(user.role).toBe("admin");
  });

  it("accepts flatter payload shapes", () => {
    expect(extractUser({ user: { role: "user" } }).role).toBe("user");
    expect(extractUser({ data: { role: "seller" } }).role).toBe("seller");
    expect(extractUser(null)).toBeNull();
  });
});
