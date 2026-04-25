import { createEntity, type LumenEntity } from "../protocol/entity.js";
import type { LumenSourceFile } from "./ast.js";

export function lowerSourceToInitialEntity(source: LumenSourceFile): LumenEntity {
  return createEntity({
    kind: "AgentIntent",
    content: {
      utterance: source.intent.utterance,
      explicitTarget: source.target.expression || undefined,
      commands: source.commands,
      compile: source.compile,
    },
    world: {
      targetDomain: source.world.domain,
      precisionBudget: source.world.precision,
      maxTreeDepth: source.world.maxDepth,
      sampleCount: source.world.sampleCount,
      runtimeBackend: source.world.backend,
      visualMode: source.world.visual,
      userIntent: source.world.mode,
      mediumConstraint: source.world.medium,
    },
    decisionPolicy: source.policy,
    createdBy: "lumen-parser",
  });
}
