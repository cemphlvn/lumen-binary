import { mse, scoreTree } from "../core/loss.js";
import { makeSamples, targetFromExpression } from "../core/samples.js";
import { callEML, constOne, countNodes, depth, hashTree, variable } from "../core/tree.js";
import type { EMLTree, SearchCandidate, SearchMetrics } from "../core/types.js";
import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";
import type { MathematicalFormContent } from "./math-form-basic.js";

export type EMLExpressionContent = {
  tree: EMLTree;
  treeCanonical: string;
  loss: number;
  mse: number;
  nodes: number;
  depthValue: number;
  stable: boolean;
  searchMethod: "enumerative" | "evolutionary" | "known" | "hybrid";
  metrics: SearchMetrics;
};

const KNOWN: Record<string, EMLTree> = {
  "identity(x)": variable("x"),
  x: variable("x"),
  "1": constOne(),
};

function generateBeam(maxDepth: number, beamWidth: number): EMLTree[] {
  const byDepth: EMLTree[][] = [];
  byDepth[0] = [constOne(), variable("x")];
  const seen = new Set<string>(byDepth[0].map(hashTree));

  for (let d = 1; d <= maxDepth; d++) {
    const trees: EMLTree[] = [];
    for (let lDepth = 0; lDepth < d; lDepth++) {
      for (let rDepth = 0; rDepth < d; rDepth++) {
        const lefts = byDepth[lDepth] ?? [];
        const rights = byDepth[rDepth] ?? [];
        for (const l of lefts) {
          for (const r of rights) {
            const t = callEML(l, r);
            const h = hashTree(t);
            if (seen.has(h)) continue;
            seen.add(h);
            trees.push(t);
            if (trees.length >= beamWidth * 8) break;
          }
          if (trees.length >= beamWidth * 8) break;
        }
        if (trees.length >= beamWidth * 8) break;
      }
    }
    byDepth[d] = trees.slice(0, beamWidth);
  }

  return byDepth.flat();
}

export const EMLSearchEnumerativePlugin: LumenPlugin<MathematicalFormContent, EMLExpressionContent> = {
  manifest: {
    name: "eml-search-enumerative",
    version: "0.1.0",
    pluginType: "eml_search",
    accepts: ["MathematicalForm"],
    produces: ["EMLExpression"],
  },

  canAccept(input) {
    return input.kind === "MathematicalForm";
  },

  async transform(input, context) {
    const start = performance.now();
    const target = input.content.expression;
    const samples = makeSamples(targetFromExpression(target), input.content.domain, input.content.sampleCount);

    const weights = {
      accuracy: context.decisionPolicy.accuracy,
      simplicity: context.decisionPolicy.simplicity,
      depth: context.decisionPolicy.depth,
      stability: context.decisionPolicy.executability,
    };

    let candidateCount = 0;
    let prunedCount = 0;
    const cacheHits = 0;
    const cacheMisses = 0;
    let best: SearchCandidate | null = null;

    const known = KNOWN[target];
    if (known) {
      const raw = mse(known, samples);
      const scored = scoreTree(known, samples, weights);
      best = {
        tree: known,
        loss: scored.loss,
        mse: raw.mse,
        nodes: countNodes(known),
        depth: depth(known),
        stable: raw.stable,
      };
      candidateCount = 1;
    } else {
      const maxDepth = input.world.maxTreeDepth ?? 3;
      const beamWidth = 32;
      const trees = generateBeam(maxDepth, beamWidth);

      for (const tree of trees) {
        const raw = mse(tree, samples);
        if (!raw.stable) {
          prunedCount++;
          continue;
        }
        candidateCount++;
        const scored = scoreTree(tree, samples, weights);
        const candidate: SearchCandidate = {
          tree,
          loss: scored.loss,
          mse: raw.mse,
          nodes: countNodes(tree),
          depth: depth(tree),
          stable: raw.stable,
        };
        if (!best || candidate.loss < best.loss) best = candidate;
      }
    }

    if (!best) {
      const fallback = constOne();
      const raw = mse(fallback, samples);
      const scored = scoreTree(fallback, samples, weights);
      best = {
        tree: fallback,
        loss: scored.loss,
        mse: raw.mse,
        nodes: 1,
        depth: 0,
        stable: raw.stable,
      };
    }

    const runtimeMs = performance.now() - start;

    return createEntity({
      kind: "EMLExpression",
      content: {
        tree: best.tree,
        treeCanonical: hashTree(best.tree),
        loss: best.loss,
        mse: best.mse,
        nodes: best.nodes,
        depthValue: best.depth,
        stable: best.stable,
        searchMethod: known ? "known" : "enumerative",
        metrics: { candidateCount, prunedCount, cacheHits, cacheMisses, runtimeMs },
      },
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "eml-search-enumerative",
    });
  },
};
