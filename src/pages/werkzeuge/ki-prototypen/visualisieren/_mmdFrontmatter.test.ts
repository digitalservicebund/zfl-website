import { describe, expect, it } from "vitest";
import { parseMmdFrontmatter } from "./_mmdFrontmatter.ts";

describe("parseMmdFrontmatter", () => {
  it("returns the source unchanged without frontmatter", () => {
    expect(parseMmdFrontmatter("flowchart TD\n  a")).toEqual({
      summary: "",
      nodes: {},
      body: "flowchart TD\n  a",
    });
  });

  it("parses the summary and node details", () => {
    const source = `---
summary: "Ein \\"Ablauf\\"."
nodes: {
  "reg": {
    "details": "durch die Aufnahmeeinrichtung",
    "refs": [{ "label": "§13a", "href": "https://example.org#art-z13a" }]
  }
}
---
flowchart TD
  reg["Registrierung"]`;

    expect(parseMmdFrontmatter(source)).toEqual({
      summary: 'Ein "Ablauf".',
      nodes: {
        reg: {
          details: "durch die Aufnahmeeinrichtung",
          refs: [{ label: "§13a", href: "https://example.org#art-z13a" }],
        },
      },
      body: 'flowchart TD\n  reg["Registrierung"]',
    });
  });

  it("ignores invalid node details", () => {
    const source = `---
summary: "S"
nodes: { reg: "unquoted key" }
---
flowchart TD`;
    expect(parseMmdFrontmatter(source).nodes).toEqual({});
  });
});
