import { Badge } from "@/components/ui/Badge";
import { PythonPlayground } from "@/components/playground";

export const metadata = {
  title: "Python Playground",
  description:
    "Write and run Python code directly in your browser using Monaco Editor and a Pyodide Web Worker.",
};

export default function PlaygroundPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">Interactive Playground</Badge>
            <Badge variant="secondary">Pyodide Web Worker</Badge>
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Python Playground
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Real Python code directly in your browser. Try sample programs,
            test ideas, or press <kbd className="rounded border border-border-strong bg-card px-1.5 py-0.5 font-mono text-xs text-text-primary">Ctrl/Cmd + Enter</kbd>{" "}
            to run.
          </p>
        </div>
      </div>

      <PythonPlayground />
    </div>
  );
}
