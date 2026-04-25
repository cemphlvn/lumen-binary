import { evalTree } from "./eval.js";
import { countNodes, depth } from "./tree.js";
import type { EMLTree, SamplePoint } from "./types.js";

export type LossWeights = {
  accuracy: number;
  simplicity: number;
  depth: number;
  stability: number;
};

export type LossReport = {
  loss: number;
  mse: number;
  stable: boolean;
};

const INSTABILITY_PENALTY = 1_000_000;

export function mse(tree: EMLTree, samples: SamplePoint[]): LossReport {
  let total = 0;
  let stable = true;
  for (const sample of samples) {
    const r = evalTree(tree, sample.input);
    if (!r.stable || !Number.isFinite(r.value)) {
      stable = false;
      total += INSTABILITY_PENALTY;
      continue;
    }
    const diff = r.value - sample.expected;
    total += diff * diff;
  }
  const m = total / Math.max(1, samples.length);
  return { loss: m, mse: m, stable };
}

export function scoreTree(
  tree: EMLTree,
  samples: SamplePoint[],
  weights: LossWeights,
): LossReport {
  const acc = mse(tree, samples);
  const nodes = countNodes(tree);
  const d = depth(tree);
  const stabilityPenalty = acc.stable ? 0 : 1000;
  const loss =
    weights.accuracy * acc.mse +
    weights.simplicity * nodes +
    weights.depth * d +
    weights.stability * stabilityPenalty;
  return { loss, mse: acc.mse, stable: acc.stable };
}
