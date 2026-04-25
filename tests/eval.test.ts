import { describe, expect, it } from "vitest";
import { evalTree } from "../src/core/eval.js";
import { callEML, constOne, variable } from "../src/core/tree.js";

describe("evalTree", () => {
  it("evaluates const", () => {
    expect(evalTree(constOne(), {})).toEqual({ value: 1, stable: true });
  });

  it("evaluates var with env", () => {
    const r = evalTree(variable("x"), { x: 2 });
    expect(r.stable).toBe(true);
    expect(r.value).toBe(2);
  });

  it("flags missing var", () => {
    const r = evalTree(variable("x"), {});
    expect(r.stable).toBe(false);
    expect(r.error).toBe("missing-var-x");
  });

  it("propagates instability through eml", () => {
    const t = callEML(variable("x"), constOne());
    const r = evalTree(t, {});
    expect(r.stable).toBe(false);
  });

  it("computes eml(1, 1) = e - 0 = e", () => {
    const t = callEML(constOne(), constOne());
    const r = evalTree(t, {});
    expect(r.stable).toBe(true);
    expect(r.value).toBeCloseTo(Math.E, 12);
  });
});
