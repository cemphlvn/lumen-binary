import { describe, expect, it } from "vitest";
import { parseLumen } from "../src/language/parser.js";

const EXAMPLE = `intent "make a wave"

world {
  domain: [-3.14159, 3.14159]
  precision: 0.01
  max_depth: 3
  sample_count: 64
  backend: "typescript"
  visual: "waveform"
  mode: "education"
  medium: "digital"
}

policy {
  accuracy: 0.5
}

target sin(x)

compile eml {
  search: "enumerative"
  cache: true
}

run
explain
`;

describe("parseLumen", () => {
  it("parses a full source file", () => {
    const ast = parseLumen(EXAMPLE);
    expect(ast.intent.utterance).toBe("make a wave");
    expect(ast.world.maxDepth).toBe(3);
    expect(ast.world.sampleCount).toBe(64);
    expect(ast.target.expression).toBe("sin(x)");
    expect(ast.compile.primitive).toBe("eml");
    expect(ast.compile.search).toBe("enumerative");
    expect(ast.commands).toContain("run");
    expect(ast.commands).toContain("explain");
  });

  it("supports comments", () => {
    const src = `# top
intent "x"
world { domain: [0, 1] }
policy { accuracy: 1 }
target x
compile eml { search: "enumerative" }
run`;
    const ast = parseLumen(src);
    expect(ast.intent.utterance).toBe("x");
  });
});
