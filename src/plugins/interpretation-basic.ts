import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";
import type { RuntimeSignalContent } from "./runtime-js.js";

export type InterpretationContent = {
  summary: string;
  stable: boolean;
  unstableCount: number;
  sampleCount: number;
  preview: Array<[number, number]>;
};

export const InterpretationBasicPlugin: LumenPlugin<RuntimeSignalContent, InterpretationContent> = {
  manifest: {
    name: "interpretation-basic",
    version: "0.1.0",
    pluginType: "interpretation",
    accepts: ["RuntimeSignal"],
    produces: ["Interpretation"],
  },

  canAccept(input) {
    return input.kind === "RuntimeSignal";
  },

  async transform(input) {
    const stable = input.content.stable;
    const summary = stable
      ? "The compiled EML structure produced a stable runtime signal."
      : `The compiled EML structure produced ${input.content.unstableCount} unstable samples.`;
    return createEntity({
      kind: "Interpretation",
      content: {
        summary,
        stable,
        unstableCount: input.content.unstableCount,
        sampleCount: input.content.samples.length,
        preview: input.content.samples.slice(0, 8),
      },
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "interpretation-basic",
    });
  },
};
