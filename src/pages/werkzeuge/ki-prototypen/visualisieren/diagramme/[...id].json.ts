// The part of each stored diagram that pages fetch on demand (mermaid
// source, node details), one static JSON file per diagram, e.g.
// diagramme/KSchG/klagefristen.json. Keeps it out of the island props.

import type { APIRoute, GetStaticPaths } from "astro";
import { toDetail } from "../_diagramModel.ts";
import { loadDiagrams } from "../_diagrams.ts";
import type { DiagramDetail } from "../_types";

export const getStaticPaths = (async () => {
  const { diagrams } = await loadDiagrams();
  return diagrams.map((diagram) => ({
    params: { id: diagram.id },
    props: { detail: toDetail(diagram) },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ detail: DiagramDetail }> = ({ props }) =>
  Response.json(props.detail);
