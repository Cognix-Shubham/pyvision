import type { LessonContent } from "./types";

export const MODULE_4_LESSONS: LessonContent[] = [
  {
    slug: "arithmetic-operators",
    moduleId: 4,
    moduleTitle: "Operators & Expressions",
    lessonNumber: "4.1",
    title: "Arithmetic Operators (+, -, *, /)",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Use Python's four basic math operators (`+`, `-`, `*`, `/`)",
      "Understand why division (`/`) always returns a `float`",
      "Store expression results cleanly inside variables",
    ],
    explanation: {
      whatItMeans:
        "Arithmetic operators perform math calculations: `+` (add), `-` (subtract), `*` (multiply), and `/` (divide).",
      whyItIsNeeded:
        "From calculating shopping totals and discounts to computing averages and game scores, programs rely on arithmetic everywhere.",
      howItWorks:
        "Python applies the operator to numbers or variables and produces a new value. Note that multiplication uses `*` (asterisk, not `x`), and `/` division always returns a decimal (`float`) — for example, `10 / 2` gives `5.0`.",
      realLifeExampleTitle: "A Pocket Calculator",
      realLifeExample:
        "Just like `+`, `-`, `×`, and `÷` buttons on a calculator, Python uses `+`, `-`, `*`, and `/` — except you can also apply them to labeled variables.",
      keyRule:
        "`/` (true division) always returns a `float`; dividing by `0` raises a `ZeroDivisionError`.",
    },
    visualizer: {
      type: "operator",
      operatorPreset: "arithmetic",
      title: "Interactive Arithmetic Evaluator",
      hinglishHint:
        "Edit a and b to see how +, -, *, and / update variables and output.",
    },
    codeExample: {
      filename: "arithmetic_demo.py",
      code: `a = 15
b = 4
print("Add:", a + b)
print("Sub:", a - b)
print("Mul:", a * b)
print("Div:", a / b)`,
      caption: "All four basic arithmetic operations on 15 and 4.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "a = 15",
        "b = 4",
        'print("Add:", a + b)',
        'print("Sub:", a - b)',
        'print("Mul:", a * b)',
        'print("Div:", a / b)',
      ],
      steps: [
        {
          line: 1,
          code: "a = 15",
          variables: { a: { type: "int", value: 15 } },
          output: "",
          explanation: "Stored a = 15.",
          status: "running",
        },
        {
          line: 2,
          code: "b = 4",
          variables: {
            a: { type: "int", value: 15 },
            b: { type: "int", value: 4 },
          },
          output: "",
          explanation: "Stored b = 4.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("Add:", a + b)',
          variables: {
            a: { type: "int", value: 15 },
            b: { type: "int", value: 4 },
          },
          output: "Add: 19",
          explanation: "Printed 15 + 4 = 19.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Sub:", a - b)',
          variables: {
            a: { type: "int", value: 15 },
            b: { type: "int", value: 4 },
          },
          output: "Add: 19\nSub: 11",
          explanation: "Printed 15 - 4 = 11.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Mul:", a * b)',
          variables: {
            a: { type: "int", value: 15 },
            b: { type: "int", value: 4 },
          },
          output: "Add: 19\nSub: 11\nMul: 60",
          explanation: "Printed 15 * 4 = 60.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("Div:", a / b)',
          variables: {
            a: { type: "int", value: 15 },
            b: { type: "int", value: 4 },
          },
          output: "Add: 19\nSub: 11\nMul: 60\nDiv: 3.75",
          explanation: "Printed 15 / 4 = 3.75 (float).",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Experiment with price and discount variables to calculate and print a net price.",
      starterCode: `price = 400
discount = 50
net_price = price - discount
print("After discount:", net_price)`,
    },
    quiz: [
      {
        id: "q1-arith",
        question: "What does `12 / 3` output in Python?",
        options: ["4", "4.0", "3", "3.0"],
        correctIndex: 1,
        explanation: "`/` division always returns a float (`4.0`).",
      },
      {
        id: "q2-arith",
        question: "Which symbol is used for multiplication in Python?",
        options: ["x", "*", "×", "#"],
        correctIndex: 1,
        explanation: "Python uses `*` (asterisk) for multiplication.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-4-1-1",
        title: "Sum and Difference",
        difficulty: "Easy",
        prompt: "Print the sum and difference of `x = 25` and `y = 9` on separate lines.",
        starterCode: `x = 25\ny = 9\n`,
        hint: "Use print(x + y) and print(x - y).",
        expectedOutputExample: "34\n16",
        sampleSolution: `x = 25
y = 9
print(x + y)
print(x - y)`,
      },
      {
        id: "ex-4-1-2",
        title: "Perimeter of Rectangle",
        difficulty: "Medium",
        prompt: "Calculate and print the perimeter `2 * (length + width)` for `length = 10`, `width = 6`.",
        starterCode: `length = 10\nwidth = 6\n`,
        hint: "perimeter = 2 * (length + width)",
        expectedOutputExample: "32",
        sampleSolution: `length = 10
width = 6
perimeter = 2 * (length + width)
print(perimeter)`,
      },
      {
        id: "ex-4-1-3",
        title: "Simple Interest",
        difficulty: "Challenge",
        prompt: "Calculate and print Simple Interest `(p * r * t) / 100` for p = 1000, r = 5, t = 2.",
        starterCode: `p = 1000\nr = 5\nt = 2\n`,
        hint: "Compute si = (p * r * t) / 100 and print it.",
        expectedOutputExample: "100.0",
        sampleSolution: `p = 1000
r = 5
t = 2
si = (p * r * t) / 100
print(si)`,
      },
    ],
    summary: [
      "`+`, `-`, `*`, and `/` are the basic arithmetic operators.",
      "Single-slash `/` division always returns a `float`.",
      "Dividing by 0 raises a `ZeroDivisionError`.",
    ],
  },
  {
    slug: "modulo-and-floor-division",
    moduleId: 4,
    moduleTitle: "Operators & Expressions",
    lessonNumber: "4.2",
    title: "Floor Division, Modulo & Power (//, %, **)",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Understand floor division (`//`) vs regular division (`/`)",
      "Use modulo (`%`) to find remainders and check Even/Odd numbers",
      "Use exponent (`**`) to compute powers, squares, and cubes",
    ],
    explanation: {
      whatItMeans:
        "`//` (floor division) drops the decimal and gives the whole quotient. `%` (modulo) gives the remainder left over after division. `**` raises a number to a power (like `2 ** 3 = 8`).",
      whyItIsNeeded:
        "`//` and `%` are essential for converting minutes into hours + leftover minutes (`130 // 60` hours, `130 % 60` mins) or checking whether a number is even (`num % 2 == 0`).",
      howItWorks:
        "Suppose you share `17` chocolates equally among `5` friends: each person gets `17 // 5 = 3` whole chocolates, and `17 % 5 = 2` chocolates remain!",
      realLifeExampleTitle: "Sharing Chocolates Equally",
      realLifeExample:
        "Split 17 candies among 5 kids without breaking any candy: each kid gets 3 whole candies (`17 // 5`), and you are left with 2 candies (`17 % 5`).",
      keyRule:
        "`num % 2 == 0` means the number is EVEN; `num % 2 == 1` means it is ODD.",
    },
    visualizer: {
      type: "operator",
      operatorPreset: "modulo-floor",
      title: "Interactive // and % Visualizer",
      hinglishHint:
        "Change a and b (even try 0 to see ZeroDivisionError!) to watch quotient (//) and remainder (%) update live.",
    },
    codeExample: {
      filename: "modulo_floor.py",
      code: `minutes = 135
hours = minutes // 60
rem_mins = minutes % 60
square = 5 ** 2
print(hours, "hrs", rem_mins, "mins")
print("5 squared:", square)`,
      caption: "135 minutes = 2 hrs 15 mins using // and %.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "minutes = 135",
        "hours = minutes // 60",
        "rem_mins = minutes % 60",
        "square = 5 ** 2",
        'print(hours, "hrs", rem_mins, "mins")',
        'print("5 squared:", square)',
      ],
      steps: [
        {
          line: 1,
          code: "minutes = 135",
          variables: { minutes: { type: "int", value: 135 } },
          output: "",
          explanation: "Stored minutes = 135.",
          status: "running",
        },
        {
          line: 2,
          code: "hours = minutes // 60",
          variables: {
            minutes: { type: "int", value: 135 },
            hours: { type: "int", value: 2 },
          },
          output: "",
          explanation: "135 // 60 = 2 (2 full hours).",
          status: "running",
        },
        {
          line: 3,
          code: "rem_mins = minutes % 60",
          variables: {
            minutes: { type: "int", value: 135 },
            hours: { type: "int", value: 2 },
            rem_mins: { type: "int", value: 15 },
          },
          output: "",
          explanation: "135 % 60 = 15 (15 leftover minutes after 2 hours).",
          status: "running",
        },
        {
          line: 4,
          code: "square = 5 ** 2",
          variables: {
            minutes: { type: "int", value: 135 },
            hours: { type: "int", value: 2 },
            rem_mins: { type: "int", value: 15 },
            square: { type: "int", value: 25 },
          },
          output: "",
          explanation: "5 ** 2 = 25 (5 raised to the power of 2).",
          status: "running",
        },
        {
          line: 5,
          code: 'print(hours, "hrs", rem_mins, "mins")',
          variables: {
            minutes: { type: "int", value: 135 },
            hours: { type: "int", value: 2 },
            rem_mins: { type: "int", value: 15 },
            square: { type: "int", value: 25 },
          },
          output: "2 hrs 15 mins",
          explanation: "Printed 2 hrs 15 mins.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("5 squared:", square)',
          variables: {
            minutes: { type: "int", value: 135 },
            hours: { type: "int", value: 2 },
            rem_mins: { type: "int", value: 15 },
            square: { type: "int", value: 25 },
          },
          output: "2 hrs 15 mins\n5 squared: 25",
          explanation: "Printed 5 squared: 25.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test Even/Odd remainder, extracting the last digit (`num % 10`), and powers!",
      starterCode: `num = 47
print("Remainder with 2:", num % 2)
print("Last digit:", num % 10)
print("2 power 4:", 2 ** 4)`,
    },
    quiz: [
      {
        id: "q1-mod",
        question: "What is the result of `19 % 5`?",
        options: ["3", "4", "3.8", "14"],
        correctIndex: 1,
        explanation: "5 * 3 = 15, leaving a remainder of 19 - 15 = 4.",
      },
      {
        id: "q2-mod",
        question: "What does `2 ** 3` mean?",
        options: ["2 * 3 = 6", "2 + 3 = 5", "2 * 2 * 2 = 8", "3 * 3 = 9"],
        correctIndex: 2,
        explanation: "`**` is the exponentiation operator, so `2 ** 3` = `8`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-4-2-1",
        title: "Cube of 4",
        difficulty: "Easy",
        prompt: "Use `**` to calculate and print 4 cubed (4 to the power 3).",
        starterCode: `ans = 4 ** 3\n`,
        hint: "Write print(ans).",
        expectedOutputExample: "64",
        sampleSolution: `ans = 4 ** 3
print(ans)`,
      },
      {
        id: "ex-4-2-2",
        title: "Last Digit Finder",
        difficulty: "Medium",
        prompt: "Extract and print the last digit of `number = 584` using `% 10`.",
        starterCode: `number = 584\n`,
        hint: "Any positive integer `% 10` gives its last digit.",
        expectedOutputExample: "4",
        sampleSolution: `number = 584
print(number % 10)`,
      },
      {
        id: "ex-4-2-3",
        title: "Seconds to Minutes + Seconds",
        difficulty: "Challenge",
        prompt: "Convert `total_sec = 200` into minutes and remaining seconds and print them.",
        starterCode: `total_sec = 200\n`,
        hint: "Use mins = total_sec // 60 and secs = total_sec % 60.",
        expectedOutputExample: "3 min 20 sec",
        sampleSolution: `total_sec = 200
mins = total_sec // 60
secs = total_sec % 60
print(mins, "min", secs, "sec")`,
      },
    ],
    summary: [
      "`//` floor division returns the whole integer quotient.",
      "`%` modulo returns the division remainder (great for even/odd and divisibility checks).",
      "`**` calculates exponents (powers).",
    ],
  },
  {
    slug: "assignment-operators",
    moduleId: 4,
    moduleTitle: "Operators & Expressions",
    lessonNumber: "4.3",
    title: "Assignment Operators (+=, -=, *=)",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Use shorthand compound assignment operators (`+=`, `-=`, `*=`)",
      "See how `x += 5` is identical to `x = x + 5`",
      "Use shorthand updates cleanly in counters and accumulators",
    ],
    explanation: {
      whatItMeans:
        "Compound assignment operators (`+=`, `-=`, `*=`, `/=`) are short, clean shortcuts for updating an existing variable's value.",
      whyItIsNeeded:
        "Inside loops and games, we frequently write updates like `count = count + 1` or `balance = balance - 50`. Writing `count += 1` is shorter and easier to read.",
      howItWorks:
        "`score += 10` simply means `score = score + 10`. Python evaluates `score + 10` first, then stores the updated number back in `score`.",
      realLifeExampleTitle: "Updating a Scoreboard",
      realLifeExample:
        "When a player scores 6 points, the scorer adds 6 to the current score on the board — that is `score += 6`.",
      keyRule:
        "Always place the math symbol before `=` (`+=`, not `=+`).",
    },
    visualizer: {
      type: "operator",
      operatorPreset: "assignment",
      title: "Interactive += and *= Updater",
      hinglishHint:
        "Edit the starting points and increment to see how one variable updates in place.",
    },
    codeExample: {
      filename: "assignment_ops.py",
      code: `coins = 100
coins += 50
coins -= 30
coins *= 2
print("Coins:", coins)`,
      caption: "100 -> +50 (150) -> -30 (120) -> *2 (240).",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "coins = 100",
        "coins += 50",
        "coins -= 30",
        "coins *= 2",
        'print("Coins:", coins)',
      ],
      steps: [
        {
          line: 1,
          code: "coins = 100",
          variables: { coins: { type: "int", value: 100 } },
          output: "",
          explanation: "Stored coins = 100.",
          status: "running",
        },
        {
          line: 2,
          code: "coins += 50",
          variables: { coins: { type: "int", value: 150 } },
          output: "",
          explanation: "coins = 100 + 50 = 150.",
          status: "running",
        },
        {
          line: 3,
          code: "coins -= 30",
          variables: { coins: { type: "int", value: 120 } },
          output: "",
          explanation: "coins = 150 - 30 = 120.",
          status: "running",
        },
        {
          line: 4,
          code: "coins *= 2",
          variables: { coins: { type: "int", value: 240 } },
          output: "",
          explanation: "coins = 120 * 2 = 240.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Coins:", coins)',
          variables: { coins: { type: "int", value: 240 } },
          output: "Coins: 240",
          explanation: "Printed final value 240.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Create an XP counter starting at 0 and add points across 3 tasks using `+=`.",
      starterCode: `xp = 0
xp += 25
xp += 50
xp += 15
print("Total XP:", xp)`,
    },
    quiz: [
      {
        id: "q1-assign",
        question: "After `n = 8; n -= 3`, what is `n`?",
        options: ["11", "5", "-3", "8"],
        correctIndex: 1,
        explanation: "`n -= 3` means `n = 8 - 3 = 5`.",
      },
      {
        id: "q2-assign",
        question: "What is the shorthand for `x = x * 4`?",
        options: ["x =* 4", "x *= 4", "x **= 4", "x += 4"],
        correctIndex: 1,
        explanation: "`x *= 4` is equivalent to `x = x * 4`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-4-3-1",
        title: "Step Counter",
        difficulty: "Easy",
        prompt: "Start with `steps = 10`, add 5 using `+=`, and print it.",
        starterCode: `steps = 10\n`,
        hint: "Write steps += 5 and then print(steps).",
        expectedOutputExample: "15",
        sampleSolution: `steps = 10
steps += 5
print(steps)`,
      },
      {
        id: "ex-4-3-2",
        title: "Battery Drain",
        difficulty: "Medium",
        prompt: "Start with `battery = 100`, subtract 15 and then 20 using `-=`, and print it.",
        starterCode: `battery = 100\n`,
        hint: "Write battery -= 15 and battery -= 20.",
        expectedOutputExample: "65",
        sampleSolution: `battery = 100
battery -= 15
battery -= 20
print(battery)`,
      },
      {
        id: "ex-4-3-3",
        title: "Double and Add",
        difficulty: "Challenge",
        prompt: "Triple `val = 6` with `*=`, then add 2 with `+=`, and print it.",
        starterCode: `val = 6\n`,
        hint: "val *= 3; val += 2",
        expectedOutputExample: "20",
        sampleSolution: `val = 6
val *= 3
val += 2
print(val)`,
      },
    ],
    summary: [
      "`+=`, `-=`, and `*=` are clean shortcuts for updating variables.",
      "`a += b` is identical to `a = a + b`.",
      "The operator symbol always comes before `=` (`+=`, not `=+`).",
    ],
  },
  {
    slug: "comparison-operators",
    moduleId: 4,
    moduleTitle: "Operators & Expressions",
    lessonNumber: "4.4",
    title: "Comparison Operators (==, !=, <, >)",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Understand all 6 comparison operators (`==`, `!=`, `<`, `>`, `<=`, `>=`)",
      "Always distinguish `=` (assignment) from `==` (equality check)",
      "See how comparisons always return `True` or `False`",
    ],
    explanation: {
      whatItMeans:
        "Comparison operators compare two values and always return a Boolean (`True` or `False`).",
      whyItIsNeeded:
        "Every decision in code — 'does the password match?', 'is age at least 18?', 'is stock non-zero?' — depends on comparisons.",
      howItWorks:
        "`==` checks if two values are equal. `!=` checks if they are NOT equal. `>`, `<`, `>=`, `<=` compare size. Remember: single `=` stores a value; double `==` compares two values!",
      realLifeExampleTitle: "A Balance Scale",
      realLifeExample:
        "Placing items on both sides of a scale tells you whether they are equal (`==`) or one side is heavier (`>`). The answer is always Yes (`True`) or No (`False`).",
      keyRule:
        "`x = 5` assigns 5 to `x`; `x == 5` asks whether `x` equals 5.",
    },
    visualizer: {
      type: "operator",
      operatorPreset: "comparison",
      title: "Interactive Comparison Checker",
      hinglishHint:
        "Try equal and unequal values for a and b to see > and == return True or False.",
    },
    codeExample: {
      filename: "comparisons.py",
      code: `a = 10
b = 20
print("Equal:", a == b)
print("Not equal:", a != b)
print("Less:", a < b)
print("At least 10:", a >= 10)`,
      caption: "Every comparison expression produces a Boolean (True/False).",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "a = 10",
        "b = 20",
        'print("Equal:", a == b)',
        'print("Not equal:", a != b)',
        'print("Less:", a < b)',
        'print("At least 10:", a >= 10)',
      ],
      steps: [
        {
          line: 1,
          code: "a = 10",
          variables: { a: { type: "int", value: 10 } },
          output: "",
          explanation: "Stored a = 10.",
          status: "running",
        },
        {
          line: 2,
          code: "b = 20",
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
          },
          output: "",
          explanation: "Stored b = 20.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("Equal:", a == b)',
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
          },
          output: "Equal: False",
          explanation: "10 == 20 is False.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Not equal:", a != b)',
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
          },
          output: "Equal: False\nNot equal: True",
          explanation: "10 != 20 is True because the values differ.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Less:", a < b)',
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
          },
          output: "Equal: False\nNot equal: True\nLess: True",
          explanation: "10 < 20 is True.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("At least 10:", a >= 10)',
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
          },
          output: "Equal: False\nNot equal: True\nLess: True\nAt least 10: True",
          explanation: "10 >= 10 is True because >= checks greater than OR equal to.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Test `==` and `!=` on both numbers and strings — notice `\"10\" == 10` is False!",
      starterCode: `print(10 == 10)
print("10" == 10)
print("python" != "java")`,
    },
    quiz: [
      {
        id: "q1-comp",
        question: "Which operator checks whether two values are equal?",
        options: ["=", "==", "!=", "<>"],
        correctIndex: 1,
        explanation: "`==` checks equality; single `=` assigns a value.",
      },
      {
        id: "q2-comp",
        question: "What does `15 <= 15` evaluate to?",
        options: ["True", "False", "15", "Error"],
        correctIndex: 0,
        explanation: "`<=` means 'less than OR equal to'. Since 15 equals 15, it returns `True`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-4-4-1",
        title: "Check Equality",
        difficulty: "Easy",
        prompt: "Check whether `x = 7` and `y = 7` are equal using `==` and print the result.",
        starterCode: `x = 7\ny = 7\n`,
        hint: "print(x == y)",
        expectedOutputExample: "True",
        sampleSolution: `x = 7
y = 7
print(x == y)`,
      },
      {
        id: "ex-4-4-2",
        title: "Not Zero Check",
        difficulty: "Medium",
        prompt: "Use `!=` to check that `divisor = 4` is not equal to 0 and print the result.",
        starterCode: `divisor = 4\n`,
        hint: "print(divisor != 0)",
        expectedOutputExample: "True",
        sampleSolution: `divisor = 4
print(divisor != 0)`,
      },
      {
        id: "ex-4-4-3",
        title: "Even Check With Modulo + Comparison",
        difficulty: "Challenge",
        prompt: "Print whether `num = 24` is even (`num % 2 == 0`).",
        starterCode: `num = 24\n`,
        hint: "is_even = (num % 2 == 0)",
        expectedOutputExample: "True",
        sampleSolution: `num = 24
is_even = num % 2 == 0
print(is_even)`,
      },
    ],
    summary: [
      "Comparison operators (`==`, `!=`, `<`, `>`, `<=`, `>=`) always return `True` or `False`.",
      "`=` assigns a value, while `==` compares two values.",
      "`!=` checks if two values are different.",
    ],
  },
  {
    slug: "logical-operators",
    moduleId: 4,
    moduleTitle: "Operators & Expressions",
    lessonNumber: "4.5",
    title: "Logical Operators (and, or, not)",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Combine multiple conditions with `and`, `or`, and `not`",
      "Remember the truth rule for each logical operator",
      "Model real eligibility and access rules cleanly",
    ],
    explanation: {
      whatItMeans:
        "Logical operators (`and`, `or`, `not`) combine multiple `True`/`False` checks into a single final `True`/`False` result.",
      whyItIsNeeded:
        "Real-world rules often involve more than one check: 'Age >= 18 AND has valid ID', or 'Weekend OR public holiday means day off'.",
      howItWorks:
        "1) `and`: `True` only when BOTH sides are `True`. 2) `or`: `True` if AT LEAST ONE side is `True`. 3) `not`: flips a Boolean (`not True` -> `False`, `not False` -> `True`).",
      realLifeExampleTitle: "Metro Entry & Payment",
      realLifeExample:
        "To ride the metro you need a card AND enough balance (`and`). At checkout you can pay with UPI OR cash (`or`). Saying 'the gate is not closed' means `not is_closed` (`not`).",
      keyRule:
        "`and` is strict (all must be True); `or` is flexible (one True is enough); `not` flips the value.",
    },
    visualizer: {
      type: "operator",
      operatorPreset: "logical",
      title: "Interactive and / or / not Gate",
      hinglishHint:
        "Edit age and toggle has_id to see when `(age >= 18) and has_id` becomes True.",
    },
    codeExample: {
      filename: "logical_ops.py",
      code: `age = 22
has_id = True
is_banned = False
can_enter = (age >= 18) and has_id and (not is_banned)
print("Can enter:", can_enter)`,
      caption: "All three conditions hold, so can_enter evaluates to True.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "age = 22",
        "has_id = True",
        "is_banned = False",
        "can_enter = (age >= 18) and has_id and (not is_banned)",
        'print("Can enter:", can_enter)',
      ],
      steps: [
        {
          line: 1,
          code: "age = 22",
          variables: { age: { type: "int", value: 22 } },
          output: "",
          explanation: "Stored age = 22.",
          status: "running",
        },
        {
          line: 2,
          code: "has_id = True",
          variables: {
            age: { type: "int", value: 22 },
            has_id: { type: "bool", value: true },
          },
          output: "",
          explanation: "Stored has_id = True.",
          status: "running",
        },
        {
          line: 3,
          code: "is_banned = False",
          variables: {
            age: { type: "int", value: 22 },
            has_id: { type: "bool", value: true },
            is_banned: { type: "bool", value: false },
          },
          output: "",
          explanation: "Stored is_banned = False.",
          status: "running",
        },
        {
          line: 4,
          code: "can_enter = (age >= 18) and has_id and (not is_banned)",
          variables: {
            age: { type: "int", value: 22 },
            has_id: { type: "bool", value: true },
            is_banned: { type: "bool", value: false },
            can_enter: { type: "bool", value: true },
          },
          output: "",
          explanation:
            "age >= 18 (True) and has_id (True) and not False (True) -> all True, so can_enter = True.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Can enter:", can_enter)',
          variables: {
            age: { type: "int", value: 22 },
            has_id: { type: "bool", value: true },
            is_banned: { type: "bool", value: false },
            can_enter: { type: "bool", value: true },
          },
          output: "Can enter: True",
          explanation: "Printed Can enter: True.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Experiment with `and`, `or`, and `not` combinations and watch the output.",
      starterCode: `is_weekend = False
is_holiday = True
print("Day off:", is_weekend or is_holiday)
print("Working day:", not (is_weekend or is_holiday))`,
    },
    quiz: [
      {
        id: "q1-log",
        question: "What does `True and False` evaluate to?",
        options: ["True", "False", "None", "Error"],
        correctIndex: 1,
        explanation: "`and` requires both sides to be True; if either is False, the result is `False`.",
      },
      {
        id: "q2-log",
        question: "What does `False or True` evaluate to?",
        options: ["True", "False", "None", "Error"],
        correctIndex: 0,
        explanation: "`or` returns `True` when at least one side is `True`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-4-5-1",
        title: "Pass Both Tests",
        difficulty: "Easy",
        prompt: "Check with `and` whether both `theory >= 40` and `practical >= 40` are True.",
        starterCode: `theory = 55\npractical = 45\n`,
        hint: "print(theory >= 40 and practical >= 40)",
        expectedOutputExample: "True",
        sampleSolution: `theory = 55
practical = 45
print(theory >= 40 and practical >= 40)`,
      },
      {
        id: "ex-4-5-2",
        title: "Free Delivery Offer",
        difficulty: "Medium",
        prompt: "Free delivery applies when `cart >= 500` OR `is_vip` is True. Print the result for `cart = 300`, `is_vip = True`.",
        starterCode: `cart = 300\nis_vip = True\n`,
        hint: "free_delivery = cart >= 500 or is_vip",
        expectedOutputExample: "True",
        sampleSolution: `cart = 300
is_vip = True
free_delivery = cart >= 500 or is_vip
print(free_delivery)`,
      },
      {
        id: "ex-4-5-3",
        title: "Range Check (10 to 20)",
        difficulty: "Challenge",
        prompt: "Check whether `n = 15` is between 10 and 20 (inclusive): `n >= 10 and n <= 20`.",
        starterCode: `n = 15\n`,
        hint: "in_range = n >= 10 and n <= 20",
        expectedOutputExample: "True",
        sampleSolution: `n = 15
in_range = n >= 10 and n <= 20
print(in_range)`,
      },
    ],
    summary: [
      "`and` returns `True` only if every condition is `True`.",
      "`or` returns `True` if at least one condition is `True`.",
      "`not` flips a Boolean value (`True` <-> `False`).",
    ],
  },
  {
    slug: "operator-precedence",
    moduleId: 4,
    moduleTitle: "Operators & Expressions",
    lessonNumber: "4.6",
    title: "Operator Precedence",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Know which operator runs first when several appear in one expression",
      "Remember the order: `()` -> `**` -> `* / // %` -> `+ -` -> comparisons -> `not` -> `and` -> `or`",
      "Use parentheses `()` to keep formulas clear and bug-free",
    ],
    explanation: {
      whatItMeans:
        "Operator Precedence is the rulebook that decides whether `2 + 3 * 4` performs `+` or `*` first.",
      whyItIsNeeded:
        "Without a fixed order, `2 + 3 * 4` could mean 20 or 14! Fixed precedence guarantees the exact same answer everywhere.",
      howItWorks:
        "Parentheses `()` always run first, followed by Power `**`, then Multiply/Divide (`*`, `/`, `//`, `%`), then Add/Subtract (`+`, `-`). Operators at the same level run left-to-right (except `**`, which groups right-to-left).",
      realLifeExampleTitle: "PEMDAS / BODMAS Rule",
      realLifeExample:
        "Just like PEMDAS/BODMAS in school math, Python always evaluates brackets first, then exponents, then multiplication/division, and finally addition/subtraction.",
      keyRule:
        "Even when you know precedence rules, adding parentheses `()` makes formulas much easier to read.",
    },
    visualizer: {
      type: "operator",
      operatorPreset: "precedence",
      title: "Interactive Precedence Comparison",
      hinglishHint:
        "Edit a and b to compare `a + b * 2` vs `(a + b) * 2`.",
    },
    codeExample: {
      filename: "precedence.py",
      code: `ans1 = 10 + 5 * 2
ans2 = (10 + 5) * 2
ans3 = 2 + 3 ** 2
print("ans1:", ans1)
print("ans2:", ans2)
print("ans3:", ans3)`,
      caption: "Parentheses and ** take priority over * and +.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "ans1 = 10 + 5 * 2",
        "ans2 = (10 + 5) * 2",
        "ans3 = 2 + 3 ** 2",
        'print("ans1:", ans1)',
        'print("ans2:", ans2)',
        'print("ans3:", ans3)',
      ],
      steps: [
        {
          line: 1,
          code: "ans1 = 10 + 5 * 2",
          variables: { ans1: { type: "int", value: 20 } },
          output: "",
          explanation: "First 5 * 2 = 10, then 10 + 10 = 20.",
          status: "running",
        },
        {
          line: 2,
          code: "ans2 = (10 + 5) * 2",
          variables: {
            ans1: { type: "int", value: 20 },
            ans2: { type: "int", value: 30 },
          },
          output: "",
          explanation: "Parentheses ran first: (10 + 5) = 15, then 15 * 2 = 30.",
          status: "running",
        },
        {
          line: 3,
          code: "ans3 = 2 + 3 ** 2",
          variables: {
            ans1: { type: "int", value: 20 },
            ans2: { type: "int", value: 30 },
            ans3: { type: "int", value: 11 },
          },
          output: "",
          explanation: "First 3 ** 2 = 9, then 2 + 9 = 11.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("ans1:", ans1)',
          variables: {
            ans1: { type: "int", value: 20 },
            ans2: { type: "int", value: 30 },
            ans3: { type: "int", value: 11 },
          },
          output: "ans1: 20",
          explanation: "Printed ans1: 20.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("ans2:", ans2)',
          variables: {
            ans1: { type: "int", value: 20 },
            ans2: { type: "int", value: 30 },
            ans3: { type: "int", value: 11 },
          },
          output: "ans1: 20\nans2: 30",
          explanation: "Printed ans2: 30.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("ans3:", ans3)',
          variables: {
            ans1: { type: "int", value: 20 },
            ans2: { type: "int", value: 30 },
            ans3: { type: "int", value: 11 },
          },
          output: "ans1: 20\nans2: 30\nans3: 11",
          explanation: "Printed ans3: 11.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run `80 + 90 / 2` vs `(80 + 90) / 2` to see why parentheses matter for averages!",
      starterCode: `wrong_avg = 80 + 90 / 2
right_avg = (80 + 90) / 2
print("Without brackets:", wrong_avg)
print("With brackets:", right_avg)`,
    },
    quiz: [
      {
        id: "q1-prec",
        question: "What is the result of `4 + 6 * 2`?",
        options: ["20", "16", "12", "14"],
        correctIndex: 1,
        explanation: "`6 * 2 = 12` runs first, then `4 + 12 = 16`.",
      },
      {
        id: "q2-prec",
        question: "Which has the highest priority in Python expressions?",
        options: ["+", "*", "Parentheses ()", "and"],
        correctIndex: 2,
        explanation: "Expressions inside parentheses `()` are always evaluated first.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-4-6-1",
        title: "Fix the Average Formula",
        difficulty: "Easy",
        prompt: "Compute and print the true average of `a = 10, b = 20, c = 30` (remember parentheses!).",
        starterCode: `a = 10\nb = 20\nc = 30\navg = a + b + c / 3\nprint(avg)`,
        hint: "Change it to avg = (a + b + c) / 3.",
        expectedOutputExample: "20.0",
        sampleSolution: `a = 10
b = 20
c = 30
avg = (a + b + c) / 3
print(avg)`,
      },
      {
        id: "ex-4-6-2",
        title: "Power Before Multiply",
        difficulty: "Medium",
        prompt: "Predict the result of `2 * 3 ** 2`, then run it to verify.",
        starterCode: `print(2 * 3 ** 2)`,
        hint: "First 3 ** 2 = 9, then 2 * 9 = 18.",
        expectedOutputExample: "18",
        sampleSolution: `print(2 * 3 ** 2)`,
      },
      {
        id: "ex-4-6-3",
        title: "Percent Discount With Brackets",
        difficulty: "Challenge",
        prompt: "With `price = 500`, `tax = 50`, `discount = 100`: add tax, subtract discount, and print the total for 2 items.",
        starterCode: `price = 500\ntax = 50\ndiscount = 100\n`,
        hint: "total = (price + tax - discount) * 2",
        expectedOutputExample: "900",
        sampleSolution: `price = 500
tax = 50
discount = 100
total = (price + tax - discount) * 2
print(total)`,
      },
    ],
    summary: [
      "Parentheses `()` run first, then `**`, then `* / // %`, then `+ -`.",
      "Always wrap sums in parentheses `()` when calculating averages.",
      "Module 4 complete! Next in Module 5, we will teach programs to make decisions with Conditionals.",
    ],
  },
];
