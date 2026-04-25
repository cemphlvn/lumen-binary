# Manifesto

Lumen is a small open-source playground built around one observation:

A great deal of useful mathematics can be expressed by composing one binary operation,

```
eml(x, y) = exp(x) - ln(y)
```

against the constant `1`. The system that searches for those compositions can be small. The protocol that lets the search interoperate with other tools can also be small.

That is the entire technical thesis.

The poetic frame — "above lives meaning, below lives the machine, between lies one operation" — is motivation, not a claim. It is here because the project would not exist without it. The code is meant to stand on its own merits regardless of whether the metaphor lands for any given reader.

## What Lumen does

It accepts a phrase ("make a wave"), turns it into a mathematical target (`sin(x)`), searches for a small EML expression tree that approximates that target under a chosen decision policy, optimises the tree into a DAG, executes the DAG, and returns the sampled signal along with a full trace of how it was produced.

## What Lumen does not do

- It does not understand language. The semantic layer is a small lookup table.
- It does not prove that meaning *is* computation.
- It does not run on photonic hardware. The "light gate" visualisation is a metaphor.
- It does not measure carbon precisely. It records the data needed for future measurement.

## Why one operation

Restricting the grammar to `{1, x, eml(·,·)}` is a deliberate constraint. Constraints make search tractable, results comparable, and pedagogy possible. The grammar is small enough to teach in a single lecture; the trees it produces are small enough to read.

## Why the protocol

COP-1 (the typed entity packet) is more general than the EML story. Any compiler that translates between meaningful inputs and executable outputs can use the same shape. If Lumen is forgotten, the protocol design may still be useful. We mention this because we want it to be true.

## How to use this project

Read `docs/applications.md` for honest assessments of what Lumen is useful for. Read `docs/language.md` to write `.lumen` files. Read `docs/contributing.md` to add a plugin. Run the tests before you trust anything.
