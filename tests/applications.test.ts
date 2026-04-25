import { describe, expect, it } from "vitest";
import { applicationCount, applicationsByDomain, PRACTICAL_APPLICATIONS } from "../src/ontology/applications.js";

describe("practical applications ontology", () => {
  it("contains at least 8 applications", () => {
    expect(applicationCount()).toBeGreaterThanOrEqual(8);
  });

  it("has stable shape per entry", () => {
    for (const app of PRACTICAL_APPLICATIONS) {
      expect(typeof app.id).toBe("string");
      expect(app.id.length).toBeGreaterThan(0);
      expect(app.title.length).toBeGreaterThan(0);
      expect(app.problem.length).toBeGreaterThan(0);
      expect(app.approach.length).toBeGreaterThan(0);
      expect(Array.isArray(app.exampleConcepts)).toBe(true);
      expect(Array.isArray(app.decisionEmphasis)).toBe(true);
    }
  });

  it("filters by domain", () => {
    const edu = applicationsByDomain("education");
    expect(edu.length).toBeGreaterThan(0);
    for (const a of edu) expect(a.domain).toBe("education");
  });
});
