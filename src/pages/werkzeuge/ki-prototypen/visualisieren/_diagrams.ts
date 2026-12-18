// Build-time only: imports astro:content and reads every diagram in full.
// Import from .astro frontmatter and endpoints, never from client code.

import { getCollection } from "astro:content";
import { buildDiagram, type Diagram, type Law } from "./_diagramModel.ts";

async function load(): Promise<{ diagrams: Diagram[]; laws: Law[] }> {
  const laws = new Map<string, Law>(
    (await getCollection("gesetze")).map(({ id, data }) => [
      id,
      {
        id,
        abbreviation: data.abbreviation ?? id,
        title: data.title,
        source: data.source,
        owners: data.owners,
      },
    ]),
  );
  const diagrams = (await getCollection("kiVisualisierungen")).map(
    ({ id, data, body }) => buildDiagram(id, data, body ?? "", laws),
  );
  return { diagrams, laws: [...laws.values()] };
}

let loaded: ReturnType<typeof load> | undefined;

/** Every stored diagram, resolved. Cached for the build; reloaded per call
 * in dev so content edits show up. */
export function loadDiagrams(): ReturnType<typeof load> {
  if (import.meta.env.DEV) return load();
  return (loaded ??= load());
}
