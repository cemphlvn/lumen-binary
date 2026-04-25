# Lumen Language

A `.lumen` file is a *compile specification*, not a program. It tells the compiler what to compile and under what conditions.

## Grammar

```
intent  "<utterance>"

world {
  domain:        [<min>, <max>]
  precision:     <number>
  max_depth:     <integer>
  sample_count:  <integer>
  backend:       "typescript" | "wasm" | "rust"
  visual:        "tree" | "dag" | "light_gate" | "waveform"
  mode:          "education" | "research" | "art" | "benchmark" | "proof"
  medium:        "digital" | "analog" | "photonic" | "symbolic"
}

policy {
  accuracy:         <number>
  simplicity:       <number>
  depth:            <number>
  executability:    <number>
  interpretability: <number>
  beauty:           <number>
  novelty:          <number>
  reproducibility:  <number>
  physicality:      <number>
}

target <expression>

compile eml {
  search:        "known" | "enumerative" | "evolutionary" | "hybrid"
  cache:         true | false
  carbon_aware:  true | false
}

run | explain | visualize | compile
```

## Comments

Lines starting with `#` or `//` are ignored.

## Supported targets

`sin(x)`, `cos(x)`, `exp(x)`, `ln(x)`, `pi`, `e`, `identity(x)`, `square(x)`.

## Notes

- The `target` block is plain text and stops at the next top-level keyword.
- All `policy` weights are optional; missing weights inherit from the default policy.
- `world.backend` currently only `typescript` is implemented; `wasm`/`rust` are reserved.
