export type RuntimeBackend = "typescript" | "wasm" | "rust" | "gpu" | "optical_sim";
export type VisualMode = "tree" | "dag" | "light_gate" | "waveform";
export type UserIntent = "education" | "research" | "art" | "benchmark" | "proof";
export type MediumConstraint = "digital" | "analog" | "photonic" | "symbolic";

export type WorldState = {
  targetDomain?: [number, number];
  precisionBudget?: number;
  computeBudgetMs?: number;
  maxTreeDepth?: number;
  sampleCount?: number;
  runtimeBackend?: RuntimeBackend;
  visualMode?: VisualMode;
  userIntent?: UserIntent;
  mediumConstraint?: MediumConstraint;
};

export const DEFAULT_WORLD: WorldState = {
  targetDomain: [-Math.PI, Math.PI],
  precisionBudget: 0.001,
  computeBudgetMs: 4_000,
  maxTreeDepth: 3,
  sampleCount: 64,
  runtimeBackend: "typescript",
  visualMode: "waveform",
  userIntent: "education",
  mediumConstraint: "digital",
};
