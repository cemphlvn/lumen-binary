import { eml } from "../core/eml.js";
import type { EMLDAG, NodeId } from "../core/dag.js";
import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";
import type { EMLDAGContent } from "./optimizer-dag.js";

export type RuntimeSignalContent = {
  backend: "typescript";
  samples: Array<[number, number]>;
  stable: boolean;
  unstableCount: number;
};

function evalDAGAt(dag: EMLDAG, x: number): { value: number; stable: boolean } {
  const memo = new Map<NodeId, { value: number; stable: boolean }>();

  function go(id: NodeId): { value: number; stable: boolean } {
    const cached = memo.get(id);
    if (cached) return cached;
    const node = dag.nodes[id];
    if (!node) return { value: NaN, stable: false };

    let result: { value: number; stable: boolean };
    if (node.kind === "const") {
      result = { value: node.value, stable: Number.isFinite(node.value) };
    } else if (node.kind === "var") {
      result = { value: x, stable: Number.isFinite(x) };
    } else {
      const l = go(node.left);
      const r = go(node.right);
      if (!l.stable || !r.stable) {
        result = { value: NaN, stable: false };
      } else {
        const e = eml(l.value, r.value);
        result = { value: e.value, stable: e.stable };
      }
    }
    memo.set(id, result);
    return result;
  }

  return go(dag.root);
}

export const RuntimeJSPlugin: LumenPlugin<EMLDAGContent, RuntimeSignalContent> = {
  manifest: {
    name: "runtime-js",
    version: "0.1.0",
    pluginType: "runtime",
    accepts: ["EMLDAG"],
    produces: ["RuntimeSignal"],
  },

  canAccept(input, world) {
    return input.kind === "EMLDAG" && (!world.runtimeBackend || world.runtimeBackend === "typescript");
  },

  async transform(input) {
    const domain = input.world.targetDomain ?? [-Math.PI, Math.PI];
    const count = input.world.sampleCount ?? 64;
    const [a, b] = domain;
    const samples: Array<[number, number]> = [];
    let unstableCount = 0;

    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0 : i / (count - 1);
      const x = a + t * (b - a);
      const r = evalDAGAt(input.content.dag, x);
      if (!r.stable) unstableCount++;
      samples.push([x, r.value]);
    }

    return createEntity({
      kind: "RuntimeSignal",
      content: {
        backend: "typescript",
        samples,
        stable: unstableCount === 0,
        unstableCount,
      },
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "runtime-js",
    });
  },
};
