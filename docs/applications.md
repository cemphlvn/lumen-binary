# Practical Applications of Lumen

Lumen is small. The set of things it is genuinely useful for is also small — but real. This document is the ontology of those uses. Each entry names a problem Lumen actually addresses, the approach it takes, and how mature that approach is today.

The canonical machine-readable form of this list lives in `src/ontology/applications.ts`. Treat that file as the source of truth and this document as its prose mirror.

## Education

### Teaching symbolic regression through one-operator trees
Students often see "the machine computes `sin(x)`" without seeing the composition. Lumen compiles `wave`, `circle`, and `growth` into EML trees and lets students inspect each node. The decision policy can be tuned to favour interpretability over accuracy, producing readable rather than optimal trees.

### Teaching plugin/router compiler architectures
COP-1 is intentionally small. A student can read the entire router in one sitting and add a new plugin (intent → semantic, or semantic → math) in under an hour. This is rare in production compilers and useful in coursework.

## Research

### Constrained-grammar symbolic regression benchmark
Most symbolic regression engines use unconstrained grammars. Lumen restricts the grammar to `{1, x, eml(·,·)}` and benchmarks discovery of elementary functions under a uniform decision policy. Results are reproducible because every compile carries its full `WorldState` and `DecisionPolicy`.

## Art

### Generative art from semantic prompts
Procedural artists can compile mood-words into EML signals and render them as audio or visual waveforms. Each output carries provenance: a chain of entities from intent down to signal. This makes the lineage of a generated piece inspectable, which most generative pipelines lack.

## Engineering

### Compact symbolic representation of analytic signals
Sampled signals are heavy; closed-form approximations are compact. Lumen searches for short EML trees that approximate target signals within a precision budget, trading accuracy against tree size through the decision policy.

## Compression

### Replacing lookup tables with searched expressions
Embedded systems often ship large LUTs for transcendental functions. An EML tree that matches the LUT outputs to within tolerance can replace the table at runtime. This is concept-stage; demonstrating it for `sin(x)` and `exp(x)` over fixed domains is the natural first experiment.

## Interoperability

### Cross-ontology compilation pipelines
Scientific tools speak different ontologies: BFO for processes, DOLCE for cognition, IAO for information artifacts. COP-1 packets carry an explicit ontology reference, and the mapping tables in `src/ontology/mappings.ts` translate each foreign category into LFO. This lets a single Lumen pipeline accept input that originated in any of those frameworks.

## Ethics

### Traceable, reproducible compilation for regulated domains
Every Lumen compile emits the full chain of entities, the decision policy that shaped each transformation, the world conditions assumed, and a sustainability trace. Regulated workflows (medical, financial, scientific) can audit *why* a result was produced, not only *what* it is.

## Maturity

| Maturity     | Meaning                                                        |
|--------------|----------------------------------------------------------------|
| concept      | The idea is consistent with the architecture; no demo yet.     |
| demo         | Runs end-to-end on a small example.                            |
| experimental | Runs but expects rough edges and breaking changes.             |
| stable       | Survives normal use; covered by tests; safe to depend on.      |

The protocol pedagogy and traceability uses are the most stable. The compression and interop uses are the most speculative. Treat the table in `applications.ts` as the live status.
