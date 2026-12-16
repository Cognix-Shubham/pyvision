import type { LessonContent } from "./types";

export const MODULE_15_LESSONS: LessonContent[] = [
  {
    slug: "reading-text-files",
    moduleId: 15,
    moduleTitle: "File Handling (Read & Write)",
    lessonNumber: "15.1",
    title: "Opening & Reading Files",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Open a text file in read mode ('r') and close it properly",
      "Choose between .read(), .readline(), and iterating lines",
      "Strip trailing newline characters with .strip() when processing lines",
    ],
    explanation: {
      whatItMeans:
        "Variables disappear when a program finishes, whereas files store text permanently on disk. open(filename, 'r') opens a file stream so Python can read its characters or lines.",
      whyItIsNeeded:
        "Apps load configuration, student scores, logs, and CSV records from files instead of hardcoding data inside source code.",
      howItWorks:
        "f = open('notes.txt', 'r') opens the file for reading. Calling f.read() reads the whole text as one string; looping for line in f: reads one line at a time (memory-friendly for huge files). Each line usually ends with '\\n', which line.strip() cleans up.",
      realLifeExampleTitle: "Opening a Physical Register Book",
      realLifeExample:
        "Reading a file is like opening a notebook, scanning either the whole page (.read()) or one row at a time (for line in f:), and shutting the cover (.close()) when done.",
      keyRule:
        "Always strip trailing '\\n' characters with .strip() when reading line by line, and always close files you open.",
    },
    visualizer: {
      type: "none",
      title: "File Cursor & Line Reading",
      hinglishHint:
        "f.read() poori file ek string me lata hai; for line in f ek-ek line padhta hai.",
    },
    codeExample: {
      filename: "read_file.py",
      code: `f = open("notes.txt", "w")
f.write("Python\\nTrace")
f.close()

f = open("notes.txt", "r")
for line in f:
    print("Line:", line.strip())
f.close()`,
      caption: "Writes notes.txt first, then opens it in 'r' mode and prints each stripped line.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'f = open("notes.txt", "w")',
        'f.write("Python\\nTrace")',
        "f.close()",
        "",
        'f = open("notes.txt", "r")',
        "for line in f:",
        '    print("Line:", line.strip())',
        "f.close()",
      ],
      steps: [
        {
          line: 1,
          code: 'f = open("notes.txt", "w")',
          variables: {
            mode: { type: "str", value: "w" },
          },
          output: "",
          explanation: "Creates notes.txt ready for writing.",
          status: "running",
        },
        {
          line: 2,
          code: 'f.write("Python\\nTrace")',
          variables: {
            content: { type: "str", value: "Python\\nTrace" },
          },
          output: "",
          explanation: "Writes two lines separated by \\n and closes the write stream on line 3.",
          status: "running",
        },
        {
          line: 5,
          code: 'f = open("notes.txt", "r")',
          variables: {
            mode: { type: "str", value: "r" },
          },
          output: "",
          explanation: "Reopens notes.txt in read mode ('r') with cursor at start.",
          status: "running",
        },
        {
          line: 7,
          code: '    print("Line:", line.strip())',
          variables: {
            line: { type: "str", value: "Python\\n" },
          },
          output: "Line: Python",
          explanation: "Reads first line, strips '\\n', and prints 'Line: Python'.",
          status: "running",
        },
        {
          line: 7,
          code: '    print("Line:", line.strip())',
          variables: {
            line: { type: "str", value: "Trace" },
          },
          output: "Line: Python\nLine: Trace",
          explanation: "Reads second line, prints 'Line: Trace'.",
          status: "running",
        },
        {
          line: 8,
          code: "f.close()",
          variables: {
            closed: { type: "bool", value: true },
          },
          output: "Line: Python\nLine: Trace",
          explanation: "Closes the file stream cleanly.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Read the whole file at once using f.read().splitlines() and print the number of lines.",
      starterCode: `f = open("items.txt", "w")
f.write("apple\\nbanana\\ncherry")
f.close()

f = open("items.txt", "r")
lines = f.read().splitlines()
f.close()
print("Count:", len(lines))`,
    },
    quiz: [
      {
        id: "m15-l1-q1",
        question: "What does opening a non-existent file in 'r' mode do?",
        options: [
          "Creates an empty file",
          "Raises FileNotFoundError",
          "Returns an empty string",
          "Opens it in write mode",
        ],
        correctIndex: 1,
        explanation: "Read mode ('r') requires the file to exist; otherwise Python raises FileNotFoundError.",
      },
      {
        id: "m15-l1-q2",
        question: "Why do we call line.strip() when iterating over lines of a text file?",
        options: [
          "To convert text to uppercase",
          "To remove the trailing newline '\\n' character from each line",
          "To delete the file",
          "To count characters",
        ],
        correctIndex: 1,
        explanation: "File lines include their trailing '\\n', which .strip() removes cleanly.",
      },
    ],
    practiceExercises: [
      {
        id: "m15-l1-p1",
        title: "Count Non-Empty Lines",
        difficulty: "Easy",
        prompt: "Write 'a\\nb\\nc' to demo.txt, read it back, and print the number of lines.",
        starterCode: `f = open("demo.txt", "w")
f.write("a\\nb\\nc")
f.close()

f = open("demo.txt", "r")
lines = [line.strip() for line in f if line.strip()]
f.close()
print(len(lines))`,
        hint: "Use f.read().splitlines() or iterate lines with .strip().",
        expectedOutputExample: "3",
        sampleSolution: `f = open("demo.txt", "w")
f.write("a\\nb\\nc")
f.close()

f = open("demo.txt", "r")
lines = [line.strip() for line in f if line.strip()]
f.close()
print(len(lines))`,
      },
    ],
    summary: [
      "open(path, 'r') opens an existing file for reading.",
      "for line in f: streams one line at a time without loading giant files into RAM.",
      "Use .strip() to remove trailing '\\n' characters and close the file afterward.",
    ],
  },
  {
    slug: "writing-appending-files",
    moduleId: 15,
    moduleTitle: "File Handling (Read & Write)",
    lessonNumber: "15.2",
    title: "Writing & Appending Files",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Understand the critical difference between write mode ('w') and append mode ('a')",
      "Add explicit '\\n' line breaks when calling .write()",
      "Avoid accidentally erasing existing data with 'w' mode",
    ],
    explanation: {
      whatItMeans:
        "Mode 'w' (write) creates a new file or completely erases an existing file before writing. Mode 'a' (append) preserves existing contents and adds new text to the very end.",
      whyItIsNeeded:
        "Exporting fresh reports needs 'w', while adding entries to an activity log or score history needs 'a' so previous records are never lost.",
      howItWorks:
        "Unlike print(), f.write(text) does NOT add a newline automatically — you include '\\n' where needed. Calling .close() flushes buffered writes safely to disk.",
      realLifeExampleTitle: "Whiteboard vs Diary",
      realLifeExample:
        "Write mode ('w') wipes the whiteboard completely clean before writing today's notes. Append mode ('a') flips to the next blank line in a diary and keeps yesterday's entries intact.",
      keyRule:
        "Use 'w' only when you intend to overwrite or create fresh; use 'a' to preserve existing content and append to the end.",
    },
    visualizer: {
      type: "none",
      title: "Write ('w') vs Append ('a') Modes",
      hinglishHint:
        "'w' mode purana data mita kar naya likhta hai; 'a' mode purane data ke aage jorta hai.",
    },
    codeExample: {
      filename: "write_append.py",
      code: `f = open("log.txt", "w")
f.write("Day 1\\n")
f.close()

f = open("log.txt", "a")
f.write("Day 2\\n")
f.close()

f = open("log.txt", "r")
print(f.read().strip())
f.close()`,
      caption: "'w' initializes Day 1, and 'a' appends Day 2 underneath without erasing Day 1.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'f = open("log.txt", "w")',
        'f.write("Day 1\\n")',
        "f.close()",
        "",
        'f = open("log.txt", "a")',
        'f.write("Day 2\\n")',
        "f.close()",
        "",
        'f = open("log.txt", "r")',
        "print(f.read().strip())",
        "f.close()",
      ],
      steps: [
        {
          line: 1,
          code: 'f = open("log.txt", "w")',
          variables: { file_text: { type: "str", value: "" } },
          output: "",
          explanation: "Opens log.txt in 'w' mode (truncating/creating it).",
          status: "running",
        },
        {
          line: 2,
          code: 'f.write("Day 1\\n")',
          variables: { file_text: { type: "str", value: "Day 1\\n" } },
          output: "",
          explanation: "Writes 'Day 1\\n' and closes on line 3.",
          status: "running",
        },
        {
          line: 5,
          code: 'f = open("log.txt", "a")',
          variables: { file_text: { type: "str", value: "Day 1\\n" } },
          output: "",
          explanation: "Opens log.txt in append mode ('a') keeping existing content.",
          status: "running",
        },
        {
          line: 6,
          code: 'f.write("Day 2\\n")',
          variables: { file_text: { type: "str", value: "Day 1\\nDay 2\\n" } },
          output: "",
          explanation: "Appends 'Day 2\\n' at the end and closes on line 7.",
          status: "running",
        },
        {
          line: 10,
          code: "print(f.read().strip())",
          variables: { file_text: { type: "str", value: "Day 1\\nDay 2" } },
          output: "Day 1\nDay 2",
          explanation: "Reads full file, strips trailing newline, and prints both lines.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Append a third entry 'Day 3\\n' and print the updated contents.",
      starterCode: `f = open("log.txt", "w")
f.write("Day 1\\n")
f.close()

f = open("log.txt", "a")
f.write("Day 2\\n")
f.write("Day 3\\n")
f.close()

f = open("log.txt", "r")
print(f.read().strip())
f.close()`,
    },
    quiz: [
      {
        id: "m15-l2-q1",
        question: "What happens if notes.txt contains 'Hello' and you open it with open('notes.txt', 'w') then write 'World'?",
        options: [
          "The file contains 'HelloWorld'",
          "The file contains only 'World' because 'w' erases prior content",
          "Python raises FileExistsError",
          "The file contains 'WorldHello'",
        ],
        correctIndex: 1,
        explanation: "'w' mode truncates an existing file to zero length upon opening.",
      },
      {
        id: "m15-l2-q2",
        question: "Does f.write('abc') automatically add a newline at the end?",
        options: [
          "Yes, always",
          "No, you must explicitly include '\\n'",
          "Only in append mode",
          "Only when writing numbers",
        ],
        correctIndex: 1,
        explanation: "Unlike print(), write() writes the exact string given without adding '\\n'.",
      },
    ],
    practiceExercises: [
      {
        id: "m15-l2-p1",
        title: "Append Two Log Lines",
        difficulty: "Easy",
        prompt: "Write 'start\\n' with 'w', append 'done\\n' with 'a', and print the read content stripped.",
        starterCode: `f = open("app.log", "w")
f.write("start\\n")
f.close()

f = open("app.log", "a")
f.write("done\\n")
f.close()

f = open("app.log", "r")
print(f.read().strip())
f.close()`,
        hint: "Use open('app.log', 'a') for the second write.",
        expectedOutputExample: "start\ndone",
        sampleSolution: `f = open("app.log", "w")
f.write("start\\n")
f.close()

f = open("app.log", "a")
f.write("done\\n")
f.close()

f = open("app.log", "r")
print(f.read().strip())
f.close()`,
      },
    ],
    summary: [
      "'w' overwrites (or creates) a file from scratch; 'a' appends to the end.",
      "Include '\\n' manually when writing separate lines with .write().",
      "Use 'x' mode if you want Python to fail when a file already exists.",
    ],
  },
  {
    slug: "with-context-manager",
    moduleId: 15,
    moduleTitle: "File Handling (Read & Write)",
    lessonNumber: "15.3",
    title: "Safe File Handling with 'with'",
    difficulty: "Intermediate",
    durationMinutes: 12,
    objectives: [
      "Use the with open(...) as f: context manager syntax",
      "Understand why with guarantees file closure even if an error occurs",
      "Combine with blocks cleanly to read from one file and write to another",
    ],
    explanation: {
      whatItMeans:
        "with open(path, mode) as f: creates a context manager block that opens the file for you and automatically closes it the instant execution leaves the indented block.",
      whyItIsNeeded:
        "Forgetting f.close() — or crashing on an error before f.close() is reached — leaves file handles leaked and written data stuck un-flushed in buffers.",
      howItWorks:
        "When Python enters the with block, it opens the file and assigns it to f. As soon as the block finishes normally OR exits early via return or an exception, Python automatically runs cleanup and closes f.",
      realLifeExampleTitle: "Automatic Sensor Tap",
      realLifeExample:
        "Manual open/close is like turning a faucet on and remembering to turn it off every time. A with block is an automatic sensor tap — step away, and it shuts itself off reliably.",
      keyRule:
        "Always prefer with open(...) as f: over manual open() and close() in real Python code.",
    },
    visualizer: {
      type: "none",
      title: "Context Manager Auto-Close Lifecycle",
      hinglishHint:
        "with block se bahar nikalte hi Python apne aap f.close() chala deta hai, bhale hi beech me error kyun na aaye.",
    },
    codeExample: {
      filename: "with_demo.py",
      code: `with open("greet.txt", "w") as f:
    f.write("Hello via with!")

with open("greet.txt", "r") as f:
    text = f.read()

print("Read:", text)
print("Closed?", f.closed)`,
      caption: "Checking f.closed right after exiting the with block confirms it closed automatically.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'with open("greet.txt", "w") as f:',
        '    f.write("Hello via with!")',
        "",
        'with open("greet.txt", "r") as f:',
        "    text = f.read()",
        "",
        'print("Read:", text)',
        'print("Closed?", f.closed)',
      ],
      steps: [
        {
          line: 1,
          code: 'with open("greet.txt", "w") as f:',
          variables: { mode: { type: "str", value: "w" } },
          output: "",
          explanation: "Enters write context manager and binds file handle to f.",
          status: "running",
        },
        {
          line: 2,
          code: '    f.write("Hello via with!")',
          variables: { closed: { type: "bool", value: false } },
          output: "",
          explanation: "Writes text and auto-closes f upon leaving line 2.",
          status: "running",
        },
        {
          line: 4,
          code: 'with open("greet.txt", "r") as f:',
          variables: { mode: { type: "str", value: "r" } },
          output: "",
          explanation: "Opens greet.txt in read mode inside a new with block.",
          status: "running",
        },
        {
          line: 5,
          code: "    text = f.read()",
          variables: {
            text: { type: "str", value: "Hello via with!" },
            closed: { type: "bool", value: true },
          },
          output: "",
          explanation: "Reads contents into text; leaving the block immediately sets f.closed = True.",
          status: "running",
        },
        {
          line: 7,
          code: 'print("Read:", text)',
          variables: {
            text: { type: "str", value: "Hello via with!" },
            "f.closed": { type: "bool", value: true },
          },
          output: "Read: Hello via with!",
          explanation: "Prints the text read from greet.txt.",
          status: "running",
        },
        {
          line: 8,
          code: 'print("Closed?", f.closed)',
          variables: {
            text: { type: "str", value: "Hello via with!" },
            "f.closed": { type: "bool", value: true },
          },
          output: "Read: Hello via with!\nClosed? True",
          explanation: "Confirms the context manager automatically closed f.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Write a list of scores to a file and read them back with two clean with blocks.",
      starterCode: `with open("scores.txt", "w") as out:
    out.write("10\\n20\\n30")

with open("scores.txt", "r") as inp:
    total = sum(int(line) for line in inp)

print("Total:", total)`,
    },
    quiz: [
      {
        id: "m15-l3-q1",
        question: "What happens if an exception is raised inside a with open(...) as f: block?",
        options: [
          "The file stays locked open forever",
          "Python automatically closes the file before propagating the exception",
          "The file is deleted",
          "with ignores all exceptions silently",
        ],
        correctIndex: 1,
        explanation: "Context managers guarantee cleanup (__exit__) even when exceptions occur inside the block.",
      },
      {
        id: "m15-l3-q2",
        question: "After leaving a with open('a.txt', 'w') as f: block, what is f.closed?",
        options: ["False", "True", "None", "0"],
        correctIndex: 1,
        explanation: "Exiting the with block closes f automatically, so f.closed is True.",
      },
    ],
    practiceExercises: [
      {
        id: "m15-l3-p1",
        title: "Copy Uppercase Content Using with",
        difficulty: "Medium",
        prompt: "Write 'python' to src.txt, read it with 'with', write .upper() to dst.txt, and print dst.txt's content.",
        starterCode: `with open("src.txt", "w") as f:
    f.write("python")

with open("src.txt", "r") as f:
    upper_text = f.read().upper()

with open("dst.txt", "w") as f:
    f.write(upper_text)

with open("dst.txt", "r") as f:
    print(f.read())`,
        hint: "Use f.read().upper() and a separate with open(..., 'w') block.",
        expectedOutputExample: "PYTHON",
        sampleSolution: `with open("src.txt", "w") as f:
    f.write("python")

with open("src.txt", "r") as f:
    upper_text = f.read().upper()

with open("dst.txt", "w") as f:
    f.write(upper_text)

with open("dst.txt", "r") as f:
    print(f.read())`,
      },
    ],
    summary: [
      "with open(...) as f: opens and automatically closes files.",
      "Cleanup runs reliably even if errors or early returns happen inside the block.",
      "Standard idiomatic Python uses with for all file I/O.",
    ],
  },
];
