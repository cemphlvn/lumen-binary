import type { DecisionPolicy } from "../protocol/decision.js";
import type { MediumConstraint, RuntimeBackend, UserIntent, VisualMode } from "../protocol/world.js";

export type IntentBlock = { utterance: string };

export type WorldBlock = {
  domain: [number, number];
  precision: number;
  maxDepth: number;
  sampleCount: number;
  backend: RuntimeBackend;
  visual: VisualMode;
  mode: UserIntent;
  medium: MediumConstraint;
};

export type PolicyBlock = DecisionPolicy;

export type TargetBlock = { expression: string };

export type CompileBlock = {
  primitive: "eml";
  search: "known" | "enumerative" | "evolutionary" | "hybrid";
  cache: boolean;
  carbonAware: boolean;
};

export type Command = "run" | "explain" | "visualize" | "emit" | "compile";

export type LumenSourceFile = {
  intent: IntentBlock;
  world: WorldBlock;
  policy: PolicyBlock;
  target: TargetBlock;
  compile: CompileBlock;
  commands: Command[];
};
