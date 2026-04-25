import { DEFAULT_DECISION_POLICY, policyForMode } from "../protocol/decision.js";
import { createEntity, type LumenEntity } from "../protocol/entity.js";
import { ProtocolRouter } from "../protocol/router.js";
import { DEFAULT_WORLD, type WorldState } from "../protocol/world.js";
import { makeSustainabilityTrace, type SustainabilityTrace } from "../sustainability/trace.js";
import { defaultPlugins } from "./registry.js";
import { runPipeline } from "./pipeline.js";

export type CompileMeaningParams = {
  utterance: string;
  explicitTarget?: string;
  world?: Partial<WorldState>;
};

export type CompileResult = {
  states: LumenEntity[];
  final: LumenEntity;
  sustainabilityTrace: SustainabilityTrace;
};

export async function compileMeaningToSignal(params: CompileMeaningParams): Promise<CompileResult> {
  const world: WorldState = { ...DEFAULT_WORLD, ...params.world };
  const decisionPolicy = world.userIntent
    ? policyForMode(world.userIntent)
    : DEFAULT_DECISION_POLICY;

  const initial = createEntity({
    kind: "AgentIntent",
    content: {
      utterance: params.utterance,
      explicitTarget: params.explicitTarget,
    },
    world,
    decisionPolicy,
    createdBy: "compiler-entrypoint",
  });

  const router = new ProtocolRouter(defaultPlugins());
  const start = performance.now();
  const states = await runPipeline({
    initial,
    router,
    context: { world, decisionPolicy },
    stopAt: "Interpretation",
    maxSteps: 16,
  });
  const finished = performance.now();

  const emlState = states.find((s) => s.kind === "EMLExpression");
  const emlMetrics = (emlState?.content as { metrics?: { candidateCount: number; prunedCount: number; cacheHits: number; cacheMisses: number; runtimeMs: number } })?.metrics;

  const sustainabilityTrace = makeSustainabilityTrace({
    backend: world.runtimeBackend ?? "typescript",
    searchDepth: world.maxTreeDepth ?? 3,
    candidateCount: emlMetrics?.candidateCount ?? 0,
    prunedCount: emlMetrics?.prunedCount ?? 0,
    cacheHits: emlMetrics?.cacheHits ?? 0,
    cacheMisses: emlMetrics?.cacheMisses ?? 0,
    runtimeMs: finished - start,
  });

  return {
    states,
    final: states[states.length - 1]!,
    sustainabilityTrace,
  };
}
