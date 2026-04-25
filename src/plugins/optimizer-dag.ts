import { dagNodeCount, treeToDAG, type EMLDAG } from "../core/dag.js";
import { createEntity } from "../protocol/entity.js";
import type { LumenPlugin } from "../protocol/plugin.js";
import type { EMLExpressionContent } from "./eml-search-enumerative.js";

export type EMLDAGContent = {
  dag: EMLDAG;
  originalLoss: number;
  originalNodes: number;
  dagNodes: number;
};

export const OptimizerDAGPlugin: LumenPlugin<EMLExpressionContent, EMLDAGContent> = {
  manifest: {
    name: "optimizer-dag",
    version: "0.1.0",
    pluginType: "optimizer",
    accepts: ["EMLExpression"],
    produces: ["EMLDAG"],
  },

  canAccept(input) {
    return input.kind === "EMLExpression";
  },

  async transform(input) {
    const dag = treeToDAG(input.content.tree);
    return createEntity({
      kind: "EMLDAG",
      content: {
        dag,
        originalLoss: input.content.loss,
        originalNodes: input.content.nodes,
        dagNodes: dagNodeCount(dag),
      },
      world: input.world,
      decisionPolicy: input.decisionPolicy,
      parent: input,
      createdBy: "optimizer-dag",
    });
  },
};
