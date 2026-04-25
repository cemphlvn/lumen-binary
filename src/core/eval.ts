import { eml } from "./eml.js";
import type { EMLTree, EvalResult, VariableName } from "./types.js";

export type Env = Partial<Record<VariableName, number>>;

export function evalTree(tree: EMLTree, env: Env): EvalResult {
  switch (tree.kind) {
    case "const":
      return {
        value: tree.value,
        stable: Number.isFinite(tree.value),
      };

    case "var": {
      const value = env[tree.name];
      if (value === undefined) {
        return { value: NaN, stable: false, error: `missing-var-${tree.name}` };
      }
      return { value, stable: Number.isFinite(value) };
    }

    case "eml": {
      const l = evalTree(tree.left, env);
      const r = evalTree(tree.right, env);
      if (!l.stable || !r.stable) {
        return { value: NaN, stable: false, error: "child-unstable" };
      }
      return eml(l.value, r.value);
    }
  }
}

export function evalTreeOverDomain(
  tree: EMLTree,
  domain: [number, number],
  count: number,
  variableName: VariableName = "x",
): { samples: Array<[number, number]>; stable: boolean } {
  const [a, b] = domain;
  const samples: Array<[number, number]> = [];
  let stable = true;

  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    const x = a + t * (b - a);
    const env: Env = { [variableName]: x };
    const r = evalTree(tree, env);
    if (!r.stable) stable = false;
    samples.push([x, r.value]);
  }

  return { samples, stable };
}
