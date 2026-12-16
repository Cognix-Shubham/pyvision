import type { LessonContent } from "./types";

export const MODULE_7_LESSONS: LessonContent[] = [
  {
    slug: "string-indexing-slicing",
    moduleId: 7,
    moduleTitle: "Strings & String Methods",
    lessonNumber: "7.1",
    title: "Indexing & Slicing Strings",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Read individual characters using zero-based indexing `text[0]`",
      "Access characters from the end with negative indexing `text[-1]`",
      "Extract substrings cleanly with slicing `text[start:stop]`",
    ],
    explanation: {
      whatItMeans:
        "A string is an ordered sequence of characters. Every character sits at an exact numbered position called an index, starting at 0 from the left (and -1 from the right).",
      whyItIsNeeded:
        "Programs often need just part of some text—like the first initial of a name, the domain of an email, or the first 3 digits of a phone code.",
      howItWorks:
        "`text[i]` picks one character at position `i`. `text[start:stop]` copies characters starting at `start` up to `stop - 1`. Leaving `start` empty starts at 0; leaving `stop` empty goes to the end.",
      realLifeExampleTitle: "Train Coach Seats",
      realLifeExample:
        "Think of the word 'PYTHON' as 6 train seats numbered 0, 1, 2, 3, 4, 5. Seat 0 holds 'P'. Counting backwards from the back door, seat -1 holds 'N'. Asking for seats [1:4] gives you 'YTH'.",
      keyRule:
        "Python indexing ALWAYS starts at 0, and slicing `text[start:stop]` stops BEFORE `stop` (so `stop` is never included).",
    },
    visualizer: {
      type: "string",
      stringPreset: "indexing-slicing",
      title: "Interactive String Index & Slice Visualizer",
      hinglishHint:
        "Edit the string text above and watch how positive and negative indices extract characters.",
    },
    codeExample: {
      filename: "string_slicing.py",
      code: `word = "PYTHON"
first = word[0]
last = word[-1]
mid = word[1:4]
print(first, last, mid)`,
      caption: "Positive index 0, negative index -1, and slicing [1:4].",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'word = "PYTHON"',
        "first = word[0]",
        "last = word[-1]",
        "mid = word[1:4]",
        "print(first, last, mid)",
      ],
      steps: [
        {
          line: 1,
          code: 'word = "PYTHON"',
          variables: { word: { type: "str", value: "PYTHON" } },
          output: "",
          explanation: 'Stored string "PYTHON" (length 6, indices 0 to 5).',
          status: "running",
        },
        {
          line: 2,
          code: "first = word[0]",
          variables: {
            word: { type: "str", value: "PYTHON" },
            first: { type: "str", value: "P" },
          },
          output: "",
          explanation: "word[0] picked the character at index 0: 'P'.",
          status: "running",
        },
        {
          line: 3,
          code: "last = word[-1]",
          variables: {
            word: { type: "str", value: "PYTHON" },
            first: { type: "str", value: "P" },
            last: { type: "str", value: "N" },
          },
          output: "",
          explanation: "word[-1] picked the last character: 'N'.",
          status: "running",
        },
        {
          line: 4,
          code: "mid = word[1:4]",
          variables: {
            word: { type: "str", value: "PYTHON" },
            first: { type: "str", value: "P" },
            last: { type: "str", value: "N" },
            mid: { type: "str", value: "YTH" },
          },
          output: "",
          explanation: "word[1:4] copied indices 1, 2, 3 → 'YTH'.",
          status: "running",
        },
        {
          line: 5,
          code: "print(first, last, mid)",
          variables: {
            first: { type: "str", value: "P" },
            last: { type: "str", value: "N" },
            mid: { type: "str", value: "YTH" },
          },
          output: "P N YTH",
          explanation: "Printed P N YTH cleanly.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        'Try changing `text = "PyVision"` and printing `text[:2]` (first 2 chars) and `text[2:]` (from index 2 to end).',
      starterCode: `text = "PyVision"
print(text[:2])
print(text[2:])`,
    },
    quiz: [
      {
        id: "q1-str-idx",
        question: 'If `lang = "PYTHON"`, what does `lang[2]` return?',
        options: ['"P"', '"Y"', '"T"', '"H"'],
        correctIndex: 2,
        explanation: "Index 0 is 'P', index 1 is 'Y', and index 2 is 'T'.",
      },
      {
        id: "q2-str-slice",
        question: 'What does `"CODING"[1:4]` return?',
        options: ['"COD"', '"ODI"', '"ODIN"', '"DIN"'],
        correctIndex: 1,
        explanation: "Slice [1:4] takes indices 1 ('O'), 2 ('D'), and 3 ('I'), stopping before 4.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-7-1-1",
        title: "First & Last Character",
        difficulty: "Easy",
        prompt: 'Store `city = "Jaipur"` and print its first and last character.',
        starterCode: 'city = "Jaipur"\n# print first and last character\n',
        hint: "Use `city[0]` and `city[-1]`.",
        expectedOutputExample: "J r",
        sampleSolution: 'city = "Jaipur"\nprint(city[0], city[-1])',
      },
      {
        id: "ex-7-1-2",
        title: "Extract Prefix",
        difficulty: "Medium",
        prompt: 'Given `code = "PY-2026"`, slice out only `"PY"` and `"2026"`.',
        starterCode: 'code = "PY-2026"\n# slice code[:2] and code[3:]\n',
        hint: "`code[:2]` takes indices 0..1 and `code[3:]` takes from index 3 to the end.",
        expectedOutputExample: "PY 2026",
        sampleSolution: 'code = "PY-2026"\nprint(code[:2], code[3:])',
      },
      {
        id: "ex-7-1-3",
        title: "Reverse a Word with Slicing",
        difficulty: "Challenge",
        prompt: 'Use step slicing `[::-1]` to print `"PYTHON"` backwards.',
        starterCode: 'word = "PYTHON"\nprint(word[::-1])\n',
        hint: "A negative step `-1` walks from right to left.",
        expectedOutputExample: "NOHTYP",
        sampleSolution: 'word = "PYTHON"\nprint(word[::-1])',
      },
    ],
    summary: [
      "Strings start at index 0 from the left and -1 from the right.",
      "Slicing `s[start:stop]` includes `start` and excludes `stop`.",
      "`s[::-1]` reverses a string cleanly.",
    ],
  },
  {
    slug: "common-string-methods",
    moduleId: 7,
    moduleTitle: "Strings & String Methods",
    lessonNumber: "7.2",
    title: "Common String Methods",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Change text casing with `.upper()`, `.lower()`, and `.title()`",
      "Remove accidental leading/trailing spaces using `.strip()`",
      "Replace parts of text safely using `.replace(old, new)`",
    ],
    explanation: {
      whatItMeans:
        "String methods are built-in tools attached to every string in Python. You call them with a dot after the string, like `name.strip()` or `msg.upper()`.",
      whyItIsNeeded:
        "Real user input is messy—people type extra spaces like `'  Aarav '` or mixed case like `'yEs'`. Methods let you clean text in one line.",
      howItWorks:
        "Strings in Python are immutable (cannot be changed in place). Every string method creates and returns a BRAND-NEW cleaned string, leaving the original untouched unless you save it back.",
      realLifeExampleTitle: "Photocopy with Corrections",
      realLifeExample:
        "Using `.upper()` or `.replace()` does not erase ink on the original page—it makes a clean new photocopy with your updates, which you can store in a variable.",
      keyRule:
        "Because strings are immutable, `text.strip()` alone does not modify `text`—always assign it back: `text = text.strip()`.",
    },
    visualizer: {
      type: "string",
      stringPreset: "methods",
      title: "Interactive String Methods Visualizer",
      hinglishHint:
        "Edit the string with spaces/lowercase and step through .strip() and .upper().",
    },
    codeExample: {
      filename: "string_methods.py",
      code: `raw = "  hello python  "
clean = raw.strip().replace("python", "world")
print(clean.title())`,
      caption: "Chaining strip(), replace(), and title() creates clean formatted text.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'raw = "  hello python  "',
        'clean = raw.strip().replace("python", "world")',
        "print(clean.title())",
      ],
      steps: [
        {
          line: 1,
          code: 'raw = "  hello python  "',
          variables: { raw: { type: "str", value: "  hello python  " } },
          output: "",
          explanation: "Stored raw text with spaces on both sides.",
          status: "running",
        },
        {
          line: 2,
          code: 'clean = raw.strip().replace("python", "world")',
          variables: {
            raw: { type: "str", value: "  hello python  " },
            clean: { type: "str", value: "hello world" },
          },
          output: "",
          explanation: '.strip() removed outer spaces, then .replace() changed "python" to "world".',
          status: "running",
        },
        {
          line: 3,
          code: "print(clean.title())",
          variables: { clean: { type: "str", value: "hello world" } },
          output: "Hello World",
          explanation: "clean.title() capitalized each word and printed Hello World.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        'Try cleaning `"   pYvIsIoN   "` using `.strip().lower()` and `.replace("py", "My")`!',
      starterCode: `tag = "   pYvIsIoN   "
cleaned = tag.strip().lower()
print(cleaned)`,
    },
    quiz: [
      {
        id: "q1-str-meth",
        question: 'If `s = "abc"`, and you run `s.upper()` without assigning it, what is `print(s)`?',
        options: ['"ABC"', '"abc"', '"Abc"', "Error"],
        correctIndex: 1,
        explanation: "Strings are immutable; `s.upper()` returns a new string without modifying `s`.",
      },
      {
        id: "q2-str-strip",
        question: "Which method removes spaces only from the start and end of a string?",
        options: [".split()", ".trim()", ".strip()", ".replace()"],
        correctIndex: 2,
        explanation: "Python uses `.strip()` (not `.trim()`) to remove leading and trailing whitespace.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-7-2-1",
        title: "Clean Email Input",
        difficulty: "Easy",
        prompt: 'Strip outer spaces and convert `"  USER@Mail.COM  "` to all lowercase.',
        starterCode: 'email = "  USER@Mail.COM  "\n# clean and print\n',
        hint: "Chain `.strip().lower()`.",
        expectedOutputExample: "user@mail.com",
        sampleSolution: 'email = "  USER@Mail.COM  "\nprint(email.strip().lower())',
      },
      {
        id: "ex-7-2-2",
        title: "Mask Spaces with Underscores",
        difficulty: "Medium",
        prompt: 'Replace spaces with underscores in `"my python file"` using `.replace()`.',
        starterCode: 'title = "my python file"\n# replace spaces\n',
        hint: 'Use `title.replace(" ", "_")`.',
        expectedOutputExample: "my_python_file",
        sampleSolution: 'title = "my python file"\nprint(title.replace(" ", "_"))',
      },
      {
        id: "ex-7-2-3",
        title: "Normalize Yes/No Answer",
        difficulty: "Challenge",
        prompt: 'Given `"  YeS "`, normalize it so `ans == "yes"` evaluates to `True`.',
        starterCode: 'raw = "  YeS "\nans = raw\nprint(ans == "yes")\n',
        hint: "Use `raw.strip().lower()`.",
        expectedOutputExample: "True",
        sampleSolution: 'raw = "  YeS "\nans = raw.strip().lower()\nprint(ans == "yes")',
      },
    ],
    summary: [
      "`.strip()` removes outer spaces; `.lower()` and `.upper()` normalize letter case.",
      "`.replace(old, new)` swaps matching text across the string.",
      "String methods always return a new string—never modifying the original in place.",
    ],
  },
  {
    slug: "splitting-and-joining",
    moduleId: 7,
    moduleTitle: "Strings & String Methods",
    lessonNumber: "7.3",
    title: "Splitting & Joining Text",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Break a sentence into a list of words using `.split()`",
      "Split CSV or hyphen-separated strings with a custom delimiter `.split(',')`",
      "Join a list of strings back together using `'sep'.join(items)`",
    ],
    explanation: {
      whatItMeans:
        "`.split()` breaks one long string apart into a list of smaller strings. `.join()` does the exact opposite—it glues a list of strings back into one string using a separator.",
      whyItIsNeeded:
        "Inputs frequently arrive as one line separated by spaces or commas (like `'10 20 30'` or `'apple,banana,mango'`). Splitting lets you handle each item individually.",
      howItWorks:
        "Calling `text.split()` with no arguments splits on any whitespace. Passing a separator like `text.split(',')` splits strictly at commas. `'-'.join(words)` places `'-'` between items.",
      realLifeExampleTitle: "Chopping & Threading Beads",
      realLifeExample:
        "`.split()` cuts a necklace thread so each bead drops into a tray (a list). `'-'.join()` threads those beads back onto a brand-new string with a spacer bead between each one.",
      keyRule:
        "Notice `.join()` is called on the SEPARATOR string (`' '.join(list)`), NOT on the list itself!",
    },
    visualizer: {
      type: "string",
      stringPreset: "split-join",
      title: "Interactive Split & Join Visualizer",
      hinglishHint:
        "Type a multi-word sentence and watch .split() create words and '-'.join() stitch them back.",
    },
    codeExample: {
      filename: "split_join.py",
      code: `line = "learn python visually"
words = line.split()
dashed = "-".join(words)
print(len(words), dashed)`,
      caption: "split() creates a word list, and join() merges them with hyphens.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'line = "learn python visually"',
        "words = line.split()",
        'dashed = "-".join(words)',
        "print(len(words), dashed)",
      ],
      steps: [
        {
          line: 1,
          code: 'line = "learn python visually"',
          variables: { line: { type: "str", value: "learn python visually" } },
          output: "",
          explanation: 'Stored string line = "learn python visually".',
          status: "running",
        },
        {
          line: 2,
          code: "words = line.split()",
          variables: {
            line: { type: "str", value: "learn python visually" },
            words: { type: "list", value: '["learn","python","visually"]' },
          },
          output: "",
          explanation: ".split() broke the sentence at spaces into 3 words.",
          status: "running",
        },
        {
          line: 3,
          code: 'dashed = "-".join(words)',
          variables: {
            words: { type: "list", value: '["learn","python","visually"]' },
            dashed: { type: "str", value: "learn-python-visually" },
          },
          output: "",
          explanation: '"-".join(words) joined all 3 words with "-" between them.',
          status: "running",
        },
        {
          line: 4,
          code: "print(len(words), dashed)",
          variables: {
            dashed: { type: "str", value: "learn-python-visually" },
          },
          output: "3 learn-python-visually",
          explanation: "Printed word count (3) and the hyphenated string.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: 'Split `"red,green,blue"` at `","` and join them using `" | "`.',
      starterCode: `csv = "red,green,blue"
colors = csv.split(",")
print(" | ".join(colors))`,
    },
    quiz: [
      {
        id: "q1-split",
        question: 'What does `"a b c".split()` return?',
        options: ['"abc"', '["a", "b", "c"]', '("a b c")', "3"],
        correctIndex: 1,
        explanation: "`.split()` returns a list of substrings split at whitespace.",
      },
      {
        id: "q2-join",
        question: "Which syntax correctly joins `items = ['x', 'y']` with commas?",
        options: [
          'items.join(",")',
          '",".join(items)',
          'join(",", items)',
          'items + ","',
        ],
        correctIndex: 1,
        explanation: "In Python, `.join()` is a string method called on the separator: `\",\".join(items)`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-7-3-1",
        title: "Count Words in Sentence",
        difficulty: "Easy",
        prompt: 'Count how many words are in `"Python makes coding fun"` using `.split()` and `len()`.',
        starterCode: 'text = "Python makes coding fun"\n# count words\n',
        hint: "Use `len(text.split())`.",
        expectedOutputExample: "4",
        sampleSolution: 'text = "Python makes coding fun"\nprint(len(text.split()))',
      },
      {
        id: "ex-7-3-2",
        title: "CSV to Space-Separated",
        difficulty: "Medium",
        prompt: 'Convert `"10,20,30"` into `"10 20 30"` using `.split(",")` and `" ".join(...)`.',
        starterCode: 'data = "10,20,30"\n# split and rejoin\n',
        hint: 'Split on `","`, then join with `" "`.',
        expectedOutputExample: "10 20 30",
        sampleSolution: 'data = "10,20,30"\nprint(" ".join(data.split(",")))',
      },
      {
        id: "ex-7-3-3",
        title: "Extract Last Word",
        difficulty: "Challenge",
        prompt: 'Split `"Welcome to PyVision"` and print only the last word.',
        starterCode: 'msg = "Welcome to PyVision"\n# print last word\n',
        hint: "Split into words and index `[-1]`.",
        expectedOutputExample: "PyVision",
        sampleSolution: 'msg = "Welcome to PyVision"\nprint(msg.split()[-1])',
      },
    ],
    summary: [
      "`.split()` breaks a string into a list of strings.",
      "`sep.join(words)` merges a list of strings with `sep` between items.",
      "`len(sentence.split())` is the cleanest way to count words.",
    ],
  },
  {
    slug: "searching-in-strings",
    moduleId: 7,
    moduleTitle: "Strings & String Methods",
    lessonNumber: "7.4",
    title: "Checking & Searching Substrings",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Check whether a substring exists using the `in` operator",
      "Locate the starting position of text using `.find()`",
      "Count how many times a substring appears using `.count()`",
    ],
    explanation: {
      whatItMeans:
        "Searching lets your program inspect text without reading every character manually—answering questions like 'Does this email contain @?' or 'How many times does python appear?'.",
      whyItIsNeeded:
        "Search bars, spam filters, password validators, and URL checks all rely on substring checks and counts.",
      howItWorks:
        "`sub in text` returns `True` or `False`. `text.find(sub)` returns the first index if found, or `-1` if missing (without crashing). `text.count(sub)` returns an integer count.",
      realLifeExampleTitle: "Ctrl+F in a Document",
      realLifeExample:
        "Pressing Ctrl+F highlights matches and shows '3 results found'. Python's `in` asks 'Does it exist?', `.find()` jumps to the first match position, and `.count()` gives the match count.",
      keyRule:
        "`.find()` safely returns `-1` if a substring is missing, whereas `in` returns a clean boolean `True`/`False`.",
    },
    visualizer: {
      type: "string",
      stringPreset: "search",
      title: "Interactive Substring Search Visualizer",
      hinglishHint:
        "Change the text or target substring and inspect how `in` and `.find()` respond.",
    },
    codeExample: {
      filename: "string_search.py",
      code: `email = "aarav@pyvision.dev"
has_at = "@" in email
pos = email.find("pyvision")
print(has_at, pos)`,
      caption: "Checking '@' presence with `in` and finding position with .find().",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'email = "aarav@pyvision.dev"',
        'has_at = "@" in email',
        'pos = email.find("pyvision")',
        "print(has_at, pos)",
      ],
      steps: [
        {
          line: 1,
          code: 'email = "aarav@pyvision.dev"',
          variables: { email: { type: "str", value: "aarav@pyvision.dev" } },
          output: "",
          explanation: 'Stored email = "aarav@pyvision.dev".',
          status: "running",
        },
        {
          line: 2,
          code: 'has_at = "@" in email',
          variables: {
            email: { type: "str", value: "aarav@pyvision.dev" },
            has_at: { type: "bool", value: true },
          },
          output: "",
          explanation: '"@" is present inside email, so has_at became True.',
          status: "running",
        },
        {
          line: 3,
          code: 'pos = email.find("pyvision")',
          variables: {
            email: { type: "str", value: "aarav@pyvision.dev" },
            has_at: { type: "bool", value: true },
            pos: { type: "int", value: 6 },
          },
          output: "",
          explanation: '.find("pyvision") located it starting at index 6.',
          status: "running",
        },
        {
          line: 4,
          code: "print(has_at, pos)",
          variables: {
            has_at: { type: "bool", value: true },
            pos: { type: "int", value: 6 },
          },
          output: "True 6",
          explanation: "Printed True 6.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        'Test `"banana".count("a")` and `"banana".find("z")` to see count and -1 behavior.',
      starterCode: `word = "banana"
print("Count of a:", word.count("a"))
print("Position of z:", word.find("z"))`,
    },
    quiz: [
      {
        id: "q1-find-miss",
        question: 'What does `"hello".find("x")` return when `"x"` is not present?',
        options: ["False", "None", "-1", "Raises ValueError"],
        correctIndex: 2,
        explanation: "`.find()` returns `-1` whenever the target substring is not found.",
      },
      {
        id: "q2-in-case",
        question: 'What does `"py" in "Python"` evaluate to?',
        options: ["True", "False", "0", "Error"],
        correctIndex: 1,
        explanation: "`in` is case-sensitive! `'py'` (lowercase) does not match `'Py'`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-7-4-1",
        title: "Case-Insensitive Keyword Check",
        difficulty: "Easy",
        prompt: 'Check whether `"python"` is in `"I Love PYTHON"` ignoring case.',
        starterCode: 'text = "I Love PYTHON"\n# check ignoring case\n',
        hint: 'Convert `text.lower()` before checking `"python" in ...`.',
        expectedOutputExample: "True",
        sampleSolution: 'text = "I Love PYTHON"\nprint("python" in text.lower())',
      },
      {
        id: "ex-7-4-2",
        title: "Count Letter 'e'",
        difficulty: "Medium",
        prompt: 'Count all lowercase `"e"` occurrences in `"developer"`.',
        starterCode: 'word = "developer"\nprint(word.count("e"))\n',
        hint: 'Call `word.count("e")`.',
        expectedOutputExample: "3",
        sampleSolution: 'word = "developer"\nprint(word.count("e"))',
      },
      {
        id: "ex-7-4-3",
        title: "Simple URL Check",
        difficulty: "Challenge",
        prompt: 'Print `"Secure"` if `"https://pyvision.dev".startswith("https://")`, else `"Not Secure"`.',
        starterCode: 'url = "https://pyvision.dev"\n# check prefix\n',
        hint: "Use `url.startswith(\"https://\")`.",
        expectedOutputExample: "Secure",
        sampleSolution:
          'url = "https://pyvision.dev"\nprint("Secure" if url.startswith("https://") else "Not Secure")',
      },
    ],
    summary: [
      "`sub in text` returns `True` or `False` for substring membership.",
      "`text.find(sub)` returns the first index or `-1` if missing.",
      "`text.count(sub)` counts non-overlapping matches.",
    ],
  },
];
