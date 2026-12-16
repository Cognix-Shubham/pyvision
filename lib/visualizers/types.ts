export type TraceVariablePrimitive = string | number | boolean | null;

export interface TraceVariableValue {
  type: string;
  value: TraceVariablePrimitive;
}

export type TraceStepStatus = "running" | "finished" | "error";

export interface ExecutionTraceStep {
  line: number;
  code: string;
  variables: Record<string, TraceVariableValue>;
  output: string;
  explanation: string;
  status: TraceStepStatus;
}

export type TraceKind = "curated" | "real";

export interface ExecutionTrace {
  traceType: TraceKind;
  codeLines: string[];
  steps: ExecutionTraceStep[];
}

export type VisualizerType =
  | "concept"
  | "variable"
  | "data-type"
  | "io"
  | "operator"
  | "conditional"
  | "loop"
  | "string"
  | "list"
  | "function"
  | "recursion"
  | "none";

export type VariableVisualizerPreset =
  | "single-box"
  | "naming-compare"
  | "reassign-box"
  | "two-vars-math";

export type DataTypeVisualizerPreset =
  | "int-float"
  | "strings"
  | "booleans"
  | "type-inspect"
  | "type-convert";

export type IoVisualizerPreset =
  | "print-vars"
  | "f-strings"
  | "user-input"
  | "convert-input"
  | "sep-end"
  | "message-only";

export type OperatorVisualizerPreset =
  | "arithmetic"
  | "modulo-floor"
  | "assignment"
  | "comparison"
  | "logical"
  | "precedence";

export type ConditionalVisualizerPreset =
  | "if-only"
  | "if-else"
  | "elif-chain"
  | "indentation"
  | "nested"
  | "decision-discount";

export type LoopVisualizerPreset =
  | "why-loops"
  | "for-range"
  | "loop-string"
  | "while-loop"
  | "infinite-safety"
  | "break-continue"
  | "nested-loop";

export type StringVisualizerPreset =
  | "indexing-slicing"
  | "methods"
  | "split-join"
  | "search";

export type ListVisualizerPreset =
  | "create-index"
  | "modify-list"
  | "slice-sort"
  | "loop-list";

export interface VisualizerConfig {
  type: VisualizerType;
  title: string;
  hinglishHint: string;
  variablePreset?: VariableVisualizerPreset;
  dataTypePreset?: DataTypeVisualizerPreset;
  ioPreset?: IoVisualizerPreset;
  operatorPreset?: OperatorVisualizerPreset;
  conditionalPreset?: ConditionalVisualizerPreset;
  loopPreset?: LoopVisualizerPreset;
  stringPreset?: StringVisualizerPreset;
  listPreset?: ListVisualizerPreset;
  editableMessage?: string;
}
