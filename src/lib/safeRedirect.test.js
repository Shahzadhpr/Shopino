import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "./safeRedirect";

// Open-redirect proof: only internal paths survive.
describe("safeRedirectPath", () => {
  it("allows internal paths with query and hash", () => {
    expect(safeRedirectPath("/admin")).toBe("/admin");
    expect(safeRedirectPath("/cart?x=1#top")).toBe("/cart?x=1#top");
    expect(safeRedirectPath("/")).toBe("/");
  });

  it("rejects absolute and protocol-relative URLs", () => {
    for (const bad of [
      "https://evil.example",
      "http://evil.example/phish",
      "//evil.example",
      "///evil.example",
      "javascript:alert(1)",
      "data:text/html,hi",
    ]) {
      expect(safeRedirectPath(bad)).toBe("/");
    }
  });

  it("rejects backslash and encoded-separator tricks", () => {
    for (const bad of ["/\\evil.example", "\\\\evil.example", "/%2fevil.example", "/%5cevil.example", "/%09/evil"]) {
      expect(safeRedirectPath(bad)).toBe("/");
    }
  });

  it("rejects empty, relative, and non-string input", () => {
    for (const bad of ["", "  ", "admin", "./admin", null, undefined, 42, {}]) {
      expect(safeRedirectPath(bad)).toBe("/");
    }
    expect(safeRedirectPath(null, "/auth")).toBe("/auth");
  });
});
