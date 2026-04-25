export type ApplicationDomain =
  | "education"
  | "research"
  | "art"
  | "engineering"
  | "compression"
  | "interoperability"
  | "ethics";

export type LumenApplication = {
  id: string;
  title: string;
  domain: ApplicationDomain;
  problem: string;
  approach: string;
  exampleConcepts: string[];
  decisionEmphasis: string[];
  maturity: "concept" | "demo" | "experimental" | "stable";
};

export const PRACTICAL_APPLICATIONS: LumenApplication[] = [
  {
    id: "app.education.symbolic-intuition",
    title: "Teaching symbolic regression through one-operator trees",
    domain: "education",
    problem: "Students struggle to see how machines compose mathematics from primitives.",
    approach:
      "Use Lumen to compile 'wave', 'circle', 'growth' into EML trees and inspect each node visually.",
    exampleConcepts: ["wave", "circle", "growth", "decay"],
    decisionEmphasis: ["interpretability", "simplicity"],
    maturity: "demo",
  },
  {
    id: "app.research.symbolic-regression",
    title: "Constrained-grammar symbolic regression benchmark",
    domain: "research",
    problem: "Most symbolic regression engines use unconstrained grammars.",
    approach:
      "Lumen restricts the grammar to {1, x, eml(.,.)} and benchmarks discovery of elementary functions.",
    exampleConcepts: ["sin(x)", "cos(x)", "exp(x)", "pi"],
    decisionEmphasis: ["accuracy", "novelty", "reproducibility"],
    maturity: "experimental",
  },
  {
    id: "app.art.semantic-waveforms",
    title: "Generative art from semantic prompts",
    domain: "art",
    problem: "Procedural artists want signals that carry conceptual provenance.",
    approach:
      "Compile mood-words into EML signals and render as audio/visual waveforms with traceable lineage.",
    exampleConcepts: ["calm", "pulse", "spiral", "bloom"],
    decisionEmphasis: ["beauty", "novelty"],
    maturity: "concept",
  },
  {
    id: "app.engineering.signal-compression",
    title: "Compact symbolic representation of analytic signals",
    domain: "engineering",
    problem: "Sampled signals are heavy; closed-form approximations are compact.",
    approach:
      "Lumen searches for short EML trees that approximate target signals within a precision budget.",
    exampleConcepts: ["sin(x)", "cos(x)", "exp(-x)"],
    decisionEmphasis: ["accuracy", "simplicity"],
    maturity: "experimental",
  },
  {
    id: "app.compression.lookup-replacement",
    title: "Replacing lookup tables with searched expressions",
    domain: "compression",
    problem: "Embedded systems carry large LUTs for transcendental functions.",
    approach:
      "Find EML trees matching LUT outputs to within tolerance; ship the tree instead of the table.",
    exampleConcepts: ["sin(x)", "exp(x)"],
    decisionEmphasis: ["accuracy", "simplicity", "executability"],
    maturity: "concept",
  },
  {
    id: "app.interop.cross-ontology-pipeline",
    title: "Cross-ontology compilation pipelines for scientific workflows",
    domain: "interoperability",
    problem: "Scientific tools speak different ontologies (BFO, DOLCE, IAO).",
    approach:
      "Use COP-1 packets and ontology mappings to route artifacts across heterogeneous tools.",
    exampleConcepts: ["BFO->LFO", "IAO->LFO", "DOLCE->LFO"],
    decisionEmphasis: ["reproducibility", "interpretability"],
    maturity: "concept",
  },
  {
    id: "app.ethics.traceable-compilation",
    title: "Traceable, reproducible compilation for regulated domains",
    domain: "ethics",
    problem: "Black-box pipelines fail audit and reproducibility requirements.",
    approach:
      "Every Lumen compile emits provenance, decision policy, world state, and runtime metrics.",
    exampleConcepts: ["audit", "provenance", "reproducibility"],
    decisionEmphasis: ["reproducibility", "interpretability"],
    maturity: "demo",
  },
  {
    id: "app.education.protocol-pedagogy",
    title: "Teaching plugin/router compiler architectures",
    domain: "education",
    problem: "Students rarely build a real compiler-network.",
    approach:
      "Lumen's COP-1 router is small enough to read, large enough to extend with student plugins.",
    exampleConcepts: ["router", "plugin", "ontology"],
    decisionEmphasis: ["interpretability"],
    maturity: "stable",
  },
];

export function applicationsByDomain(domain: ApplicationDomain): LumenApplication[] {
  return PRACTICAL_APPLICATIONS.filter((a) => a.domain === domain);
}

export function applicationCount(): number {
  return PRACTICAL_APPLICATIONS.length;
}
