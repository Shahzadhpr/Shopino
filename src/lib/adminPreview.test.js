import { describe, expect, it } from "vitest";
import { isAdminPreviewEnabled } from "./adminPreview";

describe("isAdminPreviewEnabled", () => {
  it("is off by default and without the exact flag", () => {
    expect(isAdminPreviewEnabled({ DEV: true })).toBe(false);
    expect(isAdminPreviewEnabled({ DEV: true, VITE_ADMIN_PREVIEW: "1" })).toBe(false);
    expect(isAdminPreviewEnabled({})).toBe(false);
  });

  it("is on only in dev with the flag set", () => {
    expect(isAdminPreviewEnabled({ DEV: true, VITE_ADMIN_PREVIEW: "true" })).toBe(true);
  });

  it("stays off in production even with the flag set", () => {
    expect(isAdminPreviewEnabled({ DEV: false, VITE_ADMIN_PREVIEW: "true" })).toBe(false);
    expect(isAdminPreviewEnabled({ PROD: true, VITE_ADMIN_PREVIEW: "true" })).toBe(false);
  });
});
