import type { LessonContent } from "./types";

export const MODULE_3_LESSONS: LessonContent[] = [
  {
    slug: "printing-variables",
    moduleId: 3,
    moduleTitle: "Input & Output",
    lessonNumber: "3.1",
    title: "Printing Text & Variables",
    difficulty: "Absolute Beginner",
    durationMinutes: 12,
    objectives: [
      "Print text labels and variables together using commas inside print()",
      "Understand how commas automatically insert a space",
      "Create clear, readable program output",
    ],
    explanation: {
      whatItMeans:
        "You can pass multiple items (text, numbers, and variables) into a single `print()` call by separating them with commas `,`.",
      whyItIsNeeded:
        "Printing just `450` does not tell the user what the number means. Printing `'Total bill:', 450` makes the output clear immediately.",
      howItWorks:
        "When `print(item1, item2, item3)` runs, Python converts each item to text, puts a single space (` `) between them, and prints everything on one line.",
      realLifeExampleTitle: "A Store Receipt",
      realLifeExample:
        "A store receipt never prints just `250` — it prints `Milk: 250`. Using commas in `print()` lets you pair clear labels with variable values.",
      keyRule:
        "`print(a, b)` works with any mix of types (`int`, `str`, `bool`) without needing `str()`, and automatically adds one space between items.",
    },
    visualizer: {
      type: "io",
      ioPreset: "print-vars",
      title: "Interactive print() With Variables",
      hinglishHint:
        "Edit the student name and marks to see how print() combines comma-separated values.",
    },
    codeExample: {
      filename: "print_vars.py",
      code: `city = "Jaipur"
temp = 32
print("City:", city, "| Temp:", temp)`,
      caption: "Printed text and variables together on one clean line using commas.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'city = "Jaipur"',
        "temp = 32",
        'print("City:", city, "| Temp:", temp)',
      ],
      steps: [
        {
          line: 1,
          code: 'city = "Jaipur"',
          variables: { city: { type: "str", value: "Jaipur" } },
          output: "",
          explanation: 'Stored "Jaipur" (str) in city.',
          status: "running",
        },
        {
          line: 2,
          code: "temp = 32",
          variables: {
            city: { type: "str", value: "Jaipur" },
            temp: { type: "int", value: 32 },
          },
          output: "",
          explanation: "Stored 32 (int) in temp.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("City:", city, "| Temp:", temp)',
          variables: {
            city: { type: "str", value: "Jaipur" },
            temp: { type: "int", value: 32 },
          },
          output: "City: Jaipur | Temp: 32",
          explanation:
            "All four comma-separated items printed on one line with a single space between each.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Create your own item, quantity, and price variables and print a single receipt line.",
      starterCode: `item = "Notebook"
qty = 3
price = 120
print("Item:", item, "| Qty:", qty, "| Total:", qty * price)`,
    },
    quiz: [
      {
        id: "q1-pv",
        question: 'What is the exact output of `print("Age:", 18)`?',
        options: ["Age:18", "Age: 18", "Age: , 18", "TypeError"],
        correctIndex: 1,
        explanation:
          "A comma `,` automatically adds one space between items, so it prints `Age: 18`.",
      },
      {
        id: "q2-pv",
        question: 'Do you need `str(95)` in `print("Score:", 95)`?',
        options: [
          "Yes, otherwise it raises an error",
          "No, print() handles numbers automatically with commas",
          "Only for floats",
          "Only for negative numbers",
        ],
        correctIndex: 1,
        explanation:
          "Joining with `+` requires `str()`, whereas passing comma-separated items to `print()` handles mixed types automatically.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-3-1-1",
        title: "Player Card",
        difficulty: "Easy",
        prompt: "Using `player = \"Virat\"` and `runs = 82`, print `Player: Virat Runs: 82` on one line.",
        starterCode: `player = "Virat"\nruns = 82\n`,
        hint: 'Use print("Player:", player, "Runs:", runs).',
        expectedOutputExample: "Player: Virat Runs: 82",
        sampleSolution: `player = "Virat"
runs = 82
print("Player:", player, "Runs:", runs)`,
      },
      {
        id: "ex-3-1-2",
        title: "Math Output Label",
        difficulty: "Medium",
        prompt: "Using `x = 12` and `y = 8`, print `12 + 8 = 20`.",
        starterCode: `x = 12\ny = 8\n`,
        hint: 'Write print(x, "+", y, "=", x + y).',
        expectedOutputExample: "12 + 8 = 20",
        sampleSolution: `x = 12
y = 8
print(x, "+", y, "=", x + y)`,
      },
      {
        id: "ex-3-1-3",
        title: "Two-Line Summary",
        difficulty: "Challenge",
        prompt:
          "Print `course = \"Python\"`, `module = 3`, and `active = True` neatly across two lines.",
        starterCode: `course = "Python"\nmodule = 3\nactive = True\n`,
        hint: "Use two print() calls with clear labels.",
        expectedOutputExample: "Course: Python\nModule: 3 Active: True",
        sampleSolution: `course = "Python"
module = 3
active = True
print("Course:", course)
print("Module:", module, "Active:", active)`,
      },
    ],
    summary: [
      "Commas inside `print()` let you combine text and variables easily.",
      "Each comma inserts one space between items automatically.",
      "`print()` accepts numbers and Booleans without manual `str()` conversion.",
    ],
  },
  {
    slug: "f-strings",
    moduleId: 3,
    moduleTitle: "Input & Output",
    lessonNumber: "3.2",
    title: "Formatting Output with f-strings",
    difficulty: "Absolute Beginner",
    durationMinutes: 15,
    objectives: [
      "Write and read f-strings (`f\"...{var}...\"`)",
      "Control spacing and punctuation cleanly without extra spaces",
      "Evaluate simple expressions like `{price * qty}` inside f-strings",
    ],
    explanation: {
      whatItMeans:
        "An f-string (formatted string literal) puts an `f` right before the opening quote so you can insert variables directly inside `{}` placeholders.",
      whyItIsNeeded:
        "Using commas in `print()` forces a space between every part — e.g. `88 % .` has unwanted spaces! f-strings give you exact control over spacing and punctuation.",
      howItWorks:
        "When you write `f\"Hello {name}!\"`, Python evaluates everything inside `{...}` and places the result right into the string.",
      realLifeExampleTitle: "A Fill-in-the-Blanks Certificate",
      realLifeExample:
        "A school certificate uses a template: 'This certifies that {NAME} scored {MARKS}%.' For each student, the blanks are filled in cleanly. An f-string works the exact same way!",
      keyRule:
        "Always put `f` before the opening quote and curly braces `{}` around variables — without `f`, `{name}` prints literally.",
    },
    visualizer: {
      type: "io",
      ioPreset: "f-strings",
      title: "Interactive f-string Template",
      hinglishHint:
        "Edit Name and Score to watch the f-string fill `{name}` and `{score}` live.",
    },
    codeExample: {
      filename: "fstrings_demo.py",
      code: `name = "Ananya"
items = 4
each = 25
print(f"{name} bought {items} pens for Rs {items * each}.")`,
      caption: "Variables and expressions ({items * each}) both work inside f-strings.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'name = "Ananya"',
        "items = 4",
        "each = 25",
        'print(f"{name} bought {items} pens for Rs {items * each}.")',
      ],
      steps: [
        {
          line: 1,
          code: 'name = "Ananya"',
          variables: { name: { type: "str", value: "Ananya" } },
          output: "",
          explanation: 'Stored name = "Ananya".',
          status: "running",
        },
        {
          line: 2,
          code: "items = 4",
          variables: {
            name: { type: "str", value: "Ananya" },
            items: { type: "int", value: 4 },
          },
          output: "",
          explanation: "Stored items = 4.",
          status: "running",
        },
        {
          line: 3,
          code: "each = 25",
          variables: {
            name: { type: "str", value: "Ananya" },
            items: { type: "int", value: 4 },
            each: { type: "int", value: 25 },
          },
          output: "",
          explanation: "Stored each = 25.",
          status: "running",
        },
        {
          line: 4,
          code: 'print(f"{name} bought {items} pens for Rs {items * each}.")',
          variables: {
            name: { type: "str", value: "Ananya" },
            items: { type: "int", value: 4 },
            each: { type: "int", value: 25 },
          },
          output: "Ananya bought 4 pens for Rs 100.",
          explanation:
            "The f-string inserted Ananya, 4, and 100 and printed the clean sentence without extra spaces.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Try formatting a player status message with your own f-string.",
      starterCode: `user = "Dev"
level = 5
xp = 450
print(f"Player {user} reached Level {level} with {xp} XP!")`,
    },
    quiz: [
      {
        id: "q1-fstr",
        question: 'If `x = 10`, what does `print("Value is {x}")` (without f) print?',
        options: ["Value is 10", "Value is {x}", "Error", "Value is x"],
        correctIndex: 1,
        explanation:
          "Without the `f` prefix before the quote, Python treats `{x}` as literal characters.",
      },
      {
        id: "q2-fstr",
        question: "What can you put inside curly braces `{}` in an f-string?",
        options: [
          "Only strings",
          "Only a single variable name",
          "Variables and valid expressions (like {a + b})",
          "Nothing",
        ],
        correctIndex: 2,
        explanation:
          "Python evaluates both variable names and expressions (such as `{price * qty}`) inside `{}`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-3-2-1",
        title: "Welcome f-string",
        difficulty: "Easy",
        prompt: "Using `city = \"Bhopal\"`, print `'Welcome to Bhopal!'` with an f-string.",
        starterCode: `city = "Bhopal"\n`,
        hint: 'Write print(f"Welcome to {city}!").',
        expectedOutputExample: "Welcome to Bhopal!",
        sampleSolution: `city = "Bhopal"
print(f"Welcome to {city}!")`,
      },
      {
        id: "ex-3-2-2",
        title: "No Extra Space Before %",
        difficulty: "Medium",
        prompt: "Use an f-string with `score = 88` to print `'Your score is 88%.'` (no space before `%` or `.`).",
        starterCode: `score = 88\n`,
        hint: 'Use f"Your score is {score}%.".',
        expectedOutputExample: "Your score is 88%.",
        sampleSolution: `score = 88
print(f"Your score is {score}%.")`,
      },
      {
        id: "ex-3-2-3",
        title: "Inline Calculation in f-string",
        difficulty: "Challenge",
        prompt: "With `a = 7` and `b = 6`, print `'7 x 6 = 42'` using a single f-string.",
        starterCode: `a = 7\nb = 6\n`,
        hint: 'Write print(f"{a} x {b} = {a * b}").',
        expectedOutputExample: "7 x 6 = 42",
        sampleSolution: `a = 7
b = 6
print(f"{a} x {b} = {a * b}")`,
      },
    ],
    summary: [
      "f-strings (`f\"...{var}...\"`) are the cleanest way to format output in Python.",
      "`{}` placeholders can hold variables or expressions.",
      "Unlike commas in `print()`, f-strings do not add unwanted spaces around punctuation.",
    ],
  },
  {
    slug: "taking-user-input",
    moduleId: 3,
    moduleTitle: "Input & Output",
    lessonNumber: "3.3",
    title: "Taking User Input with input()",
    difficulty: "Absolute Beginner",
    durationMinutes: 15,
    objectives: [
      "Read user input while a program runs using `input()`",
      "Remember that `input()` ALWAYS returns a String (`str`)",
      "Test `input()` programs using PyVision's Program Input box",
    ],
    explanation: {
      whatItMeans:
        "`input(prompt)` is a built-in function that displays an optional prompt, reads what the user enters, and returns it as a String (`str`).",
      whyItIsNeeded:
        "Hardcoding values in your code means the program always produces the same result. `input()` lets every user enter their own name, city, or numbers.",
      howItWorks:
        "When `name = input(\"Enter your name: \")` runs, Python prints the prompt, reads one line of input, and stores it in `name`. Even if the user enters `123`, `input()` returns `\"123\"` (a String)!",
      realLifeExampleTitle: "An ATM Machine Screen",
      realLifeExample:
        "An ATM displays 'Enter your PIN' and waits for your response. Whatever you type gets stored and processed by the program.",
      keyRule:
        "`input()` always returns a `str` (String) — never an `int` or `float`.",
    },
    visualizer: {
      type: "io",
      ioPreset: "user-input",
      title: "Interactive input() Flow",
      hinglishHint:
        "Edit the simulated user response to watch how input() stores text in a variable.",
    },
    codeExample: {
      filename: "user_input.py",
      code: `name = input("Enter your name: ")
print("Welcome,", name)
print(type(name))`,
      caption: "input() read 'Aarav' and stored it as a str inside 'name'.",
    },
    traceStdin: "Aarav\n",
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'name = input("Enter your name: ")',
        'print("Welcome,", name)',
        "print(type(name))",
      ],
      steps: [
        {
          line: 1,
          code: 'name = input("Enter your name: ")',
          variables: { name: { type: "str", value: "Aarav" } },
          output: "Enter your name: ",
          explanation:
            'input() printed the prompt "Enter your name: ", read "Aarav", and stored it as a string in name.',
          status: "running",
        },
        {
          line: 2,
          code: 'print("Welcome,", name)',
          variables: { name: { type: "str", value: "Aarav" } },
          output: "Enter your name: Welcome, Aarav",
          explanation:
            'With pre-filled stdin (no Enter key newline), the next print() continues on the same line: "Welcome, Aarav".',
          status: "running",
        },
        {
          line: 3,
          code: "print(type(name))",
          variables: { name: { type: "str", value: "Aarav" } },
          output: "Enter your name: Welcome, Aarav\n<class 'str'>",
          explanation: "type(name) confirms that input() always produces a str.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "The Program Input box below is pre-filled with 'Priya' and 'Pune'. Run it, then change those lines and run again!",
      starterCode: `name = input("Name: ")
city = input("City: ")
print()
print(f"Hello {name} from {city}!")`,
      starterStdin: "Priya\nPune",
    },
    quiz: [
      {
        id: "q1-input",
        question: "If a user enters `25` into `input()`, what is the data type of the returned value?",
        options: ["int", "float", "str", "bool"],
        correctIndex: 2,
        explanation:
          "`input()` always returns a String (`str`), even when the user types digits.",
      },
      {
        id: "q2-input",
        question: "If a program calls `input()` twice, how many lines should be in Program Input?",
        options: ["1 line", "2 separate lines", "0 lines", "4 lines"],
        correctIndex: 1,
        explanation: "Each `input()` call reads one line, so 2 calls need 2 lines.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-3-3-1",
        title: "Favorite Color",
        difficulty: "Easy",
        prompt:
          "Read a favorite color with `input()` and print `Your favorite color is <color>`. (Put a color in Program Input!)",
        starterCode: `color = input("Color: ")\n`,
        hint: 'Use f"Your favorite color is {color}".',
        expectedOutputExample: "Color: Your favorite color is Blue",
        sampleSolution: `color = input("Color: ")
print(f"Your favorite color is {color}")`,
      },
      {
        id: "ex-3-3-2",
        title: "Two Inputs Greeting",
        difficulty: "Medium",
        prompt:
          "Read first name and last name in two `input()` calls and print a greeting with the full name.",
        starterCode: `first = input()\nlast = input()\n`,
        hint: 'Write print(f"Hello, {first} {last}!") and enter 2 lines in Program Input.',
        expectedOutputExample: "Hello, Kabir Sharma!",
        sampleSolution: `first = input()
last = input()
print(f"Hello, {first} {last}!")`,
      },
      {
        id: "ex-3-3-3",
        title: "Inspect Input Type",
        difficulty: "Challenge",
        prompt:
          "Read a number using `input()` and print its `type()` to prove it arrives as a string.",
        starterCode: `val = input()\n`,
        hint: "Run print(val, type(val)).",
        expectedOutputExample: "42 <class 'str'>",
        sampleSolution: `val = input()
print(val, type(val))`,
      },
    ],
    summary: [
      "`input(prompt)` reads text provided by the user.",
      "`input()` always returns a String (`str`).",
      "In PyVision's playground, `input()` reads line by line from the Program Input box.",
    ],
  },
  {
    slug: "converting-user-input",
    moduleId: 3,
    moduleTitle: "Input & Output",
    lessonNumber: "3.4",
    title: "Converting Input to Numbers",
    difficulty: "Absolute Beginner",
    durationMinutes: 15,
    objectives: [
      "Use `int(input())` and `float(input())` when reading numbers for math",
      "Avoid the classic `\"5\" + \"3\" = \"53\"` string-joining bug",
      "Build interactive calculator-style programs",
    ],
    explanation: {
      whatItMeans:
        "Because `input()` always gives you a String, you must convert it with `int(...)` or `float(...)` before performing math.",
      whyItIsNeeded:
        "If `a = input()` (`\"5\"`) and `b = input()` (`\"3\"`) are not converted, `a + b` produces `\"53\"` instead of `8`, and `a * b` raises a `TypeError`!",
      howItWorks:
        "You can do it in two steps (`age_str = input()`, `age = int(age_str)`) or combine them: `age = int(input(\"Age: \"))`. Python runs the inner `input()` first, then passes that text to `int()`.",
      realLifeExampleTitle: "Typing a Form Amount into a Calculator",
      realLifeExample:
        "A number written on a paper form is just ink characters until a cashier types it into a calculator to add tax. `int(input())` performs that conversion step.",
      keyRule:
        "Use `int(input())` for whole numbers and `float(input())` for decimal values like prices or weights.",
    },
    visualizer: {
      type: "io",
      ioPreset: "convert-input",
      title: "Interactive input() + int() Converter",
      hinglishHint:
        "Try both a valid number (18) and non-numeric text (eighteen) to see how conversion behaves.",
    },
    codeExample: {
      filename: "convert_input.py",
      code: `price = float(input())
qty = int(input())
total = price * qty
print("Total bill:", total)`,
      caption: "float(input()) reads a decimal price and int(input()) reads whole quantity.",
    },
    traceStdin: "45.5\n2\n",
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "price = float(input())",
        "qty = int(input())",
        "total = price * qty",
        'print("Total bill:", total)',
      ],
      steps: [
        {
          line: 1,
          code: "price = float(input())",
          variables: { price: { type: "float", value: 45.5 } },
          output: "",
          explanation: 'input() read "45.5" and float() converted it to 45.5 (float).',
          status: "running",
        },
        {
          line: 2,
          code: "qty = int(input())",
          variables: {
            price: { type: "float", value: 45.5 },
            qty: { type: "int", value: 2 },
          },
          output: "",
          explanation: 'input() read "2" and int() converted it to 2 (int).',
          status: "running",
        },
        {
          line: 3,
          code: "total = price * qty",
          variables: {
            price: { type: "float", value: 45.5 },
            qty: { type: "int", value: 2 },
            total: { type: "float", value: 91.0 },
          },
          output: "",
          explanation: "Calculated 45.5 * 2 = 91.0.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Total bill:", total)',
          variables: {
            price: { type: "float", value: 45.5 },
            qty: { type: "int", value: 2 },
            total: { type: "float", value: 91.0 },
          },
          output: "Total bill: 91.0",
          explanation: "Printed 'Total bill: 91.0'.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Edit the 2 numbers in Program Input and click Run to see their sum and product.",
      starterCode: `num1 = int(input())
num2 = int(input())
print("Sum:", num1 + num2)
print("Product:", num1 * num2)`,
      starterStdin: "12\n5",
    },
    quiz: [
      {
        id: "q1-cinput",
        question: 'If `a = input()` reads `"4"` and `b = input()` reads `"6"`, what does `print(a + b)` output?',
        options: ["10", "46", "Error", "4 + 6"],
        correctIndex: 1,
        explanation:
          "Without `int()`, `a` and `b` are strings, so `\"4\" + \"6\"` concatenates into `\"46\"`!",
      },
      {
        id: "q2-cinput",
        question: "Which is best for reading a decimal height like `5.8`?",
        options: ["int(input())", "float(input())", "str(input())", "bool(input())"],
        correctIndex: 1,
        explanation:
          "`int()` raises a ValueError on `\"5.8\"` — use `float(input())` for decimal input.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-3-4-1",
        title: "Age Next Year",
        difficulty: "Easy",
        prompt: "Read current age as an int and print `Next year you will be <age + 1>`.",
        starterCode: `age = int(input())\n`,
        hint: 'Use print(f"Next year you will be {age + 1}") and put a number in Program Input.',
        expectedOutputExample: "Next year you will be 19",
        sampleSolution: `age = int(input())
print(f"Next year you will be {age + 1}")`,
      },
      {
        id: "ex-3-4-2",
        title: "Square of a Number",
        difficulty: "Medium",
        prompt: "Read an integer and print its square (`n * n`).",
        starterCode: `n = int(input())\n`,
        hint: "Write print(n * n).",
        expectedOutputExample: "49",
        sampleSolution: `n = int(input())
print(n * n)`,
      },
      {
        id: "ex-3-4-3",
        title: "Average of Two Decimals",
        difficulty: "Challenge",
        prompt: "Read two float numbers and print their average `(a + b) / 2`.",
        starterCode: `a = float(input())\nb = float(input())\n`,
        hint: "Compute avg = (a + b) / 2 and print it.",
        expectedOutputExample: "Average: 7.5",
        sampleSolution: `a = float(input())
b = float(input())
avg = (a + b) / 2
print("Average:", avg)`,
      },
    ],
    summary: [
      "`input()` returns strings, so convert to `int()` or `float()` before doing math.",
      "Use `int(input())` for whole numbers and `float(input())` for decimals.",
      "Forgetting conversion causes `+` to join text (`\"4\" + \"6\" = \"46\"`) instead of adding.",
    ],
  },
  {
    slug: "print-sep-and-end",
    moduleId: 3,
    moduleTitle: "Input & Output",
    lessonNumber: "3.5",
    title: "Customizing print() with sep & end",
    difficulty: "Absolute Beginner",
    durationMinutes: 12,
    objectives: [
      "Change the separator between printed items using `sep`",
      "Control trailing line breaks using `end`",
      "Combine multiple `print()` calls onto a single line",
    ],
    explanation: {
      whatItMeans:
        "`print()` accepts two optional settings: `sep` (what goes between items — default is a space `' '`) and `end` (what goes at the end — default is a newline `'\\n'`).",
      whyItIsNeeded:
        "Sometimes you want a date like `07-12-2026` joined with dashes, or you want multiple `print()` calls to stay on the same line.",
      howItWorks:
        "`print(\"07\", \"12\", \"2026\", sep=\"-\")` puts `'-'` between each item instead of a space. And `print(\"Loading\", end=\"...\")` skips the newline so the next `print()` continues right after `...`!",
      realLifeExampleTitle: "Train Cars and Coupling",
      realLifeExample:
        "Think of items in `print()` as train cars. `sep` is the connector between each car (space, dash, or comma). `end` decides whether the next train car starts on a new track (newline) or couples right onto the same line.",
      keyRule:
        "`sep` goes BETWEEN multiple arguments; `end` goes at the VERY END of the print call.",
    },
    visualizer: {
      type: "io",
      ioPreset: "sep-end",
      title: "Interactive sep & end Explorer",
      hinglishHint:
        "Change sep and end to see how 'A', 'B', 'C' and the next print('Done') are formatted.",
    },
    codeExample: {
      filename: "sep_end_demo.py",
      code: `print("07", "12", "2026", sep="-")
print("Loading", end="... ")
print("Ready!")`,
      caption: "sep='-' formats a date and end='... ' keeps the next print on the same line.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'print("07", "12", "2026", sep="-")',
        'print("Loading", end="... ")',
        'print("Ready!")',
      ],
      steps: [
        {
          line: 1,
          code: 'print("07", "12", "2026", sep="-")',
          variables: {},
          output: "07-12-2026",
          explanation: "Used '-' between the three items and ended with a normal newline.",
          status: "running",
        },
        {
          line: 2,
          code: 'print("Loading", end="... ")',
          variables: {},
          output: "07-12-2026\nLoading... ",
          explanation: "Printed Loading followed by '... ' with no line break.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("Ready!")',
          variables: {},
          output: "07-12-2026\nLoading... Ready!",
          explanation: "Printed Ready! right on the same line after the previous output.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test `sep` and `end` to print a formatted clock time `10:30:45` and a single-line countdown `3 2 1 Go!`.",
      starterCode: `print("10", "30", "45", sep=":")
print(3, 2, 1, end=" ")
print("Go!")`,
    },
    quiz: [
      {
        id: "q1-sepend",
        question: 'What does `print("A", "B", "C", sep=",")` output?',
        options: ["A B C", "A, B, C", "A,B,C", "A-B-C"],
        correctIndex: 2,
        explanation: "Because `sep=\",\"` has no space after the comma, it outputs `A,B,C`.",
      },
      {
        id: "q2-sepend",
        question: "What does the `end` parameter control in `print()`?",
        options: [
          "The separator between items",
          "What text/character is printed at the end of the line",
          "Stopping the program",
          "Converting text to uppercase",
        ],
        correctIndex: 1,
        explanation:
          "`end` controls what appears after the printed items (replacing the default newline `\\n`).",
      },
    ],
    practiceExercises: [
      {
        id: "ex-3-5-1",
        title: "Slash Date Format",
        difficulty: "Easy",
        prompt: 'Update `sep` in `print("15", "08", "2026", sep=...)` to print `15/08/2026`.',
        starterCode: `print("15", "08", "2026", sep=" ")`,
        hint: 'Set sep="/".',
        expectedOutputExample: "15/08/2026",
        sampleSolution: `print("15", "08", "2026", sep="/")`,
      },
      {
        id: "ex-3-5-2",
        title: "Join Two Prints on One Line",
        difficulty: "Medium",
        prompt:
          "Use two separate `print()` statements (`Python` and `Visual`) so they print `Python -> Visual` on one line.",
        starterCode: `print("Python")\nprint("Visual")`,
        hint: 'Add end=" -> " to the first print().',
        expectedOutputExample: "Python -> Visual",
        sampleSolution: `print("Python", end=" -> ")
print("Visual")`,
      },
      {
        id: "ex-3-5-3",
        title: "Custom Arrow Path",
        difficulty: "Challenge",
        prompt:
          "Use `sep=\" -> \"` inside one `print()` to output `Learn -> Visualize -> Practice`.",
        starterCode: `print("Learn", "Visualize", "Practice")`,
        hint: 'Pass sep=" -> " as a keyword argument.',
        expectedOutputExample: "Learn -> Visualize -> Practice",
        sampleSolution: `print("Learn", "Visualize", "Practice", sep=" -> ")`,
      },
    ],
    summary: [
      "`sep` changes the separator placed between comma-separated items (default: `' '`).",
      "`end` changes what is printed at the very end (default: `'\\n'` newline).",
      "Together they let you format lists, dates, and single-line progress cleanly.",
    ],
  },
];
