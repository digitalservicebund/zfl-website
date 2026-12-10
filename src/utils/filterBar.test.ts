import { describe, expect, it } from "vitest";
import { filterBarData, multiFilterBarData } from "./filterBar";

describe("filterBarData (single-select)", () => {
  it("selects one filter at a time and toggles it off again", () => {
    const bar = filterBarData();
    bar.toggleFilterType("a");
    bar.toggleFilterType("b");
    expect(bar.isSelected("a")).toBe(false);
    expect(bar.isSelected("b")).toBe(true);
    bar.toggleFilterType("b");
    expect(bar.filterType).toBeNull();
  });

  it("marks only unselected filters as inactive once something is selected", () => {
    const bar = filterBarData();
    expect(bar.isInactive("a")).toBe(false);
    bar.toggleFilterType("a");
    expect(bar.isInactive("a")).toBe(false);
    expect(bar.isInactive("b")).toBe(true);
  });

  it("matches everything without a selection", () => {
    const bar = filterBarData();
    expect(bar.matchesFilter(["x"])).toBe(true);
    bar.toggleFilterType("a");
    expect(bar.matchesFilter(["x"])).toBe(false);
    expect(bar.matchesFilter(["a", "x"])).toBe(true);
  });
});

describe("multiFilterBarData (multi-select)", () => {
  it("toggles filters independently", () => {
    const bar = multiFilterBarData();
    bar.toggleFilterType("a");
    bar.toggleFilterType("b");
    expect(bar.isSelected("a")).toBe(true);
    expect(bar.isSelected("b")).toBe(true);
    bar.toggleFilterType("a");
    expect(bar.selectedFilters).toEqual(["b"]);
  });

  it("marks only unselected filters as inactive once something is selected", () => {
    const bar = multiFilterBarData();
    expect(bar.isInactive("a")).toBe(false);
    bar.toggleFilterType("a");
    expect(bar.isInactive("a")).toBe(false);
    expect(bar.isInactive("b")).toBe(true);
  });

  it("matches values containing any selected filter", () => {
    const bar = multiFilterBarData();
    expect(bar.matchesFilter(["x"])).toBe(true);
    bar.toggleFilterType("a");
    bar.toggleFilterType("b");
    expect(bar.matchesFilter(["b"])).toBe(true);
    expect(bar.matchesFilter(["x"])).toBe(false);
  });
});
