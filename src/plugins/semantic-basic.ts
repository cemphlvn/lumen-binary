import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";
import type { IntentContent } from "./intent-basic.js";

export type SemanticAttractorContent = {
  concept: string;
  features: string[];
  candidateTargets: string[];
};

const RULES: Array<{ matches: (u: string) => boolean; build: () => SemanticAttractorContent }> = [
  {
    matches: (u) => u.includes("wave") || u.includes("oscillat"),
    build: () => ({
      concept: "wave",
      features: ["periodic", "continuous", "oscillatory", "phase-bearing"],
      candidateTargets: ["sin(x)", "cos(x)"],
    }),
  },
  {
    matches: (u) => u.includes("circle") || u.includes("rotation"),
    build: () => ({
      concept: "circle",
      features: ["closed", "curved", "constant-radius", "cyclic"],
      candidateTargets: ["pi", "sin(x)", "cos(x)"],
    }),
  },
  {
    matches: (u) => u.includes("growth") || u.includes("grow"),
    build: () => ({
      concept: "growth",
      features: ["monotonic", "increasing", "exponential-like"],
      candidateTargets: ["exp(x)"],
    }),
  },
  {
    matches: (u) => u.includes("decay") || u.includes("damp"),
    build: () => ({
      concept: "decay",
      features: ["monotonic", "decreasing", "exponential-like"],
      candidateTargets: ["exp(x)"],
    }),
  },
  {
    matches: (u) => u.includes("pi") || u.includes("π"),
    build: () => ({
      concept: "pi",
      features: ["constant", "closure", "circle-ratio"],
      candidateTargets: ["pi"],
    }),
  },
  {
    matches: (u) => u.includes("identity") || u.includes("line"),
    build: () => ({
      concept: "identity",
      features: ["linear", "monotonic"],
      candidateTargets: ["identity(x)"],
    }),
  },
];

export const SemanticBasicPlugin: LumenPlugin<IntentContent, SemanticAttractorContent> = {
  manifest: {
    name: "semantic-basic",
    version: "0.1.0",
    pluginType: "semantic",
    accepts: ["AgentIntent"],
    produces: ["SemanticAttractor"],
    supportedConcepts: ["wave", "circle", "growth", "decay", "pi", "identity"],
  },

  canAccept(input) {
    return input.kind === "AgentIntent";
  },

  async transform(input) {
    const utterance = input.content.utterance;
    const explicit = input.content.explicitTarget;

    let attractor: SemanticAttractorContent;

    if (explicit) {
      attractor = {
        concept: explicit,
        features: ["explicit-target"],
        candidateTargets: [explicit],
      };
    } else {
      const rule = RULES.find((r) => r.matches(utterance));
      attractor = rule
        ? rule.build()
        : {
            concept: "unknown",
            features: [],
            candidateTargets: ["identity(x)"],
          };
    }

    return createEntity({
      kind: "SemanticAttractor",
      content: attractor,
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "semantic-basic",
    });
  },
};
