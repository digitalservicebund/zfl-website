import type { NodeDetails } from "./_types";

/** IDs of the nodes whose references (their own or those of a detail item)
 * include a provision of any of `laws`, abbreviations like "PStG". */
export function nodesReferencingLaws(
  nodes: Record<string, NodeDetails>,
  laws: readonly string[],
): Set<string> {
  const keys = new Set<string>();
  for (const [key, { details, refs }] of Object.entries(nodes)) {
    const allRefs = [
      ...(refs ?? []),
      ...(Array.isArray(details)
        ? details.flatMap((item) => item.refs ?? [])
        : []),
    ];
    if (allRefs.some((ref) => laws.includes(ref.law))) keys.add(key);
  }
  return keys;
}
