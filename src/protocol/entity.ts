import { randomUUID } from "node:crypto";
import type { DecisionPolicy } from "./decision.js";
import type { Provenance } from "./provenance.js";
import type { RuntimeTrace } from "./trace.js";
import type { WorldState } from "./world.js";

export type EntityKind =
  | "BeingContext"
  | "AgentIntent"
  | "SemanticAttractor"
  | "MathematicalForm"
  | "OperationalPrimitive"
  | "EMLExpression"
  | "EMLDAG"
  | "ExecutableArtifact"
  | "RuntimeSignal"
  | "Interpretation";

export type OntologyRef = {
  name: "LFO" | "BFO" | "DOLCE" | "UFO" | "IAO" | string;
  version: string;
};

export type LumenEntity<TContent = unknown> = {
  id: string;
  kind: EntityKind;
  ontology: OntologyRef;
  content: TContent;
  world: WorldState;
  decisionPolicy?: DecisionPolicy;
  provenance: Provenance;
  trace: RuntimeTrace[];
};

export function createEntity<TContent>(params: {
  kind: EntityKind;
  content: TContent;
  world: WorldState;
  decisionPolicy?: DecisionPolicy;
  parent?: LumenEntity;
  createdBy: string;
}): LumenEntity<TContent> {
  return {
    id: `ent_${randomUUID()}`,
    kind: params.kind,
    ontology: { name: "LFO", version: "0.1" },
    content: params.content,
    world: params.world,
    decisionPolicy: params.decisionPolicy,
    provenance: {
      createdBy: params.createdBy,
      createdAt: new Date().toISOString(),
      parentId: params.parent?.id,
    },
    trace: params.parent?.trace ? [...params.parent.trace] : [],
  };
}
