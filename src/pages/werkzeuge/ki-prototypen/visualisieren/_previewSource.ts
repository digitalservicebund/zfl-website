import { stripLinks } from "./_diagramExport.ts";
import { fetchDiagram } from "./_diagramSource.ts";
import { wrappingWidthFor } from "./_mermaidConfig.ts";

/**
 * Mermaid source for a preview: links stripped (they'd end up nested in the
 * preview card's link) and its own config prepended. Several previews render
 * on one page, so the global mermaid.initialize() config can't be switched
 * per diagram.
 */
export async function loadPreviewSource(diagram: string): Promise<string> {
  const body = stripLinks((await fetchDiagram(diagram)).mermaid);
  return `---
config:
  htmlLabels: true
  flowchart:
    htmlLabels: true
    wrappingWidth: ${wrappingWidthFor(body)}
---
${body}`;
}
