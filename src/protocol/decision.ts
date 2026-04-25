export type DecisionPolicy = {
  accuracy: number;
  simplicity: number;
  depth: number;
  executability: number;
  interpretability: number;
  beauty: number;
  novelty: number;
  reproducibility: number;
  physicality: number;
};

export const DEFAULT_DECISION_POLICY: DecisionPolicy = {
  accuracy: 0.45,
  simplicity: 0.2,
  depth: 0.1,
  executability: 0.1,
  interpretability: 0.1,
  beauty: 0.03,
  novelty: 0.01,
  reproducibility: 0.01,
  physicality: 0,
};

export function policyForMode(mode?: string): DecisionPolicy {
  switch (mode) {
    case "education":
      return { ...DEFAULT_DECISION_POLICY, interpretability: 0.25, accuracy: 0.35 };
    case "benchmark":
      return { ...DEFAULT_DECISION_POLICY, accuracy: 0.65, novelty: 0.05 };
    case "art":
      return { ...DEFAULT_DECISION_POLICY, beauty: 0.2, accuracy: 0.3 };
    case "proof":
      return { ...DEFAULT_DECISION_POLICY, reproducibility: 0.2, accuracy: 0.4 };
    case "research":
      return { ...DEFAULT_DECISION_POLICY, novelty: 0.15, accuracy: 0.4 };
    default:
      return DEFAULT_DECISION_POLICY;
  }
}
