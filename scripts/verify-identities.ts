import { eml } from "../src/core/eml.js";
import { evalTree } from "../src/core/eval.js";
import { callEML, constOne, variable } from "../src/core/tree.js";

console.log("=== EML identities ===");
console.log("eml(0,1) =", eml(0, 1).value, "  (expect 1)");
console.log("eml(1,1) =", eml(1, 1).value, "  (expect e =", Math.E, ")");
console.log("eml(2,1) =", eml(2, 1).value, "  (expect e^2 =", Math.exp(2), ")");
console.log("eml(0,e) =", eml(0, Math.E).value, "  (expect 0)");
console.log("eml(ln2,1) =", eml(Math.log(2), 1).value, "  (expect 2)");

console.log("\n=== exp(x) via eml(x,1) ===");
const expTree = callEML(variable("x"), constOne());
for (const x of [-2, -1, 0, 1, 2]) {
  const got = evalTree(expTree, { x }).value;
  const want = Math.exp(x);
  console.log(`  x=${x}: eml(x,1)=${got.toFixed(8)}  exp(x)=${want.toFixed(8)}  |Δ|=${Math.abs(got - want).toExponential(2)}`);
}

console.log("\n=== Approximating π by enumerating depth-2 ===");
const candidates = [
  { label: "eml(1,1)", tree: callEML(constOne(), constOne()) },
  { label: "eml(eml(1,1),1)", tree: callEML(callEML(constOne(), constOne()), constOne()) },
  { label: "eml(1,eml(1,1))", tree: callEML(constOne(), callEML(constOne(), constOne())) },
];
for (const { label, tree } of candidates) {
  const v = evalTree(tree, {}).value;
  console.log(`  ${label} = ${v.toFixed(8)}   |Δ vs π| = ${Math.abs(v - Math.PI).toFixed(8)}`);
}
