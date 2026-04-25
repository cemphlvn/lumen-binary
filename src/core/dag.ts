import { hashTree } from "./tree.js";
import type { EMLTree } from "./types.js";

export type NodeId = string;

export type DAGNode =
  | { id: NodeId; kind: "const"; value: number }
  | { id: NodeId; kind: "var"; name: string }
  | { id: NodeId; kind: "eml"; left: NodeId; right: NodeId };

export type EMLDAG = {
  root: NodeId;
  nodes: Record<NodeId, DAGNode>;
};

export function treeToDAG(tree: EMLTree): EMLDAG {
  const nodes: Record<NodeId, DAGNode> = {};
  const cache = new Map<string, NodeId>();
  let counter = 0;

  function intern(t: EMLTree): NodeId {
    const h = hashTree(t);
    const cached = cache.get(h);
    if (cached) return cached;

    const id = `n_${counter++}`;
    cache.set(h, id);

    if (t.kind === "const") {
      nodes[id] = { id, kind: "const", value: t.value };
    } else if (t.kind === "var") {
      nodes[id] = { id, kind: "var", name: t.name };
    } else {
      const left = intern(t.left);
      const right = intern(t.right);
      nodes[id] = { id, kind: "eml", left, right };
    }
    return id;
  }

  const root = intern(tree);
  return { root, nodes };
}

export function dagNodeCount(dag: EMLDAG): number {
  return Object.keys(dag.nodes).length;
}
