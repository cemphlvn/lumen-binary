import type { DecisionPolicy } from "./decision.js";
import type { EntityKind, LumenEntity } from "./entity.js";
import type { WorldState } from "./world.js";

export type PluginType =
  | "intent"
  | "semantic"
  | "math_form"
  | "eml_search"
  | "optimizer"
  | "runtime"
  | "visualization"
  | "interpretation"
  | "ontology_bridge";

export type PluginManifest = {
  name: string;
  version: string;
  pluginType: PluginType;
  accepts: EntityKind[];
  produces: EntityKind[];
  supportedConcepts?: string[];
  decisionConstantsUsed?: string[];
  environmentVariablesRequired?: string[];
};

export type PluginContext = {
  world: WorldState;
  decisionPolicy: DecisionPolicy;
};

export type ValidationResult = {
  ok: boolean;
  errors: string[];
};

export interface LumenPlugin<I = unknown, O = unknown> {
  manifest: PluginManifest;
  canAccept(input: LumenEntity<I>, world: WorldState): boolean;
  transform(input: LumenEntity<I>, context: PluginContext): Promise<LumenEntity<O>>;
  validate?(output: LumenEntity<O>): ValidationResult;
  explain?(input: LumenEntity<I>, output: LumenEntity<O>): string;
}
