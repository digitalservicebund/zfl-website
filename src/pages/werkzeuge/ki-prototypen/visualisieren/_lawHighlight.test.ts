import { describe, expect, it } from "vitest";
import { nodesReferencingLaws } from "./_lawHighlight.ts";
import type { NodeDetails } from "./_types";

const ref = (law: string) => ({ label: `§1 ${law}`, href: "", law });

const nodes: Record<string, NodeDetails> = {
  own: { details: "Text", refs: [ref("PStG")] },
  item: { details: [{ text: "Punkt", refs: [ref("BEEG")] }, { text: "x" }] },
  both: {
    details: [{ text: "Punkt", refs: [ref("PStG")] }],
    refs: [ref("BEEG")],
  },
  none: { details: "ohne Verweise" },
};

describe("nodesReferencingLaws", () => {
  it("finds refs of the node and of its detail items", () => {
    expect(nodesReferencingLaws(nodes, ["PStG"])).toEqual(
      new Set(["own", "both"]),
    );
    expect(nodesReferencingLaws(nodes, ["BEEG"])).toEqual(
      new Set(["item", "both"]),
    );
  });

  it("combines several laws", () => {
    expect(nodesReferencingLaws(nodes, ["PStG", "BEEG"])).toEqual(
      new Set(["own", "item", "both"]),
    );
  });

  it("is empty for a law no node references", () => {
    expect(nodesReferencingLaws(nodes, ["EStG"]).size).toBe(0);
  });
});
