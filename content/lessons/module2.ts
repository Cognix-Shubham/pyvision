import type { LessonContent } from "./types";

export const MODULE_2_LESSONS: LessonContent[] = [
  {
    slug: "what-is-a-variable",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.1",
    title: "What is a Variable?",
    difficulty: "Absolute Beginner",
    durationMinutes: 12,
    objectives: [
      "Understand how a variable works like a labeled container in memory",
      "Learn what the assignment operator (`=`) actually does",
      "Store data in variables and reuse or print it later",
    ],
    explanation: {
      whatItMeans:
        "A variable is like a labeled storage box where we store a piece of data (a number, text, or true/false value) so we can refer to it by name later.",
      whyItIsNeeded:
        "Imagine a game where a player's score changes and needs to appear in 10 places. Without variables, you would have to manually rewrite the number everywhere. A variable gives the value one name.",
      howItWorks:
        "When you write `age = 18`, Python creates a box in memory, sticks the label `'age'` on it, and places `18` inside. The variable name always goes on the left, and the value goes on the right.",
      realLifeExampleTitle: "Labeled Kitchen Jars",
      realLifeExample:
        "In a kitchen, jars have labels like 'Sugar', 'Tea', and 'Salt'. You do not need to open every jar to check what is inside — you just look at the label. In Python, `age` or `name` is the label, and what is inside is the value.",
      keyRule:
        "`=` in Python does not mean 'equals in math' — it means 'store the right-side value inside the left-side variable'.",
    },
    visualizer: {
      type: "variable",
      variablePreset: "single-box",
      title: "Interactive Variable Box",
      hinglishHint:
        "Edit the variable name and value to watch Python update the memory box and trace.",
    },
    codeExample: {
      filename: "first_variable.py",
      code: `student_name = "Riya"
age = 18
print("Student:", student_name)
print("Age:", age)`,
      caption: "Created two labeled boxes in memory: 'student_name' and 'age'.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'student_name = "Riya"',
        "age = 18",
        'print("Student:", student_name)',
        'print("Age:", age)',
      ],
      steps: [
        {
          line: 1,
          code: 'student_name = "Riya"',
          variables: { student_name: { type: "str", value: "Riya" } },
          output: "",
          explanation: "Created 'student_name' in memory and stored \"Riya\".",
          status: "running",
        },
        {
          line: 2,
          code: "age = 18",
          variables: {
            student_name: { type: "str", value: "Riya" },
            age: { type: "int", value: 18 },
          },
          output: "",
          explanation: "Created a second box named 'age' and stored 18.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("Student:", student_name)',
          variables: {
            student_name: { type: "str", value: "Riya" },
            age: { type: "int", value: 18 },
          },
          output: "Student: Riya",
          explanation: "print() read the student_name box and displayed 'Student: Riya'.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Age:", age)',
          variables: {
            student_name: { type: "str", value: "Riya" },
            age: { type: "int", value: 18 },
          },
          output: "Student: Riya\nAge: 18",
          explanation: "print() displayed the value stored in age (18).",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Store your name, city, and favorite number in three variables and print them.",
      starterCode: `name = "Aarav"
city = "Mumbai"
lucky_number = 7

print(name)
print(city)
print(lucky_number)`,
    },
    quiz: [
      {
        id: "q1-var",
        question: "What does `score = 50` mean in Python?",
        options: [
          "Check if score equals 50",
          "Store the value 50 inside the variable named 'score'",
          "Print 50 on screen",
          "Delete 50",
        ],
        correctIndex: 1,
        explanation:
          "`=` is the assignment operator: it stores the right-side value (50) into the left-side variable (`score`).",
      },
      {
        id: "q2-var",
        question: "If `x = 10`, what does `print(\"x\")` print?",
        options: ["10", "x", "x = 10", "Error"],
        correctIndex: 1,
        explanation:
          "Inside quotes, `\"x\"` is plain text, not the variable! To print the variable's value, write `print(x)` without quotes.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-1-1",
        title: "Create a Pet Variable",
        difficulty: "Easy",
        prompt: "Create a variable `pet`, store your favorite animal, and print it.",
        starterCode: `pet = "Dog"\n`,
        hint: "Write print(pet) without quotes.",
        expectedOutputExample: "Dog",
        sampleSolution: `pet = "Dog"
print(pet)`,
      },
      {
        id: "ex-2-1-2",
        title: "Book Price Label",
        difficulty: "Medium",
        prompt:
          "Create `book_title` and `price` variables and print both with clear labels.",
        starterCode: `book_title = "Python Basics"\nprice = 299\n`,
        hint: 'Use print("Book:", book_title) and print("Price:", price).',
        expectedOutputExample: "Book: Python Basics\nPrice: 299",
        sampleSolution: `book_title = "Python Basics"
price = 299
print("Book:", book_title)
print("Price:", price)`,
      },
      {
        id: "ex-2-1-3",
        title: "Area of a Rectangle",
        difficulty: "Challenge",
        prompt:
          "Create `length = 12` and `width = 5`. Store `length * width` in a third variable `area` and print it.",
        starterCode: `length = 12\nwidth = 5\n`,
        hint: "Write area = length * width and then print(area).",
        expectedOutputExample: "60",
        sampleSolution: `length = 12
width = 5
area = length * width
print(area)`,
      },
    ],
    summary: [
      "A variable is a labeled container in memory that holds data.",
      "`=` stores the right-side value into the left-side variable.",
      "To use a variable's value, write its name without quotes.",
    ],
  },
  {
    slug: "variable-naming-rules",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.2",
    title: "Variable Naming Rules",
    difficulty: "Absolute Beginner",
    durationMinutes: 10,
    objectives: [
      "Identify valid vs invalid Python variable names",
      "Follow the snake_case naming convention (e.g. user_age)",
      "Know why Python reserved keywords cannot be used as variable names",
    ],
    explanation: {
      whatItMeans:
        "Python enforces specific syntax rules for variable names, along with clean style conventions.",
      whyItIsNeeded:
        "If someone wrote `2cars` or `my-score`, Python would not know whether it is a number or subtraction (`-`)! Strict rules prevent confusion.",
      howItWorks:
        "Remember 4 rules: 1) Start with a letter (a-z, A-Z) or underscore (`_`), never a digit (0-9). 2) Use only letters, digits, and `_` (no spaces or `-`). 3) Names are case-sensitive (`age` and `Age` are different). 4) Reserved Python keywords (`if`, `for`, `class`, `True`) are not allowed.",
      realLifeExampleTitle: "License Plate Formats",
      realLifeExample:
        "Just like you cannot put random spaces or emojis on a vehicle license plate — it has to follow a valid pattern — Python variable names must follow a clean format.",
      keyRule:
        "For multi-word variable names in Python, always use snake_case (lowercase words joined by underscores), like `total_marks` or `student_name`.",
    },
    visualizer: {
      type: "variable",
      variablePreset: "naming-compare",
      title: "Variable Name Validator",
      hinglishHint:
        "Type any variable name to test it: valid names create a memory box, invalid ones show a SyntaxError.",
    },
    codeExample: {
      filename: "naming_rules.py",
      code: `student_name = "Kabir"
score_2 = 95
_hidden = True
print(student_name, score_2, _hidden)`,
      caption: "Valid snake_case and underscore variable names.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'student_name = "Kabir"',
        "score_2 = 95",
        "_hidden = True",
        "print(student_name, score_2, _hidden)",
      ],
      steps: [
        {
          line: 1,
          code: 'student_name = "Kabir"',
          variables: { student_name: { type: "str", value: "Kabir" } },
          output: "",
          explanation: "snake_case name 'student_name' is valid — stored \"Kabir\".",
          status: "running",
        },
        {
          line: 2,
          code: "score_2 = 95",
          variables: {
            student_name: { type: "str", value: "Kabir" },
            score_2: { type: "int", value: 95 },
          },
          output: "",
          explanation: "Digits are allowed inside or at the end of a name (score_2 is valid), just not at the start.",
          status: "running",
        },
        {
          line: 3,
          code: "_hidden = True",
          variables: {
            student_name: { type: "str", value: "Kabir" },
            score_2: { type: "int", value: 95 },
            _hidden: { type: "bool", value: true },
          },
          output: "",
          explanation: "Starting with an underscore (_) is also valid.",
          status: "running",
        },
        {
          line: 4,
          code: "print(student_name, score_2, _hidden)",
          variables: {
            student_name: { type: "str", value: "Kabir" },
            score_2: { type: "int", value: 95 },
            _hidden: { type: "bool", value: true },
          },
          output: "Kabir 95 True",
          explanation: "Printed all three valid variables: Kabir 95 True.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run these valid snake_case names and experiment with meaningful variable names.",
      starterCode: `user_age = 19
first_rank = 1
print(user_age, first_rank)`,
    },
    quiz: [
      {
        id: "q1-naming",
        question: "Which of these variable names is INVALID in Python?",
        options: ["user_1", "_total", "2nd_player", "maxScore"],
        correctIndex: 2,
        explanation:
          "A variable name can never start with a digit (`2`), so `2nd_player` causes a SyntaxError.",
      },
      {
        id: "q2-naming",
        question: "Which naming style is recommended in Python?",
        options: ["my-age", "my_age (snake_case)", "my age", "1my_age"],
        correctIndex: 1,
        explanation:
          "According to Python's PEP 8 style guide, lowercase words joined with underscores (`snake_case`) are preferred.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-2-1",
        title: "Clean Meaningful Names",
        difficulty: "Easy",
        prompt:
          "Use clear snake_case variable names (`monthly_fee`, `months`) instead of `a` and `b` to print the total fee.",
        starterCode: `monthly_fee = 500\nmonths = 2\n`,
        hint: "Calculate total_fee = monthly_fee * months and print it.",
        expectedOutputExample: "1000",
        sampleSolution: `monthly_fee = 500
months = 2
total_fee = monthly_fee * months
print(total_fee)`,
      },
      {
        id: "ex-2-2-2",
        title: "Fix the Hyphen Bug",
        difficulty: "Medium",
        prompt:
          "`first-name` is invalid because `-` is subtraction. Keep the valid `first_name` version and print it.",
        starterCode: `# Fixed from first-name\nfirst_name = "Neha"\nprint(first_name)`,
        hint: "Use underscore (_) instead of hyphen (-).",
        expectedOutputExample: "Neha",
        sampleSolution: `first_name = "Neha"
print(first_name)`,
      },
      {
        id: "ex-2-2-3",
        title: "Case Sensitivity Check",
        difficulty: "Challenge",
        prompt:
          "Create `city = \"Pune\"` and `City = \"Goa\"` and print both to verify Python treats them as separate variables.",
        starterCode: `city = "Pune"\nCity = "Goa"\n`,
        hint: "Call print(city) and print(City).",
        expectedOutputExample: "Pune\nGoa",
        sampleSolution: `city = "Pune"
City = "Goa"
print(city)
print(City)`,
      },
    ],
    summary: [
      "Variable names must start with a letter or underscore (_), never a digit.",
      "Spaces, hyphens (-), and special symbols (@, $, !) are not allowed.",
      "Python is case-sensitive (`age` != `Age`) and reserved keywords (`if`, `for`, `class`) cannot be variable names.",
    ],
  },
  {
    slug: "reassigning-variables",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.3",
    title: "Reassigning Variables",
    difficulty: "Absolute Beginner",
    durationMinutes: 12,
    objectives: [
      "Understand what happens to the old value when you assign a new value",
      "See how self-updating lines like `score = score + 10` work",
      "Trace how a variable changes step by step",
    ],
    explanation: {
      whatItMeans:
        "Reassigning means replacing the old value inside an existing variable box with a brand-new value.",
      whyItIsNeeded:
        "In real programs, values change over time: game scores rise, wallet balances drop, and battery percentages update. Reassignment keeps state current.",
      howItWorks:
        "When you write `score = 25` again, Python does not create a second box — it removes the old value from `score` and puts 25 in. In `score = score + 5`, Python evaluates the right side (old score + 5) first, then stores the result back into `score`.",
      realLifeExampleTitle: "A Classroom Whiteboard",
      realLifeExample:
        "Suppose a whiteboard reads 'Score: 10'. When a team scores again, you do not buy a new whiteboard — you erase 10 and write '20'. The old 10 is gone, and everyone sees 20.",
      keyRule:
        "`x = x + 1` is not a math equation — it means: 'take the current value of x, add 1, and store the new total back in x'.",
    },
    visualizer: {
      type: "variable",
      variablePreset: "reassign-box",
      title: "Interactive Variable Reassignment",
      hinglishHint:
        "Edit the initial and reassigned values to watch how the same 'score' box updates.",
    },
    codeExample: {
      filename: "reassign_score.py",
      code: `score = 10
print("Start:", score)
score = score + 5
print("After bonus:", score)
score = 100
print("Final:", score)`,
      caption: "One variable 'score' holds three different values at different steps.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "score = 10",
        'print("Start:", score)',
        "score = score + 5",
        'print("After bonus:", score)',
        "score = 100",
        'print("Final:", score)',
      ],
      steps: [
        {
          line: 1,
          code: "score = 10",
          variables: { score: { type: "int", value: 10 } },
          output: "",
          explanation: "Created 'score' and stored initial value 10.",
          status: "running",
        },
        {
          line: 2,
          code: 'print("Start:", score)',
          variables: { score: { type: "int", value: 10 } },
          output: "Start: 10",
          explanation: "score holds 10 right now, so 'Start: 10' is printed.",
          status: "running",
        },
        {
          line: 3,
          code: "score = score + 5",
          variables: { score: { type: "int", value: 15 } },
          output: "Start: 10",
          explanation: "Right side ran first: 10 + 5 = 15. Stored 15 back into score.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("After bonus:", score)',
          variables: { score: { type: "int", value: 15 } },
          output: "Start: 10\nAfter bonus: 15",
          explanation: "Printed the updated score (15).",
          status: "running",
        },
        {
          line: 5,
          code: "score = 100",
          variables: { score: { type: "int", value: 100 } },
          output: "Start: 10\nAfter bonus: 15",
          explanation: "Reassigned score directly to 100 — the old 15 is replaced.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("Final:", score)',
          variables: { score: { type: "int", value: 100 } },
          output: "Start: 10\nAfter bonus: 15\nFinal: 100",
          explanation: "Printed the final value 100.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Track a wallet balance: start at 500, spend 150, then add 200 and print each step.",
      starterCode: `wallet = 500
print("Start:", wallet)
wallet = wallet - 150
print("After spend:", wallet)
wallet = wallet + 200
print("Final:", wallet)`,
    },
    quiz: [
      {
        id: "q1-reassign",
        question: "What does `x = 5; x = 12; print(x)` output?",
        options: ["5", "12", "5 12", "17"],
        correctIndex: 1,
        explanation:
          "The second line overwrites x with 12, so print(x) outputs 12.",
      },
      {
        id: "q2-reassign",
        question: "After `coins = 20; coins = coins + 5`, what is `coins`?",
        options: ["20", "5", "25", "Error"],
        correctIndex: 2,
        explanation:
          "Python evaluates the right side first (20 + 5 = 25), then stores 25 back into coins.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-3-1",
        title: "Level Up Counter",
        difficulty: "Easy",
        prompt: "Set `level = 1`, print it, reassign `level` to 2, and print it again.",
        starterCode: `level = 1\n`,
        hint: "Call print(level), then level = 2, then print(level).",
        expectedOutputExample: "1\n2",
        sampleSolution: `level = 1
print(level)
level = 2
print(level)`,
      },
      {
        id: "ex-2-3-2",
        title: "Add Points Twice",
        difficulty: "Medium",
        prompt:
          "Start with `points = 10`. Add 15, then subtract 5, and print the final points.",
        starterCode: `points = 10\n`,
        hint: "Use points = points + 15 and points = points - 5.",
        expectedOutputExample: "20",
        sampleSolution: `points = 10
points = points + 15
points = points - 5
print(points)`,
      },
      {
        id: "ex-2-3-3",
        title: "Swap Two Boxes",
        difficulty: "Challenge",
        prompt:
          "Swap `a = 10` and `b = 20` using a third temporary variable `temp`, then run `print(a, b)`.",
        starterCode: `a = 10\nb = 20\n# Swap using temp\n`,
        hint: "temp = a; a = b; b = temp.",
        expectedOutputExample: "20 10",
        sampleSolution: `a = 10
b = 20
temp = a
a = b
b = temp
print(a, b)`,
      },
    ],
    summary: [
      "Reassigning a variable replaces its previous value.",
      "`var = var + 5` evaluates the right side first and stores the result back in `var`.",
      "Reassignment lets programs track changing values like scores, balances, and counts.",
    ],
  },
  {
    slug: "int-and-float",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.4",
    title: "Numbers: int and float",
    difficulty: "Absolute Beginner",
    durationMinutes: 12,
    objectives: [
      "Understand the difference between whole numbers (int) and decimals (float)",
      "Learn what happens when int and float are combined in math",
      "Understand why division (/) always produces a float",
    ],
    explanation: {
      whatItMeans:
        "Python stores numbers mainly in two basic types: `int` (integers — whole numbers with no decimal point like 5, -10, 0) and `float` (floating-point — numbers with a decimal point like 3.14, 9.5, 2.0).",
      whyItIsNeeded:
        "Counting (3 books, 18 years) uses whole numbers, while prices ($49.50), weights (62.4 kg), and percentages (88.75%) require decimals.",
      howItWorks:
        "As soon as Python sees a decimal point, it stores the number as a `float` — even `2.0`. When you combine an `int` and a `float` in math, Python produces a `float` so no decimal precision is lost.",
      realLifeExampleTitle: "Counting vs Measuring",
      realLifeExample:
        "You can count 30 students in a classroom (`int`), never 30.5 students! But you measure 1.5 liters of water or a temperature of 36.8°C (`float`).",
      keyRule:
        "No decimal point = `int`. Has a decimal point = `float`. And normal division (`10 / 2`) in Python always gives a `float` (`5.0`).",
    },
    visualizer: {
      type: "data-type",
      dataTypePreset: "int-float",
      title: "Interactive int vs float Visualizer",
      hinglishHint:
        "Edit the whole number and decimal value to see their type tags and the combined result!",
    },
    codeExample: {
      filename: "numbers_demo.py",
      code: `notebooks = 4
unit_price = 35.5
total_cost = notebooks * unit_price
half = 10 / 2
print("Total:", total_cost)
print("Half:", half)`,
      caption: "int * float -> float, and 10 / 2 -> 5.0 (float).",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "notebooks = 4",
        "unit_price = 35.5",
        "total_cost = notebooks * unit_price",
        "half = 10 / 2",
        'print("Total:", total_cost)',
        'print("Half:", half)',
      ],
      steps: [
        {
          line: 1,
          code: "notebooks = 4",
          variables: { notebooks: { type: "int", value: 4 } },
          output: "",
          explanation: "4 has no decimal point, so its type is 'int'.",
          status: "running",
        },
        {
          line: 2,
          code: "unit_price = 35.5",
          variables: {
            notebooks: { type: "int", value: 4 },
            unit_price: { type: "float", value: 35.5 },
          },
          output: "",
          explanation: "35.5 has a decimal point, so its type is 'float'.",
          status: "running",
        },
        {
          line: 3,
          code: "total_cost = notebooks * unit_price",
          variables: {
            notebooks: { type: "int", value: 4 },
            unit_price: { type: "float", value: 35.5 },
            total_cost: { type: "float", value: 142.0 },
          },
          output: "",
          explanation: "4 * 35.5 = 142.0 — multiplying an int and a float produces a float.",
          status: "running",
        },
        {
          line: 4,
          code: "half = 10 / 2",
          variables: {
            notebooks: { type: "int", value: 4 },
            unit_price: { type: "float", value: 35.5 },
            total_cost: { type: "float", value: 142.0 },
            half: { type: "float", value: 5.0 },
          },
          output: "",
          explanation: "Single-slash (/) division always returns a float, so 10 / 2 = 5.0.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Total:", total_cost)',
          variables: {
            notebooks: { type: "int", value: 4 },
            unit_price: { type: "float", value: 35.5 },
            total_cost: { type: "float", value: 142.0 },
            half: { type: "float", value: 5.0 },
          },
          output: "Total: 142.0",
          explanation: "Printed total_cost (142.0).",
          status: "running",
        },
        {
          line: 6,
          code: 'print("Half:", half)',
          variables: {
            notebooks: { type: "int", value: 4 },
            unit_price: { type: "float", value: 35.5 },
            total_cost: { type: "float", value: 142.0 },
            half: { type: "float", value: 5.0 },
          },
          output: "Total: 142.0\nHalf: 5.0",
          explanation: "Printed half (5.0).",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Store marks for 3 subjects (int) and compute their average (float).",
      starterCode: `math = 85
science = 90
english = 80
average = (math + science + english) / 3
print("Average:", average)`,
    },
    quiz: [
      {
        id: "q1-num",
        question: "What data type is `5.0`?",
        options: ["int", "float", "str", "bool"],
        correctIndex: 1,
        explanation:
          "Even when the digit after the decimal is zero, a decimal point makes it a `float`.",
      },
      {
        id: "q2-num",
        question: "What is the result of `8 / 2` in Python?",
        options: ["4", "4.0", "2", "Error"],
        correctIndex: 1,
        explanation:
          "Standard division `/` in Python always returns a `float`, so `8 / 2` evaluates to `4.0`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-4-1",
        title: "Int and Float Pair",
        difficulty: "Easy",
        prompt:
          "Create an integer `apples = 5` and a float `weight = 0.75` and print both.",
        starterCode: `apples = 5\nweight = 0.75\n`,
        hint: "Call print(apples) and print(weight).",
        expectedOutputExample: "5\n0.75",
        sampleSolution: `apples = 5
weight = 0.75
print(apples)
print(weight)`,
      },
      {
        id: "ex-2-4-2",
        title: "Coffee Shop Bill",
        difficulty: "Medium",
        prompt:
          "Calculate and print the total cost of 2 cups of coffee at 75.50 each.",
        starterCode: `cups = 2\nprice_per_cup = 75.50\n`,
        hint: "Use total = cups * price_per_cup.",
        expectedOutputExample: "151.0",
        sampleSolution: `cups = 2
price_per_cup = 75.50
total = cups * price_per_cup
print(total)`,
      },
      {
        id: "ex-2-4-3",
        title: "Celsius to Fahrenheit",
        difficulty: "Challenge",
        prompt:
          "Convert celsius = 25 to Fahrenheit using `(celsius * 9 / 5) + 32` and print the result.",
        starterCode: `celsius = 25\n`,
        hint: "Store fahrenheit = (celsius * 9 / 5) + 32 and print it.",
        expectedOutputExample: "77.0",
        sampleSolution: `celsius = 25
fahrenheit = (celsius * 9 / 5) + 32
print(fahrenheit)`,
      },
    ],
    summary: [
      "Whole numbers (positive, negative, zero) are `int`.",
      "Numbers with a decimal point (like 3.14 or 5.0) are `float`.",
      "Mixing `int` and `float` or using `/` division results in a `float`.",
    ],
  },
  {
    slug: "strings-intro",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.5",
    title: "Text: Strings (str)",
    difficulty: "Absolute Beginner",
    durationMinutes: 15,
    objectives: [
      "Understand what a String (str) is in Python",
      "Know the difference between numbers inside quotes ('25') and real numbers (25)",
      "Join strings with '+' (concatenation) and measure length with len()",
    ],
    explanation: {
      whatItMeans:
        "A String (`str`) is a sequence of characters written inside quotes — such as names, messages, addresses, or passwords.",
      whyItIsNeeded:
        "Programs do much more than math — they greet users, display messages, and format sentences. All text data is stored as a String.",
      howItWorks:
        "Anything inside single quotes `'...'` or double quotes `\"...\"` — letters, spaces, punctuation, and even digits — becomes a String. You can join strings with `+` (concatenation) and count their characters with `len(text)`.",
      realLifeExampleTitle: "Beads Strung on a Thread",
      realLifeExample:
        "Just like beads arranged one after another on a thread, a String holds characters (`'P'`, `'y'`, `'t'`, `'h'`, `'o'`, `'n'`) in an exact sequence. That is why it is called a String!",
      keyRule:
        "`\"5\" + \"5\"` produces `\"55\"` (joining text), not `10`! Remove quotes when you want real numbers.",
    },
    visualizer: {
      type: "data-type",
      dataTypePreset: "strings",
      title: "Interactive String Concatenation Visualizer",
      hinglishHint:
        "Edit Name and City to watch Python store strings in memory and join them with '+'.",
    },
    codeExample: {
      filename: "strings_intro.py",
      code: `first = "Py"
second = "Vision"
brand = first + second
print(brand)
print("Length:", len(brand))`,
      caption: "'+' joins strings together and len() counts total characters.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'first = "Py"',
        'second = "Vision"',
        "brand = first + second",
        "print(brand)",
        'print("Length:", len(brand))',
      ],
      steps: [
        {
          line: 1,
          code: 'first = "Py"',
          variables: { first: { type: "str", value: "Py" } },
          output: "",
          explanation: "Stored the 2-character string \"Py\" in 'first'.",
          status: "running",
        },
        {
          line: 2,
          code: 'second = "Vision"',
          variables: {
            first: { type: "str", value: "Py" },
            second: { type: "str", value: "Vision" },
          },
          output: "",
          explanation: "Stored \"Vision\" in 'second'.",
          status: "running",
        },
        {
          line: 3,
          code: "brand = first + second",
          variables: {
            first: { type: "str", value: "Py" },
            second: { type: "str", value: "Vision" },
            brand: { type: "str", value: "PyVision" },
          },
          output: "",
          explanation: "'+' joined both strings together into \"PyVision\".",
          status: "running",
        },
        {
          line: 4,
          code: "print(brand)",
          variables: {
            first: { type: "str", value: "Py" },
            second: { type: "str", value: "Vision" },
            brand: { type: "str", value: "PyVision" },
          },
          output: "PyVision",
          explanation: "Printed 'PyVision' on screen.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Length:", len(brand))',
          variables: {
            first: { type: "str", value: "Py" },
            second: { type: "str", value: "Vision" },
            brand: { type: "str", value: "PyVision" },
          },
          output: "PyVision\nLength: 8",
          explanation: "len('PyVision') counted 8 characters and printed 'Length: 8'.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Store first_name and last_name as strings, join them with a space \" \", and print the full name and length.",
      starterCode: `first_name = "Rohan"
last_name = "Verma"
full_name = first_name + " " + last_name
print(full_name)
print("Letters + space:", len(full_name))`,
    },
    quiz: [
      {
        id: "q1-str",
        question: 'What is the output of `"10" + "20"`?',
        options: ["30", "1020", "10 + 20", "Error"],
        correctIndex: 1,
        explanation:
          "Because of the quotes, \"10\" and \"20\" are strings. `+` joins them together into \"1020\".",
      },
      {
        id: "q2-str",
        question: 'What does `len("Hi!")` return?',
        options: ["2", "3", "4", "Hi!"],
        correctIndex: 1,
        explanation:
          "\"Hi!\" has 3 characters: 'H', 'i', and '!'.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-5-1",
        title: "Greeting Builder",
        difficulty: "Easy",
        prompt:
          'Join `greeting = "Hello"` and `name = "Meera"` to print `"Hello Meera"`.',
        starterCode: `greeting = "Hello"\nname = "Meera"\n`,
        hint: 'Include a space " " in between: greeting + " " + name.',
        expectedOutputExample: "Hello Meera",
        sampleSolution: `greeting = "Hello"
name = "Meera"
print(greeting + " " + name)`,
      },
      {
        id: "ex-2-5-2",
        title: "Count Username Length",
        difficulty: "Medium",
        prompt:
          'Find and print the length of `username = "coder_01"` using `len()`.',
        starterCode: `username = "coder_01"\n`,
        hint: "Use len(username).",
        expectedOutputExample: "8",
        sampleSolution: `username = "coder_01"
print(len(username))`,
      },
      {
        id: "ex-2-5-3",
        title: "Repeat Text with *",
        difficulty: "Challenge",
        prompt:
          'Multiplying a string by a number repeats it! Print a 10-star divider above and below `"Welcome!"`.',
        starterCode: `line = "*" * 10\nprint(line)`,
        hint: "String * number repeats that string N times.",
        expectedOutputExample: "**********\nWelcome!\n**********",
        sampleSolution: `line = "*" * 10
print(line)
print("Welcome!")
print(line)`,
      },
    ],
    summary: [
      "Anything inside quotes ('...' or \"...\") is a String (`str`).",
      "`+` joins (concatenates) two strings together.",
      "`len(text)` counts every character in a string, including spaces.",
    ],
  },
  {
    slug: "booleans-intro",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.6",
    title: "Booleans: True and False",
    difficulty: "Absolute Beginner",
    durationMinutes: 10,
    objectives: [
      "Understand the Boolean (`bool`) type and why it only has 2 values",
      "Remember to capitalize `True` and `False` without quotes",
      "See how comparisons like `age >= 18` produce Boolean values",
    ],
    explanation: {
      whatItMeans:
        "A Boolean (`bool`) is a data type with only two possible values: `True` or `False` (yes or no).",
      whyItIsNeeded:
        "Computers make decisions based on clear yes/no answers: 'Is the user logged in?', 'Is the password correct?', 'Is age >= 18?'. Without Booleans, `if-else` logic could not work.",
      howItWorks:
        "`True` and `False` are written without quotes and always start with a capital `T` or `F`. If you put `\"True\"` in quotes, Python treats it as a String instead of a Boolean!",
      realLifeExampleTitle: "A Light Switch (ON / OFF)",
      realLifeExample:
        "A room light switch has only two states: ON (`True`) or OFF (`False`). There is no middle state. Booleans are the switches inside your code.",
      keyRule:
        "`True` and `False` ALWAYS start with a capital letter and never have quotes around them.",
    },
    visualizer: {
      type: "data-type",
      dataTypePreset: "booleans",
      title: "Interactive Boolean Decision Visualizer",
      hinglishHint:
        "Change age (e.g. 15 vs 20) to watch `age >= 18` flip between False and True.",
    },
    codeExample: {
      filename: "booleans_demo.py",
      code: `is_logged_in = True
has_ticket = False
age = 20
can_vote = age >= 18
print("Logged in:", is_logged_in)
print("Can vote:", can_vote)`,
      caption: "Direct Boolean values and a Boolean result from a comparison.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "is_logged_in = True",
        "has_ticket = False",
        "age = 20",
        "can_vote = age >= 18",
        'print("Logged in:", is_logged_in)',
        'print("Can vote:", can_vote)',
      ],
      steps: [
        {
          line: 1,
          code: "is_logged_in = True",
          variables: { is_logged_in: { type: "bool", value: true } },
          output: "",
          explanation: "Stored Boolean True in is_logged_in.",
          status: "running",
        },
        {
          line: 2,
          code: "has_ticket = False",
          variables: {
            is_logged_in: { type: "bool", value: true },
            has_ticket: { type: "bool", value: false },
          },
          output: "",
          explanation: "Stored Boolean False in has_ticket.",
          status: "running",
        },
        {
          line: 3,
          code: "age = 20",
          variables: {
            is_logged_in: { type: "bool", value: true },
            has_ticket: { type: "bool", value: false },
            age: { type: "int", value: 20 },
          },
          output: "",
          explanation: "Stored integer 20 in age.",
          status: "running",
        },
        {
          line: 4,
          code: "can_vote = age >= 18",
          variables: {
            is_logged_in: { type: "bool", value: true },
            has_ticket: { type: "bool", value: false },
            age: { type: "int", value: 20 },
            can_vote: { type: "bool", value: true },
          },
          output: "",
          explanation: "20 >= 18 is true, so the comparison returned True and stored it in can_vote.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Logged in:", is_logged_in)',
          variables: {
            is_logged_in: { type: "bool", value: true },
            has_ticket: { type: "bool", value: false },
            age: { type: "int", value: 20 },
            can_vote: { type: "bool", value: true },
          },
          output: "Logged in: True",
          explanation: "Printed 'Logged in: True'.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("Can vote:", can_vote)',
          variables: {
            is_logged_in: { type: "bool", value: true },
            has_ticket: { type: "bool", value: false },
            age: { type: "int", value: 20 },
            can_vote: { type: "bool", value: true },
          },
          output: "Logged in: True\nCan vote: True",
          explanation: "Printed 'Can vote: True'.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test `marks = 35` and `marks = 75` to see what `passed = marks >= 40` produces.",
      starterCode: `marks = 35
passed = marks >= 40
print("Passed:", passed)`,
    },
    quiz: [
      {
        id: "q1-bool",
        question: "Which of these is a valid Python Boolean?",
        options: ["true", '"True"', "True", "YES"],
        correctIndex: 2,
        explanation:
          "Python Booleans use capital `True` and `False` with no quotes.",
      },
      {
        id: "q2-bool",
        question: "What does `10 > 25` evaluate to?",
        options: ["True", "False", "10", "25"],
        correctIndex: 1,
        explanation: "10 is not greater than 25, so the comparison returns `False`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-6-1",
        title: "Status Flag",
        difficulty: "Easy",
        prompt: "Store `is_raining = False` and print it.",
        starterCode: `is_raining = False\n`,
        hint: "Write print(is_raining).",
        expectedOutputExample: "False",
        sampleSolution: `is_raining = False
print(is_raining)`,
      },
      {
        id: "ex-2-6-2",
        title: "Budget Check",
        difficulty: "Medium",
        prompt:
          "With `budget = 500` and `shirt_price = 450`, create `can_buy = budget >= shirt_price` and print it.",
        starterCode: `budget = 500\nshirt_price = 450\n`,
        hint: "Store can_buy = budget >= shirt_price and print it.",
        expectedOutputExample: "True",
        sampleSolution: `budget = 500
shirt_price = 450
can_buy = budget >= shirt_price
print(can_buy)`,
      },
      {
        id: "ex-2-6-3",
        title: "Equality Check",
        difficulty: "Challenge",
        prompt:
          'Compare `pin_entered = 1234` and `saved_pin = 1234` using `==` and print the Boolean result.',
        starterCode: `pin_entered = 1234\nsaved_pin = 1234\n`,
        hint: "Use is_match = (pin_entered == saved_pin).",
        expectedOutputExample: "True",
        sampleSolution: `pin_entered = 1234
saved_pin = 1234
is_match = pin_entered == saved_pin
print(is_match)`,
      },
    ],
    summary: [
      "A Boolean (`bool`) only has two values: `True` and `False`.",
      "Capitalization matters — `true` or `\"True\"` are not Python Booleans.",
      "Comparisons (`>`, `<`, `==`, `>=`) always return a Boolean value.",
    ],
  },
  {
    slug: "checking-types",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.7",
    title: "Checking Types with type()",
    difficulty: "Absolute Beginner",
    durationMinutes: 10,
    objectives: [
      "Inspect any variable's data type using built-in `type()`",
      "Recognize `<class 'int'>`, `<class 'float'>`, `<class 'str'>`, and `<class 'bool'>`",
      "Spot type mismatch bugs quickly when debugging",
    ],
    explanation: {
      whatItMeans:
        "`type(variable)` is a built-in Python tool that tells you what kind of data (`int`, `float`, `str`, `bool`) is stored inside a variable.",
      whyItIsNeeded:
        "`25` and `\"25\"` look similar on screen, yet math works on one and fails on the other! `type()` reveals the truth immediately when your program behaves unexpectedly.",
      howItWorks:
        "Calling `type(x)` checks the value inside box `x` and returns its class — such as `<class 'int'>` or `<class 'str'>`.",
      realLifeExampleTitle: "Airport Baggage Scanner",
      realLifeExample:
        "You cannot tell from the outside of a bag whether a bottle inside holds liquid or solid — the scanner reveals what is inside. `type()` is like an X-ray scanner for Python variables.",
      keyRule:
        "In Python, the value inside the box has the type — if you put a new value of a different type in the same box, `type()` reflects the new value.",
    },
    visualizer: {
      type: "data-type",
      dataTypePreset: "type-inspect",
      title: "Interactive type() Inspector",
      hinglishHint:
        "Try typing 42, 3.14, True, or hello to see what Python's type(item) detects!",
    },
    codeExample: {
      filename: "inspect_types.py",
      code: `a = 42
b = 3.14
c = "42"
d = True
print(type(a))
print(type(b))
print(type(c))
print(type(d))`,
      caption: "42 (int) and \"42\" (str) report completely different types.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "a = 42",
        "b = 3.14",
        'c = "42"',
        "d = True",
        "print(type(a))",
        "print(type(b))",
        "print(type(c))",
        "print(type(d))",
      ],
      steps: [
        {
          line: 1,
          code: "a = 42",
          variables: { a: { type: "int", value: 42 } },
          output: "",
          explanation: "Stored integer 42 in a.",
          status: "running",
        },
        {
          line: 2,
          code: "b = 3.14",
          variables: {
            a: { type: "int", value: 42 },
            b: { type: "float", value: 3.14 },
          },
          output: "",
          explanation: "Stored float 3.14 in b.",
          status: "running",
        },
        {
          line: 3,
          code: 'c = "42"',
          variables: {
            a: { type: "int", value: 42 },
            b: { type: "float", value: 3.14 },
            c: { type: "str", value: "42" },
          },
          output: "",
          explanation: "Because of quotes, string \"42\" is stored in c.",
          status: "running",
        },
        {
          line: 4,
          code: "d = True",
          variables: {
            a: { type: "int", value: 42 },
            b: { type: "float", value: 3.14 },
            c: { type: "str", value: "42" },
            d: { type: "bool", value: true },
          },
          output: "",
          explanation: "Stored Boolean True in d.",
          status: "running",
        },
        {
          line: 5,
          code: "print(type(a))",
          variables: {
            a: { type: "int", value: 42 },
            b: { type: "float", value: 3.14 },
            c: { type: "str", value: "42" },
            d: { type: "bool", value: true },
          },
          output: "<class 'int'>",
          explanation: "type(a) displayed <class 'int'>.",
          status: "running",
        },
        {
          line: 6,
          code: "print(type(b))",
          variables: {
            a: { type: "int", value: 42 },
            b: { type: "float", value: 3.14 },
            c: { type: "str", value: "42" },
            d: { type: "bool", value: true },
          },
          output: "<class 'int'>\n<class 'float'>",
          explanation: "type(b) displayed <class 'float'>.",
          status: "running",
        },
        {
          line: 7,
          code: "print(type(c))",
          variables: {
            a: { type: "int", value: 42 },
            b: { type: "float", value: 3.14 },
            c: { type: "str", value: "42" },
            d: { type: "bool", value: true },
          },
          output: "<class 'int'>\n<class 'float'>\n<class 'str'>",
          explanation: "type(c) displayed <class 'str'> — even though it holds digits!",
          status: "running",
        },
        {
          line: 8,
          code: "print(type(d))",
          variables: {
            a: { type: "int", value: 42 },
            b: { type: "float", value: 3.14 },
            c: { type: "str", value: "42" },
            d: { type: "bool", value: true },
          },
          output:
            "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>",
          explanation: "type(d) displayed <class 'bool'>.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Assign a number and then a string to the same variable `box` and check `print(type(box))` after each!",
      starterCode: `box = 100
print(type(box))
box = "Hundred"
print(type(box))`,
    },
    quiz: [
      {
        id: "q1-type",
        question: 'What is the output of `print(type("False"))`?',
        options: [
          "<class 'bool'>",
          "<class 'str'>",
          "<class 'int'>",
          "False",
        ],
        correctIndex: 1,
        explanation:
          "Because \"False\" is wrapped in quotes, Python treats it as a String (`str`).",
      },
      {
        id: "q2-type",
        question: 'What does `type(10 / 2)` return?',
        options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "5"],
        correctIndex: 1,
        explanation: "10 / 2 evaluates to 5.0, which is a float.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-7-1",
        title: "Check 4 Basic Types",
        difficulty: "Easy",
        prompt: "Print the `type()` of four variables (int, float, str, bool).",
        starterCode: `n = 7\npi = 3.14\nword = "Hi"\nok = True\n`,
        hint: "Write print(type(...)) for each variable.",
        expectedOutputExample:
          "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>",
        sampleSolution: `n = 7
pi = 3.14
word = "Hi"
ok = True
print(type(n))
print(type(pi))
print(type(word))
print(type(ok))`,
      },
      {
        id: "ex-2-7-2",
        title: "Dynamic Type Change",
        difficulty: "Medium",
        prompt:
          "Set `data = 10` and print `type(data)`, then set `data = 10.0` and print `type(data)` again.",
        starterCode: `data = 10\n`,
        hint: "Call print(type(data)) after each assignment.",
        expectedOutputExample: "<class 'int'>\n<class 'float'>",
        sampleSolution: `data = 10
print(type(data))
data = 10.0
print(type(data))`,
      },
      {
        id: "ex-2-7-3",
        title: "Mystery Expression Type",
        difficulty: "Challenge",
        prompt:
          "Print both the value and `type(result)` for `result = 5 + 2.5`.",
        starterCode: `result = 5 + 2.5\n`,
        hint: "Call print(result) and print(type(result)).",
        expectedOutputExample: "7.5\n<class 'float'>",
        sampleSolution: `result = 5 + 2.5
print(result)
print(type(result))`,
      },
    ],
    summary: [
      "`type(x)` inspects the data type of any value or variable.",
      "Digits inside quotes (`\"42\"`) have type `str`, not `int`.",
      "Python uses dynamic typing — reassigning a variable can change its type.",
    ],
  },
  {
    slug: "type-conversion",
    moduleId: 2,
    moduleTitle: "Variables & Data Types",
    lessonNumber: "2.8",
    title: "Type Conversion (int, float, str)",
    difficulty: "Absolute Beginner",
    durationMinutes: 15,
    objectives: [
      "Safely convert values with `int()`, `float()`, and `str()`",
      "Understand when TypeError and ValueError happen",
      "Combine text and numbers cleanly in real programs",
    ],
    explanation: {
      whatItMeans:
        "Type Conversion (also called Type Casting) means changing a value from one compatible data type to another — such as converting string `\"25\"` into integer `25`, or integer `18` into string `\"18\"`.",
      whyItIsNeeded:
        "User text from `input()` always arrives as a String (`str`). To do math on it, you must convert it with `int()` or `float()`. Also, joining `\"Age: \" + 18` causes a TypeError unless `18` is converted with `str(18)`!",
      howItWorks:
        "`int(\"25\")` -> `25`, `float(\"3.5\")` -> `3.5`, `str(99)` -> `\"99\"`. If you try to convert non-numeric text like `int(\"hello\")`, Python raises a `ValueError`.",
      realLifeExampleTitle: "Currency Exchange Counter",
      realLifeExample:
        "When traveling abroad, you exchange one currency for local currency before spending it. Similarly, you convert a String into an `int` or `float` before doing math.",
      keyRule:
        "`int()` only works on valid integer text (like `\"42\"`) or floats (truncating decimals); non-numeric text like `\"abc\"` raises a `ValueError`.",
    },
    visualizer: {
      type: "data-type",
      dataTypePreset: "type-convert",
      title: "Interactive Type Conversion Visualizer",
      hinglishHint:
        'Try "18" or "abc" in the text box — valid digits convert with int(), while invalid text shows a ValueError!',
    },
    codeExample: {
      filename: "type_conversion.py",
      code: `price_text = "250"
price = int(price_text)
final_price = price + 50
summary = "Total: Rs " + str(final_price)
print(summary)`,
      caption: "Converted string to int for math, then converted the result back with str() for joining.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'price_text = "250"',
        "price = int(price_text)",
        "final_price = price + 50",
        'summary = "Total: Rs " + str(final_price)',
        "print(summary)",
      ],
      steps: [
        {
          line: 1,
          code: 'price_text = "250"',
          variables: { price_text: { type: "str", value: "250" } },
          output: "",
          explanation: "price_text starts as the String \"250\".",
          status: "running",
        },
        {
          line: 2,
          code: "price = int(price_text)",
          variables: {
            price_text: { type: "str", value: "250" },
            price: { type: "int", value: 250 },
          },
          output: "",
          explanation: "int(\"250\") converted the string into the integer 250.",
          status: "running",
        },
        {
          line: 3,
          code: "final_price = price + 50",
          variables: {
            price_text: { type: "str", value: "250" },
            price: { type: "int", value: 250 },
            final_price: { type: "int", value: 300 },
          },
          output: "",
          explanation: "Calculated 250 + 50 = 300.",
          status: "running",
        },
        {
          line: 4,
          code: 'summary = "Total: Rs " + str(final_price)',
          variables: {
            price_text: { type: "str", value: "250" },
            price: { type: "int", value: 250 },
            final_price: { type: "int", value: 300 },
            summary: { type: "str", value: "Total: Rs 300" },
          },
          output: "",
          explanation: "str(300) converted 300 to \"300\" so '+' can join the strings.",
          status: "running",
        },
        {
          line: 5,
          code: "print(summary)",
          variables: {
            price_text: { type: "str", value: "250" },
            price: { type: "int", value: 250 },
            final_price: { type: "int", value: 300 },
            summary: { type: "str", value: "Total: Rs 300" },
          },
          output: "Total: Rs 300",
          explanation: "Printed 'Total: Rs 300' on screen.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        'See how `int("15") + 5` works cleanly, and try removing `int()` to observe the TypeError!',
      starterCode: `qty_text = "15"
qty = int(qty_text)
print("Total quantity:", qty + 5)`,
    },
    quiz: [
      {
        id: "q1-conv",
        question: 'What is the result of `int("45") + 5`?',
        options: ["455", "50", "TypeError", "ValueError"],
        correctIndex: 1,
        explanation: '`int("45")` turns the string into integer `45`, and `45 + 5 = 50`.',
      },
      {
        id: "q2-conv",
        question: 'What happens when you run `int("python")`?',
        options: ["0", "6", "ValueError", "python"],
        correctIndex: 2,
        explanation:
          '"python" is not a valid number, so Python raises a `ValueError`.',
      },
    ],
    practiceExercises: [
      {
        id: "ex-2-8-1",
        title: "String to Integer Math",
        difficulty: "Easy",
        prompt:
          'Convert `marks_text = "88"` using `int()`, add 2 bonus marks, and print the result.',
        starterCode: `marks_text = "88"\n`,
        hint: "Use marks = int(marks_text) and print(marks + 2).",
        expectedOutputExample: "90",
        sampleSolution: `marks_text = "88"
marks = int(marks_text)
print(marks + 2)`,
      },
      {
        id: "ex-2-8-2",
        title: "Convert Decimal Text",
        difficulty: "Medium",
        prompt:
          'Convert `rating_text = "4.5"` with `float()` and print `rating + 0.5`.',
        starterCode: `rating_text = "4.5"\n`,
        hint: "Use `float()` instead of `int()` for decimal strings.",
        expectedOutputExample: "5.0",
        sampleSolution: `rating_text = "4.5"
rating = float(rating_text)
print(rating + 0.5)`,
      },
      {
        id: "ex-2-8-3",
        title: "Join Text and Number Safely",
        difficulty: "Challenge",
        prompt:
          'Use `str()` with `score = 99` to build and print the single string `"Your score is 99"`.',
        starterCode: `score = 99\n`,
        hint: 'message = "Your score is " + str(score)',
        expectedOutputExample: "Your score is 99",
        sampleSolution: `score = 99
message = "Your score is " + str(score)
print(message)`,
      },
    ],
    summary: [
      "`int()`, `float()`, and `str()` convert values between compatible types.",
      "You cannot join text and a number directly with `+` — convert the number with `str()` first.",
      "Converting non-numeric text with `int()` or `float()` raises a `ValueError`.",
    ],
  },
];
