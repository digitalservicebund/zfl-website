import { z } from "astro/zod";
import type { CollectionEntry } from "astro:content";

export const visType = z.enum(["flowchart", "swimlane", "actors"]);

export type VisType = z.infer<typeof visType>;

/** The kind of rule a diagram shows, so drafters can find how other laws
 * structure the same instrument. A diagram can show several. Actor
 * overviews get none: the "actors" vis type already covers them.
 * Listed in the order of a legal review: scope and requirements first, then
 * procedures, duties and consequences. Deadlines are deliberately no
 * category: almost every procedure has some, and the text search finds them. */
export const regulatoryPattern = z.enum([
  "scope",
  "requirements",
  "application",
  "participation",
  "notification",
  "duties",
  "digital",
  "calculation",
  "remedy",
  "enforcement",
]);

export type RegulatoryPattern = z.infer<typeof regulatoryPattern>;

export const regulatoryPatternLabels = {
  scope: "Anwendungsbereich & Einordnung",
  requirements: "Tatbestand & Ausnahmen",
  application: "Antrag, Genehmigung & Widerruf",
  participation: "Beteiligung & Mitwirkung",
  notification: "Melde- & Anzeigepflichten",
  duties: "Ge-, Verbote & Sorgfaltspflichten",
  digital: "Daten & digitale Verfahren",
  calculation: "Berechnung",
  remedy: "Rechtsbehelf & Streitbeilegung",
  enforcement: "Aufsicht & Durchsetzung",
} as const satisfies Record<RegulatoryPattern, string>;

export const visOptionType = z.object({
  name: z.string(),
  visType,
  filename: z.string().optional(),
  /** Relevante Paragraphen/Artikel, auf denen die Visualisierung
   * basiert bzw. auf die sie sich bezieht, inkl. Präfix wie im
   * Gesetzestext verwendet, z.B. "§29a" oder "Art. 17". */
  articles: z.array(z.string()).default([]),
  patterns: z.array(regulatoryPattern).default([]),
  /** inline mermaid string (for api content)*/
  mermaid: z.string().optional(),
});

export type VisOption = z.infer<typeof visOptionType>;

export type LawExample = CollectionEntry<"kiVisualisierungen">["data"] & {
  short: string;
};
