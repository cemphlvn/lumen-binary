import { DEFAULT_DECISION_POLICY } from "../protocol/decision.js";
import type { CompileBlock, Command, LumenSourceFile, PolicyBlock, WorldBlock } from "./ast.js";
import { tokenize, type Token } from "./tokenizer.js";

const TERMINATORS = new Set(["compile", "run", "explain", "visualize", "emit"]);

export function parseLumen(source: string): LumenSourceFile {
  const tokens = tokenize(source);
  let pos = 0;

  function current(): Token {
    return tokens[pos]!;
  }
  function peek(offset = 1): Token {
    return tokens[pos + offset]!;
  }
  function consume(value?: string): Token {
    const t = current();
    if (value !== undefined && t.value !== value) {
      throw new Error(`Expected '${value}' at ${t.line}:${t.column}, got '${t.value}'`);
    }
    pos++;
    return t;
  }

  function parseValue(): unknown {
    const t = current();
    if (t.value === "[") return parseArray();
    if (t.kind === "number") {
      pos++;
      return Number(t.value);
    }
    if (t.kind === "string") {
      pos++;
      return t.value;
    }
    if (t.value === "true") {
      pos++;
      return true;
    }
    if (t.value === "false") {
      pos++;
      return false;
    }
    if (t.value === "pi") {
      pos++;
      return Math.PI;
    }
    pos++;
    return t.value;
  }

  function parseArray(): unknown[] {
    consume("[");
    const out: unknown[] = [];
    while (current().value !== "]") {
      out.push(parseValue());
      if (current().value === ",") consume(",");
    }
    consume("]");
    return out;
  }

  function parseBlock(): Record<string, unknown> {
    consume("{");
    const obj: Record<string, unknown> = {};
    while (current().value !== "}") {
      const key = consume().value;
      consume(":");
      obj[key] = parseValue();
      if (current().value === ",") consume(",");
    }
    consume("}");
    return obj;
  }

  function parseIntent(): { utterance: string } {
    consume("intent");
    const t = current();
    if (t.kind !== "string") {
      throw new Error(`Expected string after 'intent', got '${t.value}' at ${t.line}:${t.column}`);
    }
    pos++;
    return { utterance: t.value };
  }

  function parseWorld(): WorldBlock {
    consume("world");
    const obj = parseBlock();
    return {
      domain: (obj.domain as [number, number]) ?? [-Math.PI, Math.PI],
      precision: (obj.precision as number) ?? 0.001,
      maxDepth: (obj.max_depth as number) ?? 3,
      sampleCount: (obj.sample_count as number) ?? 64,
      backend: ((obj.backend as string) ?? "typescript") as WorldBlock["backend"],
      visual: ((obj.visual as string) ?? "waveform") as WorldBlock["visual"],
      mode: ((obj.mode as string) ?? "education") as WorldBlock["mode"],
      medium: ((obj.medium as string) ?? "digital") as WorldBlock["medium"],
    };
  }

  function parsePolicy(): PolicyBlock {
    consume("policy");
    const obj = parseBlock() as Partial<PolicyBlock>;
    return { ...DEFAULT_DECISION_POLICY, ...obj };
  }

  function parseTarget(): { expression: string } {
    consume("target");
    let expression = "";
    while (current().kind !== "eof" && !TERMINATORS.has(current().value)) {
      expression += current().value;
      pos++;
    }
    return { expression: expression.trim() };
  }

  function parseCompile(): CompileBlock {
    consume("compile");
    const primitive = consume().value as "eml";
    const obj = parseBlock();
    return {
      primitive,
      search: ((obj.search as string) ?? "enumerative") as CompileBlock["search"],
      cache: (obj.cache as boolean) ?? true,
      carbonAware: (obj.carbon_aware as boolean) ?? false,
    };
  }

  function parseCommands(): Command[] {
    const cmds: Command[] = [];
    while (current().kind !== "eof") {
      const t = current();
      if (t.value === "run" || t.value === "explain" || t.value === "visualize" || t.value === "emit" || t.value === "compile") {
        cmds.push(t.value as Command);
        pos++;
      } else {
        pos++;
      }
    }
    return cmds;
  }

  const intent = parseIntent();
  const world = parseWorld();
  const policy = parsePolicy();
  const target = parseTarget();
  const compile = parseCompile();
  const commands = parseCommands();

  return { intent, world, policy, target, compile, commands };
}
