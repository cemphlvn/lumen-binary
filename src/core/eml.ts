import type { EvalResult } from "./types.js";

const MAX_EXP_INPUT = 700;
const MIN_LOG_INPUT = Number.MIN_VALUE;

export function eml(x: number, y: number): EvalResult {
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    return { value: NaN, stable: false, error: "non-finite-input" };
  }

  if (y <= 0) {
    return { value: NaN, stable: false, error: "log-domain-error" };
  }

  if (x > MAX_EXP_INPUT) {
    return { value: Infinity, stable: false, error: "exp-overflow" };
  }

  if (y < MIN_LOG_INPUT) {
    return { value: NaN, stable: false, error: "log-underflow" };
  }

  const expX = Math.exp(x);
  const logY = Math.log(y);
  const value = expX - logY;

  if (!Number.isFinite(value)) {
    return { value, stable: false, error: "result-non-finite" };
  }

  return { value, stable: true };
}
