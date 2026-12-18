import { describe, expect, it } from "vitest";
import {
  buildDiagram,
  extractMermaid,
  resolveRefHref,
  toExamples,
  type Law,
} from "./_diagramModel.ts";
import { diagramFrontmatter } from "./_types";

const kschg: Law = {
  id: "KSchG",
  abbreviation: "KSchG",
  title: "Kündigungsschutzgesetz",
  source: "eli/bund/bgbl-1/1951/s499",
  owners: ["BMAS"],
};
const pstg: Law = {
  id: "PStG",
  abbreviation: "PStG",
  title: "Personenstandsgesetz",
  source: "https://www.gesetze-im-internet.de/pstg/",
  owners: ["BMI"],
};
const beeg: Law = {
  id: "BEEG",
  abbreviation: "BEEG",
  title: "Gesetz zum Elterngeld und zur Elternzeit",
  source: "eli/bund/bgbl-1/2006/s2748",
  owners: ["BMBFSFJ"],
};
const lawsById = new Map([kschg, pstg, beeg].map((law) => [law.id, law]));

const fence = (mermaid: string) => "```mermaid\n" + mermaid + "```\n";
const twoNodes = fence('flowchart TD\n  a["A"] --> b["B"]\n');

function frontmatter(data: Record<string, unknown>) {
  return diagramFrontmatter.parse({
    name: "Test",
    visType: "flowchart",
    summary: "Zusammenfassung",
    ...data,
  });
}

describe("resolveRefHref", () => {
  it("adds the anchor to a RIS ELI", () => {
    expect(resolveRefHref(kschg, "#art-z4_abs-z")).toBe(
      "https://testphase.rechtsinformationen.bund.de/gesetze/eli/bund/bgbl-1/1951/s499#art-z4_abs-z",
    );
  });

  it("resolves a path against a URL source", () => {
    expect(resolveRefHref(pstg, "__18.html")).toBe(
      "https://www.gesetze-im-internet.de/pstg/__18.html",
    );
  });

  it("resolves an anchor against a URL source", () => {
    const dsgvo = {
      ...pstg,
      source: "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu",
    };
    expect(resolveRefHref(dsgvo, "#005.001")).toBe(
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu#005.001",
    );
  });

  it("links the law itself without a position", () => {
    expect(resolveRefHref(pstg, "")).toBe(
      "https://www.gesetze-im-internet.de/pstg/",
    );
  });
});

describe("extractMermaid", () => {
  it("returns the content of the single mermaid fence", () => {
    expect(extractMermaid(twoNodes, "x")).toBe(
      'flowchart TD\n  a["A"] --> b["B"]\n',
    );
  });

  it("rejects bodies with no, several or extra content", () => {
    expect(() => extractMermaid("text", "x")).toThrow(/genau einen/);
    expect(() => extractMermaid(twoNodes + twoNodes, "x")).toThrow(
      /gefunden: 2/,
    );
    expect(() => extractMermaid(twoNodes + "Notiz", "x")).toThrow(/außerhalb/);
  });
});

describe("buildDiagram", () => {
  it("resolves refs of a single-law diagram without naming the law", () => {
    const diagram = buildDiagram(
      "KSchG/test",
      frontmatter({
        laws: ["KSchG"],
        articles: ["§4"],
        nodes: { a: { refs: [{ label: "§4", at: "#art-z4_abs-z" }] } },
      }),
      twoNodes,
      lawsById,
    );
    expect(diagram.articles).toEqual(["§4"]);
    expect(diagram.nodes.a.refs).toEqual([
      {
        label: "§4",
        href: resolveRefHref(kschg, "#art-z4_abs-z"),
        law: "KSchG",
      },
    ]);
  });

  it("names the law in labels of a cross-law diagram", () => {
    const diagram = buildDiagram(
      "Lebenslagen/test",
      frontmatter({
        laws: ["PStG", "BEEG"],
        group: "Lebenslagen",
        articles: [{ law: "PStG", label: "§18" }],
        nodes: {
          a: {
            details: [
              {
                text: "Anzeige",
                refs: [{ law: "PStG", label: "§18 I", at: "__18.html" }],
              },
            ],
          },
          b: { refs: [{ law: "BEEG", label: "§7 I", at: "#art-z7_abs-z1" }] },
        },
      }),
      twoNodes,
      lawsById,
    );
    expect(diagram.articles).toEqual(["§18 PStG"]);
    expect(diagram.nodes.a.details).toEqual([
      {
        text: "Anzeige",
        refs: [
          {
            label: "§18 I PStG",
            href: "https://www.gesetze-im-internet.de/pstg/__18.html",
            law: "PStG",
          },
        ],
      },
    ]);
    expect(diagram.nodes.b.refs?.[0].label).toBe("§7 I BEEG");
  });

  it.each([
    ["an unknown law", { laws: ["XYZ"] }, twoNodes, /unbekanntes Gesetz "XYZ"/],
    [
      "a ref to a law the diagram doesn't list",
      {
        laws: ["KSchG"],
        nodes: { a: { refs: [{ law: "PStG", label: "§1" }] } },
      },
      twoNodes,
      /"PStG" steht nicht in `laws`/,
    ],
    [
      "a ref without law in a cross-law diagram",
      { laws: ["PStG", "BEEG"], nodes: { a: { refs: [{ label: "§1" }] } } },
      twoNodes,
      /`law` fehlt/,
    ],
    [
      "a plain article label in a cross-law diagram",
      { laws: ["PStG", "BEEG"], articles: ["§1"] },
      twoNodes,
      /als \{ law, label \}/,
    ],
    [
      "details for a node that isn't in the diagram",
      { laws: ["KSchG"], nodes: { c: { details: "?" } } },
      twoNodes,
      /unbekannten Knoten "c"/,
    ],
    [
      "duplicate labels in one list",
      {
        laws: ["KSchG"],
        nodes: { a: { refs: [{ label: "§4" }, { label: "§4", at: "x" }] } },
      },
      twoNodes,
      /„§4“ doppelt/,
    ],
    [
      "links in the diagram",
      { laws: ["KSchG"] },
      fence("flowchart TD\n  a[\"<a href='{{ELI}}'>A</a>\"]\n"),
      /Links gehören in `refs`/,
    ],
  ])("rejects %s", (_, data, body, error) => {
    expect(() =>
      buildDiagram("x/test", frontmatter(data), body, lawsById),
    ).toThrow(error);
  });
});

describe("toExamples", () => {
  const single = buildDiagram(
    "KSchG/a",
    frontmatter({
      name: "Klagefristen",
      laws: ["KSchG"],
      order: 1,
      nodes: { a: { details: "geheim" } },
    }),
    twoNodes,
    lawsById,
  );
  const first = buildDiagram(
    "KSchG/b",
    frontmatter({ name: "Anwendbarkeit", laws: ["KSchG"], order: 0 }),
    twoNodes,
    lawsById,
  );
  const crossLaw = buildDiagram(
    "Lebenslagen/geburt",
    frontmatter({
      name: "Geburt eines Kindes",
      laws: ["PStG", "BEEG"],
      group: "Lebenslagen",
    }),
    twoNodes,
    lawsById,
  );
  const examples = toExamples([single, first, crossLaw], [kschg, pstg, beeg]);

  it("lists each law with diagrams, and each group", () => {
    expect(examples.map(({ short }) => short)).toEqual([
      "BEEG",
      "KSchG",
      "Lebenslagen",
      "PStG",
    ]);
  });

  it("orders a law's own diagrams by `order`", () => {
    const kschgExample = examples.find(({ short }) => short === "KSchG");
    expect(kschgExample?.visOptions.map(({ diagram }) => diagram)).toEqual([
      "KSchG/b",
      "KSchG/a",
    ]);
  });

  it("lists a cross-law diagram under each law and its group", () => {
    for (const short of ["BEEG", "PStG", "Lebenslagen"]) {
      const example = examples.find((e) => e.short === short);
      expect(example?.visOptions.map(({ diagram }) => diagram)).toContain(
        "Lebenslagen/geburt",
      );
    }
  });

  it("gives a group its laws' owners and no source", () => {
    const group = examples.find(({ short }) => short === "Lebenslagen");
    expect(group?.owners).toEqual(["BMI", "BMBFSFJ"]);
    expect(group?.source).toBeUndefined();
  });

  // The examples are island props, serialized into every wizard page: the
  // diagrams themselves must stay in their per-diagram JSON files.
  it("leaves node details and mermaid source out", () => {
    const serialized = JSON.stringify(examples);
    expect(serialized).not.toContain("geheim");
    expect(serialized).not.toContain("flowchart TD");
    expect(serialized).not.toMatch(/"(nodes|mermaid|summary)"/);
  });
});
