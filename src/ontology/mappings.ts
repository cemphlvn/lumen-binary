export type OntologyMappingRule = {
  source: string;
  target: string;
  note?: string;
};

export type OntologyMapping = {
  from: string;
  to: string;
  mappings: OntologyMappingRule[];
};

export const DOLCE_TO_LFO: OntologyMapping = {
  from: "DOLCE",
  to: "LFO",
  mappings: [
    { source: "Description", target: "SemanticAttractor" },
    { source: "Quality", target: "SemanticFeature" },
    { source: "Perdurant", target: "Process" },
    { source: "Endurant", target: "ExecutableArtifact" },
  ],
};

export const IAO_TO_LFO: OntologyMapping = {
  from: "IAO",
  to: "LFO",
  mappings: [
    { source: "InformationContentEntity", target: "ExecutableArtifact" },
    { source: "DirectiveInformationEntity", target: "DecisionPolicy" },
    { source: "DataItem", target: "RuntimeSignal" },
  ],
};

export const BFO_TO_LFO: OntologyMapping = {
  from: "BFO",
  to: "LFO",
  mappings: [
    { source: "Continuant", target: "ExecutableArtifact" },
    { source: "Occurrent", target: "RuntimeSignal" },
    { source: "Process", target: "OperationalPrimitive" },
  ],
};

export const ALL_MAPPINGS: OntologyMapping[] = [DOLCE_TO_LFO, IAO_TO_LFO, BFO_TO_LFO];
