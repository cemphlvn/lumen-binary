import type { SamplePoint } from "./types.js";

export type TargetFunction = (x: number) => number;

export function targetFromExpression(expression: string): TargetFunction {
  const trimmed = expression.trim();
  switch (trimmed) {
    case "sin(x)":
      return Math.sin;
    case "cos(x)":
      return Math.cos;
    case "exp(x)":
      return Math.exp;
    case "ln(x)":
    case "log(x)":
      return (x) => Math.log(x);
    case "pi":
    case "π":
      return () => Math.PI;
    case "e":
      return () => Math.E;
    case "identity(x)":
    case "x":
      return (x) => x;
    case "square(x)":
    case "x^2":
      return (x) => x * x;
    default:
      throw new Error(`Unsupported target expression: ${expression}`);
  }
}

export function makeSamples(
  fn: TargetFunction,
  domain: [number, number],
  count: number,
): SamplePoint[] {
  const [a, b] = domain;
  const out: SamplePoint[] = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    const x = a + t * (b - a);
    out.push({ input: { x }, expected: fn(x) });
  }
  return out;
}
