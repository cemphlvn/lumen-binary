# Sustainability

Every Lumen compile emits a `SustainabilityTrace`:

```ts
type SustainabilityTrace = {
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
```

## What we track now

- runtime in milliseconds
- candidate count and pruned count
- cache hit/miss counters (placeholders until a cache layer ships)
- backend identity
- search depth used

## What we do not claim

- Precise carbon measurement. The `estimatedCarbonGCO2e` field is `null` by default and the `carbonMethod` is `"placeholder"`. Do not interpret this number unless you set it explicitly with a real measurement.

## Efficiency hierarchy

1. Known formula registry (constant time, zero search)
2. Local cache (when shipped)
3. Bounded local enumerative search
4. Optional deep search worker (not in MVP)

The MVP only does steps 1 and 3. Steps 2 and 4 are reserved for future work.

## Why log this at all

Because optimisation requires measurement. Logging metrics now means we can detect regressions later and run honest comparisons across versions.
