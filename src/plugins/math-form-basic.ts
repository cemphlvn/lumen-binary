import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";
import type { SemanticAttractorContent } from "./semantic-basic.js";

export type MathematicalFormContent = {
  expression: string;
  domain: [number, number];
  sampleCount: number;
};

export const MathFormBasicPlugin: LumenPlugin<SemanticAttractorContent, MathematicalFormContent> = {
  manifest: {
    name: "math-form-basic",
    version: "0.1.0",
    pluginType: "math_form",
    accepts: ["SemanticAttractor"],
    produces: ["MathematicalForm"],
  },

  canAccept(input) {
    return input.kind === "SemanticAttractor";
  },

  async transform(input) {
    const expression = input.content.candidateTargets[0] ?? "identity(x)";
    return createEntity({
      kind: "MathematicalForm",
      content: {
        expression,
        domain: input.world.targetDomain ?? [-Math.PI, Math.PI],
        sampleCount: input.world.sampleCount ?? 64,
      },
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "math-form-basic",
    });
  },
};
