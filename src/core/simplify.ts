import type { EMLTree } from "./types.js";

export function simplify(tree: EMLTree): EMLTree {
  if (tree.kind !== "eml") return tree;
  return {
    kind: "eml",
    left: simplify(tree.left),
    right: simplify(tree.right),
  };
}
