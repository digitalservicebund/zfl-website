export interface LegendLane {
  id: string;
  label: string;
  fill: string;
  stroke: string;
}

// Reads the lanes of a rendered swimlane diagram, with the colors Mermaid's
// theme gave them. Needs the SVG to be in the document: the colors come from
// the diagram's own stylesheet, so only computed styles have them. Returns an
// empty list for diagrams without lanes.
export function extractLanes(svgEl: SVGSVGElement): LegendLane[] {
  // Pools contain lanes but aren't lanes themselves
  const laneEls = [...svgEl.querySelectorAll("g.cluster.swimlane:not(.pool)")];

  return (
    laneEls
      .map((laneEl) => {
        const body = laneEl.querySelector("rect.swimlane-body");
        const style = body ? getComputedStyle(body) : undefined;
        return {
          id: laneEl.getAttribute("data-id") ?? laneEl.id,
          label: laneEl.querySelector(".swimlane-label")?.textContent?.trim(),
          fill: style?.fill ?? "",
          stroke: style?.stroke ?? "",
        };
      })
      .filter((lane): lane is LegendLane => Boolean(lane.label))
      // Mermaid draws the lanes in reverse declaration order, so this puts
      // them back in the order they appear on screen
      .reverse()
  );
}
