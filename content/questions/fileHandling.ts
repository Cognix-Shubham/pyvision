import type { PracticeQuestion } from "@/lib/evaluator";

export const FILE_HANDLING_QUESTIONS: PracticeQuestion[] = [
  // =========================================================================
  // LEVEL 1: BASIC FILE READ, WRITE & APPEND (EASY - 10 QUESTIONS)
  // =========================================================================
  {
    slug: "file-write-and-read-line",
    title: "Write Text to File & Read It Back",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Write a line to `notes.txt` with `with open(..., 'w')` and read it back.",
    problemStatement:
      "Read a line of text `msg` from input. Open `notes.txt` in write mode (`\"w\"`) using a `with` statement and write `msg` to it. Then open `notes.txt` in read mode (`\"r\"`), read its contents with `.read()`, and print what you read.",
    inputDescription: "A single line of text `msg`.",
    outputDescription: "The exact text read back from `notes.txt`.",
    constraints: ["1 <= len(msg) <= 200"],
    starterCode: `msg = input()

# 1. Write msg to "notes.txt" using with open("notes.txt", "w") as f:
# 2. Read back from "notes.txt" using with open("notes.txt", "r") as f: and print
`,
    testCases: [
      { id: "fh1-1", input: "Hello PyVision!", expectedOutput: "Hello PyVision!", isHidden: false, label: "Sample Test 1" },
      { id: "fh1-2", input: "File handling is easy", expectedOutput: "File handling is easy", isHidden: false, label: "Sample Test 2" },
      { id: "fh1-3", input: "Python 3.12", expectedOutput: "Python 3.12", isHidden: true, label: "Hidden Test 3" },
      { id: "fh1-4", input: "A", expectedOutput: "A", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:` to open for writing and auto-close.",
      "Call `f.write(msg)` inside the `with` block.",
      "Open again with `\"r\"` and read via `content = f.read()`.",
      "1) Write `msg` in `\"w\"` mode, 2) Read and `print(f.read())` in `\"r\"` mode.",
    ],
    solutionCode: `msg = input()

with open("notes.txt", "w", encoding="utf-8") as f:
    f.write(msg)

with open("notes.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
    solutionExplanation:
      "Using `with open(...)` guarantees the file is flushed and closed before reopening it for reading.",
  },
  {
    slug: "file-write-multiple-lines",
    title: "Write N Lines & Read with readlines()",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Write `n` lines to `items.txt`, then read them back using `.readlines()`.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of text. Write all `n` lines into `items.txt` (each ending with `\\n`). Then read `items.txt` using `.readlines()`, print `<count> lines` on the first line, and print each line stripped of trailing newlines.",
    inputDescription: "Line 1: `n`. Next `n` lines: text items.",
    outputDescription: "Line 1: `<n> lines`. Next `n` lines: the items read from file.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
items = [input() for _ in range(n)]

# Write items to "items.txt", then read with f.readlines()
`,
    testCases: [
      { id: "fh2-1", input: "3\nApple\nBanana\nMango", expectedOutput: "3 lines\nApple\nBanana\nMango", isHidden: false, label: "Sample Test 1" },
      { id: "fh2-2", input: "1\nPython", expectedOutput: "1 lines\nPython", isHidden: false, label: "Sample Test 2" },
      { id: "fh2-3", input: "2\nLine A\nLine B", expectedOutput: "2 lines\nLine A\nLine B", isHidden: true, label: "Hidden Test 3" },
      { id: "fh2-4", input: "4\n1\n2\n3\n4", expectedOutput: "4 lines\n1\n2\n3\n4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `with open(\"items.txt\", \"w\") as f:`, write `f.write(item + \"\\n\")` for each item.",
      "Read back with `lines = f.readlines()` inside a second `with open(\"items.txt\", \"r\") as f:`.",
      "Print `f\"{len(lines)} lines\"`, then loop `for line in lines: print(line.rstrip(\"\\n\"))`.",
      "1) Write each item + `\\n`, 2) Read with `readlines()`, 3) Print count and stripped lines.",
    ],
    solutionCode: `n = int(input())
items = [input() for _ in range(n)]

with open("items.txt", "w", encoding="utf-8") as f:
    for item in items:
        f.write(item + "\\n")

with open("items.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()

print(f"{len(lines)} lines")
for line in lines:
    print(line.rstrip("\\n"))`,
    solutionExplanation:
      "`f.readlines()` returns a list of lines including trailing `\\n`, so `.rstrip(\"\\n\")` cleans each line when printing.",
  },
  {
    slug: "file-count-lines",
    title: "Count Lines in a Text File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Iterate over a file object line-by-line to count total lines in `data.txt`.",
    problemStatement:
      "The starter code saves `n` input lines into `data.txt`. Open `data.txt` in read mode and count how many lines are inside the file by iterating over the file object (`for _ in f:`), then print the line count.",
    inputDescription: "Line 1: `n`. Next `n` lines: text saved into `data.txt`.",
    outputDescription: "Integer line count.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
with open("data.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Open "data.txt" in "r" mode and count its lines
`,
    testCases: [
      { id: "fh3-1", input: "3\nfirst\nsecond\nthird", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "fh3-2", input: "1\nonly one", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "fh3-3", input: "5\na\nb\nc\nd\ne", expectedOutput: "5", isHidden: true, label: "Hidden Test 3" },
      { id: "fh3-4", input: "2\nhello\nworld", expectedOutput: "2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Open `data.txt` with `with open(\"data.txt\", \"r\", encoding=\"utf-8\") as f:`.",
      "File objects are iterable! `for line in f:` yields one line at a time without loading the whole file into memory.",
      "Increment `count += 1` inside the loop.",
      "1) `count = 0`, 2) `for _ in f: count += 1`, 3) `print(count)`.",
    ],
    solutionCode: `n = int(input())
with open("data.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

count = 0
with open("data.txt", "r", encoding="utf-8") as f:
    for _ in f:
        count += 1
print(count)`,
    solutionExplanation:
      "Iterating directly over the open file object (`for _ in f:`) streams lines memory-efficiently.",
  },
  {
    slug: "file-count-words",
    title: "Count Total Words in a File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Read `story.txt` and count total whitespace-separated words.",
    problemStatement:
      "The starter code writes `n` lines into `story.txt`. Open `story.txt`, read the text, and print the total number of words across the entire file.",
    inputDescription: "Line 1: `n`. Next `n` lines: text.",
    outputDescription: "Integer total word count.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("story.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Open "story.txt" and count total words
`,
    testCases: [
      { id: "fh4-1", input: "2\nPython makes coding fun\nLearn visually", expectedOutput: "6", isHidden: false, label: "Sample Test 1" },
      { id: "fh4-2", input: "1\nOneWord", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "fh4-3", input: "3\na b\nc d e\nf", expectedOutput: "6", isHidden: true, label: "Hidden Test 3" },
      { id: "fh4-4", input: "2\n   extra   spaces  \nhere", expectedOutput: "3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read the whole file with `text = f.read()`.",
      "`text.split()` splits on spaces and newlines (`\\n`) automatically!",
      "Return `len(text.split())`.",
      "1) `with open(\"story.txt\", \"r\") as f: text = f.read()`, 2) `print(len(text.split()))`.",
    ],
    solutionCode: `n = int(input())
with open("story.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

with open("story.txt", "r", encoding="utf-8") as f:
    text = f.read()
print(len(text.split()))`,
    solutionExplanation:
      "`f.read().split()` treats both spaces and newline boundaries as word separators cleanly.",
  },
  {
    slug: "file-count-chars-no-newline",
    title: "Count Characters Excluding Newlines",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Read `chars.txt` and count total characters ignoring `\\n` line breaks.",
    problemStatement:
      "The starter code writes `n` lines into `chars.txt`. Read `chars.txt` and print the total number of characters excluding newline (`\\n`) characters.",
    inputDescription: "Line 1: `n`. Next `n` lines: strings.",
    outputDescription: "Integer character count (excluding `\\n`).",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("chars.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Count characters in "chars.txt" excluding '\\n'
`,
    testCases: [
      { id: "fh5-1", input: "2\nHello\nPy", expectedOutput: "7", isHidden: false, label: "Sample Test 1" },
      { id: "fh5-2", input: "1\nA B", expectedOutput: "3", isHidden: false, label: "Sample Test 2 (Spaces Count)" },
      { id: "fh5-3", input: "3\n1\n22\n333", expectedOutput: "6", isHidden: true, label: "Hidden Test 3" },
      { id: "fh5-4", input: "1\nCode", expectedOutput: "4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read line by line inside `with open(\"chars.txt\", \"r\") as f:`.",
      "Strip trailing newline with `line.rstrip(\"\\n\")`.",
      "Add `len(line.rstrip(\"\\n\"))` to `total`.",
      "1) `total = 0`, 2) `for line in f: total += len(line.rstrip(\"\\n\"))`, 3) `print(total)`.",
    ],
    solutionCode: `n = int(input())
with open("chars.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

total = 0
with open("chars.txt", "r", encoding="utf-8") as f:
    for line in f:
        total += len(line.rstrip("\\n"))
print(total)`,
    solutionExplanation:
      "`line.rstrip(\"\\n\")` removes only the line-ending newline while keeping spaces intact.",
  },
  {
    slug: "file-read-first-n-lines",
    title: "Read First K Lines of a File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Read and print only the first `k` lines from `book.txt` using `.readline()`.",
    problemStatement:
      "The starter code writes `n` lines into `book.txt` and reads `k`. Open `book.txt` and print only the first `k` lines (or all lines if `k > n`).",
    inputDescription: "Line 1: `n`. Next `n` lines: text. Last line: `k`.",
    outputDescription: "Up to `k` lines from `book.txt`.",
    constraints: ["1 <= n <= 50", "1 <= k <= 50"],
    starterCode: `n = int(input())
with open("book.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
k = int(input())

# Read and print up to k lines from "book.txt"
`,
    testCases: [
      { id: "fh6-1", input: "4\nLine 1\nLine 2\nLine 3\nLine 4\n2", expectedOutput: "Line 1\nLine 2", isHidden: false, label: "Sample Test 1" },
      { id: "fh6-2", input: "2\nAlpha\nBeta\n5", expectedOutput: "Alpha\nBeta", isHidden: false, label: "Sample Test 2 (k > n)" },
      { id: "fh6-3", input: "3\nA\nB\nC\n1", expectedOutput: "A", isHidden: true, label: "Hidden Test 3" },
      { id: "fh6-4", input: "3\nX\nY\nZ\n3", expectedOutput: "X\nY\nZ", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `for _ in range(k):` and call `line = f.readline()`.",
      "`f.readline()` returns `\"\"` (empty string) when end-of-file is reached.",
      "If `not line: break`, else `print(line.rstrip(\"\\n\"))`.",
      "1) `for _ in range(k):`, 2) `line = f.readline()`, 3) Stop on `\"\"`, otherwise print stripped line.",
    ],
    solutionCode: `n = int(input())
with open("book.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
k = int(input())

with open("book.txt", "r", encoding="utf-8") as f:
    for _ in range(k):
        line = f.readline()
        if not line:
            break
        print(line.rstrip("\\n"))`,
    solutionExplanation:
      "`f.readline()` reads one line at a time and returns `\"\"` at EOF, safely handling `k > n`.",
  },
  {
    slug: "file-append-line",
    title: "Append Log Entry to File ('a' Mode)",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Append a new line to `log.txt` using `\"a\"` mode without overwriting existing content.",
    problemStatement:
      "The starter code writes `n` initial lines into `log.txt` and reads `new_entry`. Open `log.txt` in append mode (`\"a\"`) and write `new_entry + \"\\n\"` without erasing the existing lines, then read and print the full file.",
    inputDescription: "Line 1: `n`. Next `n` lines: existing logs. Last line: `new_entry`.",
    outputDescription: "All `n + 1` lines in `log.txt`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("log.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
new_entry = input()

# Append new_entry to "log.txt" using "a" mode, then print all lines
`,
    testCases: [
      { id: "fh7-1", input: "2\nStart\nLoad\nReady", expectedOutput: "Start\nLoad\nReady", isHidden: false, label: "Sample Test 1" },
      { id: "fh7-2", input: "1\nInit\nDone", expectedOutput: "Init\nDone", isHidden: false, label: "Sample Test 2" },
      { id: "fh7-3", input: "3\nA\nB\nC\nD", expectedOutput: "A\nB\nC\nD", isHidden: true, label: "Hidden Test 3" },
      { id: "fh7-4", input: "1\nOne\nTwo", expectedOutput: "One\nTwo", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Opening in `\"w\"` mode erases existing content; `\"a\"` mode appends at the end!",
      "Write `f.write(new_entry + \"\\n\")` in `\"a\"` mode.",
      "Then open `log.txt` in `\"r\"` mode and print `f.read().rstrip(\"\\n\")`.",
      "1) Append in `\"a\"` mode, 2) Read and print in `\"r\"` mode.",
    ],
    solutionCode: `n = int(input())
with open("log.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
new_entry = input()

with open("log.txt", "a", encoding="utf-8") as f:
    f.write(new_entry + "\\n")

with open("log.txt", "r", encoding="utf-8") as f:
    print(f.read().rstrip("\\n"))`,
    solutionExplanation:
      "`\"a\"` (append) mode positions the write cursor at the end of the existing file instead of truncating it.",
  },
  {
    slug: "file-copy-content",
    title: "Copy Content Between Two Files",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Read `source.txt` and write its exact contents to `backup.txt`.",
    problemStatement:
      "The starter code writes `n` lines into `source.txt`. Open `source.txt` for reading and copy its contents into `backup.txt`, then open `backup.txt` and print `Copied <len> chars` followed by the copied lines.",
    inputDescription: "Line 1: `n`. Next `n` lines: text.",
    outputDescription: "Line 1: `Copied <char_count> chars`, followed by `backup.txt` lines.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("source.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Copy "source.txt" -> "backup.txt", then verify by reading "backup.txt"
`,
    testCases: [
      { id: "fh8-1", input: "2\nAlpha\nBeta", expectedOutput: "Copied 11 chars\nAlpha\nBeta", isHidden: false, label: "Sample Test 1" },
      { id: "fh8-2", input: "1\nHi", expectedOutput: "Copied 3 chars\nHi", isHidden: false, label: "Sample Test 2" },
      { id: "fh8-3", input: "3\nA\nB\nC", expectedOutput: "Copied 6 chars\nA\nB\nC", isHidden: true, label: "Hidden Test 3" },
      { id: "fh8-4", input: "1\nPyVision", expectedOutput: "Copied 9 chars\nPyVision", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "You can open both files in one `with`: `with open('source.txt', 'r') as src, open('backup.txt', 'w') as dst:`.",
      "Copy via `data = src.read(); dst.write(data)`.",
      "Read `backup.txt` back into `copied = f.read()` and print `f\"Copied {len(copied)} chars\"` + `copied.rstrip(\"\\n\")`.",
      "1) Read `source.txt`, 2) Write `backup.txt`, 3) Read `backup.txt` and print length & content.",
    ],
    solutionCode: `n = int(input())
with open("source.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

with open("source.txt", "r", encoding="utf-8") as src, open("backup.txt", "w", encoding="utf-8") as dst:
    dst.write(src.read())

with open("backup.txt", "r", encoding="utf-8") as f:
    copied = f.read()
print(f"Copied {len(copied)} chars")
print(copied.rstrip("\\n"))`,
    solutionExplanation:
      "Opening both source and destination files in a single `with` statement ensures both handles close automatically.",
  },
  {
    slug: "file-uppercase-transform",
    title: "Transform File Text to Uppercase",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Read `msg.txt` and print every line converted to uppercase.",
    problemStatement:
      "The starter code saves `n` lines to `msg.txt`. Read `msg.txt` and print its contents converted to uppercase (`.upper()`).",
    inputDescription: "Line 1: `n`. Next `n` lines: text.",
    outputDescription: "Uppercase text lines from `msg.txt`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("msg.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Read "msg.txt" and print uppercase
`,
    testCases: [
      { id: "fh9-1", input: "2\nhello python\nfile io", expectedOutput: "HELLO PYTHON\nFILE IO", isHidden: false, label: "Sample Test 1" },
      { id: "fh9-2", input: "1\nPyVision", expectedOutput: "PYVISION", isHidden: false, label: "Sample Test 2" },
      { id: "fh9-3", input: "3\na\nb\nc", expectedOutput: "A\nB\nC", isHidden: true, label: "Hidden Test 3" },
      { id: "fh9-4", input: "1\n123 abc", expectedOutput: "123 ABC", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Open `msg.txt` in `\"r\"` mode.",
      "Read via `f.read().upper()` and strip trailing newline.",
      "Print the transformed text.",
      "1) `with open(\"msg.txt\", \"r\") as f: print(f.read().upper().rstrip(\"\\n\"))`.",
    ],
    solutionCode: `n = int(input())
with open("msg.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

with open("msg.txt", "r", encoding="utf-8") as f:
    print(f.read().upper().rstrip("\\n"))`,
    solutionExplanation:
      "`.read().upper()` transforms the entire file buffer before printing.",
  },
  {
    slug: "file-strip-blank-lines",
    title: "Skip Blank Lines While Reading File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Easy",
    shortDescription: "Filter out blank/whitespace-only lines when reading `raw.txt`.",
    problemStatement:
      "The starter code saves `n` lines (some may be blank or spaces only, marked by `-` converted to `\"\"` in setup) into `raw.txt`. Read `raw.txt`, skip blank lines (`line.strip() == \"\"`), and print only the non-empty lines (or `Empty` if none).",
    inputDescription: "Line 1: `n`. Next `n` lines: text (`-` represents a blank line in file).",
    outputDescription: "Non-empty lines, or `Empty`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("raw.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        row = input()
        setup_f.write(("" if row == "-" else row) + "\\n")

# Read "raw.txt" and print non-blank lines (or "Empty")
`,
    testCases: [
      { id: "fh10-1", input: "5\nFirst\n-\n   \nSecond\n-", expectedOutput: "First\nSecond", isHidden: false, label: "Sample Test 1" },
      { id: "fh10-2", input: "2\n-\n   ", expectedOutput: "Empty", isHidden: false, label: "Sample Test 2 (All Blank)" },
      { id: "fh10-3", input: "3\nA\nB\nC", expectedOutput: "A\nB\nC", isHidden: true, label: "Hidden Test 3" },
      { id: "fh10-4", input: "2\n-\nKeep me", expectedOutput: "Keep me", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `for line in f:`.",
      "Use `cleaned = line.strip()` — if `cleaned` is truthy (`if cleaned:`), keep it!",
      "Track a list `kept` and print `'Empty'` if `kept` is empty.",
      "1) Collect `[line.rstrip('\\n') for line in f if line.strip()]`, 2) Print lines or `'Empty'`.",
    ],
    solutionCode: `n = int(input())
with open("raw.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        row = input()
        setup_f.write(("" if row == "-" else row) + "\\n")

with open("raw.txt", "r", encoding="utf-8") as f:
    kept = [line.rstrip("\\n") for line in f if line.strip()]

print("\\n".join(kept) if kept else "Empty")`,
    solutionExplanation:
      "`if line.strip():` filters out both empty lines (`\\n`) and whitespace-only lines cleanly.",
  },

  // =========================================================================
  // LEVEL 2: SEARCHING, NUMERIC PARSING, CSV & JSON FILES (MEDIUM - 10 QUESTIONS)
  // =========================================================================
  {
    slug: "file-search-keyword-lines",
    title: "Search Matching Lines in File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Print all lines from `notes.txt` that contain a keyword (case-insensitive).",
    problemStatement:
      "The starter code writes `n` lines into `notes.txt` and reads `keyword`. Open `notes.txt` and print every line containing `keyword` (ignoring case), or `No matches` if none match.",
    inputDescription: "Line 1: `n`. Next `n` lines: text. Last line: `keyword`.",
    outputDescription: "Matching lines preserving original case, or `No matches`.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
with open("notes.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
keyword = input().strip()

# Find and print lines containing keyword (case-insensitive)
`,
    testCases: [
      { id: "fh11-1", input: "4\nERROR: disk full\nINFO: started\nerror: timeout\nWARN: low memory\nerror", expectedOutput: "ERROR: disk full\nerror: timeout", isHidden: false, label: "Sample Test 1" },
      { id: "fh11-2", input: "2\nHello\nWorld\npython", expectedOutput: "No matches", isHidden: false, label: "Sample Test 2" },
      { id: "fh11-3", input: "2\nLearn Python\nLoops in python\nPYTHON", expectedOutput: "Learn Python\nLoops in python", isHidden: true, label: "Hidden Test 3" },
      { id: "fh11-4", input: "1\nMatch\nmatch", expectedOutput: "Match", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check `if keyword.lower() in line.lower():` while printing the original `line.rstrip(\"\\n\")`.",
      "Keep a list `matches` or boolean `found`.",
      "If nothing matched, print `'No matches'`.",
      "1) Lowercase both sides for comparison, 2) Append original stripped line, 3) Print matches or `'No matches'`.",
    ],
    solutionCode: `n = int(input())
with open("notes.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
keyword = input().strip()

matches = []
with open("notes.txt", "r", encoding="utf-8") as f:
    for line in f:
        if keyword.lower() in line.lower():
            matches.append(line.rstrip("\\n"))

print("\\n".join(matches) if matches else "No matches")`,
    solutionExplanation:
      "Comparing `keyword.lower() in line.lower()` enables case-insensitive search while preserving original line formatting.",
  },
  {
    slug: "file-number-each-line",
    title: "Add Line Numbers While Reading File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Use `enumerate(f, start=1)` to print `<line_no>: <text>` for each line.",
    problemStatement:
      "The starter code writes `n` lines into `code.txt`. Read `code.txt` using `enumerate(f, start=1)` and write numbered lines `<num>: <line>` into `numbered.txt`, then print `numbered.txt`.",
    inputDescription: "Line 1: `n`. Next `n` lines: text.",
    outputDescription: "Numbered lines `1: ...`, `2: ...`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("code.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Write numbered lines to "numbered.txt", then read and print "numbered.txt"
`,
    testCases: [
      { id: "fh12-1", input: "3\nx = 10\ny = 20\nprint(x + y)", expectedOutput: "1: x = 10\n2: y = 20\n3: print(x + y)", isHidden: false, label: "Sample Test 1" },
      { id: "fh12-2", input: "1\npass", expectedOutput: "1: pass", isHidden: false, label: "Sample Test 2" },
      { id: "fh12-3", input: "2\nalpha\nbeta", expectedOutput: "1: alpha\n2: beta", isHidden: true, label: "Hidden Test 3" },
      { id: "fh12-4", input: "4\na\nb\nc\nd", expectedOutput: "1: a\n2: b\n3: c\n4: d", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`enumerate(src, start=1)` yields `(1, line1), (2, line2), ...`.",
      "Write `f\"{idx}: {line}\"` directly to `dst` (`numbered.txt`).",
      "Read back `numbered.txt` and print it.",
      "1) Stream `code.txt` to `numbered.txt` with `enumerate(src, 1)`, 2) Print `numbered.txt`.",
    ],
    solutionCode: `n = int(input())
with open("code.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

with open("code.txt", "r", encoding="utf-8") as src, open("numbered.txt", "w", encoding="utf-8") as dst:
    for idx, line in enumerate(src, start=1):
        dst.write(f"{idx}: {line}")

with open("numbered.txt", "r", encoding="utf-8") as f:
    print(f.read().rstrip("\\n"))`,
    solutionExplanation:
      "`enumerate(src, start=1)` numbers lines cleanly without loading the entire file into a list.",
  },
  {
    slug: "file-sum-integers-from-file",
    title: "Sum & Average Integers from File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Parse integers stored across lines in `numbers.txt` and compute `Sum` and `Avg`.",
    problemStatement:
      "The starter code writes `n` lines of integer strings into `numbers.txt`. Read all integers from `numbers.txt` and print `Sum=<total>, Avg=<avg_1_decimal>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: integers (or space-separated integers per line).",
    outputDescription: "`Sum=<total>, Avg=<avg_1_decimal>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("numbers.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Parse all integers in "numbers.txt" and print Sum & Avg
`,
    testCases: [
      { id: "fh13-1", input: "3\n10\n20 30\n40", expectedOutput: "Sum=100, Avg=25.0", isHidden: false, label: "Sample Test 1" },
      { id: "fh13-2", input: "2\n5\n10", expectedOutput: "Sum=15, Avg=7.5", isHidden: false, label: "Sample Test 2" },
      { id: "fh13-3", input: "1\n-6 6", expectedOutput: "Sum=0, Avg=0.0", isHidden: true, label: "Hidden Test 3" },
      { id: "fh13-4", input: "1\n42", expectedOutput: "Sum=42, Avg=42.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Split each line with `.split()` so both single-number lines and multi-number lines parse cleanly!",
      "Convert each token with `int(tok)`.",
      "Compute `avg = sum(nums) / len(nums)` and format with `{avg:.1f}`.",
      "1) Collect `[int(tok) for tok in f.read().split()]`, 2) Print `Sum=..., Avg=...`.",
    ],
    solutionCode: `n = int(input())
with open("numbers.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

with open("numbers.txt", "r", encoding="utf-8") as f:
    nums = [int(tok) for tok in f.read().split()]

avg = sum(nums) / len(nums)
print(f"Sum={sum(nums)}, Avg={avg:.1f}")`,
    solutionExplanation:
      "`f.read().split()` splits across both spaces and newlines, parsing integers regardless of how many appear per line.",
  },
  {
    slug: "file-longest-line",
    title: "Find Longest Line in a File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Scan `essay.txt` and print the longest line along with its length.",
    problemStatement:
      "The starter code writes `n` lines into `essay.txt`. Find the longest line (excluding `\\n`; if tied, keep the first one) and print `<length>: <line>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: text.",
    outputDescription: "`<length>: <longest_line>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("essay.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Find longest line (excluding '\\n') in "essay.txt"
`,
    testCases: [
      { id: "fh14-1", input: "3\nShort\nThis is longest line\nMedium line", expectedOutput: "20: This is longest line", isHidden: false, label: "Sample Test 1" },
      { id: "fh14-2", input: "2\nABC\nXYZ", expectedOutput: "3: ABC", isHidden: false, label: "Sample Test 2 (Tie -> First)" },
      { id: "fh14-3", input: "1\nOnly", expectedOutput: "4: Only", isHidden: true, label: "Hidden Test 3" },
      { id: "fh14-4", input: "3\na\nbb\nccc", expectedOutput: "3: ccc", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember to strip `\\n` (`clean = line.rstrip(\"\\n\")`) before checking `len(clean)`.",
      "Compare `if best is None or len(clean) > len(best): best = clean`.",
      "Strict `>` preserves the first line in case of ties.",
      "1) Track `best`, 2) `print(f\"{len(best)}: {best}\")`.",
    ],
    solutionCode: `n = int(input())
with open("essay.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

best = None
with open("essay.txt", "r", encoding="utf-8") as f:
    for line in f:
        clean = line.rstrip("\\n")
        if best is None or len(clean) > len(best):
            best = clean

print(f"{len(best)}: {best}")`,
    solutionExplanation:
      "Stripping `\\n` per line and using strict `>` keeps the first occurrence on length ties.",
  },
  {
    slug: "file-word-frequency-from-file",
    title: "Word Frequency Summary from File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Read `article.txt`, count case-insensitive word frequencies, and save/print sorted counts.",
    problemStatement:
      "The starter code writes `n` lines into `article.txt`. Read `article.txt`, count occurrences of each lowercased word, and print `<word>:<count>` sorted alphabetically (space-separated).",
    inputDescription: "Line 1: `n`. Next `n` lines: words.",
    outputDescription: "Sorted `<word>:<count>` pairs.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("article.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Count word frequencies from "article.txt"
`,
    testCases: [
      { id: "fh15-1", input: "2\nCode Python\ncode python code", expectedOutput: "code:3 python:2", isHidden: false, label: "Sample Test 1" },
      { id: "fh15-2", input: "1\nHello", expectedOutput: "hello:1", isHidden: false, label: "Sample Test 2" },
      { id: "fh15-3", input: "2\nb a\na c", expectedOutput: "a:2 b:1 c:1", isHidden: true, label: "Hidden Test 3" },
      { id: "fh15-4", input: "3\nPy\npy\nPY", expectedOutput: "py:3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read all words via `f.read().lower().split()`.",
      "Count into `freq = {}` using `freq[w] = freq.get(w, 0) + 1`.",
      "Sort keys and join with spaces.",
      "1) Build `freq` from file words, 2) `print(' '.join(f'{w}:{freq[w]}' for w in sorted(freq)))`.",
    ],
    solutionCode: `n = int(input())
with open("article.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

freq = {}
with open("article.txt", "r", encoding="utf-8") as f:
    for w in f.read().lower().split():
        freq[w] = freq.get(w, 0) + 1

print(" ".join(f"{w}:{freq[w]}" for w in sorted(freq)))`,
    solutionExplanation:
      "Combining file reading (`f.read()`) with a dictionary frequency counter processes multi-line documents cleanly.",
  },
  {
    slug: "file-replace-word-in-file",
    title: "Find & Replace Text in File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Read `doc.txt`, replace `old_str` with `new_str`, write back to `doc.txt`, and print it.",
    problemStatement:
      "The starter code writes `n` lines into `doc.txt` and reads `old_str` and `new_str`. Read `doc.txt`, replace all occurrences of `old_str` with `new_str`, write the updated text back to `doc.txt`, and finally re-read and print `doc.txt`.",
    inputDescription: "Line 1: `n`. Next `n` lines: text. Next 2 lines: `old_str`, `new_str`.",
    outputDescription: "Updated `doc.txt` lines.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("doc.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
old_str = input()
new_str = input()

# Read "doc.txt", replace old_str -> new_str, overwrite "doc.txt", then read & print
`,
    testCases: [
      { id: "fh16-1", input: "2\nI like Java\nJava is fun\nJava\nPython", expectedOutput: "I like Python\nPython is fun", isHidden: false, label: "Sample Test 1" },
      { id: "fh16-2", input: "1\nhello world\nfoo\nbar", expectedOutput: "hello world", isHidden: false, label: "Sample Test 2 (No Match)" },
      { id: "fh16-3", input: "2\nv1\nv1.0\nv1\nv2", expectedOutput: "v2\nv2.0", isHidden: true, label: "Hidden Test 3" },
      { id: "fh16-4", input: "1\naaa\na\nb", expectedOutput: "bbb", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read full text first with `with open('doc.txt', 'r') as f: content = f.read()`.",
      "Replace with `updated = content.replace(old_str, new_str)`.",
      "Write `updated` back in `\"w\"` mode (never open in `\"w\"` BEFORE reading!).",
      "1) Read `content`, 2) Write `content.replace(old_str, new_str)` in `\"w\"` mode, 3) Read & print.",
    ],
    solutionCode: `n = int(input())
with open("doc.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
old_str = input()
new_str = input()

with open("doc.txt", "r", encoding="utf-8") as f:
    updated = f.read().replace(old_str, new_str)

with open("doc.txt", "w", encoding="utf-8") as f:
    f.write(updated)

with open("doc.txt", "r", encoding="utf-8") as f:
    print(f.read().rstrip("\\n"))`,
    solutionExplanation:
      "Closing the read handle before opening `doc.txt` in `\"w\"` mode prevents truncating the file before its content is read.",
  },
  {
    slug: "file-safe-open-missing-check",
    title: "Safe File Open (Handle FileNotFoundError)",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Use `try / except FileNotFoundError` to handle missing files gracefully.",
    problemStatement:
      "The starter code creates `existing.txt` with `payload` and ensures `missing.txt` does NOT exist. Read `filename` from input, try opening and printing its contents, and if `FileNotFoundError` occurs print `File missing: <filename>`.",
    inputDescription: "Line 1: `payload` written to `existing.txt`. Line 2: `filename` to open.",
    outputDescription: "File contents if found, or `File missing: <filename>`.",
    constraints: ["Use try/except FileNotFoundError"],
    starterCode: `import os

payload = input()
with open("existing.txt", "w", encoding="utf-8") as setup_f:
    setup_f.write(payload)
if os.path.exists("missing.txt"):
    os.remove("missing.txt")

filename = input().strip()
# Safely open filename using try/except FileNotFoundError
`,
    testCases: [
      { id: "fh17-1", input: "Secret data\nexisting.txt", expectedOutput: "Secret data", isHidden: false, label: "Sample Test 1 (Exists)" },
      { id: "fh17-2", input: "Secret data\nmissing.txt", expectedOutput: "File missing: missing.txt", isHidden: false, label: "Sample Test 2 (Missing)" },
      { id: "fh17-3", input: "OK\nno_such_file.txt", expectedOutput: "File missing: no_such_file.txt", isHidden: true, label: "Hidden Test 3" },
      { id: "fh17-4", input: "PyVision File\nexisting.txt", expectedOutput: "PyVision File", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Wrap `with open(filename, \"r\") as f:` inside a `try:` block.",
      "Catch `except FileNotFoundError:`.",
      "Print `f\"File missing: {filename}\"` inside the `except` block.",
      "1) `try: with open(filename, 'r') as f: print(f.read())`, 2) `except FileNotFoundError: print(f'File missing: {filename}')`.",
    ],
    solutionCode: `import os

payload = input()
with open("existing.txt", "w", encoding="utf-8") as setup_f:
    setup_f.write(payload)
if os.path.exists("missing.txt"):
    os.remove("missing.txt")

filename = input().strip()
try:
    with open(filename, "r", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError:
    print(f"File missing: {filename}")`,
    solutionExplanation:
      "`try ... except FileNotFoundError` follows Python's EAFP style and prevents crashes when a requested file does not exist.",
  },
  {
    slug: "file-merge-two-files",
    title: "Merge Two Text Files into Output File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Read `part1.txt` and `part2.txt` and write their combined lines into `merged.txt`.",
    problemStatement:
      "The starter code writes `n1` lines to `part1.txt` and `n2` lines to `part2.txt`. Merge all lines from `part1.txt` followed by `part2.txt` into `merged.txt`, then read `merged.txt` and print its contents.",
    inputDescription: "Line 1: `n1`, next `n1` lines. Next line: `n2`, next `n2` lines.",
    outputDescription: "Combined lines from `merged.txt`.",
    constraints: ["1 <= n1, n2 <= 30"],
    starterCode: `n1 = int(input())
with open("part1.txt", "w", encoding="utf-8") as f1:
    for _ in range(n1):
        f1.write(input() + "\\n")

n2 = int(input())
with open("part2.txt", "w", encoding="utf-8") as f2:
    for _ in range(n2):
        f2.write(input() + "\\n")

# Merge part1.txt + part2.txt into merged.txt, then print merged.txt
`,
    testCases: [
      { id: "fh18-1", input: "2\nA\nB\n2\nC\nD", expectedOutput: "A\nB\nC\nD", isHidden: false, label: "Sample Test 1" },
      { id: "fh18-2", input: "1\nHeader\n1\nFooter", expectedOutput: "Header\nFooter", isHidden: false, label: "Sample Test 2" },
      { id: "fh18-3", input: "3\n1\n2\n3\n1\n4", expectedOutput: "1\n2\n3\n4", isHidden: true, label: "Hidden Test 3" },
      { id: "fh18-4", input: "1\nOnly1\n2\nTwo\nThree", expectedOutput: "Only1\nTwo\nThree", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Open `merged.txt` in `\"w\"` mode and copy `part1.txt` then `part2.txt` into it.",
      "Iterate line by line (`for line in f1: out.write(line)`) or read & write.",
      "Read `merged.txt` afterwards and print `f.read().rstrip(\"\\n\")`.",
      "1) Write `part1.txt` then `part2.txt` into `merged.txt`, 2) Read & print `merged.txt`.",
    ],
    solutionCode: `n1 = int(input())
with open("part1.txt", "w", encoding="utf-8") as f1:
    for _ in range(n1):
        f1.write(input() + "\\n")

n2 = int(input())
with open("part2.txt", "w", encoding="utf-8") as f2:
    for _ in range(n2):
        f2.write(input() + "\\n")

with open("merged.txt", "w", encoding="utf-8") as out:
    for fname in ("part1.txt", "part2.txt"):
        with open(fname, "r", encoding="utf-8") as src:
            out.write(src.read())

with open("merged.txt", "r", encoding="utf-8") as f:
    print(f.read().rstrip("\\n"))`,
    solutionExplanation:
      "Looping over `('part1.txt', 'part2.txt')` cleanly scales to merging any number of files sequentially.",
  },
  {
    slug: "file-parse-csv-rows",
    title: "Parse CSV File with csv.reader",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Read a CSV file `sales.csv` using Python's `csv` module and total the `amount` column.",
    problemStatement:
      "The starter code saves `n` CSV lines (header `item,qty,price` plus data rows) into `sales.csv`. Use `csv.reader` with `newline=\"\"` to parse `sales.csv`, skip the header, compute `sum(int(qty) * int(price))`, and print `Revenue=<total>`.",
    inputDescription: "Line 1: `n` (number of data rows). Next `n` lines: `item,qty,price`.",
    outputDescription: "`Revenue=<total>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `import csv

n = int(input())
with open("sales.csv", "w", encoding="utf-8", newline="") as setup_f:
    setup_f.write("item,qty,price\\n")
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Open "sales.csv" with csv.reader, skip header, compute total revenue
`,
    testCases: [
      { id: "fh19-1", input: "3\nPen,2,15\nBook,1,120\nBag,1,300", expectedOutput: "Revenue=450", isHidden: false, label: "Sample Test 1" },
      { id: "fh19-2", input: "1\nTea,5,10", expectedOutput: "Revenue=50", isHidden: false, label: "Sample Test 2" },
      { id: "fh19-3", input: "2\nA,0,100\nB,3,20", expectedOutput: "Revenue=60", isHidden: true, label: "Hidden Test 3" },
      { id: "fh19-4", input: "2\nX,4,25\nY,2,50", expectedOutput: "Revenue=200", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Create `reader = csv.reader(f)` inside `with open(\"sales.csv\", \"r\", newline=\"\") as f:`.",
      "Skip the header row with `next(reader)`.",
      "For each `item, qty, price` row, add `int(qty) * int(price)`.",
      "1) `next(reader)`, 2) `total += int(row[1]) * int(row[2])`, 3) `print(f\"Revenue={total}\")`.",
    ],
    solutionCode: `import csv

n = int(input())
with open("sales.csv", "w", encoding="utf-8", newline="") as setup_f:
    setup_f.write("item,qty,price\\n")
    for _ in range(n):
        setup_f.write(input() + "\\n")

total = 0
with open("sales.csv", "r", encoding="utf-8", newline="") as f:
    reader = csv.reader(f)
    next(reader)
    for _, qty, price in reader:
        total += int(qty) * int(price)

print(f"Revenue={total}")`,
    solutionExplanation:
      "Using `csv.reader` with `newline=\"\"` and `next(reader)` handles CSV header skipping and row splitting cleanly.",
  },
  {
    slug: "file-read-json-config",
    title: "Read JSON Config File (json.load)",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Medium",
    shortDescription: "Read a JSON file `config.json` using `json.load()` and print formatted fields.",
    problemStatement:
      "The starter code writes a JSON string into `config.json` containing keys `app`, `port`, and `debug` (boolean). Open `config.json`, parse it with `json.load(f)`, and print `<app>:<port> debug=<debug>`.",
    inputDescription: "Single line valid JSON object with `app`, `port`, `debug`.",
    outputDescription: "`<app>:<port> debug=<True|False>`.",
    constraints: ["Valid JSON input"],
    starterCode: `import json

with open("config.json", "w", encoding="utf-8") as setup_f:
    setup_f.write(input())

# Load "config.json" with json.load() and print "<app>:<port> debug=<debug>"
`,
    testCases: [
      { id: "fh20-1", input: "{\"app\": \"PyVision\", \"port\": 3000, \"debug\": true}", expectedOutput: "PyVision:3000 debug=True", isHidden: false, label: "Sample Test 1" },
      { id: "fh20-2", input: "{\"app\": \"API\", \"port\": 8080, \"debug\": false}", expectedOutput: "API:8080 debug=False", isHidden: false, label: "Sample Test 2" },
      { id: "fh20-3", input: "{\"app\": \"Worker\", \"port\": 5000, \"debug\": true}", expectedOutput: "Worker:5000 debug=True", isHidden: true, label: "Hidden Test 3" },
      { id: "fh20-4", input: "{\"app\": \"Web\", \"port\": 80, \"debug\": false}", expectedOutput: "Web:80 debug=False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`json.load(f)` reads directly from an open file object (unlike `json.loads()` which reads a string).",
      "Access values with `cfg['app']`, `cfg['port']`, `cfg['debug']`.",
      "JSON `true`/`false` automatically converts to Python `True`/`False`!",
      "1) `with open('config.json', 'r') as f: cfg = json.load(f)`, 2) `print(f\"{cfg['app']}:{cfg['port']} debug={cfg['debug']}\")`.",
    ],
    solutionCode: `import json

with open("config.json", "w", encoding="utf-8") as setup_f:
    setup_f.write(input())

with open("config.json", "r", encoding="utf-8") as f:
    cfg = json.load(f)

print(f"{cfg['app']}:{cfg['port']} debug={cfg['debug']}")`,
    solutionExplanation:
      "`json.load(f)` parses JSON directly from a file stream into native Python dicts, ints, and booleans.",
  },

  // =========================================================================
  // LEVEL 3: LOGS, JSON UPDATES, CSV AGGREGATION, DEQUE & CURSOR TRICKS (HARD - 8)
  // =========================================================================
  {
    slug: "file-log-level-aggregator",
    title: "Server Log Level Aggregator",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Parse structured `[LEVEL] message` lines from `server.log` and count `INFO`, `WARN`, `ERROR`.",
    problemStatement:
      "The starter code writes `n` log lines formatted like `[INFO] started` or `[ERROR] failed` (some invalid/blank lines may also appear) into `server.log`. Count occurrences of `INFO`, `WARN`, and `ERROR` tags and print `INFO=<c1> WARN=<c2> ERROR=<c3>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: log lines.",
    outputDescription: "`INFO=<c1> WARN=<c2> ERROR=<c3>`.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
with open("server.log", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Parse "server.log" and count [INFO], [WARN], [ERROR]
`,
    testCases: [
      { id: "fh21-1", input: "5\n[INFO] Boot\n[WARN] Slow DB\n[ERROR] Timeout\n[INFO] Ready\nmalformed line", expectedOutput: "INFO=2 WARN=1 ERROR=1", isHidden: false, label: "Sample Test 1" },
      { id: "fh21-2", input: "2\n[ERROR] Crash\n[ERROR] Retry failed", expectedOutput: "INFO=0 WARN=0 ERROR=2", isHidden: false, label: "Sample Test 2" },
      { id: "fh21-3", input: "1\nnoise", expectedOutput: "INFO=0 WARN=0 ERROR=0", isHidden: true, label: "Hidden Test 3" },
      { id: "fh21-4", input: "3\n[WARN] a\n[INFO] b\n[WARN] c", expectedOutput: "INFO=1 WARN=2 ERROR=0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Initialize `counts = {\"INFO\": 0, \"WARN\": 0, \"ERROR\": 0}`.",
      "For each stripped line, check if it starts with `[INFO]`, `[WARN]`, or `[ERROR]` (or extract text inside `[...]`).",
      "Ignore malformed lines safely without crashing.",
      "1) Match prefix `[LEVEL]`, 2) Increment `counts[level]`, 3) Format output.",
    ],
    solutionCode: `n = int(input())
with open("server.log", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

counts = {"INFO": 0, "WARN": 0, "ERROR": 0}
with open("server.log", "r", encoding="utf-8") as f:
    for line in f:
        s = line.strip()
        for lvl in counts:
            if s.startswith(f"[{lvl}]"):
                counts[lvl] += 1
                break

print(f"INFO={counts['INFO']} WARN={counts['WARN']} ERROR={counts['ERROR']}")`,
    solutionExplanation:
      "Checking explicit `[LEVEL]` prefixes avoids false positives if the word `ERROR` appears inside an `[INFO]` message body.",
  },
  {
    slug: "file-update-json-records",
    title: "Read, Update & Save JSON Records File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Load a JSON list from `users.json`, update a matching user's `xp`, save with `json.dump`, and verify.",
    problemStatement:
      "The starter code writes a JSON array of user objects (`[{\"name\": \"...\", \"xp\": ...}, ...]`) into `users.json`, then reads `target_name` and `bonus_xp`. Load `users.json`, add `bonus_xp` to the user whose `name == target_name`, write the updated JSON back to `users.json` with `json.dump()`, then re-read `users.json` and print `<name>:<xp>` lines sorted by name.",
    inputDescription: "Line 1: JSON array. Line 2: `target_name`. Line 3: integer `bonus_xp`.",
    outputDescription: "Sorted `<name>:<xp>` lines from updated `users.json`.",
    constraints: ["1 <= users <= 50"],
    starterCode: `import json

with open("users.json", "w", encoding="utf-8") as setup_f:
    setup_f.write(input())
target_name = input().strip()
bonus_xp = int(input())

# 1. Load users.json with json.load
# 2. Add bonus_xp to matching user
# 3. Save back with json.dump
# 4. Re-read users.json and print sorted <name>:<xp>
`,
    testCases: [
      { id: "fh22-1", input: "[{\"name\": \"Riya\", \"xp\": 100}, {\"name\": \"Aarav\", \"xp\": 50}]\nRiya\n25", expectedOutput: "Aarav:50\nRiya:125", isHidden: false, label: "Sample Test 1" },
      { id: "fh22-2", input: "[{\"name\": \"Dev\", \"xp\": 0}]\nUnknown\n50", expectedOutput: "Dev:0", isHidden: false, label: "Sample Test 2 (No Match)" },
      { id: "fh22-3", input: "[{\"name\": \"Sam\", \"xp\": 40}, {\"name\": \"Amy\", \"xp\": 10}]\nAmy\n90", expectedOutput: "Amy:100\nSam:40", isHidden: true, label: "Hidden Test 3" },
      { id: "fh22-4", input: "[{\"name\": \"K\", \"xp\": 10}]\nK\n-5", expectedOutput: "K:5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "First `with open('users.json', 'r') as f: users = json.load(f)`.",
      "Loop `for u in users:`: if `u['name'] == target_name: u['xp'] += bonus_xp`.",
      "Save with `with open('users.json', 'w') as f: json.dump(users, f)`.",
      "Re-open, load, sort by `u['name']`, and print `f\"{u['name']}:{u['xp']}\"`.",
    ],
    solutionCode: `import json

with open("users.json", "w", encoding="utf-8") as setup_f:
    setup_f.write(input())
target_name = input().strip()
bonus_xp = int(input())

with open("users.json", "r", encoding="utf-8") as f:
    users = json.load(f)

for u in users:
    if u["name"] == target_name:
        u["xp"] += bonus_xp

with open("users.json", "w", encoding="utf-8") as f:
    json.dump(users, f)

with open("users.json", "r", encoding="utf-8") as f:
    saved = json.load(f)

for u in sorted(saved, key=lambda x: x["name"]):
    print(f"{u['name']}:{u['xp']}")`,
    solutionExplanation:
      "The read -> modify in memory -> write (`json.dump`) -> verify pattern is standard for persisting structured JSON files safely.",
  },
  {
    slug: "file-csv-top-scorer-dictreader",
    title: "CSV DictReader Department Averages",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Use `csv.DictReader` to compute average score per department from `students.csv`.",
    problemStatement:
      "The starter code writes `n` rows into `students.csv` with header `name,dept,score`. Using `csv.DictReader`, compute the average score per `dept` and print `<dept>: <avg_1_decimal>` sorted alphabetically by `dept`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `name,dept,score`.",
    outputDescription: "Sorted `<dept>: <avg_1_decimal>` lines.",
    constraints: ["1 <= n <= 100"],
    starterCode: `import csv

n = int(input())
with open("students.csv", "w", encoding="utf-8", newline="") as setup_f:
    setup_f.write("name,dept,score\\n")
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Use csv.DictReader to aggregate scores per dept
`,
    testCases: [
      { id: "fh23-1", input: "4\nRiya,CS,90\nAarav,Math,80\nKabir,CS,80\nDev,Math,70", expectedOutput: "CS: 85.0\nMath: 75.0", isHidden: false, label: "Sample Test 1" },
      { id: "fh23-2", input: "2\nAmy,AI,95\nBob,AI,85", expectedOutput: "AI: 90.0", isHidden: false, label: "Sample Test 2" },
      { id: "fh23-3", input: "1\nSolo,Bio,77", expectedOutput: "Bio: 77.0", isHidden: true, label: "Hidden Test 3" },
      { id: "fh23-4", input: "3\nA,Z,10\nB,A,20\nC,Z,20", expectedOutput: "A: 20.0\nZ: 15.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`csv.DictReader(f)` yields each row as a dict: `row['dept']`, `row['score']`.",
      "Store `[total, count]` or a list of scores per department in `dept_scores = {}`.",
      "Compute `sum(scores) / len(scores)` for each `dept in sorted(dept_scores)`.",
      "1) `dept_scores.setdefault(row['dept'], []).append(int(row['score']))`, 2) Print `{avg:.1f}` sorted by dept.",
    ],
    solutionCode: `import csv

n = int(input())
with open("students.csv", "w", encoding="utf-8", newline="") as setup_f:
    setup_f.write("name,dept,score\\n")
    for _ in range(n):
        setup_f.write(input() + "\\n")

dept_scores = {}
with open("students.csv", "r", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        dept_scores.setdefault(row["dept"], []).append(int(row["score"]))

for dept in sorted(dept_scores):
    vals = dept_scores[dept]
    print(f"{dept}: {sum(vals) / len(vals):.1f}")`,
    solutionExplanation:
      "`csv.DictReader` maps column names from the CSV header automatically, making column access immune to column-index mistakes.",
  },
  {
    slug: "file-deduplicate-lines-preserve-order",
    title: "Deduplicate File Lines Preserving Order",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Remove duplicate lines from `emails.txt` into `unique_emails.txt` while keeping original order.",
    problemStatement:
      "The starter code writes `n` lines into `emails.txt`. Read `emails.txt`, remove duplicate lines (keeping only the first occurrence in original order), write the deduplicated lines to `unique_emails.txt`, and print `unique_emails.txt`.",
    inputDescription: "Line 1: `n`. Next `n` lines: strings.",
    outputDescription: "Deduplicated lines in original order.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
with open("emails.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Deduplicate "emails.txt" -> "unique_emails.txt" preserving order, then print
`,
    testCases: [
      { id: "fh24-1", input: "5\na@x.com\nb@x.com\na@x.com\nc@x.com\nb@x.com", expectedOutput: "a@x.com\nb@x.com\nc@x.com", isHidden: false, label: "Sample Test 1" },
      { id: "fh24-2", input: "3\nsame\nsame\nsame", expectedOutput: "same", isHidden: false, label: "Sample Test 2" },
      { id: "fh24-3", input: "3\nz\na\nm", expectedOutput: "z\na\nm", isHidden: true, label: "Hidden Test 3" },
      { id: "fh24-4", input: "1\nonly", expectedOutput: "only", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep `seen = set()` while reading `emails.txt` line by line.",
      "Normalize with `clean = line.rstrip(\"\\n\")` before checking `if clean not in seen:`.",
      "Write new lines to `unique_emails.txt` and add to `seen`.",
      "1) Stream `emails.txt` to `unique_emails.txt` with `seen` set, 2) Read & print `unique_emails.txt`.",
    ],
    solutionCode: `n = int(input())
with open("emails.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

seen = set()
with open("emails.txt", "r", encoding="utf-8") as src, open("unique_emails.txt", "w", encoding="utf-8") as dst:
    for line in src:
        clean = line.rstrip("\\n")
        if clean not in seen:
            seen.add(clean)
            dst.write(clean + "\\n")

with open("unique_emails.txt", "r", encoding="utf-8") as f:
    print(f.read().rstrip("\\n"))`,
    solutionExplanation:
      "Streaming with a `seen` set deduplicates arbitrarily large line files in `O(n)` without scrambling line order.",
  },
  {
    slug: "file-reverse-file-lines",
    title: "Reverse Line Order of a File",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Write `history.txt` lines in reverse order to `reversed.txt` cleanly handling trailing newlines.",
    problemStatement:
      "The starter code writes `n` lines into `history.txt`. Read `history.txt`, reverse the order of its lines (keeping characters inside each line intact), save them to `reversed.txt`, and print `reversed.txt`.",
    inputDescription: "Line 1: `n`. Next `n` lines: text.",
    outputDescription: "Lines in reverse order.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
with open("history.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

# Reverse lines of "history.txt" into "reversed.txt", then print
`,
    testCases: [
      { id: "fh25-1", input: "3\nFirst\nSecond\nThird", expectedOutput: "Third\nSecond\nFirst", isHidden: false, label: "Sample Test 1" },
      { id: "fh25-2", input: "2\nTop\nBottom", expectedOutput: "Bottom\nTop", isHidden: false, label: "Sample Test 2" },
      { id: "fh25-3", input: "1\nSolo", expectedOutput: "Solo", isHidden: true, label: "Hidden Test 3" },
      { id: "fh25-4", input: "4\n1\n2\n3\n4", expectedOutput: "4\n3\n2\n1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read lines with `lines = f.readlines()`.",
      "Normalize each line ending (`clean = [ln.rstrip('\\n') + '\\n' for ln in lines]`) before reversing so missing last-line newlines don't glue two lines together!",
      "Write `reversed(clean)` with `dst.writelines(...)`.",
      "1) Read `lines`, 2) Write `reversed(lines)` to `reversed.txt`, 3) Read & print `reversed.txt`.",
    ],
    solutionCode: `n = int(input())
with open("history.txt", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")

with open("history.txt", "r", encoding="utf-8") as src:
    lines = [ln.rstrip("\\n") + "\\n" for ln in src]

with open("reversed.txt", "w", encoding="utf-8") as dst:
    dst.writelines(reversed(lines))

with open("reversed.txt", "r", encoding="utf-8") as f:
    print(f.read().rstrip("\\n"))`,
    solutionExplanation:
      "Normalizing `\\n` on every line before calling `writelines(reversed(lines))` prevents line-merging bugs on files lacking a trailing newline.",
  },
  {
    slug: "file-parse-ini-config",
    title: "Parse .env / Key-Value File Skipping Comments",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Parse `app.env` skipping `#` comments, blank lines, and preserving `=` inside values.",
    problemStatement:
      "The starter code writes `n` config lines into `app.env` (`-` becomes a blank line). Skip blank lines and `#` comment lines, parse `KEY=VALUE` pairs (even if `VALUE` itself contains `=`!), and print `<KEY> -> <VALUE>` sorted alphabetically by `KEY` (or `Empty` if no pairs).",
    inputDescription: "Line 1: `n`. Next `n` lines: config lines (`-` for blank).",
    outputDescription: "Sorted `<KEY> -> <VALUE>` lines, or `Empty`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
with open("app.env", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        row = input()
        setup_f.write(("" if row == "-" else row) + "\\n")

# Parse app.env skipping comments/blanks and splitting on first '=' only
`,
    testCases: [
      { id: "fh26-1", input: "5\n# Database\n-\nPORT=3000\nTOKEN=abc=123=\n# end", expectedOutput: "PORT -> 3000\nTOKEN -> abc=123=", isHidden: false, label: "Sample Test 1 (Value Has =)" },
      { id: "fh26-2", input: "2\n# only comment\n-", expectedOutput: "Empty", isHidden: false, label: "Sample Test 2" },
      { id: "fh26-3", input: "2\nB=2\nA=1", expectedOutput: "A -> 1\nB -> 2", isHidden: true, label: "Hidden Test 3" },
      { id: "fh26-4", input: "3\n  # indented comment\nHOST = localhost\nMODE=prod", expectedOutput: "HOST -> localhost\nMODE -> prod", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Strip each line: `s = line.strip()`. Skip if `not s or s.startswith(\"#\")`.",
      "Split on ONLY the first `=`: `k, v = s.split(\"=\", 1)` (if `'=' in s`).",
      "Strip whitespace around `k` and `v`: `cfg[k.strip()] = v.strip()`.",
      "1) Skip blanks and `#`, 2) `split('=', 1)` so `abc=123=` stays intact, 3) Print sorted.",
    ],
    solutionCode: `n = int(input())
with open("app.env", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        row = input()
        setup_f.write(("" if row == "-" else row) + "\\n")

cfg = {}
with open("app.env", "r", encoding="utf-8") as f:
    for line in f:
        s = line.strip()
        if not s or s.startswith("#") or "=" not in s:
            continue
        k, v = s.split("=", 1)
        cfg[k.strip()] = v.strip()

if not cfg:
    print("Empty")
else:
    for k in sorted(cfg):
        print(f"{k} -> {cfg[k]}")`,
    solutionExplanation:
      "`s.split(\"=\", 1)` preserves `=` signs inside tokens/URLs while skipping blank and `#` comment lines safely.",
  },
  {
    slug: "file-tail-last-n-lines",
    title: "Tail Last K Lines Using deque(maxlen=k)",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Read the last `k` lines of `events.log` memory-efficiently using `collections.deque`.",
    problemStatement:
      "The starter code writes `n` lines into `events.log` and reads `k`. Read only the **last `k` lines** of `events.log` in `O(k)` memory using `collections.deque(f, maxlen=k)` and print them in original order.",
    inputDescription: "Line 1: `n`. Next `n` lines: log entries. Last line: `k`.",
    outputDescription: "Last `min(k, n)` lines of `events.log`.",
    constraints: ["1 <= n <= 200", "1 <= k <= 50"],
    starterCode: `from collections import deque

n = int(input())
with open("events.log", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
k = int(input())

# Use deque(f, maxlen=k) to capture the last k lines
`,
    testCases: [
      { id: "fh27-1", input: "5\nL1\nL2\nL3\nL4\nL5\n2", expectedOutput: "L4\nL5", isHidden: false, label: "Sample Test 1" },
      { id: "fh27-2", input: "2\nA\nB\n5", expectedOutput: "A\nB", isHidden: false, label: "Sample Test 2 (k > n)" },
      { id: "fh27-3", input: "4\n10\n20\n30\n40\n1", expectedOutput: "40", isHidden: true, label: "Hidden Test 3" },
      { id: "fh27-4", input: "3\nX\nY\nZ\n3", expectedOutput: "X\nY\nZ", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`deque(f, maxlen=k)` streams the entire file while keeping ONLY the most recent `k` lines in RAM!",
      "Loop through `tail` and print `line.rstrip(\"\\n\")`.",
      "Works seamlessly even when `k > n`.",
      "1) `with open('events.log', 'r') as f: tail = deque(f, maxlen=k)`, 2) Print each line stripped.",
    ],
    solutionCode: `from collections import deque

n = int(input())
with open("events.log", "w", encoding="utf-8") as setup_f:
    for _ in range(n):
        setup_f.write(input() + "\\n")
k = int(input())

with open("events.log", "r", encoding="utf-8") as f:
    tail = deque(f, maxlen=k)

for line in tail:
    print(line.rstrip("\\n"))`,
    solutionExplanation:
      "`deque(f, maxlen=k)` implements Unix `tail -n k` in constant `O(k)` memory without storing earlier lines.",
  },
  {
    slug: "file-tricky-cursor-seek-tell",
    title: "Tricky: File Cursor Exhaustion & seek(0)",
    topic: "File Handling",
    questionType: "coding",
    moduleId: 15,
    difficulty: "Hard",
    shortDescription: "Fix the bug where reading `f.read()` a second time returns `\"\"` because the cursor is at EOF.",
    problemStatement:
      "The starter code writes `text` into `cursor.txt` and opens it once. Calling `f.read()` moves the file cursor to EOF (`f.tell() == len(text)`), so a second `f.read()` returns empty `\"\"`! Use `f.seek(0)` so BOTH `first = f.read()` and `second = f.read()` capture `text`, and print `<pos_after_first> <len(second)> <second>`.",
    inputDescription: "A single line of ASCII text `text`.",
    outputDescription: "`<byte_pos> <len(text)> <text>`.",
    constraints: ["1 <= len(text) <= 200", "ASCII text"],
    starterCode: `text = input()
with open("cursor.txt", "w", encoding="utf-8") as setup_f:
    setup_f.write(text)

with open("cursor.txt", "r", encoding="utf-8") as f:
    first = f.read()
    pos_after_first = f.tell()
    # Bug: cursor is at EOF! Rewind with f.seek(0) before second read
    second = f.read()

print(pos_after_first, len(second), second)
`,
    testCases: [
      { id: "fh28-1", input: "PyVision", expectedOutput: "8 8 PyVision", isHidden: false, label: "Sample Test 1" },
      { id: "fh28-2", input: "Hello World!", expectedOutput: "12 12 Hello World!", isHidden: false, label: "Sample Test 2" },
      { id: "fh28-3", input: "A", expectedOutput: "1 1 A", isHidden: true, label: "Hidden Test 3" },
      { id: "fh28-4", input: "seek_and_tell", expectedOutput: "13 13 seek_and_tell", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`f.read()` advances the internal file pointer all the way to the end of the file (`f.tell()`).",
      "Without rewinding, `second = f.read()` starts at EOF and returns `\"\"` (length `0`).",
      "Call `f.seek(0)` right after recording `pos_after_first = f.tell()`.",
      "1) Keep `pos_after_first = f.tell()`, 2) Add `f.seek(0)`, 3) Then `second = f.read()`.",
    ],
    solutionCode: `text = input()
with open("cursor.txt", "w", encoding="utf-8") as setup_f:
    setup_f.write(text)

with open("cursor.txt", "r", encoding="utf-8") as f:
    first = f.read()
    pos_after_first = f.tell()
    f.seek(0)
    second = f.read()

print(pos_after_first, len(second), second)`,
    solutionExplanation:
      "`f.tell()` inspects the current byte offset and `f.seek(0)` rewinds the file cursor back to byte 0 for subsequent reads.",
  },
];
