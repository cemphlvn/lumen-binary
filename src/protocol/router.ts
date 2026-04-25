import type { LumenEntity } from "./entity.js";
import type { LumenPlugin, PluginContext } from "./plugin.js";

export class ProtocolRouter {
  constructor(private readonly plugins: LumenPlugin[]) {}

  findCandidates(entity: LumenEntity, context: PluginContext): LumenPlugin[] {
    return this.plugins.filter((plugin) => plugin.canAccept(entity, context.world));
  }

  async routeOnce(entity: LumenEntity, context: PluginContext): Promise<LumenEntity> {
    const candidates = this.findCandidates(entity, context);
    if (candidates.length === 0) {
      throw new Error(`No plugin can accept entity kind: ${entity.kind}`);
    }
    const plugin = candidates[0]!;
    return plugin.transform(entity, context);
  }
}
