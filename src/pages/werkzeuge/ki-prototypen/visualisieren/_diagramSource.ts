import { werkzeuge_kiPrototypen_visualisieren } from "@/config/routes";
import type { DiagramDetail } from "./_types";

/** URL of a stored diagram's detail JSON (see diagramme/[...id].json.ts),
 * e.g. ".../visualisieren/diagramme/SGB%20IV/beschaeftigung.json".
 * Route paths already include the base path, so no withBase here. */
export function diagramUrl(id: string): string {
  const path = id.split("/").map(encodeURIComponent).join("/");
  return `${werkzeuge_kiPrototypen_visualisieren.path}/diagramme/${path}.json`;
}

const cache = new Map<string, Promise<DiagramDetail>>();

/** A stored diagram's source and node details, fetched once per page. */
export function fetchDiagram(id: string): Promise<DiagramDetail> {
  let detail = cache.get(id);
  if (!detail) {
    detail = fetch(diagramUrl(id)).then((response) => {
      if (!response.ok) {
        throw new Error(`Diagram ${id}: ${response.status}`);
      }
      return response.json() as Promise<DiagramDetail>;
    });
    // Don't keep a failure, so a later attempt can retry
    detail.catch(() => cache.delete(id));
    cache.set(id, detail);
  }
  return detail;
}
