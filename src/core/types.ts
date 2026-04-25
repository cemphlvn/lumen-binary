export type VariableName = "x" | "y" | "z";

export type ConstNode = {
  kind: "const";
  value: number;
};

export type VarNode = {
  kind: "var";
  name: VariableName;
};

export type EMLCallNode = {
  kind: "eml";
  left: EMLTree;
  right: EMLTree;
};

export type EMLTree = ConstNode | VarNode | EMLCallNode;

export type EvalResult = {
  value: number;
  stable: boolean;
  error?: string;
};

export type SamplePoint = {
  input: Partial<Record<VariableName, number>>;
  expected: number;
};

export type SearchCandidate = {
  tree: EMLTree;
  loss: number;
  mse: number;
  nodes: number;
  depth: number;
  stable: boolean;
};

export type SearchMetrics = {
  candidateCount: number;
  prunedCount: number;
  cacheHits: number;
  cacheMisses: number;
  runtimeMs: number;
};
