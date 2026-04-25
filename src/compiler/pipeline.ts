import type { LumenEntity, EntityKind } from "../protocol/entity.js";
import type { PluginContext } from "../protocol/plugin.js";
import { ProtocolRouter } from "../protocol/router.js";

export async function runPipeline(params: {
  initial: LumenEntity;
  router: ProtocolRouter;
  context: PluginContext;
  stopAt: EntityKind;
  maxSteps?: number;
}): Promise<LumenEntity[]> {
  const states: LumenEntity[] = [params.initial];
  let current = params.initial;
  const maxSteps = params.maxSteps ?? 16;

  for (let step = 0; step < maxSteps; step++) {
    if (current.kind === params.stopAt) break;
    current = await params.router.routeOnce(current, params.context);
    states.push(current);
  }
  return states;
}
