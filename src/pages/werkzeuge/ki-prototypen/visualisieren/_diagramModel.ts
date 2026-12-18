// Resolves the stored diagrams (`kiVisualisierungen` collection) against their laws
// (`gesetze`), and splits them into what pages ship: a small index as island
// props (toExamples; index.astro builds its search entries likewise) and the
// rest per diagram as static JSON (toDetail, served by
// diagramme/[...id].json.ts). Pure, so it's testable without astro:content;
// see _diagrams.ts for the loading.

import type { LawOwner } from "@/content.config";
import { resolveSourceUrl } from "../_shared/source.ts";
import type {
  DiagramDetail,
  DiagramFrontmatter,
  LawExample,
  NodeDetailItem,
  NodeDetails,
  NodeRef,
  RegulatoryPattern,
  VisOption,
  VisType,
} from "./_types";

export interface Law {
  /** File name in src/content/gesetze, e.g. "KSchG" */
  id: string;
  /** Shown in labels, e.g. "KSchG", "2. BMeldDÜV" */
  abbreviation: string;
  title: string;
  /** RIS work ELI or URL */
  source: string;
  owners: LawOwner[];
}

/** A stored diagram with laws and links resolved. Only the build sees it
 * whole; pages get toExamples()/toSearchEntries() and fetch toDetail(). */
export interface Diagram {
  /** e.g. "KSchG/klagefristen" */
  id: string;
  name: string;
  visType: VisType;
  summary: string;
  laws: Law[];
  group?: string;
  order: number;
  /** Display labels, e.g. ["§§4-7"] or ["§18 PStG"] */
  articles: string[];
  patterns: RegulatoryPattern[];
  nodes: Record<string, NodeDetails>;
  mermaid: string;
}

/** Link to a provision: `at` is a URL reference relative to the law's
 * source ("#art-z7_abs-z1" for a RIS anchor, "__7.html" for a page of a
 * gesetze-im-internet.de source with trailing slash). Empty links the law. */
export function resolveRefHref(law: Law, at: string): string {
  const base = resolveSourceUrl(law.source);
  return at ? new URL(at, base).href : base;
}

/** The diagram in a .md body, which must be a single ```mermaid fence. */
export function extractMermaid(body: string, id: string): string {
  const fences = [
    ...body.matchAll(/^```mermaid[ \t]*\r?\n([\s\S]*?)^```[ \t]*$/gm),
  ];
  if (fences.length !== 1) {
    throw new Error(
      `${id}: erwartet genau einen \`\`\`mermaid-Block, gefunden: ${fences.length}`,
    );
  }
  if (body.replace(fences[0][0], "").trim()) {
    throw new Error(`${id}: Text außerhalb des \`\`\`mermaid-Blocks`);
  }
  return fences[0][1];
}

function escapeRegExp(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
}

/** Resolves a `kiVisualisierungen` entry. Throws on anything the schema can't see:
 * unknown laws, refs to laws the diagram doesn't list, details for nodes
 * that aren't in the diagram. */
export function buildDiagram(
  id: string,
  data: DiagramFrontmatter,
  body: string,
  lawsById: ReadonlyMap<string, Law>,
): Diagram {
  const fail = (message: string): never => {
    throw new Error(`${id}: ${message}`);
  };
  const laws = data.laws.map(
    (lawId) =>
      lawsById.get(lawId) ??
      fail(
        `unbekanntes Gesetz "${lawId}" (keine src/content/gesetze/${lawId}.yaml)`,
      ),
  );
  const multiLaw = laws.length > 1;

  const lawFor = (lawId: string | undefined, what: string): Law => {
    if (lawId === undefined) {
      if (laws.length === 1) return laws[0];
      return fail(
        `${what}: \`law\` fehlt (Diagramm hat ${laws.length} Gesetze)`,
      );
    }
    return (
      laws.find((law) => law.id === lawId) ??
      fail(`${what}: Gesetz "${lawId}" steht nicht in \`laws\``)
    );
  };

  // Labels are the wizard's keys for a list's links, so they must be unique
  // as shown, i.e. with the law appended in cross-law diagrams.
  const resolveRefs = (
    refs: { law?: string; label: string; at: string }[] | undefined,
    what: string,
  ): NodeRef[] | undefined => {
    if (!refs) return undefined;
    const resolved = refs.map(({ law: lawId, label, at }) => {
      const law = lawFor(lawId, `${what} „${label}“`);
      return {
        label: multiLaw ? `${label} ${law.abbreviation}` : label,
        href: resolveRefHref(law, at),
        law: law.abbreviation,
      };
    });
    const labels = resolved.map(({ label }) => label);
    const duplicate = labels.find((label, i) => labels.indexOf(label) !== i);
    if (duplicate) fail(`${what}: Verweislabel „${duplicate}“ doppelt`);
    return resolved;
  };

  const mermaid = extractMermaid(body, id);
  if (mermaid.includes("{{ELI}}") || /\bhref\b|<a\s/.test(mermaid)) {
    fail("Links gehören in `refs`, nicht ins Diagramm");
  }

  const nodes: Record<string, NodeDetails> = {};
  for (const [key, node] of Object.entries(data.nodes)) {
    if (!new RegExp(`(^|\\W)${escapeRegExp(key)}(\\W|$)`, "m").test(mermaid)) {
      fail(`Details für unbekannten Knoten "${key}"`);
    }
    const details =
      typeof node.details === "string" || node.details === undefined
        ? node.details
        : node.details.map(({ text, refs }): NodeDetailItem => ({
            text,
            ...(refs && { refs: resolveRefs(refs, key) }),
          }));
    const refs = resolveRefs(node.refs, key);
    nodes[key] = {
      ...(details !== undefined && { details }),
      ...(refs && { refs }),
    };
  }

  const articles = data.articles.map((article) => {
    if (typeof article === "string") {
      return multiLaw
        ? fail(
            `Artikel "${article}": bei mehreren Gesetzen als { law, label } angeben`,
          )
        : article;
    }
    const law = lawFor(article.law, `Artikel „${article.label}“`);
    return multiLaw ? `${article.label} ${law.abbreviation}` : article.label;
  });

  return {
    id,
    name: data.name,
    visType: data.visType,
    summary: data.summary,
    laws,
    ...(data.group !== undefined && { group: data.group }),
    order: data.order,
    articles,
    patterns: data.patterns,
    nodes,
    mermaid,
  };
}

function toVisOption(diagram: Diagram): VisOption {
  return {
    name: diagram.name,
    visType: diagram.visType,
    articles: diagram.articles,
    patterns: diagram.patterns,
    laws: diagram.laws.map(({ abbreviation, title, source }) => ({
      abbreviation,
      title,
      href: resolveSourceUrl(source),
    })),
    diagram: diagram.id,
  };
}

/** Owners of all the diagram's laws, deduplicated in order. */
export function diagramOwners(diagram: Diagram): LawOwner[] {
  return [...new Set(diagram.laws.flatMap((law) => law.owners))];
}

const byOrder = (a: Diagram, b: Diagram) => a.order - b.order;

/** Step 1 choices for the wizard: every law with its diagrams (its own
 * first, then cross-law ones it takes part in), then every group. Holds no
 * diagram content, so it's cheap to pass as island props. */
export function toExamples(diagrams: Diagram[], laws: Law[]): LawExample[] {
  const lawExamples = laws.flatMap((law): LawExample[] => {
    const own = diagrams.filter(
      (diagram) => diagram.laws.length === 1 && diagram.laws[0].id === law.id,
    );
    const shared = diagrams.filter(
      (diagram) =>
        diagram.laws.length > 1 && diagram.laws.some(({ id }) => id === law.id),
    );
    if (own.length + shared.length === 0) return [];
    return [
      {
        short: law.abbreviation,
        title: law.title,
        source: law.source,
        owners: law.owners,
        visOptions: [
          ...own.toSorted(byOrder),
          ...shared.toSorted((a, b) => a.name.localeCompare(b.name, "de")),
        ].map(toVisOption),
      },
    ];
  });

  const groups = Map.groupBy(
    diagrams.filter((diagram) => diagram.group !== undefined),
    (diagram) => diagram.group as string,
  );
  const groupExamples = [...groups].map(([group, members]): LawExample => ({
    short: group,
    title: group,
    owners: [...new Set(members.flatMap(diagramOwners))],
    visOptions: members.toSorted(byOrder).map(toVisOption),
  }));

  return [...lawExamples, ...groupExamples].toSorted((a, b) =>
    a.short.localeCompare(b.short, "de"),
  );
}

/** The `norm` a diagram opens in the wizard with: its group, else its first
 * law. */
export function primaryShort(diagram: Diagram): string {
  return diagram.group ?? diagram.laws[0].abbreviation;
}

export function toDetail(diagram: Diagram): DiagramDetail {
  return {
    summary: diagram.summary,
    nodes: diagram.nodes,
    mermaid: diagram.mermaid,
  };
}
