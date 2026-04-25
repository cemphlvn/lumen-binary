# Lumen Binary

A small, open-source compiler that translates human-intuitive mathematical meanings into executable expression trees built from a single binary operation:

```
eml(x, y) = exp(x) - ln(y)
```

The pipeline:

```
intent → semantic attractor → mathematical form → EML tree → EML DAG → runtime signal → interpretation
```

Every transformation is a plugin. Every artifact is traced. Every compile records its decision policy, world state, and sustainability metrics.

## Install

```bash
npm install
npm run check
npm test
```

## Quick start

```bash
npm run lumen "make a wave"
npm run lumen examples/wave.lumen        # implicit
npm run lumen run examples/wave.lumen
npm run lumen explain examples/wave.lumen
npm run lumen visualize examples/wave.lumen
npm run lumen compile examples/wave.lumen
```

## A `.lumen` file

```lumen
intent "make a wave"

world {
  domain: [-3.14159, 3.14159]
  precision: 0.01
  max_depth: 3
  sample_count: 64
  backend: "typescript"
  visual: "waveform"
  mode: "education"
  medium: "digital"
}

policy {
  accuracy: 0.45
  simplicity: 0.20
  interpretability: 0.10
}

target sin(x)

compile eml { search: "enumerative" }

run
explain
```

## Project layout

```
src/
  core/         EML primitive, tree, eval, loss, DAG
  protocol/    COP-1 entity packets, plugin interface, router
  ontology/    LFO classes/relations, cross-ontology mappings, applications
  plugins/     intent, semantic, math-form, search, optimizer, runtime, viz, interpretation
  compiler/    pipeline + entrypoint + plugin registry
  language/    .lumen tokenizer, parser, lowering
  sustainability/  trace + estimate
  cli/         CLI entry
tests/          vitest
examples/       wave, pi, growth, circle
docs/           manifesto, ontology, protocol, language, sustainability, applications
protocol/       JSON schemas
.github/        CI, issue/PR templates, security policy
```

## Documentation

- [Manifesto](docs/manifesto.md) — what the project is and is not
- [Ontology (LFO)](docs/ontology.md) — categories used internally
- [Protocol (COP-1)](docs/protocol.md) — how plugins talk
- [Language](docs/language.md) — `.lumen` syntax
- [Sustainability](docs/sustainability.md) — what metrics are tracked
- [Applications](docs/applications.md) — what Lumen is genuinely useful for
- [Contributing](docs/contributing.md) — how to add a plugin
- [Security](SECURITY.md) — disclosure policy
- [Code of Conduct](CODE_OF_CONDUCT.md)

## Honest scope

Lumen is a research-flavoured DSL for symbolic regression over a single binary primitive, with a deliberately small protocol design. It does **not** prove anything about consciousness, quantum computation, or new physics. The poetry in `docs/manifesto.md` is motivation. The code is defensible without it.

## License

MIT — see [LICENSE](LICENSE).
