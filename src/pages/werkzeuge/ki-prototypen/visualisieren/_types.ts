import type { LawOwner } from "@/content.config";
import { z } from "astro/zod";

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

export type NodeRef = {
  label: string;
  href: string;
  /** Abbreviation of the law the provision belongs to, e.g. "PStG" */
  law: string;
};
/** One point of a node's details with its own references, e.g. one duty of
 * an actor. */
export type NodeDetailItem = { text: string; refs?: NodeRef[] };
/** What a click on a node shows, links resolved (see `diagramFrontmatter`
 * for how it's stored). */
export type NodeDetails = {
  /** Running text, or a list of separate points */
  details?: string | NodeDetailItem[];
  refs?: NodeRef[];
};

/** A reference to a provision. `label` is the short citation without the
 * law ("§17 I S.1"); diagrams based on several laws show it with the law's
 * abbreviation appended, like `articles`. `at` locates the provision as a
 * URL reference relative to its law's `source`: "#art-z17_abs-z1" (RIS
 * anchor), "__17.html" (gesetze-im-internet.de page), "#017.001" (EUR-Lex
 * anchor). Empty links the law itself. `law` may be left out in a diagram based on a
 * single law. */
const diagramRef = z.strictObject({
  law: z.string().optional(),
  label: z.string(),
  at: z.string().default(""),
});

const diagramRefs = z.array(diagramRef);

const nodeDetailsType = z
  .strictObject({
    /** Running text, or a list of separate points with their own refs */
    details: z
      .union([
        z.string(),
        z.array(
          z.strictObject({ text: z.string(), refs: diagramRefs.optional() }),
        ),
      ])
      .optional(),
    refs: diagramRefs.optional(),
  })
  .refine(
    ({ details, refs }) => details !== undefined || refs !== undefined,
    "Ein Knoten braucht `details`, `refs` oder beides",
  );

/** Frontmatter of a `ki-visualisierungen/**\/*.md` file; its body is a single
 * ```mermaid fence with the diagram. `laws` holds IDs of the `gesetze`
 * collection; loadDiagrams() fails the build on unknown IDs, and on refs to
 * a law the diagram doesn't list. */
export const diagramFrontmatter = z
  .strictObject({
    name: z.string(),
    visType,
    /** Shown under "Was ist zu sehen?" */
    summary: z.string(),
    laws: z.array(z.string()).default([]),
    /** Curated set the diagram belongs to besides its laws, e.g. "Lebenslagen" */
    group: z.string().optional(),
    /** Position among the diagrams of a law or group, ascending */
    order: z.number().int().default(0),
    /** Main provisions the diagram is based on: a label like "§§4-7", or
     * `{ law, label }` where a diagram has several laws. */
    articles: z
      .array(
        z.union([
          z.string(),
          z.strictObject({ law: z.string(), label: z.string() }),
        ]),
      )
      .default([]),
    patterns: z.array(regulatoryPattern).default([]),
    /** Details per node ID, shown when the node is clicked */
    nodes: z.record(z.string(), nodeDetailsType).default({}),
  })
  .refine(
    ({ laws, group }) => laws.length > 0 || group !== undefined,
    "Ein Diagramm braucht mindestens ein Gesetz (`laws`) oder eine `group`",
  );

export type DiagramFrontmatter = z.infer<typeof diagramFrontmatter>;

/** A diagram choice in the wizard: a stored diagram (`diagram` is its ID,
 * e.g. "KSchG/klagefristen", fetched on demand) or one the live AI backend
 * suggested. Holds only what lists and filters need; see DiagramDetail for
 * the rest. */
export interface VisOption {
  name: string;
  visType: VisType;
  /** Display labels, e.g. ["§§4-7"] or ["§18 PStG", "§7 BEEG"] */
  articles: string[];
  patterns: RegulatoryPattern[];
  /** Laws the diagram is based on; absent for AI-suggested diagrams */
  laws?: SourceLaw[];
  diagram?: string;
  /** inline mermaid string (for api content) */
  mermaid?: string;
}

/** A law as the wizard lists it among a diagram's sources. */
export interface SourceLaw {
  abbreviation: string;
  title: string;
  /** Resolved URL of the law's source */
  href: string;
}

/** What step 1 of the wizard lets you pick: a law or a group of diagrams
 * (e.g. "Lebenslagen"), with its diagrams. Diagrams based on several laws
 * are listed under each of them and under their group. */
export interface LawExample {
  /** Law abbreviation or group name, also the `norm` URL parameter */
  short: string;
  title: string;
  /** RIS work ELI or URL of the law; absent for groups */
  source?: string;
  owners: LawOwner[];
  visOptions: VisOption[];
}

/** The part of a stored diagram that's only fetched when it's shown. */
export interface DiagramDetail {
  summary: string;
  nodes: Record<string, NodeDetails>;
  /** Mermaid source, frontmatter and fence stripped */
  mermaid: string;
}
