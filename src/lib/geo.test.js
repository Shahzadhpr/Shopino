import { describe, expect, it } from "vitest";
import { distanceKm, formatDistance } from "./geo";

// Haversine distance sanity checks.
describe("distanceKm", () => {
  it("is zero for the same point and ~1.1 km per 0.01 degree latitude", () => {
    const a = { lat: 35.72, lng: 51.41 };
    expect(distanceKm(a, a)).toBe(0);
    expect(distanceKm(a, { lat: 35.73, lng: 51.41 })).toBeCloseTo(1.11, 1);
    expect(distanceKm(null, a)).toBeNull();
  });

  it("formats metres and kilometres in Persian", () => {
    expect(formatDistance(0.5)).toContain("متر");
    expect(formatDistance(12.34)).toContain("کیلومتر");
    expect(formatDistance(null)).toBe("");
  });
});
