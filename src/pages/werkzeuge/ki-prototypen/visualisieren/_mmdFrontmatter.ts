/**
 * .mmd files in ./_data carry an optional YAML-ish frontmatter block before
 * the actual Mermaid source, e.g.:
 *
 *   ---
 *   summary: "Kurze Beschreibung des Diagramms."
 *   nodes: {
 *     "reg": {
 *       "details": "durch die zuerst kontaktierte Aufnahmeeinrichtung",
 *       "refs": [{ "label": "§13a", "href": "{{ELI}}#art-z13a" }]
 *     }
 *   }
 *   ---
 *   flowchart TD
 *     reg["Registrierung des Asylantrags"]
 *
 * This is a repo-local convention (not a Mermaid feature), so it must be
 * stripped before the remaining source is handed to mermaid.render() or the
 * flowchart/Rulemap-XML helpers.
 *
 * `nodes` (optional, must be the last key) maps node IDs from the Mermaid
 * source to details shown when the node is clicked, so the node itself can
 * keep a short label. It's written as a JSON object, which is also valid
 * (flow-style) YAML. `details` is either running text or a list of points,
 * each with its own references:
 *
 *   "BNetzA": {
 *     "details": [
 *       { "text": "Verbindungsstelle", "refs": [{ "label": "§23", "href": "…" }] }
 *     ]
 *   }
 */

export type NodeRef = { label: string; href: string };
/** One point of a node's details with its own references, e.g. one duty of
 * an actor. */
export type NodeDetailItem = { text: string; refs?: NodeRef[] };
export type NodeDetails = {
  /** Running text, or a list of separate points */
  details?: string | NodeDetailItem[];
  refs?: NodeRef[];
};

export function parseMmdFrontmatter(source: string): {
  summary: string;
  nodes: Record<string, NodeDetails>;
  body: string;
} {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
  if (!match) return { summary: "", nodes: {}, body: source };

  const frontmatter = match[1];
  const body = source.slice(match[0].length);
  const summaryMatch = /^summary:\s*"((?:[^"\\]|\\.)*)"\s*$/m.exec(frontmatter);
  const summary = summaryMatch
    ? summaryMatch[1].replaceAll(String.raw`\"`, '"').replaceAll("\\\\", "\\")
    : "";

  return { summary, nodes: parseNodes(frontmatter), body };
}

function parseNodes(frontmatter: string): Record<string, NodeDetails> {
  const nodesMatch = /^nodes:\s*(\{[\s\S]*\})\s*$/m.exec(frontmatter);
  if (!nodesMatch) return {};
  try {
    return JSON.parse(nodesMatch[1]) as Record<string, NodeDetails>;
  } catch (error) {
    console.error("Invalid nodes in .mmd frontmatter", error);
    return {};
  }
}
