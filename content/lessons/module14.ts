import type { LessonContent } from "./types";

export const MODULE_14_LESSONS: LessonContent[] = [
  {
    slug: "reading-tracebacks",
    moduleId: 14,
    moduleTitle: "Error Handling & Debugging",
    lessonNumber: "14.1",
    title: "Reading Python Tracebacks",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Read a Python traceback from bottom to top without panicking",
      "Identify the exception type, error message, and failing line number",
      "Distinguish SyntaxError from runtime exceptions like ZeroDivisionError and ValueError",
    ],
    explanation: {
      whatItMeans:
        "A traceback is Python's diagnostic report showing exactly where and why a program stopped during execution. It lists the chain of active function calls and ends with the exception type and explanation.",
      whyItIsNeeded:
        "Every programmer hits bugs. Knowing how to read the bottom two lines of a traceback saves minutes or hours of guessing.",
      howItWorks:
        "Read tracebacks bottom-up: first read the exception name (e.g. ZeroDivisionError: division by zero) to know WHAT broke; then look at the file, line number, and offending expression right above it to know WHERE it broke.",
      realLifeExampleTitle: "Flight Black Box Recorder",
      realLifeExample:
        "Instead of merely saying 'the flight failed', the traceback hands you the exact altitude, instrument reading, and checklist step active when the fault occurred.",
      keyRule:
        "Always read the last line of a traceback first to get the error type and reason, then trace the line numbers upward.",
    },
    visualizer: {
      type: "none",
      title: "Traceback Stack & Error Point",
      hinglishHint:
        "Traceback hamesha neeche se upar padho: sabse neeche error ka naam aur reason hota hai, uske upar exact line number.",
    },
    codeExample: {
      filename: "traceback_demo.py",
      code: `def average(total, count):
    return total / count

print("Calculating...")
print(average(100, 0))`,
      caption: "Passing count=0 triggers a ZeroDivisionError inside average() on line 2.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def average(total, count):",
        "    return total / count",
        "",
        'print("Calculating...")',
        "print(average(100, 0))",
      ],
      steps: [
        {
          line: 1,
          code: "def average(total, count):",
          variables: {
            average: { type: "function", value: "<function average(total, count)>" },
          },
          output: "",
          explanation: "Defines average(total, count) without executing its division yet.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Calculating...")',
          variables: {
            average: { type: "function", value: "<function average(total, count)>" },
          },
          output: "Calculating...",
          explanation: 'Prints "Calculating..." before calling average.',
          status: "running",
        },
        {
          line: 5,
          code: "print(average(100, 0))",
          variables: {
            total: { type: "int", value: 100 },
            count: { type: "int", value: 0 },
          },
          output: "Calculating...",
          explanation: "Calls average(100, 0), pushing a frame onto the call stack.",
          status: "running",
        },
        {
          line: 2,
          code: "    return total / count",
          variables: {
            total: { type: "int", value: 100 },
            count: { type: "int", value: 0 },
          },
          output: "Calculating...",
          explanation: "ZeroDivisionError: division by zero — traceback points to line 5 (caller) -> line 2 (100 / 0).",
          status: "error",
        },
      ],
    },
    tryItYourself: {
      prompt: "Fix count from 0 to 4 (or guard against 0) so average runs without raising ZeroDivisionError.",
      starterCode: `def average(total, count):
    if count == 0:
        return 0
    return total / count

print(average(100, 4))`,
    },
    quiz: [
      {
        id: "m14-l1-q1",
        question: "Which part of a Python traceback tells you the exact Exception type (like KeyError or ValueError)?",
        options: [
          "The very first line",
          "The bottom line of the traceback",
          "Only line 1 of your file",
          "The import section",
        ],
        correctIndex: 1,
        explanation: "The bottom line gives the exception class name followed by the descriptive message.",
      },
      {
        id: "m14-l1-q2",
        question: "Which exception is raised by int('abc')?",
        options: ["ZeroDivisionError", "TypeError", "ValueError", "IndexError"],
        correctIndex: 2,
        explanation: "Passing a string of the right type ('str') with an invalid numeric format raises ValueError.",
      },
    ],
    practiceExercises: [
      {
        id: "m14-l1-p1",
        title: "Guard Against Zero Division",
        difficulty: "Easy",
        prompt: "Update safe_div(a, b) so dividing by 0 prints 'Cannot divide by zero' instead of crashing.",
        starterCode: `def safe_div(a, b):
    if b == 0:
        return "Cannot divide by zero"
    return a / b

print(safe_div(10, 0))
print(safe_div(10, 2))`,
        hint: "Check if b == 0 before performing a / b.",
        expectedOutputExample: "Cannot divide by zero\n5.0",
        sampleSolution: `def safe_div(a, b):
    if b == 0:
        return "Cannot divide by zero"
    return a / b

print(safe_div(10, 0))
print(safe_div(10, 2))`,
      },
    ],
    summary: [
      "Read tracebacks from bottom (exception message) to top (call chain).",
      "Common runtime errors include ZeroDivisionError, ValueError, TypeError, KeyError, and IndexError.",
      "Tracebacks pinpoint both the caller frame and the exact failing line.",
    ],
  },
  {
    slug: "try-except-basics",
    moduleId: 14,
    moduleTitle: "Error Handling & Debugging",
    lessonNumber: "14.2",
    title: "try and except Basics",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Catch expected runtime exceptions safely using try / except",
      "Target specific exception types like ValueError instead of bare except:",
      "Use else and finally blocks for clean completion and cleanup",
    ],
    explanation: {
      whatItMeans:
        "try / except lets your program attempt risky code (like parsing user input or dividing dynamically) and recover gracefully if a specific exception occurs instead of crashing.",
      whyItIsNeeded:
        "Real programs deal with messy user input, missing dictionary keys, and zero counts. Catching specific errors keeps the application responsive and gives clear feedback.",
      howItWorks:
        "Python executes the try block line by line. If an exception happens, Python jumps straight to the matching except ErrorType: block. If no error occurred, any optional else block runs; finally always runs whether an error happened or not.",
      realLifeExampleTitle: "Safety Net Under a Trapeze",
      realLifeExample:
        "You attempt the jump inside try:. If something slips (except ValueError:), the safety net catches you cleanly instead of shutting down the whole show.",
      keyRule:
        "Always catch specific exception types (e.g. except ValueError:) — never use a bare except: that hides real bugs.",
    },
    visualizer: {
      type: "none",
      title: "try / except Control Flow",
      hinglishHint:
        "try block me error aate hi execution matching except block pe jump karta hai, aur program crash nahi hota.",
    },
    codeExample: {
      filename: "try_except.py",
      code: `raw_values = ["42", "oops"]

for item in raw_values:
    try:
        num = int(item)
        print("Parsed:", num)
    except ValueError:
        print("Invalid number:", item)`,
      caption: '"42" succeeds in try, while "oops" jumps cleanly to except ValueError.',
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'raw_values = ["42", "oops"]',
        "",
        "for item in raw_values:",
        "    try:",
        "        num = int(item)",
        '        print("Parsed:", num)',
        "    except ValueError:",
        '        print("Invalid number:", item)',
      ],
      steps: [
        {
          line: 1,
          code: 'raw_values = ["42", "oops"]',
          variables: {
            raw_values: { type: "list", value: '["42", "oops"]' },
          },
          output: "",
          explanation: "Initializes list of raw input strings.",
          status: "running",
        },
        {
          line: 3,
          code: "for item in raw_values:",
          variables: {
            item: { type: "str", value: "42" },
          },
          output: "",
          explanation: 'First iteration sets item = "42".',
          status: "running",
        },
        {
          line: 5,
          code: "        num = int(item)",
          variables: {
            item: { type: "str", value: "42" },
            num: { type: "int", value: 42 },
          },
          output: "",
          explanation: 'int("42") succeeds and stores 42 in num.',
          status: "running",
        },
        {
          line: 6,
          code: '        print("Parsed:", num)',
          variables: {
            item: { type: "str", value: "42" },
            num: { type: "int", value: 42 },
          },
          output: "Parsed: 42",
          explanation: 'Prints "Parsed: 42" and skips the except block.',
          status: "running",
        },
        {
          line: 3,
          code: "for item in raw_values:",
          variables: {
            item: { type: "str", value: "oops" },
          },
          output: "Parsed: 42",
          explanation: 'Second iteration sets item = "oops".',
          status: "running",
        },
        {
          line: 7,
          code: "    except ValueError:",
          variables: {
            item: { type: "str", value: "oops" },
          },
          output: "Parsed: 42",
          explanation: 'int("oops") raises ValueError on line 5; control jumps immediately to except ValueError.',
          status: "running",
        },
        {
          line: 8,
          code: '        print("Invalid number:", item)',
          variables: {
            item: { type: "str", value: "oops" },
          },
          output: "Parsed: 42\nInvalid number: oops",
          explanation: "Handles the error gracefully and finishes the loop.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Add a finally: print('Done') or try parsing a third string.",
      starterCode: `def parse_int(text):
    try:
        return int(text)
    except ValueError:
        return -1

print(parse_int("99"))
print(parse_int("abc"))`,
    },
    quiz: [
      {
        id: "m14-l2-q1",
        question: "When does an else: block attached to try / except execute?",
        options: [
          "Only when an exception occurred",
          "Only when the try block finished with NO exceptions",
          "Always, even on SyntaxError",
          "Never in Python 3",
        ],
        correctIndex: 1,
        explanation: "try ... except ... else runs the else block only if try succeeded without raising.",
      },
      {
        id: "m14-l2-q2",
        question: "Why should you avoid bare except: without an exception type?",
        options: [
          "It runs slower than loops",
          "It catches unexpected bugs and even KeyboardInterrupt/SystemExit silently",
          "It cannot contain print()",
          "It only catches TypeError",
        ],
        correctIndex: 1,
        explanation: "Catching specific exceptions prevents masking unrelated bugs or interrupt signals.",
      },
    ],
    practiceExercises: [
      {
        id: "m14-l2-p1",
        title: "Safe Integer Parser",
        difficulty: "Easy",
        prompt: "Write to_int(s, fallback=0) using try/except ValueError and print to_int('25') and to_int('bad', -1).",
        starterCode: `def to_int(s, fallback=0):
    try:
        return int(s)
    except ValueError:
        return fallback

print(to_int("25"))
print(to_int("bad", -1))`,
        hint: "Return int(s) in try and fallback in except ValueError.",
        expectedOutputExample: "25\n-1",
        sampleSolution: `def to_int(s, fallback=0):
    try:
        return int(s)
    except ValueError:
        return fallback

print(to_int("25"))
print(to_int("bad", -1))`,
      },
    ],
    summary: [
      "Wrap error-prone operations in try and handle specific failures in except.",
      "Prefer catching explicit exceptions like ValueError or ZeroDivisionError.",
      "Use else for success-only follow-up and finally for guaranteed cleanup.",
    ],
  },
  {
    slug: "debugging-habits",
    moduleId: 14,
    moduleTitle: "Error Handling & Debugging",
    lessonNumber: "14.3",
    title: "Systematic Debugging Habits",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Fix logic bugs where code runs without crashing but gives the wrong answer",
      "Reproduce bugs with minimal test cases and inspect intermediate state",
      "Use strategic debug prints and assertions to verify assumptions",
    ],
    explanation: {
      whatItMeans:
        "A logic bug means Python ran your code with zero errors, yet produced the wrong result (like an off-by-one loop, integer floor division, or unreset accumulator). Systematic debugging finds the exact line where reality diverges from your expectation.",
      whyItIsNeeded:
        "Randomly editing lines hoping a bug disappears wastes hours and introduces new bugs. A repeatable scientific method isolates bugs fast.",
      howItWorks:
        "Follow four steps: (1) Reproduce with a tiny input whose exact answer you know by hand; (2) Predict what each variable should hold midway; (3) Print or trace intermediate values (or check with assert); (4) Fix the root cause and re-test edge cases.",
      realLifeExampleTitle: "Checking Electricity Breaker by Breaker",
      realLifeExample:
        "Instead of rewiring the whole house when a lamp fails, you test the bulb, the outlet, and the breaker one by one until you find the faulty link.",
      keyRule:
        "Never guess blindly — print or trace the variable state right before and inside the suspect block to pinpoint where expectation breaks.",
    },
    visualizer: {
      type: "none",
      title: "Isolating an Off-by-One Logic Bug",
      hinglishHint:
        "Bug tab jaldi milta hai jab chhote input par har step ke variable ko apni expected value se compare karo.",
    },
    codeExample: {
      filename: "debug_logic.py",
      code: `def count_passing(marks):
    passed = 0
    for m in marks:
        if m >= 40:
            passed += 1
    return passed

print(count_passing([39, 40, 85]))`,
      caption: "Testing the boundary value 40 verifies whether >= vs > handles the exact pass threshold.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def count_passing(marks):",
        "    passed = 0",
        "    for m in marks:",
        "        if m >= 40:",
        "            passed += 1",
        "    return passed",
        "",
        "print(count_passing([39, 40, 85]))",
      ],
      steps: [
        {
          line: 8,
          code: "print(count_passing([39, 40, 85]))",
          variables: {
            marks: { type: "list", value: "[39, 40, 85]" },
          },
          output: "",
          explanation: "Tests edge inputs right around boundary 40: 39 (below), 40 (exact), 85 (above).",
          status: "running",
        },
        {
          line: 2,
          code: "    passed = 0",
          variables: { passed: { type: "int", value: 0 } },
          output: "",
          explanation: "Initializes counter passed = 0.",
          status: "running",
        },
        {
          line: 4,
          code: "        if m >= 40:",
          variables: {
            m: { type: "int", value: 39 },
            passed: { type: "int", value: 0 },
          },
          output: "",
          explanation: "m = 39: 39 >= 40 is False, passed stays 0.",
          status: "running",
        },
        {
          line: 5,
          code: "            passed += 1",
          variables: {
            m: { type: "int", value: 40 },
            passed: { type: "int", value: 1 },
          },
          output: "",
          explanation: "m = 40: boundary check 40 >= 40 is True, passed becomes 1.",
          status: "running",
        },
        {
          line: 5,
          code: "            passed += 1",
          variables: {
            m: { type: "int", value: 85 },
            passed: { type: "int", value: 2 },
          },
          output: "",
          explanation: "m = 85: 85 >= 40 is True, passed becomes 2.",
          status: "running",
        },
        {
          line: 8,
          code: "print(count_passing([39, 40, 85]))",
          variables: {
            passed: { type: "int", value: 2 },
          },
          output: "2",
          explanation: "Returns 2 and prints 2, matching manual check.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Use assert statements to verify your helper function on boundary cases.",
      starterCode: `def is_even(n):
    return n % 2 == 0

assert is_even(0) == True
assert is_even(7) == False
print("All boundary checks passed!")`,
    },
    quiz: [
      {
        id: "m14-l3-q1",
        question: "What is the best first step when a function returns the wrong sum on a 500-item list?",
        options: [
          "Rewrite the entire file from scratch",
          "Reproduce it on a tiny 2- or 3-item list whose answer you can compute by hand",
          "Wrap everything in try/except",
          "Delete print statements",
        ],
        correctIndex: 1,
        explanation: "Minimal reproducible inputs reveal off-by-one and state bugs immediately.",
      },
      {
        id: "m14-l3-q2",
        question: "What does assert x > 0 do in Python if x is -3?",
        options: [
          "Changes x to 0",
          "Prints a warning and continues",
          "Raises AssertionError",
          "Returns False",
        ],
        correctIndex: 2,
        explanation: "Failed assertions immediately raise AssertionError to flag broken invariants.",
      },
    ],
    practiceExercises: [
      {
        id: "m14-l3-p1",
        title: "Fix the Accumulator Bug",
        difficulty: "Medium",
        prompt: "Fix max_in_list(nums) so it works even when all numbers are negative (e.g. [-10, -3, -25]).",
        starterCode: `def max_in_list(nums):
    best = nums[0]
    for n in nums:
        if n > best:
            best = n
    return best

print(max_in_list([-10, -3, -25]))`,
        hint: "Initialize best = nums[0] instead of best = 0.",
        expectedOutputExample: "-3",
        sampleSolution: `def max_in_list(nums):
    best = nums[0]
    for n in nums:
        if n > best:
            best = n
    return best

print(max_in_list([-10, -3, -25]))`,
      },
    ],
    summary: [
      "Test boundary and negative inputs to catch logic bugs early.",
      "Shrink failing inputs down to tiny examples you can trace step by step.",
      "Use debug prints and assert checks to confirm assumptions.",
    ],
  },
];
