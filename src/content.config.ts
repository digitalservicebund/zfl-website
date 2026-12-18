import { allRoutes } from "@/config/routes";
import { diagramFrontmatter } from "@/pages/werkzeuge/ki-prototypen/visualisieren/_types";
import { withBase } from "@/utils/path";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

export const WERKZEUGE_CATEGORIES = [
  "Problemanalyse",
  "Praxistauglichkeit",
  "Rechtsförmlichkeit",
  "Folgenabschätzung",
  "Beteiligung",
] as const;

export const WERKZEUGE_TAGS = [
  "Methode",
  "Leitfaden",
  "Tool",
  "Ressource",
] as const;

export type WerkzeugCategory = (typeof WERKZEUGE_CATEGORIES)[number];
export type WerkzeugType = (typeof WERKZEUGE_TAGS)[number];

const werkzeuge = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/werkzeuge" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        type: z.array(z.enum(WERKZEUGE_TAGS)),
        category: z.array(z.enum(WERKZEUGE_CATEGORIES)),
        description: z.string(),
        source: z.string().optional(),
        url: z.string().optional(),
        image: image().optional(),
      })
      .transform(({ url, ...rest }) => {
        const route = allRoutes.find((r) => r.key === url);

        let href: string | undefined;
        if (route) {
          href = withBase(route.path);
        } else if (url?.startsWith("/")) {
          // prefix local assets with base URL, e.g. /zfl-website/previews/test-branch
          href = withBase(url);
        } else {
          href = url;
        }

        return { ...rest, href, isExternal: !route };
      }),
});

export const VISUALISIERUNGSARTEN = [
  "Schaubild",
  "Flussdiagramm",
  "Entscheidungsbaum",
] as const;

export const VISUALISIERUNGS_TOOL = [
  "Miro",
  "Miro / digitales Whiteboard",
  "MS Visio",
  "Bizagi",
  "draw.io",
  "PowerPoint",
  "Conceptboard",
] as const;

export const VISUALISIERUNGS_FILTER = [
  "Verknüpft Recht und Prozess",
  "Deckt Potenziale auf",
  "Macht Risiken sichtbar",
  "Schafft Konsens",
  "Vorher-Nachher-Vergleich",
  "Daten",
  "Führt Prozesse zusammen",
  "Klärt Rollen",
  "Mit NKR-Stellungnahme",
] as const;

const visualisierungen = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/visualisierungen" }),
  schema: ({ image }) =>
    z.object({
      Titel: z.string(),
      Visualisierungsart: z.enum(VISUALISIERUNGSARTEN),
      Visualisierungstool: z.enum(VISUALISIERUNGS_TOOL).optional(),
      Bild: z.object({
        alternativeText: z.string(),
        path: image(),
      }),
      tags: z.array(z.enum(VISUALISIERUNGS_FILTER)),
      Beispielvorhaben: z.object({
        Titel: z.string(),
        Ressort: z.string(),
        LinkRegelungstext: z.string().nullable(),
        NKRStellungnahmeLink: z.string().nullable(),
      }),
    }),
});

/** Federal ministries as cut by the Organisationserlass of 6 May 2025
 * (BKOrgErl 2025), plus the Bundeskanzleramt. Update on the next re-cut. */
export const BUNDESMINISTERIEN = [
  "AA",
  "BKAmt",
  "BMAS",
  "BMBFSFJ",
  "BMDS",
  "BMF",
  "BMFTR",
  "BMG",
  "BMI",
  "BMJV",
  "BMLEH",
  "BMUKN",
  "BMV",
  "BMVg",
  "BMWE",
  "BMWSB",
  "BMZ",
] as const;

/** Who is responsible for a law: a federal ministry, or "EU" for EU
 * legal acts (regulations etc.) that no German ministry owns. */
export const LAW_OWNERS = [...BUNDESMINISTERIEN, "EU"] as const;

export type LawOwner = (typeof LAW_OWNERS)[number];

/** Where a law's text lives, resolved to a link by `resolveSourceUrl`:
 * - a RIS work ELI without version date, e.g. "eli/bund/bgbl-1/2017/s3138".
 *   RIS redirects it to the current version (dated expression ELIs like
 *   "…/s3138/2026-07-29/1/deu" break once RIS drops that version), and the
 *   RIS host is added in code. Preferred whenever the law is in RIS.
 * - otherwise a full https URL, used as-is: EUR-Lex for EU legal acts, or
 *   gesetze-im-internet.de for laws not (yet) in RIS. */
const lawSourceType = z
  .string()
  .regex(/^(eli\/bund\/[^/\s]+\/[^/\s]+\/[^/\s]+|https:\/\/\S+)$/, {
    message:
      'Use a RIS work ELI without version date (e.g. "eli/bund/bgbl-1/2017/s3138") or a full https URL',
  });

/** One file per law (or other legal act) that diagrams refer to, e.g.
 * `gesetze/KSchG.yaml`. The ID is the file name, also the abbreviation
 * shown unless `abbreviation` is set (for ones no file can be named, like
 * "2. BMeldDÜV"). */
const gesetze = defineCollection({
  loader: glob({
    pattern: "*.yaml",
    base: "src/content/gesetze",
    // Keeps the on-disk casing ("KSchG"), which the default lowercases
    generateId: ({ entry }) => entry.replace(/\.yaml$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    abbreviation: z.string().optional(),
    /** See `lawSourceType`. Diagram refs (`at`) are URL references
     * resolved against it, e.g. "#art-z7_abs-z1" for a RIS ELI. Page paths
     * need a source with trailing slash
     * ("https://www.gesetze-im-internet.de/beeg/" + "__7.html"). */
    source: lawSourceType,
    /** Ministries currently responsible ("federführend") for the law, per
     * BUNDESMINISTERIEN. Usually one; several for jointly owned laws or
     * Verordnungen. ["EU"] for EU legal acts, [] for non-law entries like
     * Vis-Tool. */
    owners: z.array(z.enum(LAW_OWNERS)),
  }),
});

/** One Markdown file per diagram, e.g.
 * `ki-visualisierungen/KSchG/klagefristen.md`:
 * frontmatter per `diagramFrontmatter`, body a single ```mermaid fence. The
 * ID is the path without extension, also the diagram's key in URLs. Only the
 * build reads these: pages get an index (loadDiagrams() → toExamples) and
 * fetch the rest per diagram from `visualisieren/diagramme/{id}.json`. */
const kiVisualisierungen = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "src/content/ki-visualisierungen",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: diagramFrontmatter,
});

const baseFinding = {
  // Matches a <!--finding:{id}:start--> / <!--finding:{id}:end--> marker pair
  // embedded in the potenziale entry's markdown body.
  id: z.string(),
  locationLabel: z.string(), // "§ 14 S.2"
  reasoning: z.string(), // short explanation why this was flagged
  hint: z.string(), // experimental: suggestions, recommendations
  // Verbatim quote the marker pair above wraps. Kept alongside the markers
  // (not just used to place them) so the frontend can later match on this
  // directly instead of the markers, without a skill/schema change.
  quote: z.string(),
};

const findingType = z.discriminatedUnion("type", [
  z.object({
    ...baseFinding,
    type: z.literal("Digitalcheck"),
    tag: z.enum([
      "Prinzip 1.1",
      "Prinzip 1.2",
      "Prinzip 1.3",
      "Prinzip 1.4",
      "Prinzip 1.5",
      "Prinzip 2.1",
      "Prinzip 2.2",
      "Prinzip 2.3",
      "Prinzip 2.4",
      "Prinzip 2.5",
      "Prinzip 3.1",
      "Prinzip 3.2",
      "Prinzip 4.1",
      "Prinzip 4.2",
      "Prinzip 4.3",
      "Prinzip 4.4",
      "Prinzip 4.5",
      "Prinzip 5.1",
      "Prinzip 5.2",
      "EU-Interoperabilität",
    ]),
  }),
  z.object({
    ...baseFinding,
    type: z.literal("Bürgercheck"),
    tag: z.enum([
      "Prinzip 1",
      "Prinzip 2",
      "Prinzip 3",
      "Prinzip 4",
      "Prinzip 5",
    ]),
  }),
  z.object({
    ...baseFinding,
    type: z.literal("Praxischeck"),
    tag: z.enum(["Placeholder PC"]), // TODO: define real Praxischeck tags
  }),
]);

export type Finding = z.infer<typeof findingType>;

const obligationType = z.object({
  // Matches a <!--obligation:{id}:start--> / <!--obligation:{id}:end-->
  // marker pair embedded in the potenziale entry's markdown body.
  id: z.string(),
  locationLabel: z.string(), // "§ 14 Abs. 2"
  who: z.string(),
  summary: z.string(),
  // Verbatim quote the marker pair above wraps. Kept alongside the markers
  // (not just used to place them) so the frontend can later match on this
  // directly instead of the markers, without a skill/schema change.
  quote: z.string(),
});

export type Obligation = z.infer<typeof obligationType>;

const potenziale = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "src/content/potenziale",
  }),
  schema: z.object({
    title: z.string(),
    source: lawSourceType.optional(),
    findings: z.array(findingType),
    obligations: z.array(obligationType).optional(),
  }),
});

const articles = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: "src/content/articles",
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
  }),
  schema: z.object({
    paragraphNummer: z.string(),
    paragraphGesetz: z.string(),
    paragraphTitel: z.string().nullable(),
  }),
});

export const collections = {
  werkzeuge,
  visualisierungen,
  gesetze,
  kiVisualisierungen,
  potenziale,
  articles,
};
