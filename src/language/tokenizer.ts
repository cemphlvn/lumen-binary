export type TokenKind = "identifier" | "string" | "number" | "symbol" | "keyword" | "eof";

export type Token = {
  kind: TokenKind;
  value: string;
  line: number;
  column: number;
};

const KEYWORDS = new Set([
  "intent",
  "world",
  "policy",
  "target",
  "compile",
  "run",
  "explain",
  "visualize",
  "emit",
  "eml",
  "true",
  "false",
  "pi",
]);

export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  let column = 1;

  function advance(): void {
    if (source[i] === "\n") {
      line++;
      column = 1;
    } else {
      column++;
    }
    i++;
  }

  function isWhitespace(c: string | undefined): boolean {
    return c === " " || c === "\t" || c === "\n" || c === "\r";
  }
  function isDigit(c: string | undefined): boolean {
    return c !== undefined && c >= "0" && c <= "9";
  }
  function isLetter(c: string | undefined): boolean {
    return (
      c !== undefined &&
      ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || c === "_")
    );
  }

  while (i < source.length) {
    const c = source[i]!;

    if (isWhitespace(c)) {
      advance();
      continue;
    }

    if (c === "#" || (c === "/" && source[i + 1] === "/")) {
      while (i < source.length && source[i] !== "\n") advance();
      continue;
    }

    if (c === '"') {
      const startLine = line;
      const startColumn = column;
      advance();
      let value = "";
      while (i < source.length && source[i] !== '"') {
        value += source[i];
        advance();
      }
      if (source[i] !== '"') {
        throw new Error(`Unterminated string at ${startLine}:${startColumn}`);
      }
      advance();
      tokens.push({ kind: "string", value, line: startLine, column: startColumn });
      continue;
    }

    if (
      isDigit(c) ||
      (c === "-" && (isDigit(source[i + 1]) || source[i + 1] === "."))
    ) {
      const startLine = line;
      const startColumn = column;
      let value = "";
      if (c === "-") {
        value += c;
        advance();
      }
      while (
        i < source.length &&
        (isDigit(source[i]) || source[i] === ".")
      ) {
        value += source[i];
        advance();
      }
      tokens.push({ kind: "number", value, line: startLine, column: startColumn });
      continue;
    }

    if (isLetter(c)) {
      const startLine = line;
      const startColumn = column;
      let value = "";
      while (
        i < source.length &&
        (isLetter(source[i]) || isDigit(source[i]) || source[i] === "_")
      ) {
        value += source[i];
        advance();
      }
      tokens.push({
        kind: KEYWORDS.has(value) ? "keyword" : "identifier",
        value,
        line: startLine,
        column: startColumn,
      });
      continue;
    }

    if ("{}[](),:".includes(c)) {
      tokens.push({ kind: "symbol", value: c, line, column });
      advance();
      continue;
    }

    throw new Error(`Unexpected character '${c}' at ${line}:${column}`);
  }

  tokens.push({ kind: "eof", value: "", line, column });
  return tokens;
}
