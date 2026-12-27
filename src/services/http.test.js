import { describe, expect, it } from "vitest";
import { ApiError, normalizeApiError } from "./http";

// Error normalization must always yield a safe { status, message } pair.
describe("normalizeApiError", () => {
  it("keeps a 4xx server message and status", () => {
    const err = normalizeApiError({
      response: { status: 400, data: { message: "کد تایید اشتباه است" } },
    });
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(400);
    expect(err.message).toBe("کد تایید اشتباه است");
  });

  it("hides 5xx server internals behind a generic message", () => {
    const err = normalizeApiError({
      response: { status: 500, data: { message: "db exploded at line 42" } },
    });
    expect(err.status).toBe(500);
    expect(err.message).not.toContain("db exploded");
    expect(err.data).toBeNull();
  });

  it("maps network failures to status 0 with a friendly message", () => {
    const err = normalizeApiError(new Error("Network Error"));
    expect(err.status).toBe(0);
    expect(err.message).toContain("ارتباط با سرور");
  });

  it("maps timeouts to a retry message", () => {
    const err = normalizeApiError({ code: "ECONNABORTED" });
    expect(err.status).toBe(0);
    expect(err.message).toContain("دوباره تلاش");
  });

  it("passes ApiError instances through unchanged", () => {
    const original = new ApiError("x", 401);
    expect(normalizeApiError(original)).toBe(original);
  });
});
