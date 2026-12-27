import { describe, expect, it } from "vitest";
import { normalizeStatistics } from "./admin.service";

describe("normalizeStatistics", () => {
  it("coerces counts and sorts monthly series", () => {
    const stats = normalizeStatistics({
      usersCount: "12",
      sellersCount: 3,
      productsCount: 40,
      deliveredOrdersCount: 9,
      revenuePerMonth: [
        { _id: { year: 2026, month: 12 }, revenue: 500 },
        { _id: { year: 2026, month: 11 }, revenue: "300" },
        { _id: { year: 2026, month: 13 }, revenue: 999 },
      ],
      topProducts: [{ productId: "p1", productName: "گوشی", totalSold: "7" }],
    });
    expect(stats.usersCount).toBe(12);
    expect(stats.revenuePerMonth).toEqual([
      { year: 2026, month: 11, value: 300 },
      { year: 2026, month: 12, value: 500 },
    ]);
    expect(stats.topProducts[0].totalSold).toBe(7);
  });

  it("defaults safely for empty or nested payloads", () => {
    expect(normalizeStatistics(null).usersCount).toBe(0);
    expect(normalizeStatistics({ statistics: { usersCount: 5 } }).usersCount).toBe(5);
    expect(normalizeStatistics({}).topProducts).toEqual([]);
  });
});

import { normalizeSellerOption } from "./admin.service";

describe("normalizeSellerOption", () => {
  it("maps seller shapes to select options", () => {
    expect(normalizeSellerOption({ _id: "s1", name: "فروشگاه", contactDetails: { phone: "0912" } })).toEqual({
      value: "s1",
      label: "فروشگاه — 0912",
    });
    expect(normalizeSellerOption({ seller: { _id: "s2", name: "دوم" } }).value).toBe("s2");
    expect(normalizeSellerOption({ name: "بدون شناسه" })).toBeNull();
  });
});

import { normalizeAdminUser } from "./admin.service";

describe("normalizeAdminUser", () => {
  it("maps user shapes and ban state", () => {
    expect(normalizeAdminUser({ _id: "u1", name: "الف", phone: "0912", role: "SELLER" }).role).toBe("seller");
    expect(normalizeAdminUser({ _id: "u2", status: "banned" }).isBanned).toBe(true);
    expect(normalizeAdminUser({ _id: "u3", isAdmin: true }).role).toBe("admin");
    expect(normalizeAdminUser(null)).toBeNull();
  });
});
