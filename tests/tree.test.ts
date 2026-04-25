import { describe, expect, it } from "vitest";
import { callEML, constOne, countNodes, depth, hashTree, treeToString, variable } from "../src/core/tree.js";

describe("tree utilities", () => {
  it("counts nodes", () => {
    const t = callEML(constOne(), variable("x"));
    expect(countNodes(t)).toBe(3);
  });

  it("computes depth", () => {
    const t = callEML(callEML(constOne(), variable("x")), constOne());
    expect(depth(t)).toBe(2);
  });

  it("renders canonical strings", () => {
    const t = callEML(constOne(), variable("x"));
    expect(treeToString(t)).toBe("eml(1,x)");
    expect(hashTree(t)).toBe("eml(1,x)");
  });
});
