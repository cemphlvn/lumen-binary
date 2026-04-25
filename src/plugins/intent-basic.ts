import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";

export type IntentContent = {
  utterance: string;
  explicitTarget?: string;
  commands?: string[];
};

export const IntentBasicPlugin: LumenPlugin<IntentContent, IntentContent> = {
  manifest: {
    name: "intent-basic",
    version: "0.1.0",
    pluginType: "intent",
    accepts: ["AgentIntent"],
    produces: ["AgentIntent"],
  },

  canAccept(input) {
    if (input.kind !== "AgentIntent") return false;
    const c = input.content as IntentContent;
    return c.utterance !== c.utterance?.trim().toLowerCase();
  },

  async transform(input) {
    const c = input.content;
    return createEntity({
      kind: "AgentIntent",
      content: {
        ...c,
        utterance: c.utterance.trim().toLowerCase(),
      },
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "intent-basic",
    });
  },
};
