"use client";

import * as React from "react";
import type { VisualizerType } from "@/lib/visualizers/types";
import { ConceptTraceVisualizer } from "./ConceptTraceVisualizer";
import { ConditionalVisualizer } from "./ConditionalVisualizer";
import { DataTypeVisualizer } from "./DataTypeVisualizer";
import { InputOutputVisualizer } from "./InputOutputVisualizer";
import { ListVisualizer } from "./ListVisualizer";
import { LoopVisualizer } from "./LoopVisualizer";
import { OperatorVisualizer } from "./OperatorVisualizer";
import { StringVisualizer } from "./StringVisualizer";
import {
  VariableVisualizer,
  type VisualizerComponentProps,
} from "./VariableVisualizer";

/**
 * Registry mapping visualizer type keys to React components.
 * Phase 4 plugged in InputOutput, Operator, Conditional, and Loop visualizers
 * without rewriting StepTraceViewer or LessonTemplate.
 */
export const VISUALIZER_REGISTRY: Partial<
  Record<VisualizerType, React.ComponentType<VisualizerComponentProps>>
> = {
  concept: ConceptTraceVisualizer,
  variable: VariableVisualizer,
  "data-type": DataTypeVisualizer,
  io: InputOutputVisualizer,
  operator: OperatorVisualizer,
  conditional: ConditionalVisualizer,
  loop: LoopVisualizer,
  string: StringVisualizer,
  list: ListVisualizer,
};

export function VisualizerHost({
  config,
  fallbackTrace,
}: VisualizerComponentProps) {
  const Component =
    VISUALIZER_REGISTRY[config.type] ?? ConceptTraceVisualizer;
  return <Component config={config} fallbackTrace={fallbackTrace} />;
}
