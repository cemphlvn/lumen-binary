import { EMLSearchEnumerativePlugin } from "../plugins/eml-search-enumerative.js";
import { IntentBasicPlugin } from "../plugins/intent-basic.js";
import { InterpretationBasicPlugin } from "../plugins/interpretation-basic.js";
import { MathFormBasicPlugin } from "../plugins/math-form-basic.js";
import { OptimizerDAGPlugin } from "../plugins/optimizer-dag.js";
import { RuntimeJSPlugin } from "../plugins/runtime-js.js";
import { SemanticBasicPlugin } from "../plugins/semantic-basic.js";
import { VisualLightGatePlugin } from "../plugins/visual-lightgate.js";
import type { LumenPlugin } from "../protocol/plugin.js";

export function defaultPlugins(): LumenPlugin[] {
  return [
    IntentBasicPlugin as LumenPlugin,
    SemanticBasicPlugin as LumenPlugin,
    MathFormBasicPlugin as LumenPlugin,
    EMLSearchEnumerativePlugin as LumenPlugin,
    OptimizerDAGPlugin as LumenPlugin,
    RuntimeJSPlugin as LumenPlugin,
    VisualLightGatePlugin as LumenPlugin,
    InterpretationBasicPlugin as LumenPlugin,
  ];
}
