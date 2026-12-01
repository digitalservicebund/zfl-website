// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { extractLanes } from "./_diagramLegend.ts";

// Mimics the lane structure of mermaid's swimlane SVG output, with the lanes
// in reverse declaration order like mermaid draws them. Colors are inline
// here: jsdom doesn't apply the attribute selectors of mermaid's stylesheet.
function mountSvg(lanes: { id: string; label: string; classes?: string }[]) {
  const laneEls = [...lanes]
    .reverse()
    .map(
      ({ id, label, classes }) =>
        `<g class="cluster ${classes ?? "swimlane"}" id="mermaid-diagram-0-${id}" data-id="${id}">
          <rect class="swimlane-body" style="fill: rgb(1, 2, 3); stroke: rgb(4, 5, 6)"></rect>
          <rect class="swimlane-title"></rect>
          <g class="cluster-label swimlane-label"><foreignObject><div><span> ${label} </span></div></foreignObject></g>
        </g>`,
    )
    .join("");
  document.body.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg"><g class="clusters">${laneEls}</g></svg>`;
  return document.querySelector("svg") as SVGSVGElement;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("extractLanes", () => {
  it("returns the lanes in declaration order with their labels and colors", () => {
    const svgEl = mountSvg([
      { id: "AG", label: "Arbeitgeber" },
      { id: "BR", label: "Betriebsrat" },
      { id: "AfA", label: "Agentur für Arbeit" },
    ]);

    expect(extractLanes(svgEl)).toEqual([
      {
        id: "AG",
        label: "Arbeitgeber",
        fill: "rgb(1, 2, 3)",
        stroke: "rgb(4, 5, 6)",
      },
      {
        id: "BR",
        label: "Betriebsrat",
        fill: "rgb(1, 2, 3)",
        stroke: "rgb(4, 5, 6)",
      },
      {
        id: "AfA",
        label: "Agentur für Arbeit",
        fill: "rgb(1, 2, 3)",
        stroke: "rgb(4, 5, 6)",
      },
    ]);
  });

  it("ignores pools and other clusters", () => {
    const svgEl = mountSvg([
      { id: "P", label: "Pool", classes: "pool swimlane" },
      { id: "G", label: "Gruppe", classes: "subgraph" },
      { id: "AG", label: "Arbeitgeber" },
    ]);

    expect(extractLanes(svgEl).map((lane) => lane.id)).toEqual(["AG"]);
  });

  it("returns no lanes for diagrams without lanes", () => {
    document.body.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg"><g class="node"></g></svg>`;
    const svgEl = document.querySelector("svg") as SVGSVGElement;

    expect(extractLanes(svgEl)).toEqual([]);
  });
});
