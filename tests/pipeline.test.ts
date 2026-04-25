import { describe, expect, it } from "vitest";
import { compileMeaningToSignal } from "../src/compiler/compile.js";

describe("end-to-end pipeline", () => {
  it("compiles 'make a wave' to an Interpretation", async () => {
    const result = await compileMeaningToSignal({
      utterance: "make a wave",
      world: { maxTreeDepth: 2, sampleCount: 16 },
    });
    expect(result.final.kind).toBe("Interpretation");
    expect(result.states.map((s) => s.kind)).toEqual([
      "AgentIntent",
      "SemanticAttractor",
      "MathematicalForm",
      "EMLExpression",
      "EMLDAG",
      "RuntimeSignal",
      "Interpretation",
    ]);
    expect(result.sustainabilityTrace.runtimeMs).toBeGreaterThanOrEqual(0);
  });

  it("compiles 'show me pi' through the full chain", async () => {
    const result = await compileMeaningToSignal({
      utterance: "show me pi",
      world: { maxTreeDepth: 2, sampleCount: 8, targetDomain: [0, 1] },
    });
    expect(result.final.kind).toBe("Interpretation");
    const eml = result.states.find((s) => s.kind === "EMLExpression");
    expect(eml).toBeDefined();
  });
});
