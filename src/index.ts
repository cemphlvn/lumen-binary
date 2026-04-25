export * from "./core/types.js";
export { eml } from "./core/eml.js";
export { evalTree, evalTreeOverDomain } from "./core/eval.js";
export {
  callEML,
  cloneTree,
  constNode,
  constOne,
  countNodes,
  depth,
  hashTree,
  treeToString,
  variable,
} from "./core/tree.js";
export { mse, scoreTree, type LossReport, type LossWeights } from "./core/loss.js";
export { makeSamples, targetFromExpression } from "./core/samples.js";
export { dagNodeCount, treeToDAG, type DAGNode, type EMLDAG, type NodeId } from "./core/dag.js";
export { simplify } from "./core/simplify.js";

export { createEntity, type EntityKind, type LumenEntity, type OntologyRef } from "./protocol/entity.js";
export { DEFAULT_WORLD, type WorldState } from "./protocol/world.js";
export { DEFAULT_DECISION_POLICY, policyForMode, type DecisionPolicy } from "./protocol/decision.js";
export type { Provenance } from "./protocol/provenance.js";
export type { RuntimeTrace } from "./protocol/trace.js";
export { traced } from "./protocol/trace.js";
export type { LumenPlugin, PluginContext, PluginManifest, PluginType, ValidationResult } from "./protocol/plugin.js";
export { ProtocolRouter } from "./protocol/router.js";
export { validateEntity } from "./protocol/validator.js";

export { LFO_CLASSES, LFO_RELATIONS, LFO_VERSION } from "./ontology/lfo.js";
export {
  ALL_MAPPINGS,
  BFO_TO_LFO,
  DOLCE_TO_LFO,
  IAO_TO_LFO,
  type OntologyMapping,
  type OntologyMappingRule,
} from "./ontology/mappings.js";
export {
  PRACTICAL_APPLICATIONS,
  applicationCount,
  applicationsByDomain,
  type ApplicationDomain,
  type LumenApplication,
} from "./ontology/applications.js";

export { compileMeaningToSignal, type CompileMeaningParams, type CompileResult } from "./compiler/compile.js";
export { runPipeline } from "./compiler/pipeline.js";
export { defaultPlugins } from "./compiler/registry.js";

export {
  estimateCarbonGCO2e,
  estimateEnergyWh,
} from "./sustainability/estimate.js";
export {
  makeSustainabilityTrace,
  type SustainabilityTrace,
} from "./sustainability/trace.js";

export { parseLumen } from "./language/parser.js";
export { lowerSourceToInitialEntity } from "./language/lower-to-ir.js";
