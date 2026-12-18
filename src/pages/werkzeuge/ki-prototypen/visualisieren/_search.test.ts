import type { LawOwner } from "@/content.config";
import { describe, expect, it } from "vitest";
import {
  filterDiagrams,
  hasActiveFilters,
  isSearchQuery,
  normalize,
  ownerOptions,
  patternOptions,
  searchDiagrams,
  type SearchEntry,
} from "./_search";
import type { RegulatoryPattern, VisType } from "./_types";

function entry(
  short: string,
  name: string,
  {
    lawShorts = short,
    lawTitle = "",
    summary = "",
    owners = [],
    visType = "flowchart",
    patterns = [],
  }: {
    lawShorts?: string;
    lawTitle?: string;
    summary?: string;
    owners?: LawOwner[];
    visType?: VisType;
    patterns?: RegulatoryPattern[];
  } = {},
): SearchEntry {
  return {
    key: `${short}/${name}`,
    short,
    lawShorts,
    lawTitle,
    name,
    summary,
    href: "",
    articles: [],
    owners,
    visType,
    patterns,
  };
}

const beegAnspruch = entry("BEEG", "Anspruchsvoraussetzungen Elterngeld", {
  lawTitle: "Gesetz zum Elterngeld und zur Elternzeit",
  summary: "Prüfung der Anspruchsvoraussetzungen für Elterngeld",
  owners: ["BMBFSFJ"],
  patterns: ["entitlement"],
});
const beegAntrag = entry("BEEG", "Elterngeld-Antragsverfahren", {
  lawTitle: "Gesetz zum Elterngeld und zur Elternzeit",
  owners: ["BMBFSFJ"],
  patterns: ["application"],
});
const asylAblauf = entry("AsylG", "Asylverfahren-Ablauf", {
  lawTitle: "Asylgesetz",
  summary: "Vom Antrag bis zur Entscheidung über den Asylantrag",
  owners: ["BMI"],
  visType: "swimlane",
  patterns: ["application", "participation"],
});
const ozgAkteure = entry("OZG", "Akteure und Zuständigkeiten", {
  lawTitle: "Onlinezugangsgesetz",
  owners: ["BMI", "BMDS"],
  visType: "actors",
});
const entries = [beegAnspruch, beegAntrag, asylAblauf, ozgAkteure];

describe("normalize", () => {
  it("ignores case and diacritics", () => {
    expect(normalize("Zuständigkeit ÄÖÜ")).toBe("zustandigkeit aou");
  });
});

describe("isSearchQuery", () => {
  it("requires at least two characters besides whitespace", () => {
    expect(isSearchQuery("")).toBe(false);
    expect(isSearchQuery(" a ")).toBe(false);
    expect(isSearchQuery("ab")).toBe(true);
  });
});

describe("searchDiagrams", () => {
  it("returns all entries for queries shorter than two characters", () => {
    expect(searchDiagrams(entries, "")).toEqual(entries);
    expect(searchDiagrams(entries, " a ")).toEqual(entries);
  });

  it("finds entries by law short title, case-insensitively", () => {
    expect(searchDiagrams(entries, "beeg")).toEqual([beegAnspruch, beegAntrag]);
  });

  it("finds a cross-law entry by each of its laws", () => {
    const geburt = entry("Lebenslagen", "Geburt eines Kindes", {
      lawShorts: "PStG BEEG",
    });
    expect(searchDiagrams([...entries, geburt], "pstg")).toEqual([geburt]);
    expect(searchDiagrams([...entries, geburt], "beeg")).toEqual([
      beegAnspruch,
      beegAntrag,
      geburt,
    ]);
  });

  it("ignores diacritics in the query", () => {
    expect(searchDiagrams(entries, "zustandigkeit")).toEqual([ozgAkteure]);
  });

  it("requires every term to match", () => {
    expect(searchDiagrams(entries, "elterngeld antrag")).toEqual([beegAntrag]);
  });

  it("matches terms across different fields", () => {
    expect(searchDiagrams(entries, "beeg voraussetzungen")).toEqual([
      beegAnspruch,
    ]);
  });

  it("ranks name matches above summary-only matches", () => {
    // "antrag" is in the name of beegAntrag but only in the summary of asylAblauf
    expect(searchDiagrams(entries, "antrag")).toEqual([beegAntrag, asylAblauf]);
  });

  it("keeps the original order for equal scores", () => {
    expect(searchDiagrams(entries, "verfahren")).toEqual([
      beegAntrag,
      asylAblauf,
    ]);
  });
});

describe("filterDiagrams", () => {
  it("returns all entries without active filters", () => {
    const filters = { pattern: "", owner: "", visType: "" } as const;
    expect(hasActiveFilters(filters)).toBe(false);
    expect(filterDiagrams(entries, filters)).toEqual(entries);
  });

  it("keeps entries owned by the selected ministry, also jointly", () => {
    const filters = { pattern: "", owner: "BMI", visType: "" } as const;
    expect(hasActiveFilters(filters)).toBe(true);
    expect(filterDiagrams(entries, filters)).toEqual([asylAblauf, ozgAkteure]);
  });

  it("keeps entries of the selected type", () => {
    const filters = { pattern: "", owner: "", visType: "flowchart" } as const;
    expect(hasActiveFilters(filters)).toBe(true);
    expect(filterDiagrams(entries, filters)).toEqual([
      beegAnspruch,
      beegAntrag,
    ]);
  });

  it("keeps entries showing the selected pattern, also among others", () => {
    const filters = {
      pattern: "application",
      owner: "",
      visType: "",
    } as const;
    expect(hasActiveFilters(filters)).toBe(true);
    expect(filterDiagrams(entries, filters)).toEqual([beegAntrag, asylAblauf]);
  });

  it("combines filters", () => {
    expect(
      filterDiagrams(entries, { pattern: "", owner: "BMI", visType: "actors" }),
    ).toEqual([ozgAkteure]);
    expect(
      filterDiagrams(entries, {
        pattern: "application",
        owner: "BMI",
        visType: "",
      }),
    ).toEqual([asylAblauf]);
  });
});

describe("ownerOptions", () => {
  it("lists each owner once, alphabetically", () => {
    expect(ownerOptions(entries)).toEqual(["BMBFSFJ", "BMDS", "BMI"]);
  });
});

describe("patternOptions", () => {
  it("lists each used pattern once, in the order they're defined", () => {
    expect(patternOptions(entries)).toEqual([
      "entitlement",
      "application",
      "participation",
    ]);
  });
});
