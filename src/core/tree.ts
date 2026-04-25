import type { EMLTree, VariableName } from "./types.js";

export function constNode(value: number): EMLTree {
  return { kind: "const", value };
}

export function constOne(): EMLTree {
  return { kind: "const", value: 1 };
}

export function variable(name: VariableName): EMLTree {
  return { kind: "var", name };
}

export function callEML(left: EMLTree, right: EMLTree): EMLTree {
  return { kind: "eml", left, right };
}

export function countNodes(tree: EMLTree): number {
  switch (tree.kind) {
    case "const":
    case "var":
      return 1;
    case "eml":
      return 1 + countNodes(tree.left) + countNodes(tree.right);
  }
}

export function depth(tree: EMLTree): number {
  switch (tree.kind) {
    case "const":
    case "var":
      return 0;
    case "eml":
      return 1 + Math.max(depth(tree.left), depth(tree.right));
  }
}

export function treeToString(tree: EMLTree): string {
  switch (tree.kind) {
    case "const":
      return String(tree.value);
    case "var":
      return tree.name;
    case "eml":
      return `eml(${treeToString(tree.left)},${treeToString(tree.right)})`;
  }
}

export function hashTree(tree: EMLTree): string {
  return treeToString(tree);
}

export function cloneTree(tree: EMLTree): EMLTree {
  switch (tree.kind) {
    case "const":
      return { kind: "const", value: tree.value };
    case "var":
      return { kind: "var", name: tree.name };
    case "eml":
      return { kind: "eml", left: cloneTree(tree.left), right: cloneTree(tree.right) };
  }
}
