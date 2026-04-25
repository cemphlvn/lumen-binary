import { describe, expect, it } from "vitest";
import { dagNodeCount, treeToDAG } from "../src/core/dag.js";
import { callEML, constOne, variable } from "../src/core/tree.js";

describe("DAG", () => {
  it("interns shared subtrees", () => {
    const x = variable("x");
    const tree = callEML(x, x);
    const dag = treeToDAG(tree);
    expect(dagNodeCount(dag)).toBe(2);
  });

  it("preserves distinct subtrees", () => {
    const tree = callEML(constOne(), variable("x"));
    const dag = treeToDAG(tree);
    expect(dagNodeCount(dag)).toBe(3);
  });
});
