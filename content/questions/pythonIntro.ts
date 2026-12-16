import type { PracticeQuestion } from "@/lib/evaluator";

export const PYTHON_INTRO_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "intro-welcome-banner",
    title: "Welcome to Python Greeting",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Read a learner's name and print a personal welcome message.",
    problemStatement:
      "Read a learner's `name` using `input()` and print `Hello, <name>! Welcome to Python.` on one line.",
    inputDescription: "A single line containing the learner's `name`.",
    outputDescription: "`Hello, <name>! Welcome to Python.`",
    constraints: ["Use `input()` without prompt text."],
    starterCode: `name = input()

# Print: Hello, <name>! Welcome to Python.
`,
    testCases: [
      { id: "pi1-1", input: "Aarav", expectedOutput: "Hello, Aarav! Welcome to Python.", isHidden: false, label: "Sample Test 1" },
      { id: "pi1-2", input: "Riya", expectedOutput: "Hello, Riya! Welcome to Python.", isHidden: false, label: "Sample Test 2" },
      { id: "pi1-3", input: "Kabir", expectedOutput: "Hello, Kabir! Welcome to Python.", isHidden: true, label: "Hidden Test 3" },
      { id: "pi1-4", input: "Meera", expectedOutput: "Hello, Meera! Welcome to Python.", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Store the input in `name = input()`.",
      "Join text using `+` or an f-string inside `print(...)`.",
      'Try `print(f"Hello, {name}! Welcome to Python.")`.',
      '1) `name = input()`, 2) `print("Hello, " + name + "! Welcome to Python.")`.',
    ],
    solutionCode: `name = input()
print(f"Hello, {name}! Welcome to Python.")`,
    solutionExplanation:
      "`print()` outputs text to the screen, and an f-string inserts the `name` cleanly.",
  },
  {
    slug: "intro-two-line-bio",
    title: "Two-Line Learner Card",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print a learner's name and hobby on two separate lines.",
    problemStatement:
      "Read a `name` on Line 1 and a `hobby` on Line 2. Print two lines:\nLine 1: `Name: <name>`\nLine 2: `Hobby: <hobby>`",
    inputDescription: "Line 1: `name`. Line 2: `hobby`.",
    outputDescription: "Two lines showing Name and Hobby.",
    constraints: ["Use `input()` without prompt text."],
    starterCode: `name = input()
hobby = input()

# Print Name and Hobby on separate lines
`,
    testCases: [
      { id: "pi2-1", input: "Ananya\nChess", expectedOutput: "Name: Ananya\nHobby: Chess", isHidden: false, label: "Sample Test 1" },
      { id: "pi2-2", input: "Dev\nCricket", expectedOutput: "Name: Dev\nHobby: Cricket", isHidden: false, label: "Sample Test 2" },
      { id: "pi2-3", input: "Sara\nPainting", expectedOutput: "Name: Sara\nHobby: Painting", isHidden: true, label: "Hidden Test 3" },
      { id: "pi2-4", input: "Rohan\nMusic", expectedOutput: "Name: Rohan\nHobby: Music", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Each `print()` call automatically moves to a new line.",
      "Use two `print(...)` statements in top-to-bottom order.",
      'First `print("Name:", name)`, then `print("Hobby:", hobby)`.',
      '1) `print("Name:", name)`, 2) `print("Hobby:", hobby)`.',
    ],
    solutionCode: `name = input()
hobby = input()
print("Name:", name)
print("Hobby:", hobby)`,
    solutionExplanation:
      "Python executes statements top-to-bottom, and each `print()` adds a newline at the end.",
  },
  {
    slug: "intro-famous-quote",
    title: "Quote With Double Quotes",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print a quote wrapped in double quotes followed by the author.",
    problemStatement:
      'Read a `quote` on Line 1 and an `author` on Line 2. Print them in the exact format `"<quote>" - <author>`.',
    inputDescription: "Line 1: `quote`. Line 2: `author`.",
    outputDescription: 'Single line: `"<quote>" - <author>`',
    constraints: ["Quote text has no double quotes inside it."],
    starterCode: `quote = input()
author = input()

# Print "<quote>" - <author>
`,
    testCases: [
      { id: "pi3-1", input: "Code is poetry\nAda", expectedOutput: '"Code is poetry" - Ada', isHidden: false, label: "Sample Test 1" },
      { id: "pi3-2", input: "Keep learning\nGuido", expectedOutput: '"Keep learning" - Guido', isHidden: false, label: "Sample Test 2" },
      { id: "pi3-3", input: "Stay curious\nAlan", expectedOutput: '"Stay curious" - Alan', isHidden: true, label: "Hidden Test 3" },
      { id: "pi3-4", input: "Think simple\nGrace", expectedOutput: '"Think simple" - Grace', isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Wrap the outer string in single quotes `'...'` so double quotes `\"` can sit inside directly.",
      'Alternatively, escape inner quotes with `\\"`.',
      'Try `print(f\'"{quote}" - {author}\')`.',
      '1) `quote = input()`, 2) `author = input()`, 3) `print(f\'"{quote}" - {author}\')`.',
    ],
    solutionCode: `quote = input()
author = input()
print(f'"{quote}" - {author}')`,
    solutionExplanation:
      "Using single quotes for the f-string lets you place literal double quotes inside the output.",
  },
  {
    slug: "intro-step-by-step-list",
    title: "Three-Step Algorithm Printer",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Display three steps in numbered order from top to bottom.",
    problemStatement:
      "Read three short instructions `s1`, `s2`, `s3` on separate lines and print them numbered as:\n`Step 1: <s1>`\n`Step 2: <s2>`\n`Step 3: <s3>`",
    inputDescription: "3 lines: `s1`, `s2`, `s3`.",
    outputDescription: "Three numbered lines.",
    constraints: ["All three inputs are non-empty strings."],
    starterCode: `s1 = input()
s2 = input()
s3 = input()

# Print Step 1, Step 2, Step 3
`,
    testCases: [
      { id: "pi4-1", input: "Boil water\nAdd tea\nPour cup", expectedOutput: "Step 1: Boil water\nStep 2: Add tea\nStep 3: Pour cup", isHidden: false, label: "Sample Test 1" },
      { id: "pi4-2", input: "Read input\nAdd numbers\nPrint sum", expectedOutput: "Step 1: Read input\nStep 2: Add numbers\nStep 3: Print sum", isHidden: false, label: "Sample Test 2" },
      { id: "pi4-3", input: "Open IDE\nWrite code\nRun tests", expectedOutput: "Step 1: Open IDE\nStep 2: Write code\nStep 3: Run tests", isHidden: true, label: "Hidden Test 3" },
      { id: "pi4-4", input: "Plan\nCode\nVerify", expectedOutput: "Step 1: Plan\nStep 2: Code\nStep 3: Verify", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read three inputs in order before printing.",
      "Print each step with its exact prefix `Step 1: `, `Step 2: `, `Step 3: `.",
      'Use `print(f"Step 1: {s1}")` for each line.',
      '1) Read `s1, s2, s3`, 2) Print three `Step N: ...` lines.',
    ],
    solutionCode: `s1 = input()
s2 = input()
s3 = input()
print(f"Step 1: {s1}")
print(f"Step 2: {s2}")
print(f"Step 3: {s3}")`,
    solutionExplanation:
      "An algorithm runs step by step in sequence; three `print()` calls output each step in order.",
  },
  {
    slug: "intro-header-box",
    title: "Title Header Divider",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print a heading surrounded by fixed divider lines.",
    problemStatement:
      "Read a `heading` string and print a 3-line header:\nLine 1: `==========`\nLine 2: `<heading>`\nLine 3: `==========`",
    inputDescription: "A single string `heading`.",
    outputDescription: "Three lines with `==========` (10 equals signs) above and below `<heading>`.",
    constraints: ["1 <= len(heading) <= 40"],
    starterCode: `heading = input()

# Print 10 '=' characters, then heading, then 10 '=' characters
`,
    testCases: [
      { id: "pi5-1", input: "PyVision", expectedOutput: "==========\nPyVision\n==========", isHidden: false, label: "Sample Test 1" },
      { id: "pi5-2", input: "Module 1", expectedOutput: "==========\nModule 1\n==========", isHidden: false, label: "Sample Test 2" },
      { id: "pi5-3", input: "Start", expectedOutput: "==========\nStart\n==========", isHidden: true, label: "Hidden Test 3" },
      { id: "pi5-4", input: "Python 3", expectedOutput: "==========\nPython 3\n==========", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Count the `=` signs carefully: there are 10 of them.",
      "You can write `\"=\" * 10` or `\"==========\"`.",
      "Print the divider, then `heading`, then the divider again.",
      '1) `print("==========")`, 2) `print(heading)`, 3) `print("==========")`.',
    ],
    solutionCode: `heading = input()
print("==========")
print(heading)
print("==========")`,
    solutionExplanation:
      "Repeating `print()` statements lets you build simple structured console banners.",
  },
  {
    slug: "intro-cheer-three-times",
    title: "Triple Cheer Line",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print a given cheer word three times on one line.",
    problemStatement:
      "Read a `word` and print it three times on a single line separated by single spaces (`<word> <word> <word>`).",
    inputDescription: "A single word string.",
    outputDescription: "Three copies separated by single spaces.",
    constraints: ["Word has no surrounding spaces."],
    starterCode: `word = input()

# Print word three times separated by spaces
`,
    testCases: [
      { id: "pi6-1", input: "Go", expectedOutput: "Go Go Go", isHidden: false, label: "Sample Test 1" },
      { id: "pi6-2", input: "Python", expectedOutput: "Python Python Python", isHidden: false, label: "Sample Test 2" },
      { id: "pi6-3", input: "Win", expectedOutput: "Win Win Win", isHidden: true, label: "Hidden Test 3" },
      { id: "pi6-4", input: "Yay", expectedOutput: "Yay Yay Yay", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`print(word, word, word)` automatically separates arguments with a single space!",
      "Or use an f-string: `f\"{word} {word} {word}\"`.",
      "Avoid trailing spaces at the end of the line.",
      "1) `word = input()`, 2) `print(word, word, word)`.",
    ],
    solutionCode: `word = input()
print(word, word, word)`,
    solutionExplanation:
      "Passing multiple arguments to `print()` prints them on one line separated by single spaces.",
  },
  {
    slug: "intro-first-sum",
    title: "First Number Adder",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Read two whole numbers and print their sum.",
    problemStatement:
      "Read two integers `a` and `b` on separate lines and print `a + b`.",
    inputDescription: "Line 1: integer `a`. Line 2: integer `b`.",
    outputDescription: "Sum `a + b`.",
    constraints: ["-1000 <= a, b <= 1000"],
    starterCode: `a = int(input())
b = int(input())

# Print the sum of a and b
`,
    testCases: [
      { id: "pi7-1", input: "4\n6", expectedOutput: "10", isHidden: false, label: "Sample Test 1" },
      { id: "pi7-2", input: "15\n25", expectedOutput: "40", isHidden: false, label: "Sample Test 2" },
      { id: "pi7-3", input: "-3\n8", expectedOutput: "5", isHidden: true, label: "Hidden Test 3" },
      { id: "pi7-4", input: "0\n99", expectedOutput: "99", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`int(input())` converts typed digits into a number Python can add.",
      "Use `+` to add `a` and `b`.",
      "Write `print(a + b)`.",
      "1) `a = int(input())`, 2) `b = int(input())`, 3) `print(a + b)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
print(a + b)`,
    solutionExplanation:
      "`int(input())` reads whole numbers so `+` computes their arithmetic sum.",
  },
  {
    slug: "intro-age-next-year",
    title: "Next Birthday Age",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Read current age and print age next year in a sentence.",
    problemStatement:
      "Read a person's current integer `age` and print `Next year you will be <age + 1>.`.",
    inputDescription: "An integer `age`.",
    outputDescription: "`Next year you will be <age + 1>.`",
    constraints: ["1 <= age <= 120"],
    starterCode: `age = int(input())

# Print message with age + 1
`,
    testCases: [
      { id: "pi8-1", input: "18", expectedOutput: "Next year you will be 19.", isHidden: false, label: "Sample Test 1" },
      { id: "pi8-2", input: "25", expectedOutput: "Next year you will be 26.", isHidden: false, label: "Sample Test 2" },
      { id: "pi8-3", input: "9", expectedOutput: "Next year you will be 10.", isHidden: true, label: "Hidden Test 3" },
      { id: "pi8-4", input: "50", expectedOutput: "Next year you will be 51.", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compute `next_age = age + 1` first.",
      "Don't forget the period `.` at the very end of the sentence!",
      'Try `print(f"Next year you will be {age + 1}.")`.',
      '1) `age = int(input())`, 2) `print(f"Next year you will be {age + 1}.")`.',
    ],
    solutionCode: `age = int(input())
print(f"Next year you will be {age + 1}.")`,
    solutionExplanation:
      "Expressions like `{age + 1}` evaluate inside f-strings before printing.",
  },
  {
    slug: "intro-apostrophe-story",
    title: "Apostrophe in Output",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print a sentence containing an apostrophe `'s` safely.",
    problemStatement:
      "Read a friend's `name` and print `<name>'s Python journey begins!`.",
    inputDescription: "A string `name`.",
    outputDescription: "`<name>'s Python journey begins!`",
    constraints: ["`name` is non-empty."],
    starterCode: `name = input()

# Print <name>'s Python journey begins!
`,
    testCases: [
      { id: "pi9-1", input: "Riya", expectedOutput: "Riya's Python journey begins!", isHidden: false, label: "Sample Test 1" },
      { id: "pi9-2", input: "Arjun", expectedOutput: "Arjun's Python journey begins!", isHidden: false, label: "Sample Test 2" },
      { id: "pi9-3", input: "Neha", expectedOutput: "Neha's Python journey begins!", isHidden: true, label: "Hidden Test 3" },
      { id: "pi9-4", input: "Sam", expectedOutput: "Sam's Python journey begins!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If you use single quotes `'...'` around a string with `'s`, Python gets confused!",
      "Use double quotes `\"...\"` on the outside so `'` can sit safely inside.",
      'Try `print(f"{name}\'s Python journey begins!")` inside double quotes.',
      '1) `name = input()`, 2) `print(f"{name}\'s Python journey begins!")`.',
    ],
    solutionCode: `name = input()
print(f"{name}'s Python journey begins!")`,
    solutionExplanation:
      "Wrapping the string in double quotes lets you write an apostrophe `'` directly inside.",
  },
  {
    slug: "intro-windows-file-path",
    title: "Escape Backslashes in Path",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription: "Use escaped backslashes `\\\\` to print a Windows file path.",
    problemStatement:
      "Read a `folder` name on Line 1 and a `filename` (without `.py`) on Line 2. Print the Windows file path `C:\\<folder>\\<filename>.py`.",
    inputDescription: "Line 1: `folder`. Line 2: `filename`.",
    outputDescription: "`C:\\<folder>\\<filename>.py`",
    constraints: ["No spaces in folder or filename."],
    starterCode: `folder = input()
filename = input()

# Remember: a single backslash in a string literal is written as \\\\
`,
    testCases: [
      { id: "pi10-1", input: "pyvision\nhello", expectedOutput: "C:\\pyvision\\hello.py", isHidden: false, label: "Sample Test 1" },
      { id: "pi10-2", input: "lessons\ndemo", expectedOutput: "C:\\lessons\\demo.py", isHidden: false, label: "Sample Test 2" },
      { id: "pi10-3", input: "src\napp", expectedOutput: "C:\\src\\app.py", isHidden: true, label: "Hidden Test 3" },
      { id: "pi10-4", input: "code\ntest1", expectedOutput: "C:\\code\\test1.py", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python strings, `\\` starts an escape sequence like `\\n`.",
      "To print an actual single backslash, write `\\\\` in your string.",
      'Write `print(f"C:\\\\{folder}\\\\{filename}.py")`.',
      '1) Read `folder` and `filename`, 2) `print(f"C:\\\\{folder}\\\\{filename}.py")`.',
    ],
    solutionCode: `folder = input()
filename = input()
print(f"C:\\\\{folder}\\\\{filename}.py")`,
    solutionExplanation:
      "Escaping a backslash with `\\\\` outputs one literal `\\` character instead of triggering `\\n` or `\\t`.",
  },
  {
    slug: "intro-staircase-words",
    title: "Three-Line Word Staircase",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription: "Print three words indented by 0, 2, and 4 spaces on three lines.",
    problemStatement:
      "Read three words `w1`, `w2`, `w3` on separate lines and print a staircase:\nLine 1: `<w1>` (0 leading spaces)\nLine 2: `  <w2>` (2 leading spaces)\nLine 3: `    <w3>` (4 leading spaces)",
    inputDescription: "3 lines: `w1`, `w2`, `w3`.",
    outputDescription: "3 lines indented by 0, 2, and 4 spaces.",
    constraints: ["Words are non-empty."],
    starterCode: `w1 = input()
w2 = input()
w3 = input()

# Print staircase with 0, 2, and 4 leading spaces
`,
    testCases: [
      { id: "pi11-1", input: "One\nTwo\nThree", expectedOutput: "One\n  Two\n    Three", isHidden: false, label: "Sample Test 1" },
      { id: "pi11-2", input: "Plan\nBuild\nShip", expectedOutput: "Plan\n  Build\n    Ship", isHidden: false, label: "Sample Test 2" },
      { id: "pi11-3", input: "A\nB\nC", expectedOutput: "A\n  B\n    C", isHidden: true, label: "Hidden Test 3" },
      { id: "pi11-4", input: "Read\nThink\nCode", expectedOutput: "Read\n  Think\n    Code", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Spaces inside string quotes are printed literally.",
      'Use `f"  {w2}"` for 2 spaces and `f"    {w3}"` for 4 spaces.',
      "Print each word on its own line.",
      '1) `print(w1)`, 2) `print("  " + w2)`, 3) `print("    " + w3)`.',
    ],
    solutionCode: `w1 = input()
w2 = input()
w3 = input()
print(w1)
print("  " + w2)
print("    " + w3)`,
    solutionExplanation:
      "Adding literal space prefixes creates clean multi-line indentation in console output.",
  },
  {
    slug: "intro-ticket-stub",
    title: "Movie Ticket Stub",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print a structured 3-line movie ticket stub.",
    problemStatement:
      "Read a `movie` title on Line 1 and a `seat` code on Line 2. Print:\n`--- TICKET ---`\n`Movie: <movie>`\n`Seat: <seat>`",
    inputDescription: "Line 1: `movie`. Line 2: `seat`.",
    outputDescription: "3-line ticket stub.",
    constraints: ["Inputs are non-empty."],
    starterCode: `movie = input()
seat = input()

# Print the 3-line ticket stub
`,
    testCases: [
      { id: "pi12-1", input: "Inception\nB12", expectedOutput: "--- TICKET ---\nMovie: Inception\nSeat: B12", isHidden: false, label: "Sample Test 1" },
      { id: "pi12-2", input: "Interstellar\nA04", expectedOutput: "--- TICKET ---\nMovie: Interstellar\nSeat: A04", isHidden: false, label: "Sample Test 2" },
      { id: "pi12-3", input: "Matrix\nC09", expectedOutput: "--- TICKET ---\nMovie: Matrix\nSeat: C09", isHidden: true, label: "Hidden Test 3" },
      { id: "pi12-4", input: "Dune\nD15", expectedOutput: "--- TICKET ---\nMovie: Dune\nSeat: D15", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check the exact header spelling: `--- TICKET ---` (3 dashes on each side).",
      "Print the header first, then Movie, then Seat.",
      'Use `print(f"Movie: {movie}")` and `print(f"Seat: {seat}")`.',
      '1) `print("--- TICKET ---")`, 2) `print(f"Movie: {movie}")`, 3) `print(f"Seat: {seat}")`.',
    ],
    solutionCode: `movie = input()
seat = input()
print("--- TICKET ---")
print(f"Movie: {movie}")
print(f"Seat: {seat}")`,
    solutionExplanation:
      "Three sequential `print()` statements produce a structured multi-line output.",
  },
  {
    slug: "intro-countdown-launch",
    title: "Countdown Launch Sequence",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print 3, 2, 1 on separate lines followed by `Go <event>!`.",
    problemStatement:
      "Read an `event` name and print a 4-line launch sequence:\n`3`\n`2`\n`1`\n`Go <event>!`",
    inputDescription: "A single string `event`.",
    outputDescription: "4 lines ending with `Go <event>!`.",
    constraints: ["`event` is non-empty."],
    starterCode: `event = input()

# Print 3, 2, 1, and Go <event>!
`,
    testCases: [
      { id: "pi13-1", input: "Rocket", expectedOutput: "3\n2\n1\nGo Rocket!", isHidden: false, label: "Sample Test 1" },
      { id: "pi13-2", input: "Python", expectedOutput: "3\n2\n1\nGo Python!", isHidden: false, label: "Sample Test 2" },
      { id: "pi13-3", input: "Race", expectedOutput: "3\n2\n1\nGo Race!", isHidden: true, label: "Hidden Test 3" },
      { id: "pi13-4", input: "Code", expectedOutput: "3\n2\n1\nGo Code!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Print `3`, `2`, `1` on separate lines first.",
      "End with `Go <event>!` (don't forget `!`).",
      'Use `print(f"Go {event}!")` for the final line.',
      '1) `print(3)`, `print(2)`, `print(1)`, 2) `print(f"Go {event}!")`.',
    ],
    solutionCode: `event = input()
print(3)
print(2)
print(1)
print(f"Go {event}!")`,
    solutionExplanation:
      "Python executes each `print()` line from top to bottom in exact order.",
  },
  {
    slug: "intro-before-after-order",
    title: "Forward & Reverse Order Print",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription: "Display two inputs in original order and then reversed order.",
    problemStatement:
      "Read two words `first` and `second` on separate lines. Print two lines:\n`Before: <first> <second>`\n`After: <second> <first>`",
    inputDescription: "Line 1: `first`. Line 2: `second`.",
    outputDescription: "Two lines comparing original and reversed order.",
    constraints: ["Single-word strings."],
    starterCode: `first = input()
second = input()

# Print Before and After lines
`,
    testCases: [
      { id: "pi14-1", input: "Red\nBlue", expectedOutput: "Before: Red Blue\nAfter: Blue Red", isHidden: false, label: "Sample Test 1" },
      { id: "pi14-2", input: "Hot\nCold", expectedOutput: "Before: Hot Cold\nAfter: Cold Hot", isHidden: false, label: "Sample Test 2" },
      { id: "pi14-3", input: "10\n20", expectedOutput: "Before: 10 20\nAfter: 20 10", isHidden: true, label: "Hidden Test 3" },
      { id: "pi14-4", input: "Sun\nMoon", expectedOutput: "Before: Sun Moon\nAfter: Moon Sun", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "You don't even have to swap the variables unless you want to — you can change print order directly.",
      'Line 1: `print(f"Before: {first} {second}")`.',
      'Line 2: `print(f"After: {second} {first}")`.',
      '1) Read `first`, `second`, 2) Print both formatted lines.',
    ],
    solutionCode: `first = input()
second = input()
print(f"Before: {first} {second}")
print(f"After: {second} {first}")`,
    solutionExplanation:
      "Ordering placeholders in `print()` controls how values appear on screen.",
  },
  {
    slug: "intro-double-and-triple",
    title: "Double and Triple Printer",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription: "Print both the double and triple of an input integer.",
    problemStatement:
      "Read an integer `n` and print two lines:\n`Double: <2*n>`\n`Triple: <3*n>`",
    inputDescription: "An integer `n`.",
    outputDescription: "Two lines showing Double and Triple.",
    constraints: ["-1000 <= n <= 1000"],
    starterCode: `n = int(input())

# Print Double and Triple on separate lines
`,
    testCases: [
      { id: "pi15-1", input: "5", expectedOutput: "Double: 10\nTriple: 15", isHidden: false, label: "Sample Test 1" },
      { id: "pi15-2", input: "12", expectedOutput: "Double: 24\nTriple: 36", isHidden: false, label: "Sample Test 2" },
      { id: "pi15-3", input: "0", expectedOutput: "Double: 0\nTriple: 0", isHidden: true, label: "Hidden Test 3" },
      { id: "pi15-4", input: "-4", expectedOutput: "Double: -8\nTriple: -12", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Convert `input()` to an integer with `int(input())` first.",
      "Multiply using `n * 2` and `n * 3`.",
      'Use `print("Double:", n * 2)` and `print("Triple:", n * 3)`.',
      '1) `n = int(input())`, 2) `print(f"Double: {n * 2}")`, 3) `print(f"Triple: {n * 3}")`.',
    ],
    solutionCode: `n = int(input())
print(f"Double: {n * 2}")
print(f"Triple: {n * 3}")`,
    solutionExplanation:
      "`int(input())` turns text digits into a number so `* 2` and `* 3` perform multiplication.",
  },
  {
    slug: "intro-square-perimeter",
    title: "Square Perimeter Calculator",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Compute and print the perimeter of a square given its side length.",
    problemStatement:
      "Read the integer `side` of a square and print `Perimeter: <4 * side>`.",
    inputDescription: "A positive integer `side`.",
    outputDescription: "`Perimeter: <4 * side>`",
    constraints: ["1 <= side <= 10000"],
    starterCode: `side = int(input())

# Print Perimeter: <4 * side>
`,
    testCases: [
      { id: "pi16-1", input: "5", expectedOutput: "Perimeter: 20", isHidden: false, label: "Sample Test 1" },
      { id: "pi16-2", input: "10", expectedOutput: "Perimeter: 40", isHidden: false, label: "Sample Test 2" },
      { id: "pi16-3", input: "1", expectedOutput: "Perimeter: 4", isHidden: true, label: "Hidden Test 3" },
      { id: "pi16-4", input: "25", expectedOutput: "Perimeter: 100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A square has 4 equal sides, so perimeter is `4 * side`.",
      "Convert input with `int(input())`.",
      'Print with `print("Perimeter:", 4 * side)`.',
      '1) `side = int(input())`, 2) `print(f"Perimeter: {4 * side}")`.',
    ],
    solutionCode: `side = int(input())
print(f"Perimeter: {4 * side}")`,
    solutionExplanation:
      "Multiplying `side` by 4 gives the square's perimeter.",
  },
  {
    slug: "intro-tab-column-row",
    title: "Tab-Separated Key & Value",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription: "Use the `\\t` tab escape sequence to print a 2-line key-value block.",
    problemStatement:
      "Read a `key` on Line 1 and a `value` on Line 2. Print two lines separated by a tab character (`\\t`):\nLine 1: `Key\\tValue`\nLine 2: `<key>\\t<value>`",
    inputDescription: "Line 1: `key`. Line 2: `value`.",
    outputDescription: "Two tab-separated lines.",
    constraints: ["Inputs are single tokens without tabs."],
    starterCode: `key = input()
value = input()

# Use \\t inside print()
`,
    testCases: [
      { id: "pi17-1", input: "Language\nPython", expectedOutput: "Key\tValue\nLanguage\tPython", isHidden: false, label: "Sample Test 1" },
      { id: "pi17-2", input: "Version\n3.12", expectedOutput: "Key\tValue\nVersion\t3.12", isHidden: false, label: "Sample Test 2" },
      { id: "pi17-3", input: "Status\nReady", expectedOutput: "Key\tValue\nStatus\tReady", isHidden: true, label: "Hidden Test 3" },
      { id: "pi17-4", input: "Mode\nVisual", expectedOutput: "Key\tValue\nMode\tVisual", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`\\t` represents a single horizontal tab character inside a Python string.",
      'Line 1 should be `print("Key\\tValue")`.',
      'Line 2 should be `print(f"{key}\\t{value}")`.',
      '1) `print("Key\\tValue")`, 2) `print(f"{key}\\t{value}")`.',
    ],
    solutionCode: `key = input()
value = input()
print("Key\\tValue")
print(f"{key}\\t{value}")`,
    solutionExplanation:
      "`\\t` inserts a tab character between columns without needing manual spaces.",
  },
  {
    slug: "intro-initials-dotted",
    title: "Dotted Initials Badge",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Format two single-letter initials as `<first>.<second>.`.",
    problemStatement:
      "Read two single letters `first` and `last` on separate lines and print `<first>.<last>.` with no spaces.",
    inputDescription: "Line 1: first initial. Line 2: last initial.",
    outputDescription: "`<first>.<last>.`",
    constraints: ["Each input is a single uppercase letter."],
    starterCode: `first = input()
last = input()

# Print <first>.<last>.
`,
    testCases: [
      { id: "pi18-1", input: "A\nS", expectedOutput: "A.S.", isHidden: false, label: "Sample Test 1" },
      { id: "pi18-2", input: "P\nV", expectedOutput: "P.V.", isHidden: false, label: "Sample Test 2" },
      { id: "pi18-3", input: "M\nK", expectedOutput: "M.K.", isHidden: true, label: "Hidden Test 3" },
      { id: "pi18-4", input: "R\nT", expectedOutput: "R.T.", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Don't use `print(first, \".\", last, \".\")` — commas add extra spaces!",
      "Use `+` concatenation or an f-string to keep dots touching the letters.",
      'Write `print(f"{first}.{last}.")`.',
      '1) Read `first` and `last`, 2) `print(f"{first}.{last}.")`.',
    ],
    solutionCode: `first = input()
last = input()
print(f"{first}.{last}.")`,
    solutionExplanation:
      "An f-string joins letters and periods with zero extra whitespace.",
  },
  {
    slug: "intro-module-status-line",
    title: "Module Status Tag",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription: "Print a formatted module progress message in brackets.",
    problemStatement:
      "Read an integer module number `mod` on Line 1 and a `topic` name on Line 2. Print `[Module <mod>] Learning <topic>...`.",
    inputDescription: "Line 1: integer `mod`. Line 2: string `topic`.",
    outputDescription: "`[Module <mod>] Learning <topic>...`",
    constraints: ["1 <= mod <= 20"],
    starterCode: `mod = int(input())
topic = input()

# Print [Module <mod>] Learning <topic>...
`,
    testCases: [
      { id: "pi19-1", input: "1\nPrint", expectedOutput: "[Module 1] Learning Print...", isHidden: false, label: "Sample Test 1" },
      { id: "pi19-2", input: "5\nConditionals", expectedOutput: "[Module 5] Learning Conditionals...", isHidden: false, label: "Sample Test 2" },
      { id: "pi19-3", input: "6\nLoops", expectedOutput: "[Module 6] Learning Loops...", isHidden: true, label: "Hidden Test 3" },
      { id: "pi19-4", input: "8\nLists", expectedOutput: "[Module 8] Learning Lists...", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check the exact punctuation: `[Module <mod>] Learning <topic>...` (three dots at the end).",
      "An f-string handles mixing integers and text effortlessly.",
      'Write `print(f"[Module {mod}] Learning {topic}...")`.',
      '1) Read `mod` and `topic`, 2) `print(f"[Module {mod}] Learning {topic}...")`.',
    ],
    solutionCode: `mod = int(input())
topic = input()
print(f"[Module {mod}] Learning {topic}...")`,
    solutionExplanation:
      "f-strings let you embed both integer and string values inside a template cleanly.",
  },
  {
    slug: "intro-equation-display",
    title: "Display Addition Equation",
    topic: "Python Intro",
    questionType: "coding",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription: "Read two integers and print the full equation `a + b = sum`.",
    problemStatement:
      "Read two integers `a` and `b` on separate lines and print `<a > + <b > = <a + b>` (for example, `7 + 5 = 12`).",
    inputDescription: "Line 1: integer `a`. Line 2: integer `b`.",
    outputDescription: "`<a> + <b> = <a + b>`",
    constraints: ["-10000 <= a, b <= 10000"],
    starterCode: `a = int(input())
b = int(input())

# Print <a> + <b> = <a + b>
`,
    testCases: [
      { id: "pi20-1", input: "7\n5", expectedOutput: "7 + 5 = 12", isHidden: false, label: "Sample Test 1" },
      { id: "pi20-2", input: "100\n25", expectedOutput: "100 + 25 = 125", isHidden: false, label: "Sample Test 2" },
      { id: "pi20-3", input: "-3\n10", expectedOutput: "-3 + 10 = 7", isHidden: true, label: "Hidden Test 3" },
      { id: "pi20-4", input: "0\n0", expectedOutput: "0 + 0 = 0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Convert both inputs using `int(input())` so `a + b` adds numerically.",
      'Use `print(f"{a} + {b} = {a + b}")`.',
      "Keep single spaces around `+` and `=`.",
      '1) `a = int(input())`, `b = int(input())`, 2) `print(f"{a} + {b} = {a + b}")`.',
    ],
    solutionCode: `a = int(input())
b = int(input())
print(f"{a} + {b} = {a + b}")`,
    solutionExplanation:
      "Converting inputs to `int` enables addition while f-string formatting displays the full equation.",
  },
];
