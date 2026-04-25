#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { compileMeaningToSignal } from "../compiler/compile.js";
import { defaultPlugins } from "../compiler/registry.js";
import { runPipeline } from "../compiler/pipeline.js";
import { lowerSourceToInitialEntity } from "../language/lower-to-ir.js";
import { parseLumen } from "../language/parser.js";
import type { LumenEntity } from "../protocol/entity.js";
import { ProtocolRouter } from "../protocol/router.js";
import { makeSustainabilityTrace, type SustainabilityTrace } from "../sustainability/trace.js";

function usage(): string {
  return `lumen — semantic-to-EML compiler

Usage:
  lumen "make a wave"                  Compile a natural-language phrase
  lumen compile <file.lumen>           Compile a .lumen specification
  lumen run <file.lumen>               Compile and print final entity
  lumen explain <file.lumen>           Print pipeline trace
  lumen visualize <file.lumen>         ASCII waveform of the runtime signal
  lumen --help                         Show this message
  lumen --version                      Print version
`;
}

function isFlag(s: string | undefined): boolean {
  return s !== undefined && s.startsWith("--");
}

function asciiPlot(samples: Array<[number, number]>, width = 60, height = 12): string {
  if (samples.length === 0) return "(no samples)";
  let yMin = Infinity;
  let yMax = -Infinity;
  for (const [, y] of samples) {
    if (!Number.isFinite(y)) continue;
    if (y < yMin) yMin = y;
    if (y > yMax) yMax = y;
  }
  if (!Number.isFinite(yMin) || !Number.isFinite(yMax)) return "(unstable signal)";
  if (yMax === yMin) yMax = yMin + 1;

  const grid: string[][] = Array.from({ length: height }, () => Array(width).fill(" "));

  for (let i = 0; i < samples.length; i++) {
    const sample = samples[i];
    if (!sample) continue;
    const [, y] = sample;
    if (!Number.isFinite(y)) continue;
    const xCol = Math.floor((i / Math.max(1, samples.length - 1)) * (width - 1));
    const yRow = height - 1 - Math.floor(((y - yMin) / (yMax - yMin)) * (height - 1));
    if (xCol >= 0 && xCol < width && yRow >= 0 && yRow < height) {
      const row = grid[yRow];
      if (row) row[xCol] = "*";
    }
  }
  return grid.map((row) => row.join("")).join("\n");
}

async function compileFile(file: string): Promise<{ states: LumenEntity[]; sustainabilityTrace: SustainabilityTrace }> {
  const source = await fs.readFile(file, "utf-8");
  const parsed = parseLumen(source);
  const initial = lowerSourceToInitialEntity(parsed);
  const router = new ProtocolRouter(defaultPlugins());
  const start = performance.now();
  const states = await runPipeline({
    initial,
    router,
    context: {
      world: initial.world,
      decisionPolicy: initial.decisionPolicy ?? parsed.policy,
    },
    stopAt: "Interpretation",
    maxSteps: 16,
  });
  const finished = performance.now();
  const emlState = states.find((s) => s.kind === "EMLExpression");
  const metrics = (emlState?.content as { metrics?: { candidateCount: number; prunedCount: number; cacheHits: number; cacheMisses: number; runtimeMs: number } })?.metrics;
  const sustainabilityTrace = makeSustainabilityTrace({
    backend: initial.world.runtimeBackend ?? "typescript",
    searchDepth: initial.world.maxTreeDepth ?? 3,
    candidateCount: metrics?.candidateCount ?? 0,
    prunedCount: metrics?.prunedCount ?? 0,
    cacheHits: metrics?.cacheHits ?? 0,
    cacheMisses: metrics?.cacheMisses ?? 0,
    runtimeMs: finished - start,
  });
  return { states, sustainabilityTrace };
}

async function emitArtifacts(file: string, states: LumenEntity[], sustainabilityTrace: SustainabilityTrace): Promise<string> {
  const dir = "build";
  await fs.mkdir(dir, { recursive: true });
  const base = path.basename(file).replace(/\.lumen$/, "");
  const statesPath = path.join(dir, `${base}.states.json`);
  const tracePath = path.join(dir, `${base}.sustainability.json`);
  await fs.writeFile(statesPath, JSON.stringify(states, null, 2));
  await fs.writeFile(tracePath, JSON.stringify(sustainabilityTrace, null, 2));
  return `${statesPath}\n${tracePath}`;
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);

  if (argv.length === 0 || argv[0] === "--help" || argv[0] === "-h") {
    console.log(usage());
    return;
  }

  if (argv[0] === "--version" || argv[0] === "-v") {
    console.log("lumen 0.1.0");
    return;
  }

  const cmd = argv[0];

  if (cmd === "compile" || cmd === "run" || cmd === "explain" || cmd === "visualize") {
    const file = argv[1];
    if (!file || isFlag(file)) {
      console.error(`Missing file argument for '${cmd}'.\n`);
      console.error(usage());
      process.exit(1);
    }
    const { states, sustainabilityTrace } = await compileFile(file);
    if (cmd === "compile") {
      const paths = await emitArtifacts(file, states, sustainabilityTrace);
      console.log(`Compiled ${file}.\nArtifacts:\n${paths}`);
      return;
    }
    if (cmd === "run") {
      const finalState = states[states.length - 1];
      console.log(JSON.stringify(finalState?.content, null, 2));
      return;
    }
    if (cmd === "explain") {
      for (const s of states) {
        console.log(`${s.kind}  <-  ${s.provenance.createdBy}`);
      }
      console.log("---");
      console.log(`runtime: ${sustainabilityTrace.runtimeMs.toFixed(2)} ms`);
      console.log(`candidates: ${sustainabilityTrace.candidateCount} (pruned ${sustainabilityTrace.prunedCount})`);
      return;
    }
    if (cmd === "visualize") {
      const sig = states.find((s) => s.kind === "RuntimeSignal");
      const samples = ((sig?.content as { samples?: Array<[number, number]> })?.samples) ?? [];
      console.log(asciiPlot(samples));
      return;
    }
  }

  // Default: treat all args as a free-form utterance.
  const utterance = argv.join(" ");
  const result = await compileMeaningToSignal({ utterance });
  for (const s of result.states) {
    console.log("---");
    console.log(`kind: ${s.kind}`);
    console.log(`createdBy: ${s.provenance.createdBy}`);
    console.log("content:", JSON.stringify(s.content, null, 2));
  }
  console.log("---");
  console.log("sustainability:", JSON.stringify(result.sustainabilityTrace, null, 2));
}

main().catch((err) => {
  console.error("lumen error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
