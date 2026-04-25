# LFO — Lumen Foundational Ontology

LFO is the small set of categories Lumen uses internally. It exists so that plugins can talk to each other without reinventing terminology. Cross-ontology mappings (BFO, DOLCE, IAO) are provided in `src/ontology/mappings.ts` for interoperability.

## Classes

| Class                  | Meaning                                                                  |
|------------------------|---------------------------------------------------------------------------|
| BeingContext           | Background condition under which something can appear-as something.       |
| WorldState             | Field of constraints, affordances, media, and budgets.                    |
| AgentIntent            | Agent-relative orientation toward a desired form.                         |
| SemanticAttractor      | Cluster of features evoked by an intention.                               |
| MathematicalForm       | Formal structure extracted from semantic meaning.                         |
| OperationalPrimitive   | Machine-executable transformation unit.                                   |
| EMLExpression          | Tree composed of the EML primitive.                                       |
| EMLDAG                 | Optimised DAG representation of an EML expression.                        |
| ExecutableArtifact     | Stabilised operation-structure ready for execution.                       |
| RuntimeSignal          | Observable output produced by execution.                                  |
| Interpretation         | Return of the signal into human meaning.                                  |

## Relations

```
AgentIntent       evokes           SemanticAttractor
SemanticAttractor constrains       MathematicalForm
MathematicalForm  approximatedBy   EMLExpression
EMLExpression     optimizedInto    EMLDAG
EMLDAG            executedAs       RuntimeSignal
RuntimeSignal     interpretedAs    Interpretation
```

## Why these categories

Only the middle five (`MathematicalForm` through `RuntimeSignal`) actually run code. The outer categories (`BeingContext`, `WorldState`, `AgentIntent`, `Interpretation`) are framing — they let the system reason about its own context, but they do not do the heavy lifting. We keep them in the ontology because every transformation should know what world it is in and who is asking.

## Cross-ontology mappings

| Foreign class                                | LFO class             |
|----------------------------------------------|-----------------------|
| BFO Continuant                               | ExecutableArtifact    |
| BFO Occurrent                                | RuntimeSignal         |
| BFO Process                                  | OperationalPrimitive  |
| DOLCE Description                            | SemanticAttractor     |
| DOLCE Quality                                | SemanticFeature       |
| DOLCE Perdurant                              | Process               |
| IAO InformationContentEntity                 | ExecutableArtifact    |
| IAO DirectiveInformationEntity               | DecisionPolicy        |

## Source of truth

`src/ontology/lfo.ts` and `src/ontology/mappings.ts` are authoritative. This document is the prose mirror.
