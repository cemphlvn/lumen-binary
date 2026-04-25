export const LFO_VERSION = "0.1";

export const LFO_CLASSES: Record<string, string> = {
  BeingContext: "Background condition under which something can appear-as something.",
  WorldState: "Field of constraints, affordances, media, and budgets.",
  AgentIntent: "Agent-relative orientation toward a desired form.",
  SemanticAttractor: "Cluster of features evoked by an intention.",
  MathematicalForm: "Formal structure extracted from semantic meaning.",
  OperationalPrimitive: "Machine-executable transformation unit.",
  EMLExpression: "Tree composed of the EML primitive.",
  EMLDAG: "Optimized DAG representation of an EML expression.",
  ExecutableArtifact: "Stabilized operation-structure ready for execution.",
  RuntimeSignal: "Observable output produced by execution.",
  Interpretation: "Return of the signal into human meaning.",
};

export const LFO_RELATIONS: Array<{
  name: string;
  domain: string;
  range: string;
  description: string;
}> = [
  { name: "evokes", domain: "AgentIntent", range: "SemanticAttractor", description: "intent activates attractor" },
  { name: "constrains", domain: "SemanticAttractor", range: "MathematicalForm", description: "attractor narrows form" },
  { name: "approximatedBy", domain: "MathematicalForm", range: "EMLExpression", description: "form approximated by EML" },
  { name: "optimizedInto", domain: "EMLExpression", range: "EMLDAG", description: "tree compiled into DAG" },
  { name: "executedAs", domain: "EMLDAG", range: "RuntimeSignal", description: "DAG produces signal" },
  { name: "interpretedAs", domain: "RuntimeSignal", range: "Interpretation", description: "signal returns as meaning" },
];
