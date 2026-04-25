import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";
import type { RuntimeSignalContent } from "./runtime-js.js";

export type InterpretationLightGateContent = {
  title: string;
  summary: string;
  visualMode: "light_gate";
  signalPreview: Array<[number, number]>;
};

export const VisualLightGatePlugin: LumenPlugin<RuntimeSignalContent, InterpretationLightGateContent> = {
  manifest: {
    name: "visual-lightgate",
    version: "0.1.0",
    pluginType: "visualization",
    accepts: ["RuntimeSignal"],
    produces: ["Interpretation"],
  },

  canAccept(input, world) {
    return input.kind === "RuntimeSignal" && world.visualMode === "light_gate";
  },

  async transform(input) {
    return createEntity({
      kind: "Interpretation",
      content: {
        title: "Light-Gate Signal",
        summary:
          "Each EML node is rendered as a two-input transformation gate; the DAG was executed and sampled.",
        visualMode: "light_gate",
        signalPreview: input.content.samples.slice(0, 16),
      },
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "visual-lightgate",
    });
  },
};
