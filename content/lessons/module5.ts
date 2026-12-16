import type { LessonContent } from "./types";

export const MODULE_5_LESSONS: LessonContent[] = [
  {
    slug: "if-statements",
    moduleId: 5,
    moduleTitle: "Conditionals (if, elif, else)",
    lessonNumber: "5.1",
    title: "Making Decisions with if",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Write `if` statements (`if condition:` + indented block)",
      "Understand how True runs the indented block and False skips it",
      "Remember the colon `:` and 4-space indentation rule",
    ],
    explanation: {
      whatItMeans:
        "An `if` statement lets your program check a condition and decide whether to run or skip a block of code.",
      whyItIsNeeded:
        "Not every line should run every time: 'If battery < 20%, show a warning', or 'If score > high_score, save a new record'.",
      howItWorks:
        "Python evaluates the condition after `if` (`True` or `False`). If it is `True`, the indented lines (4 spaces) underneath run. If `False`, Python skips those indented lines and continues after the block.",
      realLifeExampleTitle: "The Umbrella Rule",
      realLifeExample:
        "'If it is raining (`if is_raining:`), take an umbrella.' If it is not raining (`False`), you skip grabbing the umbrella and walk straight out.",
      keyRule:
        "Always end the `if` line with a colon `:` and indent the lines inside it by 4 spaces.",
    },
    visualizer: {
      type: "conditional",
      conditionalPreset: "if-only",
      title: "Interactive if Decision Flow",
      hinglishHint:
        "Try marks below 40 (e.g. 25) and 40+ (e.g. 75) to watch when line 3 runs vs skips.",
    },
    codeExample: {
      filename: "if_demo.py",
      code: `battery = 15
if battery < 20:
    print("Low battery! Please charge.")
print("Status check finished.")`,
      caption: "Because battery < 20 is True, the indented warning prints.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "battery = 15",
        "if battery < 20:",
        '    print("Low battery! Please charge.")',
        'print("Status check finished.")',
      ],
      steps: [
        {
          line: 1,
          code: "battery = 15",
          variables: { battery: { type: "int", value: 15 } },
          output: "",
          explanation: "Stored battery = 15.",
          status: "running",
        },
        {
          line: 2,
          code: "if battery < 20:",
          variables: { battery: { type: "int", value: 15 } },
          output: "",
          explanation: "Condition check: is 15 < 20? True! The indented line 3 will run.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Low battery! Please charge.")',
          variables: { battery: { type: "int", value: 15 } },
          output: "Low battery! Please charge.",
          explanation: "Printed the indented warning message.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Status check finished.")',
          variables: { battery: { type: "int", value: 15 } },
          output: "Low battery! Please charge.\nStatus check finished.",
          explanation: "Line 4 is outside the if block, so it always runs.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test both `temp = 38` and `temp = 24` to see when the alert message prints.",
      starterCode: `temp = 38
if temp > 35:
    print("Heat alert! Drink water.")
print("Weather check done.")`,
    },
    quiz: [
      {
        id: "q1-if",
        question: "What happens when an `if` condition is `False`?",
        options: [
          "The program crashes",
          "The indented lines inside if are skipped and execution continues after it",
          "Lines run backwards",
          "It raises a SyntaxError",
        ],
        correctIndex: 1,
        explanation:
          "When the condition is False, Python skips the indented block and moves on to the next unindented line.",
      },
      {
        id: "q2-if",
        question: "Which character belongs at the end of `if x > 5`?",
        options: [";", ":", "{", "."],
        correctIndex: 1,
        explanation: "Python uses a colon `:` to begin an `if` block.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-5-1-1",
        title: "Positive Number Alert",
        difficulty: "Easy",
        prompt: "If `n > 0`, print `'Positive number'`.",
        starterCode: `n = 12\n`,
        hint: 'if n > 0:\n    print("Positive number")',
        expectedOutputExample: "Positive number",
        sampleSolution: `n = 12
if n > 0:
    print("Positive number")`,
      },
      {
        id: "ex-5-1-2",
        title: "Free Shipping Message",
        difficulty: "Medium",
        prompt:
          "If `cart >= 499`, print `'Free delivery unlocked!'`, and always print `'Thanks for shopping'` at the end.",
        starterCode: `cart = 550\n`,
        hint: "Keep the second print line unindented.",
        expectedOutputExample: "Free delivery unlocked!\nThanks for shopping",
        sampleSolution: `cart = 550
if cart >= 499:
    print("Free delivery unlocked!")
print("Thanks for shopping")`,
      },
      {
        id: "ex-5-1-3",
        title: "Divisible by 5 Check",
        difficulty: "Challenge",
        prompt: "If `num = 35` is evenly divisible by 5 (`num % 5 == 0`), print `'Multiple of 5'`.",
        starterCode: `num = 35\n`,
        hint: "if num % 5 == 0:",
        expectedOutputExample: "Multiple of 5",
        sampleSolution: `num = 35
if num % 5 == 0:
    print("Multiple of 5")`,
      },
    ],
    summary: [
      "`if condition:` runs its indented block only when the condition is `True`.",
      "When `False`, the indented block is skipped.",
      "Unindented lines after the block always execute.",
    ],
  },
  {
    slug: "if-else-statements",
    moduleId: 5,
    moduleTitle: "Conditionals (if, elif, else)",
    lessonNumber: "5.2",
    title: "Two Paths with if-else",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Create two mutually exclusive paths with `if-else`",
      "Understand that exactly one of `if` or `else` runs — never both",
      "Write classic two-outcome checks like Even/Odd and Pass/Fail",
    ],
    explanation: {
      whatItMeans:
        "`if-else` handles two possible outcomes: do the `if` block when the condition is `True`, otherwise do the `else` block when it is `False`.",
      whyItIsNeeded:
        "A single `if` cannot specify what to do when the check fails — for example, printing 'Pass' vs 'Try again'.",
      howItWorks:
        "If the condition is `True`, Python runs the `if` block and skips `else`. If `False`, Python skips `if` and runs `else`. Never both!",
      realLifeExampleTitle: "A Fork in the Road (Left or Right)",
      realLifeExample:
        "At a fork in the road, you either turn Left (`if`) or turn Right (`else`). You cannot walk down both paths at the same time!",
      keyRule:
        "`else:` never takes a condition after it — it is simply the fallback when `if` is `False`.",
    },
    visualizer: {
      type: "conditional",
      conditionalPreset: "if-else",
      title: "Interactive if-else Branch Visualizer",
      hinglishHint:
        "Try age below 18 (e.g. 16) and 18+ (e.g. 20) to see which branch executes.",
    },
    codeExample: {
      filename: "if_else_demo.py",
      code: `num = 7
if num % 2 == 0:
    print("Even number")
else:
    print("Odd number")`,
      caption: "7 % 2 == 1 (False), so the else branch runs and prints Odd number.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "num = 7",
        "if num % 2 == 0:",
        '    print("Even number")',
        "else:",
        '    print("Odd number")',
      ],
      steps: [
        {
          line: 1,
          code: "num = 7",
          variables: { num: { type: "int", value: 7 } },
          output: "",
          explanation: "Stored num = 7.",
          status: "running",
        },
        {
          line: 2,
          code: "if num % 2 == 0:",
          variables: { num: { type: "int", value: 7 } },
          output: "",
          explanation: "7 % 2 = 1. Is 1 == 0? False! Skipping the if block.",
          status: "running",
        },
        {
          line: 4,
          code: "else:",
          variables: { num: { type: "int", value: 7 } },
          output: "",
          explanation: "Because if was False, Python enters the else branch.",
          status: "running",
        },
        {
          line: 5,
          code: '    print("Odd number")',
          variables: { num: { type: "int", value: 7 } },
          output: "Odd number",
          explanation: "The else branch printed 'Odd number'.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test this Even/Odd checker with `num = 12` and `num = 15`!",
      starterCode: `num = 12
if num % 2 == 0:
    print(num, "is Even")
else:
    print(num, "is Odd")`,
    },
    quiz: [
      {
        id: "q1-ifelse",
        question: "Can both `if` and `else` blocks run in the same `if-else` statement?",
        options: [
          "Yes, sometimes",
          "No, Python always runs either if OR else",
          "Only with numbers",
          "Only with print()",
        ],
        correctIndex: 1,
        explanation: "One path runs on True and the other runs on False — never both together.",
      },
      {
        id: "q2-ifelse",
        question: "Is `else x < 10:` valid Python?",
        options: [
          "Yes",
          "No, else cannot have a condition (use elif for another condition)",
          "Only in Python 3",
          "Only for integers",
        ],
        correctIndex: 1,
        explanation: "`else:` takes no condition — just write `else:`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-5-2-1",
        title: "Pass or Fail",
        difficulty: "Easy",
        prompt: "With `marks = 38`, print `'Pass'` if `marks >= 40`, otherwise print `'Fail'`.",
        starterCode: `marks = 38\n`,
        hint: "if marks >= 40: ... else: ...",
        expectedOutputExample: "Fail",
        sampleSolution: `marks = 38
if marks >= 40:
    print("Pass")
else:
    print("Fail")`,
      },
      {
        id: "ex-5-2-2",
        title: "Larger of Two Numbers",
        difficulty: "Medium",
        prompt: "Print the larger number between `a = 14` and `b = 29`.",
        starterCode: `a = 14\nb = 29\n`,
        hint: "if a > b: print(a) else: print(b)",
        expectedOutputExample: "29",
        sampleSolution: `a = 14
b = 29
if a > b:
    print(a)
else:
    print(b)`,
      },
      {
        id: "ex-5-2-3",
        title: "Password Match Check",
        difficulty: "Challenge",
        prompt: "Compare `saved = \"py123\"` and `entered = \"py123\"`. Print `'Access Granted'` if they match, else `'Wrong Password'`.",
        starterCode: `saved = "py123"\nentered = "py123"\n`,
        hint: "if entered == saved:",
        expectedOutputExample: "Access Granted",
        sampleSolution: `saved = "py123"
entered = "py123"
if entered == saved:
    print("Access Granted")
else:
    print("Wrong Password")`,
      },
    ],
    summary: [
      "`if-else` handles two opposite paths (True vs False).",
      "`else:` never takes a condition after it.",
      "Exactly one branch executes each time.",
    ],
  },
  {
    slug: "elif-chains",
    moduleId: 5,
    moduleTitle: "Conditionals (if, elif, else)",
    lessonNumber: "5.3",
    title: "Multiple Choices with elif",
    difficulty: "Beginner",
    durationMinutes: 18,
    objectives: [
      "Handle 3 or more options cleanly using `if -> elif -> else`",
      "Understand why Python skips remaining `elif`/`else` blocks after the first `True`",
      "Order conditions carefully from most specific to most general",
    ],
    explanation: {
      whatItMeans:
        "`elif` (short for 'else if') lets you test another condition when the previous one was `False` — as many times as needed.",
      whyItIsNeeded:
        "Grading (A, B, C, F), traffic signals (Red, Yellow, Green), and menu options have more than two outcomes.",
      howItWorks:
        "Python checks conditions from top to bottom: first `if`, then each `elif` in order. As soon as one condition is `True`, Python runs that block and skips every remaining `elif` and `else` below it!",
      realLifeExampleTitle: "Traffic Light Rules",
      realLifeExample:
        "If the light is `'Red'`, stop (`if`); else if it is `'Yellow'`, slow down (`elif`); else go (`else`). Only one signal rule applies at a time.",
      keyRule:
        "In an `elif` chain, only the FIRST matching (`True`) branch executes — so put stricter conditions at the top.",
    },
    visualizer: {
      type: "conditional",
      conditionalPreset: "elif-chain",
      title: "Interactive Grade elif Chain",
      hinglishHint:
        "Test marks like 90, 65, and 30 to see which elif branch gets selected.",
    },
    codeExample: {
      filename: "elif_grade.py",
      code: `marks = 68
if marks >= 80:
    grade = "A"
elif marks >= 50:
    grade = "B"
else:
    grade = "C"
print("Grade:", grade)`,
      caption: "68 >= 80 was False, then 68 >= 50 matched True so Grade B was chosen.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "marks = 68",
        "if marks >= 80:",
        '    grade = "A"',
        "elif marks >= 50:",
        '    grade = "B"',
        "else:",
        '    grade = "C"',
        'print("Grade:", grade)',
      ],
      steps: [
        {
          line: 1,
          code: "marks = 68",
          variables: { marks: { type: "int", value: 68 } },
          output: "",
          explanation: "Stored marks = 68.",
          status: "running",
        },
        {
          line: 2,
          code: "if marks >= 80:",
          variables: { marks: { type: "int", value: 68 } },
          output: "",
          explanation: "68 >= 80 is False — moving to the next elif check.",
          status: "running",
        },
        {
          line: 4,
          code: "elif marks >= 50:",
          variables: { marks: { type: "int", value: 68 } },
          output: "",
          explanation: "68 >= 50 is True! Line 5 will run and else will be skipped.",
          status: "running",
        },
        {
          line: 5,
          code: '    grade = "B"',
          variables: {
            marks: { type: "int", value: 68 },
            grade: { type: "str", value: "B" },
          },
          output: "",
          explanation: 'Stored grade = "B".',
          status: "running",
        },
        {
          line: 8,
          code: 'print("Grade:", grade)',
          variables: {
            marks: { type: "int", value: 68 },
            grade: { type: "str", value: "B" },
          },
          output: "Grade: B",
          explanation: "Printed final output 'Grade: B'.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test `signal` with `'red'`, `'yellow'`, and `'green'`.",
      starterCode: `signal = "yellow"
if signal == "red":
    print("Stop")
elif signal == "yellow":
    print("Slow down")
else:
    print("Go")`,
    },
    quiz: [
      {
        id: "q1-elif",
        question: "If two conditions in an `if-elif-else` chain are both True, what happens?",
        options: [
          "Both run",
          "Only the first True branch from the top runs; the rest are skipped",
          "Only the last one runs",
          "It raises an error",
        ],
        correctIndex: 1,
        explanation:
          "Python stops checking the chain as soon as it finds the first True branch.",
      },
      {
        id: "q2-elif",
        question: "Can `elif` be used without an `if` before it?",
        options: ["Yes", "No, an `if` must come first", "Only inside loops", "Only with strings"],
        correctIndex: 1,
        explanation: "`elif` must always follow an `if` statement.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-5-3-1",
        title: "Positive, Negative, or Zero",
        difficulty: "Easy",
        prompt: "For `num = -4`, print `'Positive'`, `'Negative'`, or `'Zero'`.",
        starterCode: `num = -4\n`,
        hint: "if num > 0: ... elif num < 0: ... else: ...",
        expectedOutputExample: "Negative",
        sampleSolution: `num = -4
if num > 0:
    print("Positive")
elif num < 0:
    print("Negative")
else:
    print("Zero")`,
      },
      {
        id: "ex-5-3-2",
        title: "Ticket Price by Age",
        difficulty: "Medium",
        prompt: "Age < 5 -> Free, Age <= 18 -> Rs 50, otherwise Rs 100 (test with `age = 12`).",
        starterCode: `age = 12\n`,
        hint: "if age < 5: ... elif age <= 18: ... else: ...",
        expectedOutputExample: "Ticket: Rs 50",
        sampleSolution: `age = 12
if age < 5:
    print("Ticket: Free")
elif age <= 18:
    print("Ticket: Rs 50")
else:
    print("Ticket: Rs 100")`,
      },
      {
        id: "ex-5-3-3",
        title: "FizzBuzz Single Number",
        difficulty: "Challenge",
        prompt:
          "For `n = 15`: print `'FizzBuzz'` if divisible by both 3 and 5, `'Fizz'` if only 3, `'Buzz'` if only 5, else `n`. (Hint: check both 3 and 5 first!)",
        starterCode: `n = 15\n`,
        hint: "Put `if n % 3 == 0 and n % 5 == 0:` at the very top!",
        expectedOutputExample: "FizzBuzz",
        sampleSolution: `n = 15
if n % 3 == 0 and n % 5 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)`,
      },
    ],
    summary: [
      "`if -> elif -> else` handles multiple choices cleanly.",
      "Conditions are checked top to bottom, and only the first True branch runs.",
      "Put the most specific condition (such as divisible by both 3 and 5) at the top.",
    ],
  },
  {
    slug: "indentation-blocks",
    moduleId: 5,
    moduleTitle: "Conditionals (if, elif, else)",
    lessonNumber: "5.4",
    title: "Indentation & Code Blocks",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Understand how 4-space indentation defines code blocks in Python",
      "Know what causes `IndentationError` and how to fix it",
      "Tell which lines belong inside an `if` block vs outside it",
    ],
    explanation: {
      whatItMeans:
        "Indentation means adding spaces (standard: 4 spaces) at the start of a line. Python uses indentation to know which lines belong inside an `if`, `else`, or loop.",
      whyItIsNeeded:
        "Languages like Java or C++ use curly braces `{ }` to group blocks. Python drops the braces and uses visual alignment instead!",
      howItWorks:
        "All lines indented by 4 spaces after a colon `:` belong to that block. As soon as a line returns to the outer margin (0 spaces), the block ends.",
      realLifeExampleTitle: "Outline Sub-Bullets",
      realLifeExample:
        "In a notebook outline, sub-points under a heading are shifted to the right so you immediately see they belong to that heading. Python reads code structure the exact same way.",
      keyRule:
        "Keep indentation consistent (4 spaces per level) — mixing 3 spaces and 4 spaces inside the same block causes `IndentationError`.",
    },
    visualizer: {
      type: "conditional",
      conditionalPreset: "indentation",
      title: "Inside vs Outside Block Visualizer",
      hinglishHint:
        "Set marks = 20 and watch: the indented line is skipped, while the unindented line still runs!",
    },
    codeExample: {
      filename: "indentation_blocks.py",
      code: `logged_in = False
if logged_in:
    print("Welcome back!")
    print("Loading dashboard...")
print("Footer: PyVision")`,
      caption: "Lines 3–4 are indented (inside if); Line 5 is outside (always runs).",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "logged_in = False",
        "if logged_in:",
        '    print("Welcome back!")',
        '    print("Loading dashboard...")',
        'print("Footer: PyVision")',
      ],
      steps: [
        {
          line: 1,
          code: "logged_in = False",
          variables: { logged_in: { type: "bool", value: false } },
          output: "",
          explanation: "Stored logged_in = False.",
          status: "running",
        },
        {
          line: 2,
          code: "if logged_in:",
          variables: { logged_in: { type: "bool", value: false } },
          output: "",
          explanation: "Condition is False — both 4-space indented lines (3 and 4) are skipped.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Footer: PyVision")',
          variables: { logged_in: { type: "bool", value: false } },
          output: "Footer: PyVision",
          explanation: "Line 5 is unindented (outside the if block), so it runs.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Indent and unindent the print lines below to see how block membership changes.",
      starterCode: `is_admin = False
if is_admin:
    print("Admin panel opened")
    print("All tools unlocked")
print("App ready")`,
    },
    quiz: [
      {
        id: "q1-indent",
        question: "What is the standard indentation width in Python?",
        options: ["1 space", "4 spaces", "10 spaces", "Spaces are optional"],
        correctIndex: 1,
        explanation: "Python's PEP 8 standard is 4 spaces per indentation level.",
      },
      {
        id: "q2-indent",
        question: "What error occurs if the line after `if x > 0:` has no indentation?",
        options: ["NameError", "ValueError", "IndentationError", "TypeError"],
        correctIndex: 2,
        explanation: "A colon `:` expects an indented block underneath; missing it raises `IndentationError`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-5-4-1",
        title: "Keep Proper Indentation",
        difficulty: "Easy",
        prompt: "Ensure the print line inside `if ready:` is indented by 4 spaces so it prints `'Ready!'`.",
        starterCode: `ready = True\nif ready:\n    print("Ready!")`,
        hint: "Keep 4 spaces before print(\"Ready!\").",
        expectedOutputExample: "Ready!",
        sampleSolution: `ready = True
if ready:
    print("Ready!")`,
      },
      {
        id: "ex-5-4-2",
        title: "Two Lines Inside if",
        difficulty: "Medium",
        prompt: "When `coins >= 100`, print both `'Bonus unlocked'` and `'Extra life +1'` inside the `if` block.",
        starterCode: `coins = 120\nif coins >= 100:\n    print("Bonus unlocked")\n`,
        hint: "Indent both print statements by exactly 4 spaces.",
        expectedOutputExample: "Bonus unlocked\nExtra life +1",
        sampleSolution: `coins = 120
if coins >= 100:
    print("Bonus unlocked")
    print("Extra life +1")`,
      },
      {
        id: "ex-5-4-3",
        title: "Inside vs Outside",
        difficulty: "Challenge",
        prompt: "With `active = False`, write code that prints only `'Done'` and skips `'Active'`.",
        starterCode: `active = False\n`,
        hint: "Indent `'Active'` inside `if active:` and keep `'Done'` unindented.",
        expectedOutputExample: "Done",
        sampleSolution: `active = False
if active:
    print("Active")
print("Done")`,
      },
    ],
    summary: [
      "Python defines code blocks using 4-space indentation.",
      "Every colon `:` must be followed by at least one indented line.",
      "Inconsistent indentation causes `IndentationError`.",
    ],
  },
  {
    slug: "nested-conditionals",
    moduleId: 5,
    moduleTitle: "Conditionals (if, elif, else)",
    lessonNumber: "5.5",
    title: "Nested Conditionals",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Read and write an `if-else` inside another `if` (nested conditional)",
      "Understand 8-space (double) indentation",
      "Know when nested `if` helps vs when `and` is cleaner",
    ],
    explanation: {
      whatItMeans:
        "A nested conditional is an `if` or `else` placed inside another `if` block — so the inner check only runs if the outer check passed.",
      whyItIsNeeded:
        "Sometimes you want specific messages for each failure: first check `if age >= 12:` (else say 'Too young'), and only if age passes, check `if has_ticket:` (else say 'Buy a ticket').",
      howItWorks:
        "The outer `if` is indented 4 spaces, and the inner `if` inside it is indented 8 spaces. If the outer `if` is `False`, Python skips the entire inner block.",
      realLifeExampleTitle: "Airport Security + Boarding Gate",
      realLifeExample:
        "At an airport, you first show your ID at the main entrance (`if has_id:`). Only after passing that gate do you scan your boarding pass (`if has_boarding_pass:`). Without an ID, you never reach the boarding gate!",
      keyRule:
        "More than 2 levels of nesting gets hard to read — prefer `and` or `elif` whenever possible.",
    },
    visualizer: {
      type: "conditional",
      conditionalPreset: "nested",
      title: "Interactive Nested Conditional Flow",
      hinglishHint:
        "Change age and toggle has_ticket: when age < 12, the inner ticket check is skipped completely!",
    },
    codeExample: {
      filename: "nested_if.py",
      code: `has_account = True
pin_ok = False

if has_account:
    if pin_ok:
        print("Withdrawal allowed")
    else:
        print("Incorrect PIN")
else:
    print("Please create an account")`,
      caption: "Outer if was True, so inner if-else ran and printed 'Incorrect PIN'.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "has_account = True",
        "pin_ok = False",
        "",
        "if has_account:",
        "    if pin_ok:",
        '        print("Withdrawal allowed")',
        "    else:",
        '        print("Incorrect PIN")',
        "else:",
        '    print("Please create an account")',
      ],
      steps: [
        {
          line: 1,
          code: "has_account = True",
          variables: { has_account: { type: "bool", value: true } },
          output: "",
          explanation: "Stored has_account = True.",
          status: "running",
        },
        {
          line: 2,
          code: "pin_ok = False",
          variables: {
            has_account: { type: "bool", value: true },
            pin_ok: { type: "bool", value: false },
          },
          output: "",
          explanation: "Stored pin_ok = False.",
          status: "running",
        },
        {
          line: 4,
          code: "if has_account:",
          variables: {
            has_account: { type: "bool", value: true },
            pin_ok: { type: "bool", value: false },
          },
          output: "",
          explanation: "Outer condition is True — entering inner check.",
          status: "running",
        },
        {
          line: 5,
          code: "    if pin_ok:",
          variables: {
            has_account: { type: "bool", value: true },
            pin_ok: { type: "bool", value: false },
          },
          output: "",
          explanation: "Inner condition pin_ok is False — moving to inner else (line 7).",
          status: "running",
        },
        {
          line: 8,
          code: '        print("Incorrect PIN")',
          variables: {
            has_account: { type: "bool", value: true },
            pin_ok: { type: "bool", value: false },
          },
          output: "Incorrect PIN",
          explanation: "Printed 'Incorrect PIN' and skipped the outer else.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test `pin_ok = True` and `has_account = False` to trace all three possible outcomes.",
      starterCode: `has_account = True
pin_ok = True
if has_account:
    if pin_ok:
        print("Withdrawal allowed")
    else:
        print("Incorrect PIN")
else:
    print("Please create an account")`,
    },
    quiz: [
      {
        id: "q1-nested",
        question: "In a nested `if`, when does the inner `if` run if the outer `if` is False?",
        options: [
          "Immediately",
          "Never (the entire inner block is skipped)",
          "At the end",
          "It raises an error",
        ],
        correctIndex: 1,
        explanation:
          "Because the inner `if` sits inside the outer `if` block, it is skipped whenever the outer condition is False.",
      },
      {
        id: "q2-nested",
        question: "How many spaces of indentation are normally inside an inner `if`?",
        options: ["2 spaces", "4 spaces", "8 spaces (4 + 4)", "0 spaces"],
        correctIndex: 2,
        explanation: "Each nesting level adds 4 spaces: level 1 = 4 spaces, level 2 = 8 spaces.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-5-5-1",
        title: "Exam Eligibility",
        difficulty: "Easy",
        prompt: "If `registered = True` and inside it `fees_paid = True`, print `'Hall ticket ready'`.",
        starterCode: `registered = True\nfees_paid = True\n`,
        hint: "if registered:\n    if fees_paid:\n        print(...)",
        expectedOutputExample: "Hall ticket ready",
        sampleSolution: `registered = True
fees_paid = True
if registered:
    if fees_paid:
        print("Hall ticket ready")`,
      },
      {
        id: "ex-5-5-2",
        title: "Two-Step Login Feedback",
        difficulty: "Medium",
        prompt:
          "With `user_exists = True`, `password_ok = False`: print `'User not found'` if user missing, `'Wrong password'` if password fails, or `'Login success'` if both pass.",
        starterCode: `user_exists = True\npassword_ok = False\n`,
        hint: "Outer if-else checks user_exists, inner if-else checks password_ok.",
        expectedOutputExample: "Wrong password",
        sampleSolution: `user_exists = True
password_ok = False
if user_exists:
    if password_ok:
        print("Login success")
    else:
        print("Wrong password")
else:
    print("User not found")`,
      },
      {
        id: "ex-5-5-3",
        title: "Weekend Morning Plan",
        difficulty: "Challenge",
        prompt: "With `is_weekend = True` and `sunny = False`: on weekends if sunny print `'Go to park'` else `'Watch a movie'`; on weekdays print `'Study Python'`.",
        starterCode: `is_weekend = True\nsunny = False\n`,
        hint: "Outer if checks is_weekend, inner if checks sunny.",
        expectedOutputExample: "Watch a movie",
        sampleSolution: `is_weekend = True
sunny = False
if is_weekend:
    if sunny:
        print("Go to park")
    else:
        print("Watch a movie")
else:
    print("Study Python")`,
      },
    ],
    summary: [
      "Nested conditionals place one `if-else` inside another.",
      "If the outer condition is False, the entire inner block is skipped.",
      "Avoid deep nesting when a clean `and` or `elif` works.",
    ],
  },
  {
    slug: "decision-logic-practice",
    moduleId: 5,
    moduleTitle: "Conditionals (if, elif, else)",
    lessonNumber: "5.6",
    title: "Real-World Decision Logic",
    difficulty: "Beginner",
    durationMinutes: 20,
    objectives: [
      "Translate real-world business rules (discounts, slabs, eligibility) into `if-elif-else`",
      "Check boundary values carefully (`<` vs `<=`, `>` vs `>=`)",
      "Combine conditionals with math variables for complete programs",
    ],
    explanation: {
      whatItMeans:
        "In real applications, conditionals do more than print messages — they pick discount rates, shipping fees, and pricing tiers before calculating totals.",
      whyItIsNeeded:
        "E-commerce carts, electricity billing slabs, and ticket pricing all rely on decision logic.",
      howItWorks:
        "Write the rule in plain English first: 'If bill >= 1000, discount is 100; else 0'. Then test boundary values like `999`, `1000`, and `1001` to verify `<` vs `<=`.",
      realLifeExampleTitle: "Online Shopping Cart Discount",
      realLifeExample:
        "A store says: 'Get Rs 100 off on orders of Rs 1000 or more.' At exact Rs 1000, the discount must apply (`>=`). Using `>` by mistake would skip Rs 1000 — a classic boundary bug!",
      keyRule:
        "Always test three points around a threshold: just below, exact boundary, and just above.",
    },
    visualizer: {
      type: "conditional",
      conditionalPreset: "decision-discount",
      title: "Interactive Checkout Discount Logic",
      hinglishHint:
        "Test bill = 999, 1000, and 1500 to check boundary behavior!",
    },
    codeExample: {
      filename: "shipping_calculator.py",
      code: `order_amount = 650
if order_amount >= 1000:
    shipping = 0
elif order_amount >= 500:
    shipping = 40
else:
    shipping = 80
total = order_amount + shipping
print("Shipping:", shipping, "| Total:", total)`,
      caption: "Tiered shipping fee calculation using if-elif-else and math.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "order_amount = 650",
        "if order_amount >= 1000:",
        "    shipping = 0",
        "elif order_amount >= 500:",
        "    shipping = 40",
        "else:",
        "    shipping = 80",
        "total = order_amount + shipping",
        'print("Shipping:", shipping, "| Total:", total)',
      ],
      steps: [
        {
          line: 1,
          code: "order_amount = 650",
          variables: { order_amount: { type: "int", value: 650 } },
          output: "",
          explanation: "Stored order_amount = 650.",
          status: "running",
        },
        {
          line: 2,
          code: "if order_amount >= 1000:",
          variables: { order_amount: { type: "int", value: 650 } },
          output: "",
          explanation: "650 >= 1000 is False — checking next elif.",
          status: "running",
        },
        {
          line: 4,
          code: "elif order_amount >= 500:",
          variables: { order_amount: { type: "int", value: 650 } },
          output: "",
          explanation: "650 >= 500 is True! Setting shipping = 40.",
          status: "running",
        },
        {
          line: 5,
          code: "    shipping = 40",
          variables: {
            order_amount: { type: "int", value: 650 },
            shipping: { type: "int", value: 40 },
          },
          output: "",
          explanation: "Stored shipping = 40 and skipped else.",
          status: "running",
        },
        {
          line: 8,
          code: "total = order_amount + shipping",
          variables: {
            order_amount: { type: "int", value: 650 },
            shipping: { type: "int", value: 40 },
            total: { type: "int", value: 690 },
          },
          output: "",
          explanation: "Calculated total = 650 + 40 = 690.",
          status: "running",
        },
        {
          line: 9,
          code: 'print("Shipping:", shipping, "| Total:", total)',
          variables: {
            order_amount: { type: "int", value: 650 },
            shipping: { type: "int", value: 40 },
            total: { type: "int", value: 690 },
          },
          output: "Shipping: 40 | Total: 690",
          explanation: "Printed shipping and final total.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test `order_amount` with 300, 500, and 1000 to verify all three shipping tiers!",
      starterCode: `order_amount = 500
if order_amount >= 1000:
    shipping = 0
elif order_amount >= 500:
    shipping = 40
else:
    shipping = 80
print("Total:", order_amount + shipping)`,
    },
    quiz: [
      {
        id: "q1-dec",
        question: "Rule: 'Free delivery for orders of 500 or more'. Which condition is exact?",
        options: ["bill > 500", "bill >= 500", "bill == 500", "bill <= 500"],
        correctIndex: 1,
        explanation: "'500 or more' includes exact 500, so use `>=`.",
      },
      {
        id: "q2-dec",
        question: "If you assign `discount` inside `if` but forget to assign it inside `else`, what happens when `else` runs and you call `print(discount)`?",
        options: ["0", "None", "NameError", "False"],
        correctIndex: 2,
        explanation:
          "If a variable is never created in the `else` branch, reading it later raises a `NameError`! Initialize or assign it in every branch.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-5-6-1",
        title: "Minimum Balance Fee",
        difficulty: "Easy",
        prompt: "With `balance = 800`: if balance < 1000, subtract a 50 fee; otherwise subtract nothing. Print the final balance.",
        starterCode: `balance = 800\n`,
        hint: "if balance < 1000:\n    balance -= 50",
        expectedOutputExample: "750",
        sampleSolution: `balance = 800
if balance < 1000:
    balance -= 50
print(balance)`,
      },
      {
        id: "ex-5-6-2",
        title: "Electricity Slab Bill",
        difficulty: "Medium",
        prompt: "With `units = 150`: charge 5/unit if units <= 100, else 8/unit. Print `Bill: <total>`.",
        starterCode: `units = 150\n`,
        hint: "if units <= 100: rate = 5 else: rate = 8",
        expectedOutputExample: "Bill: 1200",
        sampleSolution: `units = 150
if units <= 100:
    rate = 5
else:
    rate = 8
print("Bill:", units * rate)`,
      },
      {
        id: "ex-5-6-3",
        title: "Movie Ticket Weekend Pricing",
        difficulty: "Challenge",
        prompt:
          "Base price = 200. If `is_weekend = True`, add 50. If `is_student = True`, subtract 30. Print the final price.",
        starterCode: `price = 200\nis_weekend = True\nis_student = True\n`,
        hint: "These are two independent rules, so use two separate `if` statements (not `elif`!).",
        expectedOutputExample: "220",
        sampleSolution: `price = 200
is_weekend = True
is_student = True
if is_weekend:
    price += 50
if is_student:
    price -= 30
print(price)`,
      },
    ],
    summary: [
      "Decision logic updates variables to handle real-world rules like discounts and slabs.",
      "Double-check boundary conditions (`>=` vs `>`) and independent `if` vs `elif`.",
      "Module 5 complete! Next in Module 6, we will automate repetition using Loops.",
    ],
  },
];
