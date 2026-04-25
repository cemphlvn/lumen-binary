import { randomUUID } from "node:crypto";

export type SustainabilityTrace = {
  compileId: string;
  functionalUnit: "one_successful_compile";
  backend: "typescript" | "wasm" | "rust" | "gpu" | "optical_sim" | "cloud_worker";
  searchDepth: number;
  candidateCount: number;
  prunedCount: number;
  cacheHits: number;
  cacheMisses: number;
  runtimeMs: number;
  estimatedEnergyWh: number | null;
  estimatedCarbonGCO2e: number | null;
  carbonMethod: "placeholder" | "measured" | "sci-compatible";
  createdAt: string;
};

export function makeSustainabilityTrace(params: {
  backend: SustainabilityTrace["backend"];
  searchDepth: number;
  candidateCount: number;
  prunedCount: number;
  cacheHits: number;
  cacheMisses: number;
  runtimeMs: number;
}): SustainabilityTrace {
  return {
    compileId: randomUUID(),
    functionalUnit: "one_successful_compile",
    backend: params.backend,
    searchDepth: params.searchDepth,
    candidateCount: params.candidateCount,
    prunedCount: params.prunedCount,
    cacheHits: params.cacheHits,
    cacheMisses: params.cacheMisses,
    runtimeMs: params.runtimeMs,
    estimatedEnergyWh: null,
    estimatedCarbonGCO2e: null,
    carbonMethod: "placeholder",
    createdAt: new Date().toISOString(),
  };
}
