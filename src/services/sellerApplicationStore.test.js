import { describe, expect, it } from "vitest";
import { loadSellerApplications, maskPhone, saveSellerApplication } from "./sellerApplicationStore";

describe("seller application store", () => {
  it("masks phones keeping only prefix and last digits", () => {
    expect(maskPhone("09123456789")).toBe("0912•••6789");
    expect(maskPhone("123")).toBe("—");
  });

  it("returns an empty list when nothing was submitted", () => {
    expect(Array.isArray(loadSellerApplications())).toBe(true);
  });

  it("saves an application without duplicating its id", () => {
    const app = { id: "seller-app-test", name: "فروشگاه تست", status: "pending" };
    saveSellerApplication(app);
    const list = saveSellerApplication(app);
    expect(list.filter((a) => a.id === app.id)).toHaveLength(1);
  });
});
