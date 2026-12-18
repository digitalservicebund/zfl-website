import type { LawOwner } from "@/content.config";
import {
  regulatoryPattern,
  type RegulatoryPattern,
  type VisType,
} from "./_types";

export interface SearchEntry {
  /** ID of the stored diagram, e.g. "BEEG/anspruchsvoraussetzungen" */
  key: string;
  /** Law short title or group, e.g. "BEEG" or "Lebenslagen" */
  short: string;
  /** Abbreviations of all laws the diagram is based on, space-separated,
   * so a cross-law diagram is found by each of them */
  lawShorts: string;
  lawTitle: string;
  /** Name of the visualisation */
  name: string;
  summary: string;
  href: string;
  /** Articles the diagram is based on, e.g. ["§13", "§§18-20"] */
  articles: string[];
  /** Ministries responsible for the diagram's laws */
  owners: LawOwner[];
  visType: VisType;
  /** Kinds of rule the diagram shows, e.g. ["application", "participation"] */
  patterns: RegulatoryPattern[];
}

export const MIN_QUERY_LENGTH = 2;

// A term found in a more specific field ranks the entry higher.
const FIELD_WEIGHTS = [
  ["short", 8],
  ["lawShorts", 8],
  ["name", 4],
  ["lawTitle", 2],
  ["summary", 1],
] as const satisfies [keyof SearchEntry, number][];

/** Case- and diacritic-insensitive, so "zustandigkeit" finds "Zuständigkeit". */
export function normalize(text: string): string {
  return text
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replaceAll(/\p{Diacritic}/gu, "");
}

/** Whether the query is long enough to filter the entries. */
export function isSearchQuery(query: string): boolean {
  return normalize(query).trim().length >= MIN_QUERY_LENGTH;
}

/**
 * Entries containing every term of the query, best matches first. Entries
 * with the same score keep their original order. Queries too short to search
 * for return all entries, so the list can be browsed without a search term.
 */
export function searchDiagrams(
  entries: SearchEntry[],
  query: string,
): SearchEntry[] {
  if (!isSearchQuery(query)) return entries;
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return entries
    .map((entry, index) => {
      const fields = FIELD_WEIGHTS.map(
        ([field, weight]) => [normalize(entry[field]), weight] as const,
      );
      let score = 0;
      for (const term of terms) {
        const termScore = Math.max(
          0,
          ...fields.map(([text, weight]) => (text.includes(term) ? weight : 0)),
        );
        if (termScore === 0) return undefined;
        score += termScore;
      }
      return { entry, index, score };
    })
    .filter((match) => match !== undefined)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ entry }) => entry);
}

/** Each filter is inactive while empty. */
export interface DiagramFilters {
  /** Entries showing this kind of rule */
  pattern: RegulatoryPattern | "";
  /** Entries owned by this ministry */
  owner: LawOwner | "";
  visType: VisType | "";
}

export function hasActiveFilters({
  pattern,
  owner,
  visType,
}: DiagramFilters): boolean {
  return pattern !== "" || owner !== "" || visType !== "";
}

/** Entries matching every active filter, in their original order. */
export function filterDiagrams(
  entries: SearchEntry[],
  { pattern, owner, visType }: DiagramFilters,
): SearchEntry[] {
  return entries.filter(
    (entry) =>
      (pattern === "" || entry.patterns.includes(pattern)) &&
      (owner === "" || entry.owners.includes(owner)) &&
      (visType === "" || entry.visType === visType),
  );
}

/** Owners of at least one entry, alphabetically, as filter options. */
export function ownerOptions(entries: SearchEntry[]): LawOwner[] {
  return [...new Set(entries.flatMap((entry) => entry.owners))].sort((a, b) =>
    a.localeCompare(b, "de"),
  );
}

/** Patterns of at least one entry, in the order they're defined, as filter
 * options. */
export function patternOptions(entries: SearchEntry[]): RegulatoryPattern[] {
  const used = new Set(entries.flatMap((entry) => entry.patterns));
  return regulatoryPattern.options.filter((pattern) => used.has(pattern));
}
