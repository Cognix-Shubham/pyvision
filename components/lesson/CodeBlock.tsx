"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export interface CodeBlockProps {
  code: string;
  filename?: string;
  caption?: string;
}

const PY_KEYWORDS = new Set([
  "False",
  "None",
  "True",
  "and",
  "as",
  "break",
  "class",
  "continue",
  "def",
  "elif",
  "else",
  "except",
  "for",
  "from",
  "if",
  "import",
  "in",
  "is",
  "not",
  "or",
  "pass",
  "return",
  "try",
  "while",
]);

const PY_BUILTINS = new Set([
  "print",
  "input",
  "int",
  "float",
  "str",
  "bool",
  "type",
  "len",
  "range",
]);

function highlightPythonLine(line: string): React.ReactNode[] {
  // Split comments outside quotes simply and safely token-by-token
  const tokens: React.ReactNode[] = [];
  const tokenRegex =
    /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }

    const [full, comment, strLiteral, numberLiteral, ident] = match;
    if (comment) {
      tokens.push(
        <span key={keyIdx++} className="italic text-text-secondary/80">
          {comment}
        </span>
      );
    } else if (strLiteral) {
      tokens.push(
        <span key={keyIdx++} className="text-success">
          {strLiteral}
        </span>
      );
    } else if (numberLiteral) {
      tokens.push(
        <span key={keyIdx++} className="text-accent-secondary">
          {numberLiteral}
        </span>
      );
    } else if (ident) {
      if (PY_KEYWORDS.has(ident)) {
        tokens.push(
          <span key={keyIdx++} className="font-medium text-accent-primary">
            {ident}
          </span>
        );
      } else if (PY_BUILTINS.has(ident)) {
        tokens.push(
          <span key={keyIdx++} className="text-warning">
            {ident}
          </span>
        );
      } else {
        tokens.push(ident);
      }
    } else {
      tokens.push(full);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : [" "];
}

export function CodeBlock({
  code,
  filename = "example.py",
  caption,
}: CodeBlockProps) {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const lines = React.useMemo(() => code.split("\n"), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({ title: "Code copied to clipboard", variant: "success" });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast({ title: "Could not copy code automatically", variant: "error" });
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border-strong bg-background-secondary">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="font-mono text-xs text-text-secondary">{filename}</span>
        <Button variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Code
            </>
          )}
        </Button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-text-primary sm:text-sm">
        <code>
          {lines.map((line, index) => (
            <div key={index} className="flex gap-4">
              <span className="w-5 shrink-0 select-none text-right text-xs text-text-secondary/60">
                {index + 1}
              </span>
              <span className="flex-1 whitespace-pre">
                {highlightPythonLine(line)}
              </span>
            </div>
          ))}
        </code>
      </pre>

      {caption ? (
        <div className="border-t border-border bg-card/50 px-4 py-2.5 text-xs text-text-secondary">
          {caption}
        </div>
      ) : null}
    </div>
  );
}
