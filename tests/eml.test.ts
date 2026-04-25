import { describe, expect, it } from "vitest";
import { eml } from "../src/core/eml.js";

describe("eml primitive", () => {
  it("computes exp(0) - ln(1) = 1", () => {
    const r = eml(0, 1);
    expect(r.stable).toBe(true);
    expect(r.value).toBeCloseTo(1, 12);
  });

  it("computes exp(1) - ln(1) = e", () => {
    const r = eml(1, 1);
    expect(r.stable).toBe(true);
    expect(r.value).toBeCloseTo(Math.E, 12);
  });

  it("rejects y <= 0 with log-domain-error", () => {
    const r = eml(0, 0);
    expect(r.stable).toBe(false);
    expect(r.error).toBe("log-domain-error");
  });

  it("rejects negative y", () => {
    const r = eml(0, -1);
    expect(r.stable).toBe(false);
    expect(r.error).toBe("log-domain-error");
  });

  it("rejects non-finite inputs", () => {
    expect(eml(NaN, 1).stable).toBe(false);
    expect(eml(0, NaN).stable).toBe(false);
    expect(eml(Infinity, 1).stable).toBe(false);
  });

  it("rejects exp overflow", () => {
    const r = eml(1000, 1);
    expect(r.stable).toBe(false);
    expect(r.error).toBe("exp-overflow");
  });
});
