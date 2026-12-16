"use client";

import * as React from "react";
import {
  Check,
  Copy,
  FileCode2,
  NotebookPen,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface StudyNote {
  id: string;
  title: string;
  moduleTag: string;
  content: string;
  updatedAt: string;
}

const STORAGE_KEY = "pyvision-study-notes-v1";

const MODULE_TAGS = [
  "All",
  "Module 1–4 · Basics",
  "Module 5–6 · Loops & If",
  "Module 7 · Strings",
  "Module 8 · Lists",
  "General",
] as const;

const STARTER_NOTES: StudyNote[] = [
  {
    id: "starter-strings",
    title: "String Slicing & Immutability Rules",
    moduleTag: "Module 7 · Strings",
    content: `# Strings are immutable in Python!
word = "Python"
first = word[0]      # 'P'
last = word[-1]      # 'n'
slice_3 = word[:3]   # 'Pyt' (stop index excluded)

# To change characters, create a NEW string:
fixed = "J" + word[1:]   # 'Jython'

# Clean user input safely:
clean = "  Hello World  ".strip().lower()`,
    updatedAt: "Starter Cheat Sheet",
  },
  {
    id: "starter-lists",
    title: "List Methods & Safe Copying Pitfalls",
    moduleTag: "Module 8 · Lists",
    content: `# NEVER assign items = items.append(x) or nums = nums.sort()
# Both modify the list in-place and return None!

nums = [30, 10, 20]
nums.append(40)
nums.sort()           # [10, 20, 30, 40]

# Copy vs Alias:
backup = nums.copy()  # safe independent copy
backup[0] = 999       # nums stays untouched!`,
    updatedAt: "Starter Cheat Sheet",
  },
  {
    id: "starter-loops",
    title: "Loops & range() Quick Patterns",
    moduleTag: "Module 5–6 · Loops & If",
    content: `# range(start, stop) includes start and excludes stop
for i in range(1, 6):
    print(i)  # 1, 2, 3, 4, 5

# Accumulator initialized OUTSIDE the loop:
total = 0
for n in [2, 4, 6]:
    total += n
print(total)  # 12`,
    updatedAt: "Starter Cheat Sheet",
  },
];

const STARTER_NOTES_JSON = JSON.stringify(STARTER_NOTES);

function subscribeNotes(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("pyvision-notes-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("pyvision-notes-updated", callback);
  };
}

function getNotesSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || STARTER_NOTES_JSON;
  } catch {
    return STARTER_NOTES_JSON;
  }
}

function getNotesServerSnapshot(): string {
  return STARTER_NOTES_JSON;
}

function persistNotes(nextNotes: StudyNote[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextNotes));
    window.dispatchEvent(new Event("pyvision-notes-updated"));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function NotesWorkspaceClient() {
  const notesJson = React.useSyncExternalStore(
    subscribeNotes,
    getNotesSnapshot,
    getNotesServerSnapshot
  );

  const notes = React.useMemo<StudyNote[]>(() => {
    try {
      const parsed = JSON.parse(notesJson) as StudyNote[];
      return Array.isArray(parsed) ? parsed : STARTER_NOTES;
    } catch {
      return STARTER_NOTES;
    }
  }, [notesJson]);

  const [selectedId, setSelectedId] = React.useState<string>(STARTER_NOTES[0].id);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filterTag, setFilterTag] = React.useState<string>("All");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const filteredNotes = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((n) => {
      if (filterTag !== "All" && n.moduleTag !== filterTag) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        n.moduleTag.toLowerCase().includes(q)
      );
    });
  }, [notes, searchQuery, filterTag]);

  const activeNote =
    notes.find((n) => n.id === selectedId) ?? filteredNotes[0] ?? null;

  const handleCreateNote = () => {
    const nowLabel = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const newNote: StudyNote = {
      id: `note-${Date.now()}`,
      title: "Untitled Python Note",
      moduleTag: filterTag !== "All" ? filterTag : "General",
      content: "# Write your Python notes or key takeaways here\n",
      updatedAt: nowLabel,
    };
    persistNotes([newNote, ...notes]);
    setSelectedId(newNote.id);
  };

  const handleUpdateActive = (
    patch: Partial<Pick<StudyNote, "title" | "moduleTag" | "content">>
  ) => {
    if (!activeNote) return;
    const nowLabel = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    persistNotes(
      notes.map((n) =>
        n.id === activeNote.id ? { ...n, ...patch, updatedAt: nowLabel } : n
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    const next = notes.filter((n) => n.id !== id);
    persistNotes(next);
    if (selectedId === id) {
      setSelectedId(next[0]?.id ?? "");
    }
  };

  const handleCopyContent = async () => {
    if (!activeNote) return;
    try {
      await navigator.clipboard.writeText(activeNote.content);
      setCopiedId(activeNote.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" className="font-mono text-[11px]">
              <NotebookPen className="h-3 w-3" aria-hidden="true" />
              notes // local-vault
            </Badge>
            <Badge variant="outline" className="font-mono text-[11px]">
              {notes.length} Saved Notes
            </Badge>
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            My Study Notes &amp; Code Snippets
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary">
            Save Python formulas, debugging reminders, and personal module notes
            directly in your browser workspace.
          </p>
        </div>

        <Button type="button" variant="primary" size="sm" onClick={handleCreateNote}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Note
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card/70 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {MODULE_TAGS.map((tag) => {
            const active = filterTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setFilterTag(tag)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all duration-200 cursor-pointer",
                  active
                    ? "border-accent-primary bg-accent-primary/15 text-accent-primary"
                    : "border-border bg-background-secondary text-text-secondary hover:border-accent-primary/45 hover:text-text-primary"
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-60">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-secondary"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes..."
            aria-label="Search study notes"
            className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-3 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Split Notebook Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Note List */}
        <div className="space-y-2.5 lg:col-span-4">
          {filteredNotes.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="p-6 text-center text-xs text-text-secondary">
                No notes match your search/filter. Click &ldquo;New Note&rdquo; to
                create one.
              </CardContent>
            </Card>
          ) : (
            filteredNotes.map((note) => {
              const isSelected = activeNote?.id === note.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedId(note.id)}
                  className={cn(
                    "group/note relative w-full overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer",
                    isSelected
                      ? "border-accent-primary/65 bg-accent-primary/12 shadow-[0_12px_26px_-14px_rgba(139,92,246,0.45)]"
                      : "border-border bg-card/80 hover:translate-x-0.5 hover:border-border-strong hover:bg-card"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-accent-primary to-accent-secondary transition-transform duration-200",
                      isSelected
                        ? "scale-y-100"
                        : "scale-y-0 group-hover/note:scale-y-75"
                    )}
                  />
                  <div className="flex items-center justify-between gap-2 pl-1">
                    <span className="font-mono text-[10px] text-accent-secondary">
                      {note.moduleTag}
                    </span>
                    <span className="font-mono text-[10px] text-text-secondary">
                      {note.updatedAt}
                    </span>
                  </div>
                  <p className="mt-1 truncate pl-1 text-sm font-semibold text-text-primary group-hover/note:text-accent-primary">
                    {note.title || "Untitled Note"}
                  </p>
                  <p className="mt-1 line-clamp-2 pl-1 font-mono text-[11px] text-text-secondary">
                    {note.content}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Editor Pane */}
        <div className="lg:col-span-8">
          {activeNote ? (
            <Card className="border-border-strong">
              <CardHeader className="border-b border-border/70 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FileCode2
                      className="h-4 w-4 text-accent-primary"
                      aria-hidden="true"
                    />
                    <CardTitle className="text-sm">Note Editor</CardTitle>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCopyContent}
                    >
                      {copiedId === activeNote.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-success" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteNote(activeNote.id)}
                      className="text-text-secondary hover:bg-error/10 hover:text-error"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </Button>
                  </div>
                </div>
                <CardDescription className="text-xs">
                  Changes auto-save instantly to browser storage.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 pt-4">
                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="note-title"
                      className="mb-1 block font-mono text-[11px] text-text-secondary"
                    >
                      Title
                    </label>
                    <input
                      id="note-title"
                      type="text"
                      value={activeNote.title}
                      onChange={(e) =>
                        handleUpdateActive({ title: e.target.value })
                      }
                      className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm font-medium text-text-primary focus:border-accent-primary focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label
                      htmlFor="note-module"
                      className="mb-1 block font-mono text-[11px] text-text-secondary"
                    >
                      Module Tag
                    </label>
                    <select
                      id="note-module"
                      value={activeNote.moduleTag}
                      onChange={(e) =>
                        handleUpdateActive({ moduleTag: e.target.value })
                      }
                      className="h-9 w-full rounded-lg border border-border bg-background px-2.5 text-xs text-text-primary focus:border-accent-primary focus:outline-none"
                    >
                      {MODULE_TAGS.filter((t) => t !== "All").map((tag) => (
                        <option key={tag} value={tag}>
                          {tag}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="note-body"
                    className="mb-1 block font-mono text-[11px] text-text-secondary"
                  >
                    Notes &amp; Python Snippets
                  </label>
                  <textarea
                    id="note-body"
                    rows={13}
                    spellCheck={false}
                    value={activeNote.content}
                    onChange={(e) =>
                      handleUpdateActive({ content: e.target.value })
                    }
                    className="w-full rounded-xl border border-border-strong bg-background p-3.5 font-mono text-xs leading-relaxed text-text-primary focus:border-accent-primary focus:outline-none"
                  />
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center text-sm text-text-secondary">
                Select a note or click &ldquo;New Note&rdquo; to start writing.
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
