import { describe, expect, it } from "vitest";
import {
  filtersReducer,
  filtersToRows,
  rowsToFilters,
  validateFilterRows,
} from "./filtersReducer";

describe("filtersReducer", () => {
  it("adds, updates, and removes rows", () => {
    let rows = filtersReducer([], { type: "add" });
    rows = filtersReducer(rows, { type: "update", index: 0, field: "name", value: "حافظه" });
    expect(rows[0].name).toBe("حافظه");
    rows = filtersReducer(rows, { type: "remove", index: 0 });
    expect(rows).toEqual([]);
  });

  it("round-trips API filters through editor rows", () => {
    const api = [
      { name: "حافظه", slug: "storage", description: "", type: "radio", options: ["128GB", "256GB"], required: true },
    ];
    expect(rowsToFilters(filtersToRows(api))).toEqual(api);
  });

  it("validates incomplete, duplicate, and option-less rows", () => {
    expect(validateFilterRows([{ name: "حافظه", slug: "", optionsText: "a، b" }])).toBeTruthy();
    expect(
      validateFilterRows([
        { name: "الف", slug: "x", optionsText: "a، b" },
        { name: "ب", slug: "x", optionsText: "a، b" },
      ]),
    ).toBeTruthy();
    expect(validateFilterRows([{ name: "الف", slug: "x", optionsText: "فقط یکی" }])).toBeTruthy();
    expect(validateFilterRows([{ name: "الف", slug: "x", optionsText: "a، b" }])).toBeNull();
    expect(validateFilterRows([{ name: "", slug: "", optionsText: "" }])).toBeNull();
  });
});
