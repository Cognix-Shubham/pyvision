import type { PracticeQuestion } from "@/lib/evaluator";

export const DEBUG_QUESTIONS_MODULES_1_TO_6: PracticeQuestion[] = [
  // ===========================================================================
  // MODULE 1: Introduction to Python Programming (5 Debug Questions)
  // ===========================================================================
  {
    slug: "debug-m1-unclosed-quote",
    title: "Debug: Fix the Broken Greeting Quotes",
    topic: "Python Intro",
    questionType: "debug",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription:
      "Fix the mismatched string quotes and parentheses so the greeting prints cleanly.",
    problemStatement:
      "A beginner tried to read a learner's name and print `Welcome, <name>!`, but mixed single and double quotes and left out the closing parenthesis. Fix the bugs so the code runs cleanly.",
    inputDescription: "Line 1: learner's name (string).",
    outputDescription: "Single line: `Welcome, <name>!`",
    constraints: ["Use input() without prompt text."],
    starterCode: `name = input()
print("Welcome, " + name + '!"
`,
    testCases: [
      { id: "dm1-1-1", input: "Aarav", expectedOutput: "Welcome, Aarav!", isHidden: false, label: "Sample Test 1" },
      { id: "dm1-1-2", input: "Riya", expectedOutput: "Welcome, Riya!", isHidden: false, label: "Sample Test 2" },
      { id: "dm1-1-3", input: "Kabir", expectedOutput: "Welcome, Kabir!", isHidden: true, label: "Hidden Test 3" },
      { id: "dm1-1-4", input: "PyVision", expectedOutput: "Welcome, PyVision!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Look closely at the quotes around `!` and the end of the `print(...)` line.",
      "Every string must open and close with the exact same quote style (`\"...\"` or `'...'`), and every `(` needs a `)`.",
      "Change `'!\"` to `\"!\"` and add the missing `)` at the end of line 2.",
      '1) `name = input()`, 2) `print("Welcome, " + name + "!")`.',
    ],
    solutionCode: `name = input()
print("Welcome, " + name + "!")`,
    solutionExplanation:
      "Python requires matching opening and closing quotes on a string and matching parentheses on `print(...)`.",
  },
  {
    slug: "debug-m1-case-sensitive-print",
    title: "Debug: Fix Capitalized Print() Error",
    topic: "Python Intro",
    questionType: "debug",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription:
      "Fix the NameError caused by Python's case-sensitive built-in function name.",
    problemStatement:
      "This program tries to print `Python Ready: <topic>` using `Print(...)` with a capital `P`, causing a `NameError`. Fix the function name so it passes all tests.",
    inputDescription: "Line 1: topic name (string).",
    outputDescription: "Single line: `Python Ready: <topic>`",
    constraints: ["Use input() without prompt text."],
    starterCode: `topic = input()
Print("Python Ready:", topic)
`,
    testCases: [
      { id: "dm1-2-1", input: "Loops", expectedOutput: "Python Ready: Loops", isHidden: false, label: "Sample Test 1" },
      { id: "dm1-2-2", input: "Variables", expectedOutput: "Python Ready: Variables", isHidden: false, label: "Sample Test 2" },
      { id: "dm1-2-3", input: "Syntax", expectedOutput: "Python Ready: Syntax", isHidden: true, label: "Hidden Test 3" },
      { id: "dm1-2-4", input: "Logic", expectedOutput: "Python Ready: Logic", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Python treats uppercase and lowercase letters as completely different names.",
      "`Print` with a capital `P` does not exist in Python's built-in functions.",
      "Rename `Print(...)` on line 2 to lowercase `print(...)`.",
      '1) `topic = input()`, 2) `print("Python Ready:", topic)`.',
    ],
    solutionCode: `topic = input()
print("Python Ready:", topic)`,
    solutionExplanation:
      "Python is case-sensitive: built-in `print()` must always be written in all lowercase.",
  },
  {
    slug: "debug-m1-comment-syntax",
    title: "Debug: Fix Uncommented Note Breaking Code",
    topic: "Python Intro",
    questionType: "debug",
    moduleId: 1,
    difficulty: "Easy",
    shortDescription:
      "Turn the plain-English note into a valid Python comment so the code executes.",
    problemStatement:
      "A student wrote a note on line 1 without `#`, causing Python to crash with a `SyntaxError`. Comment out the note and fix the output format `Step 1: <task>`.",
    inputDescription: "Line 1: task name (string).",
    outputDescription: "Single line: `Step 1: <task>`",
    constraints: ["Use input() without prompt text."],
    starterCode: `Print the first step cleanly
task = input()
print("Step 1:", task)
`,
    testCases: [
      { id: "dm1-3-1", input: "Read problem", expectedOutput: "Step 1: Read problem", isHidden: false, label: "Sample Test 1" },
      { id: "dm1-3-2", input: "Write plan", expectedOutput: "Step 1: Write plan", isHidden: false, label: "Sample Test 2" },
      { id: "dm1-3-3", input: "Test code", expectedOutput: "Step 1: Test code", isHidden: true, label: "Hidden Test 3" },
      { id: "dm1-3-4", input: "Fix bug", expectedOutput: "Step 1: Fix bug", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Line 1 is plain English text, not Python code.",
      "Python ignores notes only when they start with the `#` symbol.",
      "Add `# ` at the start of line 1: `# Print the first step cleanly`.",
      'Line 1 becomes `# Print the first step cleanly`, then `task = input()`, then `print("Step 1:", task)`.',
    ],
    solutionCode: `# Print the first step cleanly
task = input()
print("Step 1:", task)`,
    solutionExplanation:
      "Python tries to execute every line unless it starts with `#`. Adding `#` marks the line as a comment.",
  },
  {
    slug: "debug-m1-missing-parens",
    title: "Debug: Fix Missing Parentheses in Print",
    topic: "Python Intro",
    questionType: "debug",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription:
      "Convert old Python 2 style print statements into valid Python 3 print() calls.",
    problemStatement:
      "This script uses `print` without parentheses on two lines, causing a `SyntaxError` in Python 3. Fix both lines so it outputs `Start` on line 1 and the input message on line 2.",
    inputDescription: "Line 1: message (string).",
    outputDescription: "Line 1: `Start`\nLine 2: `<message>`",
    constraints: ["Use input() without prompt text."],
    starterCode: `msg = input()
print "Start"
print msg
`,
    testCases: [
      { id: "dm1-4-1", input: "Python works!", expectedOutput: "Start\nPython works!", isHidden: false, label: "Sample Test 1" },
      { id: "dm1-4-2", input: "Code runs", expectedOutput: "Start\nCode runs", isHidden: false, label: "Sample Test 2" },
      { id: "dm1-4-3", input: "All fixed", expectedOutput: "Start\nAll fixed", isHidden: true, label: "Hidden Test 3" },
      { id: "dm1-4-4", input: "Hello", expectedOutput: "Start\nHello", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`print` in modern Python (Python 3) is a function call, not a keyword.",
      "Functions in Python always need parentheses `(...)` around what you pass to them.",
      'Change line 2 to `print("Start")` and line 3 to `print(msg)`.',
      '1) `msg = input()`, 2) `print("Start")`, 3) `print(msg)`.',
    ],
    solutionCode: `msg = input()
print("Start")
print(msg)`,
    solutionExplanation:
      "In Python 3, `print()` is a function and always requires parentheses around its arguments.",
  },
  {
    slug: "debug-m1-execution-order",
    title: "Debug: Fix Top-to-Bottom Execution Order",
    topic: "Python Intro",
    questionType: "debug",
    moduleId: 1,
    difficulty: "Medium",
    shortDescription:
      "Reorder the lines so variables exist before print() tries to read them.",
    problemStatement:
      "Python runs code strictly from top to bottom. This script tries to print `banner` before `banner` and `name` are created, causing a `NameError`. Fix the execution order to print `Hello, <name>!`.",
    inputDescription: "Line 1: name (string).",
    outputDescription: "Single line: `Hello, <name>!`",
    constraints: ["Use input() without prompt text."],
    starterCode: `print(banner)
banner = "Hello, " + name + "!"
name = input()
`,
    testCases: [
      { id: "dm1-5-1", input: "Meera", expectedOutput: "Hello, Meera!", isHidden: false, label: "Sample Test 1" },
      { id: "dm1-5-2", input: "Rohan", expectedOutput: "Hello, Rohan!", isHidden: false, label: "Sample Test 2" },
      { id: "dm1-5-3", input: "Zoya", expectedOutput: "Hello, Zoya!", isHidden: true, label: "Hidden Test 3" },
      { id: "dm1-5-4", input: "Dev", expectedOutput: "Hello, Dev!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Think about which line creates `name`, which line creates `banner`, and which line displays `banner`.",
      "Input must happen first, then building `banner`, then calling `print(banner)` last.",
      "Move `name = input()` to line 1, `banner = ...` to line 2, and `print(banner)` to line 3.",
      '1) `name = input()`, 2) `banner = "Hello, " + name + "!"`, 3) `print(banner)`.',
    ],
    solutionCode: `name = input()
banner = "Hello, " + name + "!"
print(banner)`,
    solutionExplanation:
      "Python executes statements line by line from top to bottom, so variables must be assigned before they are referenced.",
  },

  // ===========================================================================
  // MODULE 2: Variables & Data Types (5 Debug Questions)
  // ===========================================================================
  {
    slug: "debug-m2-invalid-var-name",
    title: "Debug: Fix Invalid Variable Name",
    topic: "Variables",
    questionType: "debug",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription:
      "Replace illegal characters and spaces in variable names with valid snake_case.",
    problemStatement:
      "This script breaks with a `SyntaxError` because a variable name uses a hyphen (`-`) and starts with a digit (`2nd`). Rename both variables cleanly to print `<first_name> <last_name>`.",
    inputDescription: "Line 1: first name. Line 2: last name.",
    outputDescription: "Single line: `<first_name> <last_name>`",
    constraints: ["Use valid Python identifier names (snake_case)."],
    starterCode: `first-name = input()
2nd_name = input()
print(first-name, 2nd_name)
`,
    testCases: [
      { id: "dm2-1-1", input: "Aarav\nSharma", expectedOutput: "Aarav Sharma", isHidden: false, label: "Sample Test 1" },
      { id: "dm2-1-2", input: "Neha\nPatel", expectedOutput: "Neha Patel", isHidden: false, label: "Sample Test 2" },
      { id: "dm2-1-3", input: "Karan\nVerma", expectedOutput: "Karan Verma", isHidden: true, label: "Hidden Test 3" },
      { id: "dm2-1-4", input: "Ananya\nRoy", expectedOutput: "Ananya Roy", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Python reads `-` as subtraction, and variable names cannot begin with a number.",
      "Use underscores (`_`) instead of `-`, and start every variable name with a letter.",
      "Rename `first-name` to `first_name` and `2nd_name` to `last_name` (or `second_name`).",
      "1) `first_name = input()`, 2) `last_name = input()`, 3) `print(first_name, last_name)`.",
    ],
    solutionCode: `first_name = input()
last_name = input()
print(first_name, last_name)`,
    solutionExplanation:
      "Valid Python variable names can only contain letters, digits, and underscores, and cannot begin with a digit.",
  },
  {
    slug: "debug-m2-overwrite-swap",
    title: "Debug: Fix Overwritten Swap Bug",
    topic: "Variables",
    questionType: "debug",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription:
      "Fix the swap bug that overwrites the first variable before saving its original value.",
    problemStatement:
      "The code below tries to swap `x` and `y`, but prints `y` twice because `x = y` destroys the old value of `x`. Fix the swap so it prints `<y> <x>`.",
    inputDescription: "Line 1: value x. Line 2: value y.",
    outputDescription: "Single line: `<new_x> <new_y>`",
    constraints: ["Do not just print `y, x` without actually swapping `x` and `y`."],
    starterCode: `x = input()
y = input()

x = y
y = x

print(x, y)
`,
    testCases: [
      { id: "dm2-2-1", input: "10\n25", expectedOutput: "25 10", isHidden: false, label: "Sample Test 1" },
      { id: "dm2-2-2", input: "cat\ndog", expectedOutput: "dog cat", isHidden: false, label: "Sample Test 2" },
      { id: "dm2-2-3", input: "100\n1", expectedOutput: "1 100", isHidden: true, label: "Hidden Test 3" },
      { id: "dm2-2-4", input: "red\nblue", expectedOutput: "blue red", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "After `x = y` runs, both `x` and `y` hold the second value—the original `x` is gone.",
      "Store `x` in a temporary variable `temp` before overwriting `x`.",
      "Replace lines 4–5 with `temp = x`, `x = y`, `y = temp`.",
      "1) `temp = x`, 2) `x = y`, 3) `y = temp`, 4) `print(x, y)`.",
    ],
    solutionCode: `x = input()
y = input()

temp = x
x = y
y = temp

print(x, y)`,
    solutionExplanation:
      "Saving `x` into `temp` prevents losing its original value when `x` is reassigned to `y`.",
  },
  {
    slug: "debug-m2-string-plus-int",
    title: "Debug: Fix String + Integer TypeError",
    topic: "Data Types",
    questionType: "debug",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription:
      "Fix the TypeError when adding 1 to an age string read from input().",
    problemStatement:
      "This script reads a user's age and tries to print `Next year: <age + 1>`, but crashes with a `TypeError` because `input()` returns a string (`str`). Fix the conversion bug.",
    inputDescription: "Line 1: current age (integer).",
    outputDescription: "Single line: `Next year: <age + 1>`",
    constraints: ["Use int() conversion."],
    starterCode: `age = input()
next_age = age + 1
print("Next year: " + next_age)
`,
    testCases: [
      { id: "dm2-3-1", input: "18", expectedOutput: "Next year: 19", isHidden: false, label: "Sample Test 1" },
      { id: "dm2-3-2", input: "25", expectedOutput: "Next year: 26", isHidden: false, label: "Sample Test 2" },
      { id: "dm2-3-3", input: "0", expectedOutput: "Next year: 1", isHidden: true, label: "Hidden Test 3" },
      { id: "dm2-3-4", input: "99", expectedOutput: "Next year: 100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "There are TWO type mismatches here: `age + 1` and `\"Next year: \" + next_age`.",
      "Wrap `input()` in `int(...)` for math, and use an f-string or `str(next_age)` for printing.",
      'Try `age = int(input())`, `next_age = age + 1`, and `print(f"Next year: {next_age}")`.',
      '1) `age = int(input())`, 2) `next_age = age + 1`, 3) `print(f"Next year: {next_age}")`.',
    ],
    solutionCode: `age = int(input())
next_age = age + 1
print(f"Next year: {next_age}")`,
    solutionExplanation:
      "`input()` always produces `str`. Converting `age` with `int()` lets us add `1`, and an f-string prints integers safely alongside text.",
  },
  {
    slug: "debug-m2-int-vs-float-loss",
    title: "Debug: Fix Decimal Price Crash",
    topic: "Data Types",
    questionType: "debug",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription:
      "Fix the ValueError caused by passing decimal prices to int() instead of float().",
    problemStatement:
      "This program reads an item price (such as `12.5`) and quantity (`3`), and prints the total cost. Using `int(input())` for the price crashes on decimals with `ValueError`. Fix it.",
    inputDescription: "Line 1: price (float or int). Line 2: quantity (integer).",
    outputDescription: "Single line: total price as float (`<total>`).",
    constraints: ["Read price using float() and quantity using int()."],
    starterCode: `price = int(input())
qty = int(input())
print(price * qty)
`,
    testCases: [
      { id: "dm2-4-1", input: "12.5\n2", expectedOutput: "25.0", isHidden: false, label: "Sample Test 1" },
      { id: "dm2-4-2", input: "9.99\n3", expectedOutput: "29.97", isHidden: false, label: "Sample Test 2" },
      { id: "dm2-4-3", input: "10\n4", expectedOutput: "40.0", isHidden: true, label: "Hidden Test 3" },
      { id: "dm2-4-4", input: "1.25\n4", expectedOutput: "5.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`int('12.5')` raises `ValueError: invalid literal for int() with base 10: '12.5'`.",
      "Use `float()` whenever an input can contain a decimal point.",
      "Change line 1 from `int(input())` to `float(input())`.",
      "1) `price = float(input())`, 2) `qty = int(input())`, 3) `print(price * qty)`.",
    ],
    solutionCode: `price = float(input())
qty = int(input())
print(price * qty)`,
    solutionExplanation:
      "`int()` cannot parse strings containing decimal points like `'12.5'`. Using `float()` parses both decimals and whole numbers cleanly.",
  },
  {
    slug: "debug-m2-boolean-string-trap",
    title: "Debug: Fix 'False' Treated as True Bug",
    topic: "Data Types",
    questionType: "debug",
    moduleId: 2,
    difficulty: "Hard",
    shortDescription:
      "Fix the subtle bug where bool('False') evaluates to True in Python.",
    problemStatement:
      "This script reads either `'True'` or `'False'` from input and checks whether the user is logged in. Because ANY non-empty string converts to `True` with `bool(...)`, passing `'False'` still prints `'Access Granted'`. Fix the check!",
    inputDescription: "Line 1: `'True'` or `'False'` (string).",
    outputDescription: "`Access Granted` if input is `'True'`, else `Access Denied`.",
    constraints: ["Do not use `bool(input())` directly on strings."],
    starterCode: `raw = input()
is_logged_in = bool(raw)

if is_logged_in:
    print("Access Granted")
else:
    print("Access Denied")
`,
    testCases: [
      { id: "dm2-5-1", input: "True", expectedOutput: "Access Granted", isHidden: false, label: "Sample Test 1" },
      { id: "dm2-5-2", input: "False", expectedOutput: "Access Denied", isHidden: false, label: "Sample Test 2" },
      { id: "dm2-5-3", input: "true", expectedOutput: "Access Denied", isHidden: true, label: "Hidden Test 3" },
      { id: "dm2-5-4", input: "True", expectedOutput: "Access Granted", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python, `bool('False')` is `True` because the string `'False'` is not empty (`len == 5`).",
      "Instead of `bool(raw)`, compare the string directly to `'True'`.",
      'Change line 2 to `is_logged_in = raw.strip() == "True"`.',
      '1) `raw = input().strip()`, 2) `is_logged_in = raw == "True"`, 3) `if is_logged_in: print("Access Granted") else: print("Access Denied")`.',
    ],
    solutionCode: `raw = input()
is_logged_in = raw.strip() == "True"

if is_logged_in:
    print("Access Granted")
else:
    print("Access Denied")`,
    solutionExplanation:
      "`bool(some_string)` only returns `False` for an empty string `''`. Comparing `raw == 'True'` gives a real boolean matching the text.",
  },

  // ===========================================================================
  // MODULE 3: Input, Output & Formatting (5 Debug Questions)
  // ===========================================================================
  {
    slug: "debug-m3-missing-f-prefix",
    title: "Debug: Fix Missing f-string Prefix",
    topic: "Input/Output",
    questionType: "debug",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription:
      "Fix the print output that literally displays `{name}` and `{score}` instead of their values.",
    problemStatement:
      "The program below prints the literal text `Player {name} scored {score}` instead of substituting the variables. Fix the bug cleanly.",
    inputDescription: "Line 1: player name. Line 2: score.",
    outputDescription: "Single line: `Player <name> scored <score>`",
    constraints: ["Use an f-string."],
    starterCode: `name = input()
score = input()
print("Player {name} scored {score}")
`,
    testCases: [
      { id: "dm3-1-1", input: "Aria\n95", expectedOutput: "Player Aria scored 95", isHidden: false, label: "Sample Test 1" },
      { id: "dm3-1-2", input: "Dev\n42", expectedOutput: "Player Dev scored 42", isHidden: false, label: "Sample Test 2" },
      { id: "dm3-1-3", input: "Sam\n100", expectedOutput: "Player Sam scored 100", isHidden: true, label: "Hidden Test 3" },
      { id: "dm3-1-4", input: "Lina\n0", expectedOutput: "Player Lina scored 0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Without a special letter before the opening quote, `{name}` is just normal characters.",
      "Add `f` right before the opening quotation mark.",
      'Change line 3 to `print(f"Player {name} scored {score}")`.',
      '1) `name = input()`, 2) `score = input()`, 3) `print(f"Player {name} scored {score}")`.',
    ],
    solutionCode: `name = input()
score = input()
print(f"Player {name} scored {score}")`,
    solutionExplanation:
      "Adding the `f` prefix before the string tells Python to evaluate expressions inside `{}` curly braces.",
  },
  {
    slug: "debug-m3-input-concat-bug",
    title: "Debug: Fix Joined Digits Instead of Sum",
    topic: "Input/Output",
    questionType: "debug",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription:
      "Fix input() addition that joins `'5' + '3'` into `'53'` instead of calculating `8`.",
    problemStatement:
      "When inputs are `5` and `3`, this buggy program prints `Total: 53` instead of `Total: 8`! Convert the inputs properly so it performs integer addition.",
    inputDescription: "Line 1: first integer. Line 2: second integer.",
    outputDescription: "Single line: `Total: <sum>`",
    constraints: ["Convert both inputs to integers."],
    starterCode: `a = input()
b = input()
total = a + b
print(f"Total: {total}")
`,
    testCases: [
      { id: "dm3-2-1", input: "5\n3", expectedOutput: "Total: 8", isHidden: false, label: "Sample Test 1" },
      { id: "dm3-2-2", input: "10\n20", expectedOutput: "Total: 30", isHidden: false, label: "Sample Test 2" },
      { id: "dm3-2-3", input: "-4\n9", expectedOutput: "Total: 5", isHidden: true, label: "Hidden Test 3" },
      { id: "dm3-2-4", input: "0\n7", expectedOutput: "Total: 7", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The `+` operator joins strings when `a` and `b` are text.",
      "Convert both `a` and `b` with `int(...)` before adding them.",
      "Change lines 1–2 to `a = int(input())` and `b = int(input())`.",
      '1) `a = int(input())`, 2) `b = int(input())`, 3) `total = a + b`, 4) `print(f"Total: {total}")`.',
    ],
    solutionCode: `a = int(input())
b = int(input())
total = a + b
print(f"Total: {total}")`,
    solutionExplanation:
      "`input()` returns strings, where `+` performs string concatenation (`'5' + '3' == '53'`). Wrapping inputs in `int()` switches `+` to numeric addition.",
  },
  {
    slug: "debug-m3-sep-formatting",
    title: "Debug: Fix Date Separator Formatting",
    topic: "Input/Output",
    questionType: "debug",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription:
      "Fix print() separator so YYYY, MM, DD print joined with dashes (`-`) instead of spaces.",
    problemStatement:
      "Given `year`, `month`, and `day` on three input lines, the program prints `2026 12 08` instead of `2026-12-08`. Fix the `print()` separator parameter.",
    inputDescription: "Line 1: year. Line 2: month. Line 3: day.",
    outputDescription: "Single line: `<year>-<month>-<day>`",
    constraints: ["Use `sep` parameter in print()."],
    starterCode: `year = input()
month = input()
day = input()
print(year, month, day, sep=" ")
`,
    testCases: [
      { id: "dm3-3-1", input: "2026\n12\n08", expectedOutput: "2026-12-08", isHidden: false, label: "Sample Test 1" },
      { id: "dm3-3-2", input: "2025\n01\n15", expectedOutput: "2025-01-15", isHidden: false, label: "Sample Test 2" },
      { id: "dm3-3-3", input: "1999\n07\n04", expectedOutput: "1999-07-04", isHidden: true, label: "Hidden Test 3" },
      { id: "dm3-3-4", input: "2030\n11\n30", expectedOutput: "2030-11-30", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Look at the `sep=...` argument on line 4.",
      '`sep` controls what Python places between multiple arguments in `print()`.',
      'Change `sep=" "` to `sep="-"`.',
      '1) Read `year`, `month`, `day`, 2) `print(year, month, day, sep="-")`.',
    ],
    solutionCode: `year = input()
month = input()
day = input()
print(year, month, day, sep="-")`,
    solutionExplanation:
      "Setting `sep=\"-\"` replaces the default space between arguments with a hyphen.",
  },
  {
    slug: "debug-m3-end-newline-bug",
    title: "Debug: Fix Unwanted Line Break Between Prints",
    topic: "Input/Output",
    questionType: "debug",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription:
      "Keep two print() calls on the same line separated by `: ` using `end`.",
    problemStatement:
      "This script reads a label and a value and needs to print `<label>: <value>` on ONE line, keeping the two `print()` calls. Right now it prints on two separate lines. Fix `end=` on the first `print()`.",
    inputDescription: "Line 1: label. Line 2: value.",
    outputDescription: "Single line: `<label>: <value>`",
    constraints: ["Keep both print() calls and fix `end` on the first one."],
    starterCode: `label = input()
val = input()
print(label)
print(val)
`,
    testCases: [
      { id: "dm3-4-1", input: "Status\nActive", expectedOutput: "Status: Active", isHidden: false, label: "Sample Test 1" },
      { id: "dm3-4-2", input: "Score\n98", expectedOutput: "Score: 98", isHidden: false, label: "Sample Test 2" },
      { id: "dm3-4-3", input: "Language\nPython", expectedOutput: "Language: Python", isHidden: true, label: "Hidden Test 3" },
      { id: "dm3-4-4", input: "Level\nEasy", expectedOutput: "Level: Easy", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "By default, `print()` ends with a newline (`end=\"\\n\"`).",
      "Pass `end=\": \"` to the first `print(label, ...)` so the cursor stays on the same line.",
      'Change line 3 to `print(label, end=": ")`.',
      'Line 3: `print(label, end=": ")`, Line 4: `print(val)`.',
    ],
    solutionCode: `label = input()
val = input()
print(label, end=": ")
print(val)`,
    solutionExplanation:
      "Changing `end` from the default `\\n` to `\": \"` keeps the second `print()` on the same line right after `: `.",
  },
  {
    slug: "debug-m3-swapped-inputs",
    title: "Debug: Fix Swapped Input Reading Order",
    topic: "Input/Output",
    questionType: "debug",
    moduleId: 3,
    difficulty: "Hard",
    shortDescription:
      "Fix input order mismatch when input lines arrive in name-then-city sequence.",
    problemStatement:
      "The test runner sends `name` on line 1 and `city` on line 2, expecting `<name> lives in <city>`. Because the variables are read in reverse order, the sentence prints backwards! Fix it.",
    inputDescription: "Line 1: person's name. Line 2: city name.",
    outputDescription: "Single line: `<name> lives in <city>`",
    constraints: ["Read inputs in the exact order they arrive."],
    starterCode: `city = input()
name = input()
print(f"{name} lives in {city}")
`,
    testCases: [
      { id: "dm3-5-1", input: "Aarav\nDelhi", expectedOutput: "Aarav lives in Delhi", isHidden: false, label: "Sample Test 1" },
      { id: "dm3-5-2", input: "Sara\nMumbai", expectedOutput: "Sara lives in Mumbai", isHidden: false, label: "Sample Test 2" },
      { id: "dm3-5-3", input: "Vikram\nChennai", expectedOutput: "Vikram lives in Chennai", isHidden: true, label: "Hidden Test 3" },
      { id: "dm3-5-4", input: "Priya\nBengaluru", expectedOutput: "Priya lives in Bengaluru", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`input()` always reads the NEXT available line in sequence.",
      "Line 1 of input is the name, so `name = input()` must run before `city = input()`.",
      "Swap lines 1 and 2 so `name = input()` is first and `city = input()` is second.",
      '1) `name = input()`, 2) `city = input()`, 3) `print(f"{name} lives in {city}")`.',
    ],
    solutionCode: `name = input()
city = input()
print(f"{name} lives in {city}")`,
    solutionExplanation:
      "`input()` consumes lines in order from top to bottom. Matching the variable order to the input specification fixes the swapped output.",
  },

  // ===========================================================================
  // MODULE 4: Operators & Expressions (5 Debug Questions)
  // ===========================================================================
  {
    slug: "debug-m4-assignment-vs-equals",
    title: "Debug: Fix = vs == Comparison Error",
    topic: "Operators",
    questionType: "debug",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription:
      "Fix the SyntaxError caused by using `=` (assignment) inside an `if` comparison.",
    problemStatement:
      "This program reads an integer and checks if it equals `100`, printing `Exact Match` or `Not 100`. Line 2 uses `=` instead of `==`, causing a `SyntaxError`. Fix it!",
    inputDescription: "Line 1: integer `n`.",
    outputDescription: "`Exact Match` if `n == 100`, else `Not 100`.",
    constraints: ["Use `==` for comparison."],
    starterCode: `n = int(input())
if n = 100:
    print("Exact Match")
else:
    print("Not 100")
`,
    testCases: [
      { id: "dm4-1-1", input: "100", expectedOutput: "Exact Match", isHidden: false, label: "Sample Test 1" },
      { id: "dm4-1-2", input: "99", expectedOutput: "Not 100", isHidden: false, label: "Sample Test 2" },
      { id: "dm4-1-3", input: "0", expectedOutput: "Not 100", isHidden: true, label: "Hidden Test 3" },
      { id: "dm4-1-4", input: "100", expectedOutput: "Exact Match", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Single `=` assigns a value to a variable; it cannot compare two values.",
      "Double `==` checks whether two values are equal.",
      "Change `if n = 100:` to `if n == 100:`.",
      '1) `n = int(input())`, 2) `if n == 100: print("Exact Match") else: print("Not 100")`.',
    ],
    solutionCode: `n = int(input())
if n == 100:
    print("Exact Match")
else:
    print("Not 100")`,
    solutionExplanation:
      "`=` assigns a value while `==` tests equality. Inside `if` conditions, Python requires `==`.",
  },
  {
    slug: "debug-m4-float-vs-floor-div",
    title: "Debug: Fix Decimal Division in Full Teams",
    topic: "Operators",
    questionType: "debug",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription:
      "Replace `/` with `//` so full team count prints as a whole integer without decimals.",
    problemStatement:
      "Given `students` and `team_size`, print how many FULL teams can be formed and how many students remain (`<teams> <leftover>`). Using `/` prints a decimal like `2.5` instead of `2`. Fix the operator!",
    inputDescription: "Line 1: total students (int). Line 2: team size (int > 0).",
    outputDescription: "Single line: `<full_teams> <remaining_students>`",
    constraints: ["Use floor division `//` and modulo `%`."],
    starterCode: `students = int(input())
team_size = int(input())
full_teams = students / team_size
leftover = students % team_size
print(full_teams, leftover)
`,
    testCases: [
      { id: "dm4-2-1", input: "10\n4", expectedOutput: "2 2", isHidden: false, label: "Sample Test 1" },
      { id: "dm4-2-2", input: "15\n5", expectedOutput: "3 0", isHidden: false, label: "Sample Test 2" },
      { id: "dm4-2-3", input: "7\n3", expectedOutput: "2 1", isHidden: true, label: "Hidden Test 3" },
      { id: "dm4-2-4", input: "4\n6", expectedOutput: "0 4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`/` always returns a decimal (`float`), even when numbers divide evenly!",
      "Floor division `//` returns the whole integer quotient.",
      "Change `students / team_size` on line 3 to `students // team_size`.",
      "1) `full_teams = students // team_size`, 2) `leftover = students % team_size`, 3) `print(full_teams, leftover)`.",
    ],
    solutionCode: `students = int(input())
team_size = int(input())
full_teams = students // team_size
leftover = students % team_size
print(full_teams, leftover)`,
    solutionExplanation:
      "`/` performs float division (`10 / 4 == 2.5`), while `//` performs floor division (`10 // 4 == 2`).",
  },
  {
    slug: "debug-m4-precedence-average",
    title: "Debug: Fix Operator Precedence in Average",
    topic: "Operators",
    questionType: "debug",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription:
      "Add missing parentheses so addition runs before division in the average formula.",
    problemStatement:
      "This script tries to calculate the average of two integers `a` and `b`, but writes `a + b / 2`. Because `/` runs before `+`, only `b` gets divided by 2! Fix the precedence bug.",
    inputDescription: "Line 1: integer `a`. Line 2: integer `b`.",
    outputDescription: "Single line: average (`float`) of `a` and `b`.",
    constraints: ["Keep exact float result."],
    starterCode: `a = int(input())
b = int(input())
avg = a + b / 2
print(avg)
`,
    testCases: [
      { id: "dm4-3-1", input: "10\n20", expectedOutput: "15.0", isHidden: false, label: "Sample Test 1" },
      { id: "dm4-3-2", input: "6\n4", expectedOutput: "5.0", isHidden: false, label: "Sample Test 2" },
      { id: "dm4-3-3", input: "7\n8", expectedOutput: "7.5", isHidden: true, label: "Hidden Test 3" },
      { id: "dm4-3-4", input: "0\n10", expectedOutput: "5.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember PEMDAS/BODMAS: division `/` has higher precedence than addition `+`.",
      "Parentheses `(...)` force Python to add `a + b` before dividing by `2`.",
      "Change line 3 to `avg = (a + b) / 2`.",
      "1) `a = int(input())`, 2) `b = int(input())`, 3) `avg = (a + b) / 2`, 4) `print(avg)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
avg = (a + b) / 2
print(avg)`,
    solutionExplanation:
      "Without parentheses, `a + b / 2` evaluates `b / 2` first. Wrapping `(a + b)` ensures the sum is divided by `2`.",
  },
  {
    slug: "debug-m4-compound-assignment",
    title: "Debug: Fix Broken =+ Reset Bug",
    topic: "Operators",
    questionType: "debug",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription:
      "Fix the subtle typo `=+` (which overwrites the variable) into `+=` (add and update).",
    problemStatement:
      "A player starts with `score`, earns `bonus`, and then loses `penalty`. Line 4 accidentally uses `=+` instead of `+=`, wiping out `score` completely! Fix the assignment operators.",
    inputDescription: "Line 1: initial score (int). Line 2: bonus (int). Line 3: penalty (int).",
    outputDescription: "Final score (integer).",
    constraints: ["Use `+=` and `-=` cleanly."],
    starterCode: `score = int(input())
bonus = int(input())
penalty = int(input())

score =+ bonus
score -= penalty
print(score)
`,
    testCases: [
      { id: "dm4-4-1", input: "50\n20\n10", expectedOutput: "60", isHidden: false, label: "Sample Test 1" },
      { id: "dm4-4-2", input: "100\n5\n25", expectedOutput: "80", isHidden: false, label: "Sample Test 2" },
      { id: "dm4-4-3", input: "0\n15\n5", expectedOutput: "10", isHidden: true, label: "Hidden Test 3" },
      { id: "dm4-4-4", input: "30\n10\n40", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`score =+ bonus` actually means `score = (+bonus)`, which replaces `score`!",
      "Compound addition puts `+` BEFORE `=`, written as `+=`.",
      "Change `score =+ bonus` on line 5 to `score += bonus`.",
      "Line 5: `score += bonus`, Line 6: `score -= penalty`, Line 7: `print(score)`.",
    ],
    solutionCode: `score = int(input())
bonus = int(input())
penalty = int(input())

score += bonus
score -= penalty
print(score)`,
    solutionExplanation:
      "`=+` is parsed by Python as `=` followed by unary `+`, overwriting `score`. `+=` adds `bonus` to the existing `score`.",
  },
  {
    slug: "debug-m4-and-vs-or-range",
    title: "Debug: Fix Always-True 'or' Range Check",
    topic: "Operators",
    questionType: "debug",
    moduleId: 4,
    difficulty: "Hard",
    shortDescription:
      "Fix logical `or` vs `and` so scores outside 0..100 are properly rejected.",
    problemStatement:
      "A valid exam mark must be between `0` and `100` inclusive. The buggy condition `mark >= 0 or mark <= 100` returns `Valid` even for `-10` or `150`! Fix the logical operator.",
    inputDescription: "Line 1: exam mark (integer).",
    outputDescription: "`Valid` if `0 <= mark <= 100`, else `Invalid`.",
    constraints: ["Use `and` (or chained comparison)."],
    starterCode: `mark = int(input())
if mark >= 0 or mark <= 100:
    print("Valid")
else:
    print("Invalid")
`,
    testCases: [
      { id: "dm4-5-1", input: "85", expectedOutput: "Valid", isHidden: false, label: "Sample Test 1" },
      { id: "dm4-5-2", input: "-5", expectedOutput: "Invalid", isHidden: false, label: "Sample Test 2" },
      { id: "dm4-5-3", input: "105", expectedOutput: "Invalid", isHidden: true, label: "Hidden Test 3" },
      { id: "dm4-5-4", input: "0", expectedOutput: "Valid", isHidden: true, label: "Hidden Test 4" },
      { id: "dm4-5-5", input: "100", expectedOutput: "Valid", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Think about `mark = -5`: is `-5 <= 100` true? Yes! So `or` makes the whole condition true!",
      "To be inside `[0, 100]`, BOTH conditions must hold at the same time.",
      "Replace `or` on line 2 with `and`.",
      '1) `mark = int(input())`, 2) `if mark >= 0 and mark <= 100: print("Valid") else: print("Invalid")`.',
    ],
    solutionCode: `mark = int(input())
if mark >= 0 and mark <= 100:
    print("Valid")
else:
    print("Invalid")`,
    solutionExplanation:
      "Every real number is either `>= 0` or `<= 100`, so `or` is always `True`. Using `and` ensures both bounds are satisfied together.",
  },

  // ===========================================================================
  // MODULE 5: Conditionals & Decision Making (5 Debug Questions)
  // ===========================================================================
  {
    slug: "debug-m5-missing-colon",
    title: "Debug: Fix Missing Colon & Block Indentation",
    topic: "Conditions",
    questionType: "debug",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription:
      "Fix the syntax and indentation errors inside an if / else decision block.",
    problemStatement:
      "Read an integer temperature. Print `Freezing` if `temp <= 0`, otherwise print `Above Freezing`. Fix the missing colon and indentation bug.",
    inputDescription: "Line 1: temperature (integer).",
    outputDescription: "`Freezing` or `Above Freezing`.",
    constraints: ["Use 4-space indentation cleanly."],
    starterCode: `temp = int(input())
if temp <= 0
print("Freezing")
else:
    print("Above Freezing")
`,
    testCases: [
      { id: "dm5-1-1", input: "-2", expectedOutput: "Freezing", isHidden: false, label: "Sample Test 1" },
      { id: "dm5-1-2", input: "15", expectedOutput: "Above Freezing", isHidden: false, label: "Sample Test 2" },
      { id: "dm5-1-3", input: "0", expectedOutput: "Freezing", isHidden: true, label: "Hidden Test 3" },
      { id: "dm5-1-4", input: "1", expectedOutput: "Above Freezing", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check the end of `if temp <= 0` and how line 3 is aligned.",
      "Every `if`, `elif`, and `else` header must end with `:`, and its body must be indented 4 spaces.",
      "Add `:` at the end of line 2 and indent `print(\"Freezing\")` with 4 spaces.",
      '1) `if temp <= 0:`, 2) `    print("Freezing")`, 3) `else:`, 4) `    print("Above Freezing")`.',
    ],
    solutionCode: `temp = int(input())
if temp <= 0:
    print("Freezing")
else:
    print("Above Freezing")`,
    solutionExplanation:
      "Python starts conditional blocks with `:` and groups statements inside each branch using consistent indentation.",
  },
  {
    slug: "debug-m5-elif-order-bug",
    title: "Debug: Fix Wrong elif Threshold Order",
    topic: "Conditions",
    questionType: "debug",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription:
      "Reorder if/elif checks so top scores reach Distinction instead of stopping at Pass.",
    problemStatement:
      "Print `Distinction` for marks `>= 75`, `Pass` for marks `>= 40`, and `Fail` below `40`. Right now, scoring `90` wrongly prints `Pass` because `>= 40` runs before `>= 75`! Fix the condition order.",
    inputDescription: "Line 1: integer marks.",
    outputDescription: "`Distinction`, `Pass`, or `Fail`.",
    constraints: ["Order conditions from highest threshold to lowest."],
    starterCode: `marks = int(input())
if marks >= 40:
    print("Pass")
elif marks >= 75:
    print("Distinction")
else:
    print("Fail")
`,
    testCases: [
      { id: "dm5-2-1", input: "90", expectedOutput: "Distinction", isHidden: false, label: "Sample Test 1" },
      { id: "dm5-2-2", input: "55", expectedOutput: "Pass", isHidden: false, label: "Sample Test 2" },
      { id: "dm5-2-3", input: "75", expectedOutput: "Distinction", isHidden: true, label: "Hidden Test 3" },
      { id: "dm5-2-4", input: "39", expectedOutput: "Fail", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "An `if / elif / else` chain stops at the VERY FIRST condition that is `True`.",
      "Since `90 >= 40` is already true, Python never even checks `elif marks >= 75`.",
      "Check `marks >= 75` first (`if`), then `marks >= 40` (`elif`), then `else`.",
      'Line 2: `if marks >= 75: print("Distinction")`, Line 4: `elif marks >= 40: print("Pass")`.',
    ],
    solutionCode: `marks = int(input())
if marks >= 75:
    print("Distinction")
elif marks >= 40:
    print("Pass")
else:
    print("Fail")`,
    solutionExplanation:
      "`elif` chains short-circuit on the first matching branch, so stricter/higher conditions must always come before broader ones.",
  },
  {
    slug: "debug-m5-multiple-if-vs-elif",
    title: "Debug: Fix Separate if Printing Two Branches",
    topic: "Conditions",
    questionType: "debug",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription:
      "Connect independent if blocks into one elif chain so Positive doesn't also trigger Negative.",
    problemStatement:
      "Read an integer `n`. Print `Positive` if `n > 0`, `Zero` if `n == 0`, or `Negative` if `n < 0`. Because line 4 uses `if` instead of `elif`, `else` only pairs with `n == 0`—so `5` prints BOTH `Positive` AND `Negative`! Fix it.",
    inputDescription: "Line 1: integer `n`.",
    outputDescription: "Exactly one of `Positive`, `Zero`, or `Negative`.",
    constraints: ["Use `if / elif / else`."],
    starterCode: `n = int(input())
if n > 0:
    print("Positive")
if n == 0:
    print("Zero")
else:
    print("Negative")
`,
    testCases: [
      { id: "dm5-3-1", input: "5", expectedOutput: "Positive", isHidden: false, label: "Sample Test 1" },
      { id: "dm5-3-2", input: "0", expectedOutput: "Zero", isHidden: false, label: "Sample Test 2" },
      { id: "dm5-3-3", input: "-8", expectedOutput: "Negative", isHidden: true, label: "Hidden Test 3" },
      { id: "dm5-3-4", input: "1", expectedOutput: "Positive", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`else` always belongs ONLY to the `if` immediately above it.",
      "Change the second `if` so all three outcomes are part of one mutually exclusive chain.",
      "Change line 4 from `if n == 0:` to `elif n == 0:`.",
      '1) `if n > 0:`, 2) `elif n == 0:`, 3) `else:`.',
    ],
    solutionCode: `n = int(input())
if n > 0:
    print("Positive")
elif n == 0:
    print("Zero")
else:
    print("Negative")`,
    solutionExplanation:
      "Using a second `if` splits the logic into two separate checks, causing `else` to execute even when `n > 0` matched earlier. `elif` binds all three branches together.",
  },
  {
    slug: "debug-m5-nested-else-indent",
    title: "Debug: Fix Misaligned Nested else Block",
    topic: "Conditions",
    questionType: "debug",
    moduleId: 5,
    difficulty: "Hard",
    shortDescription:
      "Fix the wrong indentation that attaches `else` to the inner `if` instead of the outer `if`.",
    problemStatement:
      "Rules: If `has_ticket` is `'yes'`, check `age >= 12` to print `Adult Ticket` or `Child Ticket`. If `has_ticket` is NOT `'yes'`, print `Buy Ticket`. Right now, `has_ticket = 'no'` prints nothing, and `age < 12` prints `Buy Ticket`! Fix indentation.",
    inputDescription: "Line 1: `'yes'` or `'no'`. Line 2: age (integer).",
    outputDescription: "`Adult Ticket`, `Child Ticket`, or `Buy Ticket`.",
    constraints: ["Fix indentation and missing Child Ticket branch cleanly."],
    starterCode: `has_ticket = input().strip()
age = int(input())

if has_ticket == "yes":
    if age >= 12:
        print("Adult Ticket")
    else:
        print("Buy Ticket")
`,
    testCases: [
      { id: "dm5-4-1", input: "yes\n18", expectedOutput: "Adult Ticket", isHidden: false, label: "Sample Test 1" },
      { id: "dm5-4-2", input: "yes\n8", expectedOutput: "Child Ticket", isHidden: false, label: "Sample Test 2" },
      { id: "dm5-4-3", input: "no\n20", expectedOutput: "Buy Ticket", isHidden: true, label: "Hidden Test 3" },
      { id: "dm5-4-4", input: "no\n5", expectedOutput: "Buy Ticket", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Look at how `else:` on line 7 is indented—it currently lines up with `if age >= 12:` instead of `if has_ticket == \"yes\":`.",
      "The inner `if age >= 12:` needs its own `else: print(\"Child Ticket\")`, while the outer `if has_ticket == \"yes\":` needs `else: print(\"Buy Ticket\")` at column 0.",
      'Add `else: print("Child Ticket")` inside the ticket check and unindent `else: print("Buy Ticket")` to align with the outer `if`.',
      'Outer `if has_ticket == "yes":` wraps inner `if/else` for Adult/Child, and outer `else:` prints `"Buy Ticket"`.',
    ],
    solutionCode: `has_ticket = input().strip()
age = int(input())

if has_ticket == "yes":
    if age >= 12:
        print("Adult Ticket")
    else:
        print("Child Ticket")
else:
    print("Buy Ticket")`,
    solutionExplanation:
      "Indentation decides which `if` owns an `else` in Python. Aligning the outer `else` at column 0 handles `'no'` tickets properly.",
  },
  {
    slug: "debug-m5-even-modulo-logic",
    title: "Debug: Fix Inverted Even / Odd Check",
    topic: "Conditions",
    questionType: "debug",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription:
      "Fix the backwards modulo condition that labels odd numbers as Even.",
    problemStatement:
      "This program reads an integer `num` and prints `Even` or `Odd`, but the condition `num % 2 == 1` is mapped to `Even`! Fix the logic bug.",
    inputDescription: "Line 1: integer `num`.",
    outputDescription: "`Even` or `Odd`.",
    constraints: ["Use modulo `%` accurately."],
    starterCode: `num = int(input())
if num % 2 == 1:
    print("Even")
else:
    print("Odd")
`,
    testCases: [
      { id: "dm5-5-1", input: "8", expectedOutput: "Even", isHidden: false, label: "Sample Test 1" },
      { id: "dm5-5-2", input: "7", expectedOutput: "Odd", isHidden: false, label: "Sample Test 2" },
      { id: "dm5-5-3", input: "0", expectedOutput: "Even", isHidden: true, label: "Hidden Test 3" },
      { id: "dm5-5-4", input: "-3", expectedOutput: "Odd", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "What remainder does an even number like `8` leave when divided by `2`?",
      "Even numbers divide cleanly by `2` with remainder `0`, not `1`.",
      "Change `num % 2 == 1` to `num % 2 == 0`.",
      '1) `num = int(input())`, 2) `if num % 2 == 0: print("Even") else: print("Odd")`.',
    ],
    solutionCode: `num = int(input())
if num % 2 == 0:
    print("Even")
else:
    print("Odd")`,
    solutionExplanation:
      "`num % 2 == 0` is `True` for all even numbers and `False` for odd numbers.",
  },

  // ===========================================================================
  // MODULE 6: Loops & Iteration (5 Debug Questions)
  // ===========================================================================
  {
    slug: "debug-m6-range-off-by-one",
    title: "Debug: Fix Off-by-One range() Stop Value",
    topic: "Loops",
    questionType: "debug",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription:
      "Fix `range(1, n)` stopping one number too early before reaching `n`.",
    problemStatement:
      "Print numbers from `1` up to `n` inclusive (one per line). Right now `range(1, n)` stops at `n - 1`! Fix the `range()` end argument.",
    inputDescription: "Line 1: positive integer `n`.",
    outputDescription: "Numbers `1` through `n`, one per line.",
    constraints: ["Use a `for` loop with `range()`."],
    starterCode: `n = int(input())
for i in range(1, n):
    print(i)
`,
    testCases: [
      { id: "dm6-1-1", input: "4", expectedOutput: "1\n2\n3\n4", isHidden: false, label: "Sample Test 1" },
      { id: "dm6-1-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "dm6-1-3", input: "6", expectedOutput: "1\n2\n3\n4\n5\n6", isHidden: true, label: "Hidden Test 3" },
      { id: "dm6-1-4", input: "3", expectedOutput: "1\n2\n3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember that `range(start, stop)` stops BEFORE `stop`.",
      "To include `n`, the stop boundary needs to be one higher than `n`.",
      "Change `range(1, n)` to `range(1, n + 1)`.",
      "1) `n = int(input())`, 2) `for i in range(1, n + 1): print(i)`.",
    ],
    solutionCode: `n = int(input())
for i in range(1, n + 1):
    print(i)`,
    solutionExplanation:
      "`range(a, b)` generates numbers up to `b - 1`. Passing `n + 1` ensures `n` is included.",
  },
  {
    slug: "debug-m6-accumulator-inside-loop",
    title: "Debug: Fix Total Resetting Inside Loop",
    topic: "Loops",
    questionType: "debug",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription:
      "Move `total = 0` outside the loop so the sum accumulates across all iterations.",
    problemStatement:
      "This script reads `count`, then reads `count` integers and should print their total sum. Because `total = 0` is placed inside the `for` loop, only the last number survives! Fix the initialization placement.",
    inputDescription: "Line 1: `count` (int). Next `count` lines: integers to sum.",
    outputDescription: "Single line: sum of all `count` integers.",
    constraints: ["Initialize `total = 0` before the loop starts."],
    starterCode: `count = int(input())
for _ in range(count):
    total = 0
    num = int(input())
    total += num
print(total)
`,
    testCases: [
      { id: "dm6-2-1", input: "3\n4\n5\n6", expectedOutput: "15", isHidden: false, label: "Sample Test 1" },
      { id: "dm6-2-2", input: "4\n10\n20\n30\n40", expectedOutput: "100", isHidden: false, label: "Sample Test 2" },
      { id: "dm6-2-3", input: "1\n7", expectedOutput: "7", isHidden: true, label: "Hidden Test 3" },
      { id: "dm6-2-4", input: "3\n-2\n5\n2", expectedOutput: "5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Every time the loop repeats, line 3 wipes `total` back to `0`!",
      "An accumulator variable must be created ONCE before the loop begins.",
      "Move `total = 0` above `for _ in range(count):` (at column 0).",
      "1) `count = int(input())`, 2) `total = 0`, 3) loop reading `num` and doing `total += num`, 4) `print(total)`.",
    ],
    solutionCode: `count = int(input())
total = 0
for _ in range(count):
    num = int(input())
    total += num
print(total)`,
    solutionExplanation:
      "Initializing `total = 0` before the `for` loop keeps the running sum intact across every iteration.",
  },
  {
    slug: "debug-m6-while-countdown-bound",
    title: "Debug: Fix while Countdown Extra Zero",
    topic: "Loops",
    questionType: "debug",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription:
      "Fix the `while` condition so countdown prints from `n` down to `1` and stops cleanly before `0`.",
    problemStatement:
      "Given positive integer `n`, print a countdown from `n` down to `1`, followed by `Go!`. The buggy condition `while n >= 0:` includes `0` in the countdown! Fix the loop condition.",
    inputDescription: "Line 1: positive integer `n`.",
    outputDescription: "Numbers `n` down to `1`, then `Go!`, each on its own line.",
    constraints: ["Keep using a `while` loop."],
    starterCode: `n = int(input())
while n >= 0:
    print(n)
    n -= 1
print("Go!")
`,
    testCases: [
      { id: "dm6-3-1", input: "3", expectedOutput: "3\n2\n1\nGo!", isHidden: false, label: "Sample Test 1" },
      { id: "dm6-3-2", input: "1", expectedOutput: "1\nGo!", isHidden: false, label: "Sample Test 2" },
      { id: "dm6-3-3", input: "5", expectedOutput: "5\n4\n3\n2\n1\nGo!", isHidden: true, label: "Hidden Test 3" },
      { id: "dm6-3-4", input: "2", expectedOutput: "2\n1\nGo!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Look at `n >= 0`: when `n` reaches `0`, is `0 >= 0` still `True`?",
      "We want the loop to stop as soon as `n` drops to `0`.",
      "Change `while n >= 0:` to `while n > 0:`.",
      '1) `n = int(input())`, 2) `while n > 0: print(n); n -= 1`, 3) `print("Go!")`.',
    ],
    solutionCode: `n = int(input())
while n > 0:
    print(n)
    n -= 1
print("Go!")`,
    solutionExplanation:
      "Changing `n >= 0` to `n > 0` ensures the loop runs only for positive numbers `n..1` and exits before printing `0`.",
  },
  {
    slug: "debug-m6-break-vs-continue",
    title: "Debug: Fix break Stopping Loop Instead of continue",
    topic: "Loops",
    questionType: "debug",
    moduleId: 6,
    difficulty: "Hard",
    shortDescription:
      "Replace `break` with `continue` so negative numbers are skipped without ending the loop.",
    problemStatement:
      "Read `n`, then read `n` integers and sum ONLY the positive numbers (`> 0`). The buggy code uses `break` when seeing a number `<= 0`, which exits the loop and ignores all later numbers! Fix it.",
    inputDescription: "Line 1: `n` (int). Next `n` lines: integers.",
    outputDescription: "Single line: sum of positive integers only.",
    constraints: ["Keep looping through all `n` inputs; skip non-positive numbers."],
    starterCode: `n = int(input())
total = 0
for _ in range(n):
    val = int(input())
    if val <= 0:
        break
    total += val
print(total)
`,
    testCases: [
      { id: "dm6-4-1", input: "4\n5\n-2\n3\n1", expectedOutput: "9", isHidden: false, label: "Sample Test 1" },
      { id: "dm6-4-2", input: "3\n-1\n10\n-5", expectedOutput: "10", isHidden: false, label: "Sample Test 2" },
      { id: "dm6-4-3", input: "3\n-3\n-2\n0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "dm6-4-4", input: "5\n2\n0\n4\n-1\n6", expectedOutput: "12", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`break` kills the entire loop immediately when `val <= 0`.",
      "We only want to skip the current iteration and move to the next input.",
      "Replace `break` on line 6 with `continue`.",
      "Change `break` to `continue` so remaining numbers after a negative value are still read and summed if `> 0`.",
    ],
    solutionCode: `n = int(input())
total = 0
for _ in range(n):
    val = int(input())
    if val <= 0:
        continue
    total += val
print(total)`,
    solutionExplanation:
      "`break` exits the loop permanently, whereas `continue` skips only the current iteration and checks the remaining inputs.",
  },
  {
    slug: "debug-m6-factorial-init-zero",
    title: "Debug: Fix Factorial Always Returning Zero",
    topic: "Loops",
    questionType: "debug",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription:
      "Fix multiplication accumulator initialized to 0 instead of 1.",
    problemStatement:
      "Compute `n!` (factorial of `n`, e.g., `4! = 1 * 2 * 3 * 4 = 24`, `0! = 1`). Because `result` starts at `0`, multiplying anything by `0` gives `0` every time! Fix the starting value.",
    inputDescription: "Line 1: non-negative integer `n` (`n >= 0`).",
    outputDescription: "Single line: factorial `n!`.",
    constraints: ["Initialize product accumulator to 1."],
    starterCode: `n = int(input())
result = 0
for i in range(1, n + 1):
    result *= i
print(result)
`,
    testCases: [
      { id: "dm6-5-1", input: "4", expectedOutput: "24", isHidden: false, label: "Sample Test 1" },
      { id: "dm6-5-2", input: "0", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "dm6-5-3", input: "5", expectedOutput: "120", isHidden: true, label: "Hidden Test 3" },
      { id: "dm6-5-4", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "What happens when you multiply `0 * 1 * 2 * 3`?",
      "A sum starts at `0`, but a product (multiplication) must start at `1`.",
      "Change `result = 0` on line 2 to `result = 1`.",
      "1) `n = int(input())`, 2) `result = 1`, 3) `for i in range(1, n + 1): result *= i`, 4) `print(result)`.",
    ],
    solutionCode: `n = int(input())
result = 1
for i in range(1, n + 1):
    result *= i
print(result)`,
    solutionExplanation:
      "In multiplication, `1` is the identity element (`1 * x == x`). Starting at `0` causes every step to collapse to `0`.",
  },
];
