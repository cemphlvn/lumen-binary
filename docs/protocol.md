# COP-1 — Cross-Ontology Protocol

COP-1 is the typed packet that flows between Lumen plugins. It carries:

- **id** — unique identifier
- **kind** — which LFO class the packet inhabits
- **ontology** — which ontology the packet's `kind` belongs to (defaults to LFO)
- **content** — payload, type-specific
- **world** — the `WorldState` the transformation happened under
- **decisionPolicy** — the weights that shaped this transformation
- **provenance** — who created this packet and when
- **trace** — the cumulative chain of plugin runs that produced it

JSON schema lives at `protocol/cop-1.schema.json`.

## Plugin contract

```ts
interface LumenPlugin<I, O> {
  manifest: PluginManifest;
  canAccept(input: LumenEntity<I>, world: WorldState): boolean;
  transform(input: LumenEntity<I>, context: PluginContext): Promise<LumenEntity<O>>;
  validate?(output: LumenEntity<O>): ValidationResult;
  explain?(input: LumenEntity<I>, output: LumenEntity<O>): string;
}
```

A plugin declares which `EntityKind`s it accepts and which it produces. The router picks the first plugin whose `canAccept` returns true.

## Pipeline

```
AgentIntent
  → SemanticAttractor       (semantic plugin)
  → MathematicalForm        (math-form plugin)
  → EMLExpression           (eml-search plugin)
  → EMLDAG                  (optimizer plugin)
  → RuntimeSignal           (runtime plugin)
  → Interpretation          (interpretation/visualisation plugin)
```

## Adding a plugin

See `docs/contributing.md`.
