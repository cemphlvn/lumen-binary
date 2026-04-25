# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] — 2026-04-25

### Added

- EML primitive `eml(x, y) = exp(x) - ln(y)` with numerical safety checks.
- Tree, eval, loss, DAG, and simplification utilities.
- COP-1 protocol: `LumenEntity`, `LumenPlugin`, `ProtocolRouter`.
- LFO ontology and cross-ontology mappings (BFO, DOLCE, IAO).
- Eight default plugins covering the full pipeline.
- `.lumen` language: tokenizer, parser, lowering to COP-1.
- CLI with `compile`, `run`, `explain`, `visualize` subcommands.
- Sustainability trace per compile.
- Practical applications ontology.
- Vitest test suite covering core, parser, pipeline, and applications.
- Docs: manifesto, ontology, protocol, language, sustainability, applications, contributing.
- GitHub workflows, issue/PR templates, security policy, code of conduct.
