"use client";

import * as React from "react";
import Editor, { type BeforeMount, type OnMount } from "@monaco-editor/react";
import { useTheme } from "@/components/theme";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

export interface PythonEditorProps {
  value: string;
  onChange: (value: string) => void;
  onRunShortcut?: () => void;
  height?: string;
  readOnly?: boolean;
}

const PYVISION_DARK_THEME = "pyvision-dark";
const PYVISION_LIGHT_THEME = "pyvision-light";

export function PythonEditor({
  value,
  onChange,
  onRunShortcut,
  height = "360px",
  readOnly = false,
}: PythonEditorProps) {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === "light";
  const onRunRef = React.useRef(onRunShortcut);

  React.useEffect(() => {
    onRunRef.current = onRunShortcut;
  }, [onRunShortcut]);

  const handleBeforeMount: BeforeMount = (monaco) => {
    monaco.editor.defineTheme(PYVISION_DARK_THEME, {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "64748B", fontStyle: "italic" },
        { token: "keyword", foreground: "C084FC" },
        { token: "string", foreground: "4ADE80" },
        { token: "number", foreground: "60A5FA" },
        { token: "delimiter", foreground: "94A3B8" },
      ],
      colors: {
        "editor.background": "#0D1324",
        "editor.foreground": "#F8FAFC",
        "editorLineNumber.foreground": "#475569",
        "editorLineNumber.activeForeground": "#94A3B8",
        "editor.lineHighlightBackground": "#151C30",
        "editor.selectionBackground": "#8B5CF640",
        "editorCursor.foreground": "#8B5CF6",
        "editorIndentGuide.background1": "#1E293B",
      },
    });

    monaco.editor.defineTheme(PYVISION_LIGHT_THEME, {
      base: "vs",
      inherit: true,
      rules: [
        { token: "comment", foreground: "64748B", fontStyle: "italic" },
        { token: "keyword", foreground: "7C3AED" },
        { token: "string", foreground: "15803D" },
        { token: "number", foreground: "2563EB" },
        { token: "delimiter", foreground: "475569" },
      ],
      colors: {
        "editor.background": "#FFFFFF",
        "editor.foreground": "#0F172A",
        "editorLineNumber.foreground": "#94A3B8",
        "editorLineNumber.activeForeground": "#334155",
        "editor.lineHighlightBackground": "#F1F5F9",
        "editor.selectionBackground": "#7C3AED28",
        "editorCursor.foreground": "#7C3AED",
        "editorIndentGuide.background1": "#E2E8F0",
      },
    });
  };

  const handleMount: OnMount = (editor, monaco) => {
    // Bind Ctrl/Cmd + Enter directly inside Monaco so it triggers Run reliably.
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      onRunRef.current?.();
    });
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border",
        isLight ? "bg-white" : "bg-[#0D1324]"
      )}
    >
      <Editor
        height={height}
        defaultLanguage="python"
        language="python"
        theme={isLight ? PYVISION_LIGHT_THEME : PYVISION_DARK_THEME}
        value={value}
        onChange={(nextValue) => onChange(nextValue ?? "")}
        beforeMount={handleBeforeMount}
        onMount={handleMount}
        loading={
          <div className="space-y-2.5 p-4" style={{ height }}>
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        }
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 14,
          lineHeight: 22,
          fontFamily:
            "var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, monospace",
          tabSize: 4,
          insertSpaces: true,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          padding: { top: 14, bottom: 14 },
          renderLineHighlight: "line",
          smoothScrolling: true,
          wordWrap: "on",
          ariaLabel: "Python code editor",
        }}
      />
    </div>
  );
}
