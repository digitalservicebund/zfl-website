// Gemeinsame Hilfen der Prüfskripte: liest Diagrammdateien
// (src/content/ki-visualisierungen/{Abkuerzung}/{slug}.md) und Gesetze
// (src/content/gesetze/*.yaml) so, wie der Build sie liest. Schema und
// Prüfungen kommen aus dem Visualisierungs-Tool selbst (_types.ts,
// _diagramModel.ts), damit Skill und Build dasselbe prüfen.
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative, resolve } from "node:path";

const require = createRequire(import.meta.url);
// js-yaml ist keine direkte Abhängigkeit, kommt aber mit Astro
const yaml = createRequire(require.resolve("astro/package.json"))("js-yaml");

const ROOT = resolve(import.meta.dirname, "../../..");
const DIAGRAMS = join(ROOT, "src/content/ki-visualisierungen");
const LAWS = join(ROOT, "src/content/gesetze");
const TOOL = join(ROOT, "src/pages/werkzeuge/ki-prototypen/visualisieren");

export const { diagramFrontmatter } = await import(join(TOOL, "_types.ts"));
export const { buildDiagram, extractMermaid } = await import(
  join(TOOL, "_diagramModel.ts")
);

/** Alle Gesetze nach ID (Dateiname ohne .yaml), wie in _diagrams.ts. */
export function loadLaws() {
  return new Map(
    readdirSync(LAWS)
      .filter((file) => file.endsWith(".yaml"))
      .map((file) => {
        const id = file.replace(/\.yaml$/, "");
        const data = yaml.load(readFileSync(join(LAWS, file), "utf8"));
        return [id, { id, abbreviation: data.abbreviation ?? id, ...data }];
      }),
  );
}

/** Eine Diagrammdatei: ID wie im Build ("KSchG/klagefristen"), das
 * Frontmatter ungeprüft (für Prüfungen siehe diagramFrontmatter) und der
 * Text nach dem Frontmatter. */
export function readDiagram(file) {
  const id = relative(DIAGRAMS, resolve(file)).replace(/\.md$/, "");
  const src = readFileSync(file, "utf8");
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!match) throw new Error(`${id}: kein Frontmatter-Block`);
  return { id, data: yaml.load(match[1]), body: src.slice(match[0].length) };
}

/** Alle Verweise ({ law?, label, at }) aus `nodes`, mit Knoten-ID. */
export function nodeRefs(nodes = {}) {
  return Object.entries(nodes).flatMap(([node, { details, refs }]) =>
    [
      ...(refs ?? []),
      ...(Array.isArray(details)
        ? details.flatMap((item) => item.refs ?? [])
        : []),
    ].map((ref) => ({ node, ...ref })),
  );
}
