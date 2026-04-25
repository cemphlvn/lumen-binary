import { describe, expect, it } from "vitest";
import { mse, scoreTree } from "../src/core/loss.js";
import { makeSamples, targetFromExpression } from "../src/core/samples.js";
import { variable } from "../src/core/tree.js";

describe("loss", () => {
  it("identity has zero MSE against identity target", () => {
    const samples = makeSamples(targetFromExpression("identity(x)"), [-1, 1], 11);
    const r = mse(variable("x"), samples);
    expect(r.stable).toBe(true);
    expect(r.mse).toBeLessThan(1e-12);
  });

  it("scoreTree applies penalties", () => {
    const samples = makeSamples(targetFromExpression("identity(x)"), [-1, 1], 11);
    const r = scoreTree(variable("x"), samples, {
      accuracy: 1,
      simplicity: 1,
      depth: 1,
      stability: 1,
    });
    expect(r.loss).toBeGreaterThanOrEqual(1);
  });
});
