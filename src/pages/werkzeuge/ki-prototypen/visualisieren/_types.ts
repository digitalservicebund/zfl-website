import { z } from "astro/zod";
import type { CollectionEntry } from "astro:content";

export const visType = z.enum(["flowchart", "swimlane", "actors"]);

export type VisType = z.infer<typeof visType>;

/** The regulatory instrument a diagram shows (Regelungsinstrument), so
 * drafters can find how other laws use the same instrument. A diagram can
 * show several, or none if no instrument fits: tags are never forced. Actor
 * overviews get none: the "actors" vis type already covers them.
 * Listed in the order of a legal review: scope first, then entitlements and
 * procedures, duties and consequences. Deadlines are deliberately no
 * category: almost every procedure has some, and the text search finds them. */
export const regulatoryPattern = z.enum([
  "scope",
  "entitlement",
  "application",
  "participation",
  "notification",
  "duties",
  "digital",
  "calculation",
  "remedy",
  "enforcement",
  "sanctions",
]);

export type RegulatoryPattern = z.infer<typeof regulatoryPattern>;

export const regulatoryPatternLabels = {
  scope: "Anwendungsbereich & Begriffsbestimmungen",
  entitlement: "Anspruch & Leistung",
  application: "Antrags- & Genehmigungsverfahren",
  participation: "Anhörung & Beteiligung",
  notification: "Anzeige-, Melde- & Informationspflichten",
  duties: "Gebote & Verbote",
  digital: "Datenverarbeitung & elektronische Verfahren",
  calculation: "Berechnung & Bemessung",
  remedy: "Rechtsschutz & Streitbeilegung",
  enforcement: "Aufsicht & Durchsetzung",
  sanctions: "Sanktionen (Bußgeld & Strafe)",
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
