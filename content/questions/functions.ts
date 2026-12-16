import type { PracticeQuestion } from "@/lib/evaluator";

export const FUNCTIONS_QUESTIONS: PracticeQuestion[] = [
  // =========================================================================
  // LEVEL 1: BASIC def, PARAMETERS & return (EASY - 12 QUESTIONS)
  // =========================================================================
  {
    slug: "functions-greet-user",
    title: "Greeting Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Write a function `greet(name)` that returns `Hello, <name>!`.",
    problemStatement:
      "Define a function `greet(name)` that takes a string `name` and **returns** `\"Hello, <name>!\"`. Read `name` from input and print the returned string.",
    inputDescription: "A single line containing `name`.",
    outputDescription: "The greeting string `Hello, <name>!`.",
    constraints: ["1 <= len(name) <= 50"],
    starterCode: `def greet(name):
    # Return "Hello, <name>!"
    pass

user_name = input().strip()
print(greet(user_name))
`,
    testCases: [
      { id: "fn1-1", input: "Aarav", expectedOutput: "Hello, Aarav!", isHidden: false, label: "Sample Test 1" },
      { id: "fn1-2", input: "Priya", expectedOutput: "Hello, Priya!", isHidden: false, label: "Sample Test 2" },
      { id: "fn1-3", input: "Shubham", expectedOutput: "Hello, Shubham!", isHidden: true, label: "Hidden Test 3" },
      { id: "fn1-4", input: "Python", expectedOutput: "Hello, Python!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Replace `pass` inside `greet(name)` with a `return` statement.",
      "Do not call `print()` inside `greet` — `print(greet(user_name))` already prints the return value.",
      "Use an f-string: `return f\"Hello, {name}!\"`.",
      "1) Inside `def greet(name):`, write `return f\"Hello, {name}!\"`.",
    ],
    solutionCode: `def greet(name):
    return f"Hello, {name}!"

user_name = input().strip()
print(greet(user_name))`,
    solutionExplanation:
      "`greet(name)` returns the formatted string to the caller, and `print(greet(user_name))` displays it.",
  },
  {
    slug: "functions-add-two-numbers",
    title: "Sum Two Numbers Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Define `add(a, b)` to return the sum of two integers.",
    problemStatement:
      "Write a function `add(a, b)` that accepts two integers `a` and `b` and returns `a + b`. Read two integers from separate lines and print `add(a, b)`.",
    inputDescription: "Two integers `a` (Line 1) and `b` (Line 2).",
    outputDescription: "A single integer representing `a + b`.",
    constraints: ["-10^6 <= a, b <= 10^6"],
    starterCode: `def add(a, b):
    # Return the sum of a and b
    pass

x = int(input())
y = int(input())
print(add(x, y))
`,
    testCases: [
      { id: "fn2-1", input: "4\n7", expectedOutput: "11", isHidden: false, label: "Sample Test 1" },
      { id: "fn2-2", input: "-5\n12", expectedOutput: "7", isHidden: false, label: "Sample Test 2" },
      { id: "fn2-3", input: "0\n0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "fn2-4", input: "100\n250", expectedOutput: "350", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use the `return` keyword inside `add(a, b)`.",
      "Parameters `a` and `b` hold the values passed as `x` and `y`.",
      "Write `return a + b`.",
      "1) Replace `pass` with `return a + b`.",
    ],
    solutionCode: `def add(a, b):
    return a + b

x = int(input())
y = int(input())
print(add(x, y))`,
    solutionExplanation:
      "Parameters `a` and `b` receive `x` and `y` when `add(x, y)` is called, and `return a + b` sends the result back.",
  },
  {
    slug: "functions-square-number",
    title: "Square Calculator Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Define `square(n)` to return `n * n`.",
    problemStatement:
      "Write a function `square(n)` that takes an integer `n` and returns its square (`n * n`). Read `n` from input and print `square(n)`.",
    inputDescription: "A single integer `n`.",
    outputDescription: "The square of `n`.",
    constraints: ["-10^4 <= n <= 10^4"],
    starterCode: `def square(n):
    # Return n squared
    pass

num = int(input())
print(square(num))
`,
    testCases: [
      { id: "fn3-1", input: "5", expectedOutput: "25", isHidden: false, label: "Sample Test 1" },
      { id: "fn3-2", input: "-4", expectedOutput: "16", isHidden: false, label: "Sample Test 2" },
      { id: "fn3-3", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "fn3-4", input: "12", expectedOutput: "144", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Squaring a number multiplies it by itself: `n * n` (or `n ** 2`).",
      "Return the computed value instead of printing inside the function.",
      "Negative numbers squared become positive automatically.",
      "1) Inside `square(n)`, write `return n * n`.",
    ],
    solutionCode: `def square(n):
    return n * n

num = int(input())
print(square(num))`,
    solutionExplanation:
      "`n * n` computes the square for positive, zero, and negative integers alike.",
  },
  {
    slug: "functions-is-even",
    title: "Even Number Checker Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Define `is_even(n)` returning `True` if `n` is even, else `False`.",
    problemStatement:
      "Write a function `is_even(n)` that returns the boolean `True` if integer `n` is divisible by 2, and `False` otherwise. Read `n` and print `is_even(n)`.",
    inputDescription: "A single integer `n`.",
    outputDescription: "`True` or `False`.",
    constraints: ["-10^6 <= n <= 10^6"],
    starterCode: `def is_even(n):
    # Return True if n is even, else False
    pass

num = int(input())
print(is_even(num))
`,
    testCases: [
      { id: "fn4-1", input: "8", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "fn4-2", input: "7", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "fn4-3", input: "0", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "fn4-4", input: "-11", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use the modulo operator `%` to check the remainder when dividing by 2.",
      "An integer is even when `n % 2 == 0`.",
      "A comparison expression like `n % 2 == 0` already evaluates to `True` or `False`.",
      "1) Write `return n % 2 == 0`.",
    ],
    solutionCode: `def is_even(n):
    return n % 2 == 0

num = int(input())
print(is_even(num))`,
    solutionExplanation:
      "Returning `n % 2 == 0` directly returns a boolean (`True` or `False`) without needing an extra `if-else` block.",
  },
  {
    slug: "functions-max-of-two",
    title: "Maximum of Two Numbers",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Define `find_max(a, b)` returning the larger of two integers.",
    problemStatement:
      "Write a function `find_max(a, b)` that returns the larger of two integers `a` and `b` using an `if-else` check inside the function (without calling built-in `max()`).",
    inputDescription: "Two integers `a` (Line 1) and `b` (Line 2).",
    outputDescription: "The larger integer.",
    constraints: ["-10^6 <= a, b <= 10^6"],
    starterCode: `def find_max(a, b):
    # Return the larger of a and b
    pass

a = int(input())
b = int(input())
print(find_max(a, b))
`,
    testCases: [
      { id: "fn5-1", input: "14\n9", expectedOutput: "14", isHidden: false, label: "Sample Test 1" },
      { id: "fn5-2", input: "-3\n-8", expectedOutput: "-3", isHidden: false, label: "Sample Test 2" },
      { id: "fn5-3", input: "5\n5", expectedOutput: "5", isHidden: true, label: "Hidden Test 3" },
      { id: "fn5-4", input: "10\n42", expectedOutput: "42", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compare `a` and `b` with `if a >= b:`.",
      "When `a >= b`, return `a`.",
      "Otherwise return `b`.",
      "1) `if a >= b: return a`, 2) `return b`.",
    ],
    solutionCode: `def find_max(a, b):
    if a >= b:
        return a
    return b

a = int(input())
b = int(input())
print(find_max(a, b))`,
    solutionExplanation:
      "An early `return a` exits the function immediately when `a >= b`; otherwise execution reaches `return b`.",
  },
  {
    slug: "functions-rectangle-area",
    title: "Rectangle Area Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Define `rectangle_area(length, width)` to return `length * width`.",
    problemStatement:
      "Write a function `rectangle_area(length, width)` that takes two integers and returns the area of the rectangle (`length * width`).",
    inputDescription: "Two integers `length` (Line 1) and `width` (Line 2).",
    outputDescription: "Integer area of the rectangle.",
    constraints: ["1 <= length, width <= 10^4"],
    starterCode: `def rectangle_area(length, width):
    # Return length * width
    pass

l = int(input())
w = int(input())
print(rectangle_area(l, w))
`,
    testCases: [
      { id: "fn6-1", input: "6\n4", expectedOutput: "24", isHidden: false, label: "Sample Test 1" },
      { id: "fn6-2", input: "10\n10", expectedOutput: "100", isHidden: false, label: "Sample Test 2" },
      { id: "fn6-3", input: "1\n9", expectedOutput: "9", isHidden: true, label: "Hidden Test 3" },
      { id: "fn6-4", input: "15\n8", expectedOutput: "120", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Area of a rectangle is `length * width`.",
      "Return the product from `rectangle_area`.",
      "Do not print inside the function.",
      "1) `return length * width`.",
    ],
    solutionCode: `def rectangle_area(length, width):
    return length * width

l = int(input())
w = int(input())
print(rectangle_area(l, w))`,
    solutionExplanation:
      "`rectangle_area` encapsulates the area formula cleanly so it can be reused anywhere.",
  },
  {
    slug: "functions-celsius-to-fahrenheit",
    title: "Celsius to Fahrenheit Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Convert Celsius to Fahrenheit inside a function rounded to 1 decimal place.",
    problemStatement:
      "Write a function `c_to_f(celsius)` that converts a Celsius temperature (`float`) to Fahrenheit using `(celsius * 9 / 5) + 32` and returns it rounded to 1 decimal place (`round(..., 1)`).",
    inputDescription: "A number `celsius` (float or int).",
    outputDescription: "Temperature in Fahrenheit rounded to 1 decimal place.",
    constraints: ["-100 <= celsius <= 200"],
    starterCode: `def c_to_f(celsius):
    # Convert to Fahrenheit and round to 1 decimal place
    pass

c = float(input())
print(c_to_f(c))
`,
    testCases: [
      { id: "fn7-1", input: "0", expectedOutput: "32.0", isHidden: false, label: "Sample Test 1" },
      { id: "fn7-2", input: "100", expectedOutput: "212.0", isHidden: false, label: "Sample Test 2" },
      { id: "fn7-3", input: "37", expectedOutput: "98.6", isHidden: true, label: "Hidden Test 3" },
      { id: "fn7-4", input: "-40", expectedOutput: "-40.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Formula: `f = (celsius * 9 / 5) + 32`.",
      "Use `round(f, 1)` to round to 1 decimal place.",
      "Since `celsius` is a `float`, `round(f, 1)` stays a `float` (e.g., `32.0`).",
      "1) `return round((celsius * 9 / 5) + 32, 1)`.",
    ],
    solutionCode: `def c_to_f(celsius):
    return round((celsius * 9 / 5) + 32, 1)

c = float(input())
print(c_to_f(c))`,
    solutionExplanation:
      "`(celsius * 9 / 5) + 32` converts Celsius to Fahrenheit, and `round(..., 1)` keeps 1 decimal place consistently.",
  },
  {
    slug: "functions-simple-interest",
    title: "Simple Interest Calculator Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Compute simple interest `(P * R * T) / 100` using a function.",
    problemStatement:
      "Write a function `simple_interest(p, r, t)` that takes principal `p`, annual rate `r`, and time in years `t` (floats) and returns `round((p * r * t) / 100, 2)`.",
    inputDescription: "Three numbers `p`, `r`, `t` on separate lines.",
    outputDescription: "Simple interest rounded to 2 decimal places.",
    constraints: ["0 <= p, r, t <= 10^6"],
    starterCode: `def simple_interest(p, r, t):
    # Return simple interest rounded to 2 decimal places
    pass

p = float(input())
r = float(input())
t = float(input())
print(simple_interest(p, r, t))
`,
    testCases: [
      { id: "fn8-1", input: "1000\n5\n2", expectedOutput: "100.0", isHidden: false, label: "Sample Test 1" },
      { id: "fn8-2", input: "2500\n7.5\n3", expectedOutput: "562.5", isHidden: false, label: "Sample Test 2" },
      { id: "fn8-3", input: "1234\n6\n1.5", expectedOutput: "111.06", isHidden: true, label: "Hidden Test 3" },
      { id: "fn8-4", input: "5000\n0\n4", expectedOutput: "0.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Simple Interest = `(p * r * t) / 100`.",
      "Wrap the result in `round(..., 2)`.",
      "Return the number from `simple_interest`.",
      "1) `return round((p * r * t) / 100, 2)`.",
    ],
    solutionCode: `def simple_interest(p, r, t):
    return round((p * r * t) / 100, 2)

p = float(input())
r = float(input())
t = float(input())
print(simple_interest(p, r, t))`,
    solutionExplanation:
      "Grouping `(p * r * t) / 100` inside a reusable function keeps financial calculations clean and testable.",
  },
  {
    slug: "functions-default-greeting",
    title: "Default Parameter Greeting",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Use a default parameter `greeting=\"Hello\"` when custom greeting is blank.",
    problemStatement:
      "Define a function `custom_greet(name, greeting=\"Hello\")` that returns `\"<greeting>, <name>!\"`. Read `name` (Line 1) and `custom` (Line 2). If `custom` is `\"-\"`, call `custom_greet(name)` using the default parameter; otherwise call `custom_greet(name, custom)`.",
    inputDescription: "Line 1: `name`. Line 2: greeting word, or `\"-\"` to use default.",
    outputDescription: "Formatted greeting string.",
    constraints: ["1 <= len(name) <= 40"],
    starterCode: `def custom_greet(name, greeting="Hello"):
    # Return "<greeting>, <name>!"
    pass

name = input().strip()
custom = input().strip()
if custom == "-":
    print(custom_greet(name))
else:
    print(custom_greet(name, custom))
`,
    testCases: [
      { id: "fn9-1", input: "Riya\n-", expectedOutput: "Hello, Riya!", isHidden: false, label: "Sample Test 1 (Default)" },
      { id: "fn9-2", input: "Kabir\nNamaste", expectedOutput: "Namaste, Kabir!", isHidden: false, label: "Sample Test 2 (Custom)" },
      { id: "fn9-3", input: "Ananya\nWelcome", expectedOutput: "Welcome, Ananya!", isHidden: true, label: "Hidden Test 3" },
      { id: "fn9-4", input: "Dev\n-", expectedOutput: "Hello, Dev!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The parameter `greeting=\"Hello\"` automatically uses `\"Hello\"` when only one argument is passed.",
      "Inside `custom_greet`, combine `greeting` and `name`.",
      "Return `f\"{greeting}, {name}!\"`.",
      "1) Replace `pass` with `return f\"{greeting}, {name}!\"`.",
    ],
    solutionCode: `def custom_greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

name = input().strip()
custom = input().strip()
if custom == "-":
    print(custom_greet(name))
else:
    print(custom_greet(name, custom))`,
    solutionExplanation:
      "Default parameter values let callers omit optional arguments while keeping the function flexible for custom values.",
  },
  {
    slug: "functions-power-default",
    title: "Power with Default Exponent",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Write `power(base, exp=2)` to square by default or raise to `exp`.",
    problemStatement:
      "Define `power(base, exp=2)` returning `base ** exp`. Read `base` (Line 1) and `exp_line` (Line 2). If `exp_line` is `\"-\"`, call `power(base)`; otherwise convert `exp_line` to `int` and call `power(base, int(exp_line))`.",
    inputDescription: "Line 1: integer `base`. Line 2: integer `exp`, or `\"-\"` to use default `exp=2`.",
    outputDescription: "Integer result of `base ** exp`.",
    constraints: ["-20 <= base <= 20", "0 <= exp <= 10"],
    starterCode: `def power(base, exp=2):
    # Return base raised to exp
    pass

base = int(input())
exp_line = input().strip()
if exp_line == "-":
    print(power(base))
else:
    print(power(base, int(exp_line)))
`,
    testCases: [
      { id: "fn10-1", input: "5\n-", expectedOutput: "25", isHidden: false, label: "Sample Test 1 (Default exp=2)" },
      { id: "fn10-2", input: "2\n5", expectedOutput: "32", isHidden: false, label: "Sample Test 2 (Custom exp=5)" },
      { id: "fn10-3", input: "7\n0", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "fn10-4", input: "3\n4", expectedOutput: "81", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `power(base, exp=2)`, compute `base ** exp`.",
      "When `exp` is omitted, Python sets `exp = 2`.",
      "Anything to the power `0` is `1` (`base ** 0 == 1`).",
      "1) Write `return base ** exp`.",
    ],
    solutionCode: `def power(base, exp=2):
    return base ** exp

base = int(input())
exp_line = input().strip()
if exp_line == "-":
    print(power(base))
else:
    print(power(base, int(exp_line)))`,
    solutionExplanation:
      "`exp=2` provides a sensible default (squaring) while still supporting any explicit exponent.",
  },
  {
    slug: "functions-absolute-value",
    title: "Absolute Value Function (No abs())",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Implement `my_abs(n)` returning the non-negative magnitude of `n` without `abs()`.",
    problemStatement:
      "Write a function `my_abs(n)` that returns the absolute value of integer `n` without using Python's built-in `abs()` function.",
    inputDescription: "A single integer `n`.",
    outputDescription: "Non-negative integer `|n|`.",
    constraints: ["-10^6 <= n <= 10^6"],
    starterCode: `def my_abs(n):
    # Return non-negative value of n without abs()
    pass

num = int(input())
print(my_abs(num))
`,
    testCases: [
      { id: "fn11-1", input: "-19", expectedOutput: "19", isHidden: false, label: "Sample Test 1" },
      { id: "fn11-2", input: "25", expectedOutput: "25", isHidden: false, label: "Sample Test 2" },
      { id: "fn11-3", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "fn11-4", input: "-1", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If `n < 0`, negate it with `-n`.",
      "Otherwise return `n` unchanged.",
      "`-(-19)` equals `19`.",
      "1) `if n < 0: return -n`, 2) `return n`.",
    ],
    solutionCode: `def my_abs(n):
    if n < 0:
        return -n
    return n

num = int(input())
print(my_abs(num))`,
    solutionExplanation:
      "Checking `if n < 0: return -n` flips negative numbers to positive while leaving zero and positives intact.",
  },
  {
    slug: "functions-count-words",
    title: "Word Counter Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Easy",
    shortDescription: "Write `count_words(sentence)` returning how many words are in `sentence`.",
    problemStatement:
      "Define a function `count_words(sentence)` that returns the integer count of whitespace-separated words in `sentence` (an empty or whitespace-only string has `0` words).",
    inputDescription: "A single line of text `sentence`.",
    outputDescription: "Integer word count.",
    constraints: ["0 <= len(sentence) <= 500"],
    starterCode: `def count_words(sentence):
    # Return number of words in sentence
    pass

line = input()
print(count_words(line))
`,
    testCases: [
      { id: "fn12-1", input: "Python functions make code clean", expectedOutput: "5", isHidden: false, label: "Sample Test 1" },
      { id: "fn12-2", input: "Hello", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "fn12-3", input: "   spaced   out   words  ", expectedOutput: "3", isHidden: true, label: "Hidden Test 3" },
      { id: "fn12-4", input: "   ", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Calling `.split()` with no arguments splits on any amount of whitespace.",
      "It also returns an empty list `[]` for blank/whitespace-only strings.",
      "Return `len(sentence.split())`.",
      "1) Inside `count_words(sentence)`, write `return len(sentence.split())`.",
    ],
    solutionCode: `def count_words(sentence):
    return len(sentence.split())

line = input()
print(count_words(line))`,
    solutionExplanation:
      "`sentence.split()` ignores extra leading/trailing/middle spaces and returns a list of words whose `len()` is the exact count.",
  },

  // =========================================================================
  // LEVEL 2: LOGIC, LISTS, STRINGS, MULTIPLE RETURNS & *args (MEDIUM - 13)
  // =========================================================================
  {
    slug: "functions-max-of-three",
    title: "Maximum of Three Numbers",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Define `max_of_three(a, b, c)` returning the largest of three integers.",
    problemStatement:
      "Write a function `max_of_three(a, b, c)` that returns the largest of three integers `a`, `b`, `c` without using the built-in `max()` function.",
    inputDescription: "Three integers `a`, `b`, `c` on separate lines.",
    outputDescription: "The largest integer.",
    constraints: ["-10^6 <= a, b, c <= 10^6"],
    starterCode: `def max_of_three(a, b, c):
    # Return the largest of a, b, c without using max()
    pass

a = int(input())
b = int(input())
c = int(input())
print(max_of_three(a, b, c))
`,
    testCases: [
      { id: "fn13-1", input: "12\n25\n9", expectedOutput: "25", isHidden: false, label: "Sample Test 1" },
      { id: "fn13-2", input: "-10\n-4\n-20", expectedOutput: "-4", isHidden: false, label: "Sample Test 2" },
      { id: "fn13-3", input: "7\n7\n3", expectedOutput: "7", isHidden: true, label: "Hidden Test 3" },
      { id: "fn13-4", input: "1\n2\n99", expectedOutput: "99", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start with `best = a`.",
      "Compare `if b > best: best = b` and `if c > best: best = c`.",
      "Alternatively, write a helper `max_of_two(x, y)` and call `max_of_two(max_of_two(a, b), c)`!",
      "1) `best = a`, 2) Update `best` for `b` and `c`, 3) `return best`.",
    ],
    solutionCode: `def max_of_three(a, b, c):
    best = a
    if b > best:
        best = b
    if c > best:
        best = c
    return best

a = int(input())
b = int(input())
c = int(input())
print(max_of_three(a, b, c))`,
    solutionExplanation:
      "Tracking `best` sequentially avoids tricky compound `and` conditions and works cleanly with ties and negative numbers.",
  },
  {
    slug: "functions-factorial",
    title: "Factorial Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `factorial(n)` returning `n!` for `n >= 0` (`0! = 1`).",
    problemStatement:
      "Define a function `factorial(n)` that computes and returns `n!` (the product `1 * 2 * ... * n`, with `factorial(0) == 1`). Read `n` and print `factorial(n)`.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Integer value of `n!`.",
    constraints: ["0 <= n <= 15"],
    starterCode: `def factorial(n):
    # Return n! (0! = 1)
    pass

n = int(input())
print(factorial(n))
`,
    testCases: [
      { id: "fn14-1", input: "5", expectedOutput: "120", isHidden: false, label: "Sample Test 1" },
      { id: "fn14-2", input: "0", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "fn14-3", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "fn14-4", input: "7", expectedOutput: "5040", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Initialize `result = 1` inside `factorial(n)`.",
      "Loop `i` from `2` to `n` inclusive: `for i in range(2, n + 1):`.",
      "Multiply `result *= i` on each iteration.",
      "1) `result = 1`, 2) Loop `2..n` multiplying `result *= i`, 3) `return result`.",
    ],
    solutionCode: `def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

n = int(input())
print(factorial(n))`,
    solutionExplanation:
      "Starting `result = 1` handles `n = 0` and `n = 1` naturally because `range(2, n + 1)` executes zero times.",
  },
  {
    slug: "functions-is-prime",
    title: "Prime Checker Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `is_prime(n)` returning `True` if `n` is prime, else `False`.",
    problemStatement:
      "Define a function `is_prime(n)` that returns `True` if integer `n` is a prime number and `False` otherwise (`n <= 1` is not prime). Read `n` and print `is_prime(n)`.",
    inputDescription: "An integer `n`.",
    outputDescription: "`True` or `False`.",
    constraints: ["-100 <= n <= 10^6"],
    starterCode: `def is_prime(n):
    # Return True if n is prime, else False
    pass

n = int(input())
print(is_prime(n))
`,
    testCases: [
      { id: "fn15-1", input: "17", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "fn15-2", input: "1", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "fn15-3", input: "2", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "fn15-4", input: "49", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Return `False` immediately if `n < 2`.",
      "Check potential divisors `d` starting from `2` while `d * d <= n`.",
      "If `n % d == 0`, return `False` early inside the function!",
      "1) `if n < 2: return False`, 2) Loop `d` while `d * d <= n`: if `n % d == 0: return False`, 3) `return True`.",
    ],
    solutionCode: `def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

n = int(input())
print(is_prime(n))`,
    solutionExplanation:
      "Returning `False` as soon as a divisor is found makes `is_prime` both concise and fast (`O(sqrt(n))`).",
  },
  {
    slug: "functions-is-palindrome",
    title: "Palindrome Checker Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `is_palindrome(text)` checking if `text` reads the same forwards and backwards (case-insensitive).",
    problemStatement:
      "Define a function `is_palindrome(text)` that returns `True` if `text` reads the same forwards and backwards ignoring uppercase/lowercase differences, and `False` otherwise.",
    inputDescription: "A single word `text`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(text) <= 100"],
    starterCode: `def is_palindrome(text):
    # Return True if text is a case-insensitive palindrome
    pass

word = input().strip()
print(is_palindrome(word))
`,
    testCases: [
      { id: "fn16-1", input: "Madam", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "fn16-2", input: "Python", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "fn16-3", input: "RaceCar", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "fn16-4", input: "a", expectedOutput: "True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Normalize `text` first using `clean = text.lower()`.",
      "The reversed string of `clean` is `clean[::-1]`.",
      "Compare `clean == clean[::-1]`.",
      "1) `clean = text.lower()`, 2) `return clean == clean[::-1]`.",
    ],
    solutionCode: `def is_palindrome(text):
    clean = text.lower()
    return clean == clean[::-1]

word = input().strip()
print(is_palindrome(word))`,
    solutionExplanation:
      "Lowercasing before comparing `clean == clean[::-1]` ensures `'Madam'` and `'RaceCar'` return `True`.",
  },
  {
    slug: "functions-count-vowels",
    title: "Vowel Counter Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Define `count_vowels(s)` returning the count of `a, e, i, o, u` (any case).",
    problemStatement:
      "Write a function `count_vowels(s)` that counts and returns the total number of vowels (`a, e, i, o, u`, both lowercase and uppercase) in string `s`.",
    inputDescription: "A single line of text `s`.",
    outputDescription: "Integer count of vowels.",
    constraints: ["0 <= len(s) <= 300"],
    starterCode: `def count_vowels(s):
    # Count vowels (a, e, i, o, u) case-insensitively
    pass

text = input()
print(count_vowels(text))
`,
    testCases: [
      { id: "fn17-1", input: "PyVision Learning", expectedOutput: "6", isHidden: false, label: "Sample Test 1" },
      { id: "fn17-2", input: "rhythm", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "fn17-3", input: "AEIOUaeiou", expectedOutput: "10", isHidden: true, label: "Hidden Test 3" },
      { id: "fn17-4", input: "Functions Rule!", expectedOutput: "5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop through each character `ch` in `s.lower()`.",
      "Check `if ch in \"aeiou\":`.",
      "Increment `total += 1` whenever a vowel is found.",
      "1) `total = 0`, 2) Loop `s.lower()` incrementing `total` for `ch in \"aeiou\"`, 3) `return total`.",
    ],
    solutionCode: `def count_vowels(s):
    total = 0
    for ch in s.lower():
        if ch in "aeiou":
            total += 1
    return total

text = input()
print(count_vowels(text))`,
    solutionExplanation:
      "Converting to lowercase lets a single check `ch in \"aeiou\"` catch both uppercase and lowercase vowels.",
  },
  {
    slug: "functions-sum-list",
    title: "List Sum Function (No sum())",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Define `sum_list(nums)` returning the sum of a list of integers without `sum()`.",
    problemStatement:
      "Write a function `sum_list(nums)` that takes a list of integers `nums` and returns their total without calling built-in `sum()`.",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "Integer sum of the list.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `def sum_list(nums):
    # Return total of nums without built-in sum()
    pass

values = [int(x) for x in input().split()]
print(sum_list(values))
`,
    testCases: [
      { id: "fn18-1", input: "10 20 30 40", expectedOutput: "100", isHidden: false, label: "Sample Test 1" },
      { id: "fn18-2", input: "-5 5 -3 8", expectedOutput: "5", isHidden: false, label: "Sample Test 2" },
      { id: "fn18-3", input: "42", expectedOutput: "42", isHidden: true, label: "Hidden Test 3" },
      { id: "fn18-4", input: "0 0 0", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Initialize `total = 0` inside `sum_list(nums)`.",
      "Use `for x in nums:` to visit every element.",
      "Add `total += x` inside the loop.",
      "1) `total = 0`, 2) `for x in nums: total += x`, 3) `return total`.",
    ],
    solutionCode: `def sum_list(nums):
    total = 0
    for x in nums:
        total += x
    return total

values = [int(x) for x in input().split()]
print(sum_list(values))`,
    solutionExplanation:
      "An accumulator variable `total` inside the function sums any list cleanly regardless of length or negative values.",
  },
  {
    slug: "functions-min-max-tuple",
    title: "Return Multiple Values (Min & Max)",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Define `min_and_max(nums)` returning `(minimum, maximum)` as a tuple.",
    problemStatement:
      "Write a function `min_and_max(nums)` that takes a non-empty list of integers and returns a tuple `(mn, mx)` containing the smallest and largest numbers (without using built-in `min()` or `max()`). Unpack the returned tuple and print `Min=<mn>, Max=<mx>`.",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "`Min=<mn>, Max=<mx>`.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `def min_and_max(nums):
    # Return (mn, mx) without built-in min() or max()
    pass

values = [int(x) for x in input().split()]
low, high = min_and_max(values)
print(f"Min={low}, Max={high}")
`,
    testCases: [
      { id: "fn19-1", input: "4 9 1 7 3", expectedOutput: "Min=1, Max=9", isHidden: false, label: "Sample Test 1" },
      { id: "fn19-2", input: "-8 -2 -15 -4", expectedOutput: "Min=-15, Max=-2", isHidden: false, label: "Sample Test 2" },
      { id: "fn19-3", input: "5", expectedOutput: "Min=5, Max=5", isHidden: true, label: "Hidden Test 3" },
      { id: "fn19-4", input: "100 20 50", expectedOutput: "Min=20, Max=100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Initialize `mn = nums[0]` and `mx = nums[0]`.",
      "Loop through `x` in `nums[1:]` (or `nums`).",
      "Update `if x < mn: mn = x` and `if x > mx: mx = x`.",
      "1) Track `mn` and `mx`, 2) `return mn, mx` (Python packs this as a tuple).",
    ],
    solutionCode: `def min_and_max(nums):
    mn = nums[0]
    mx = nums[0]
    for x in nums[1:]:
        if x < mn:
            mn = x
        if x > mx:
            mx = x
    return mn, mx

values = [int(x) for x in input().split()]
low, high = min_and_max(values)
print(f"Min={low}, Max={high}")`,
    solutionExplanation:
      "Returning `mn, mx` returns a 2-tuple that the caller unpacks directly into `low, high`.",
  },
  {
    slug: "functions-reverse-string",
    title: "Reverse String Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `reverse_text(s)` returning the reversed string using a loop.",
    problemStatement:
      "Define a function `reverse_text(s)` that builds and returns the reversed version of string `s` using a loop (practice building string logic inside a function).",
    inputDescription: "A single line of text `s`.",
    outputDescription: "The reversed string.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `def reverse_text(s):
    # Build and return reversed string
    pass

text = input()
print(reverse_text(text))
`,
    testCases: [
      { id: "fn20-1", input: "Python", expectedOutput: "nohtyP", isHidden: false, label: "Sample Test 1" },
      { id: "fn20-2", input: "hello world", expectedOutput: "dlrow olleh", isHidden: false, label: "Sample Test 2" },
      { id: "fn20-3", input: "a", expectedOutput: "a", isHidden: true, label: "Hidden Test 3" },
      { id: "fn20-4", input: "12345", expectedOutput: "54321", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start with `rev = \"\"` inside `reverse_text(s)`.",
      "Loop `for ch in s:` and prepend each character: `rev = ch + rev`.",
      "Or loop index backwards from `len(s) - 1` down to `0`.",
      "1) `rev = \"\"`, 2) `for ch in s: rev = ch + rev`, 3) `return rev`.",
    ],
    solutionCode: `def reverse_text(s):
    rev = ""
    for ch in s:
        rev = ch + rev
    return rev

text = input()
print(reverse_text(text))`,
    solutionExplanation:
      "Prepending each character (`ch + rev`) reverses the string order in a single loop.",
  },
  {
    slug: "functions-grade-calculator",
    title: "Marks to Grade Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `get_grade(marks)` returning `A`, `B`, `C`, `D`, or `F` using early returns.",
    problemStatement:
      "Define `get_grade(marks)` for an integer `marks` (`0..100`):\n- `>= 90` -> `A`\n- `>= 80` -> `B`\n- `>= 70` -> `C`\n- `>= 60` -> `D`\n- below `60` -> `F`",
    inputDescription: "An integer `marks` (0 to 100).",
    outputDescription: "Single letter grade (`A`, `B`, `C`, `D`, or `F`).",
    constraints: ["0 <= marks <= 100"],
    starterCode: `def get_grade(marks):
    # Return grade letter A, B, C, D, or F
    pass

score = int(input())
print(get_grade(score))
`,
    testCases: [
      { id: "fn21-1", input: "92", expectedOutput: "A", isHidden: false, label: "Sample Test 1" },
      { id: "fn21-2", input: "74", expectedOutput: "C", isHidden: false, label: "Sample Test 2" },
      { id: "fn21-3", input: "60", expectedOutput: "D", isHidden: true, label: "Hidden Test 3" },
      { id: "fn21-4", input: "45", expectedOutput: "F", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check from highest threshold (`90`) down to lowest (`60`).",
      "Because `return` exits the function right away, you can use simple `if` statements in descending order!",
      "At the end, `return \"F\"` handles anything below `60`.",
      "1) `if marks >= 90: return \"A\"`, 2) Check `80`, `70`, `60`, 3) `return \"F\"`.",
    ],
    solutionCode: `def get_grade(marks):
    if marks >= 90:
        return "A"
    if marks >= 80:
        return "B"
    if marks >= 70:
        return "C"
    if marks >= 60:
        return "D"
    return "F"

score = int(input())
print(get_grade(score))`,
    solutionExplanation:
      "Early `return` statements eliminate deeply nested `elif` chains while guaranteeing exact threshold matching.",
  },
  {
    slug: "functions-apply-discount",
    title: "Discounted Price Function (Default %)",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `final_price(price, discount_pct=10)` returning discounted price rounded to 2 decimals.",
    problemStatement:
      "Define `final_price(price, discount_pct=10)` that applies `discount_pct` percent off `price` and returns `round(price * (1 - discount_pct / 100), 2)`. Read `price` (Line 1) and `d_line` (Line 2; `\"-\"` uses the default 10%).",
    inputDescription: "Line 1: float `price`. Line 2: float `discount_pct`, or `\"-\"` for default 10%.",
    outputDescription: "Discounted price rounded to 2 decimal places.",
    constraints: ["0 <= price <= 10^6", "0 <= discount_pct <= 100"],
    starterCode: `def final_price(price, discount_pct=10):
    # Return price after discount_pct% off, rounded to 2 decimals
    pass

p = float(input())
d_line = input().strip()
if d_line == "-":
    print(final_price(p))
else:
    print(final_price(p, float(d_line)))
`,
    testCases: [
      { id: "fn22-1", input: "500\n-", expectedOutput: "450.0", isHidden: false, label: "Sample Test 1 (Default 10%)" },
      { id: "fn22-2", input: "800\n25", expectedOutput: "600.0", isHidden: false, label: "Sample Test 2 (Custom 25%)" },
      { id: "fn22-3", input: "199.5\n10", expectedOutput: "179.55", isHidden: true, label: "Hidden Test 3" },
      { id: "fn22-4", input: "250\n0", expectedOutput: "250.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Discount amount is `price * (discount_pct / 100)`.",
      "Subtract that from `price`, then call `round(..., 2)`.",
      "When `d_line == \"-\"`, call `final_price(p)` so `discount_pct` defaults to `10`.",
      "1) `discounted = price - (price * discount_pct / 100)`, 2) `return round(discounted, 2)`.",
    ],
    solutionCode: `def final_price(price, discount_pct=10):
    discounted = price - (price * discount_pct / 100)
    return round(discounted, 2)

p = float(input())
d_line = input().strip()
if d_line == "-":
    print(final_price(p))
else:
    print(final_price(p, float(d_line)))`,
    solutionExplanation:
      "`discount_pct=10` gives a default 10% store discount unless the caller supplies a custom rate.",
  },
  {
    slug: "functions-sum-varargs",
    title: "Sum Any Count with *args",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Use `*nums` variadic arguments to sum 0 or more integers.",
    problemStatement:
      "Write a function `total_sum(*nums)` using `*args` so it accepts any number of integer arguments and returns their sum (`0` if called with no arguments). Read space-separated integers (or `NONE` for 0 arguments) and unpack them into `total_sum(*values)`.",
    inputDescription: "Space-separated integers, or `NONE` for zero arguments.",
    outputDescription: "Integer sum of all numbers.",
    constraints: ["0 <= len(values) <= 100"],
    starterCode: `def total_sum(*nums):
    # Return the sum of all arguments in nums
    pass

raw = input().strip()
values = [] if raw == "NONE" else [int(x) for x in raw.split()]
print(total_sum(*values))
`,
    testCases: [
      { id: "fn23-1", input: "1 2 3 4 5", expectedOutput: "15", isHidden: false, label: "Sample Test 1" },
      { id: "fn23-2", input: "10 -4 6", expectedOutput: "12", isHidden: false, label: "Sample Test 2" },
      { id: "fn23-3", input: "NONE", expectedOutput: "0", isHidden: true, label: "Hidden Test 3 (Zero Args)" },
      { id: "fn23-4", input: "100", expectedOutput: "100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`*nums` collects all positional arguments into a tuple named `nums`.",
      "Loop through `for x in nums:` and add each `x` to `total = 0`.",
      "If `nums` is empty, the loop runs 0 times and returns `0`.",
      "1) `total = 0`, 2) `for x in nums: total += x`, 3) `return total`.",
    ],
    solutionCode: `def total_sum(*nums):
    total = 0
    for x in nums:
        total += x
    return total

raw = input().strip()
values = [] if raw == "NONE" else [int(x) for x in raw.split()]
print(total_sum(*values))`,
    solutionExplanation:
      "`*nums` packs variable numbers of arguments into a tuple, and `*values` unpacks the input list at the call site.",
  },
  {
    slug: "functions-filter-even-list",
    title: "Filter Even Numbers Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `get_evens(nums)` returning a new list containing only even integers in order.",
    problemStatement:
      "Define a function `get_evens(nums)` that takes a list of integers and returns a new list with only the even integers preserving order. Print them space-separated, or `None` if none exist.",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "Space-separated even integers, or `None`.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `def get_evens(nums):
    # Return a new list of even numbers from nums
    pass

values = [int(x) for x in input().split()]
evens = get_evens(values)
print(" ".join(str(x) for x in evens) if evens else "None")
`,
    testCases: [
      { id: "fn24-1", input: "1 2 3 4 5 6", expectedOutput: "2 4 6", isHidden: false, label: "Sample Test 1" },
      { id: "fn24-2", input: "1 3 5 7", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "fn24-3", input: "0 -2 7 8", expectedOutput: "0 -2 8", isHidden: true, label: "Hidden Test 3" },
      { id: "fn24-4", input: "12", expectedOutput: "12", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Create an empty list `result = []` inside `get_evens(nums)`.",
      "Loop `for x in nums:` and check `if x % 2 == 0:`.",
      "Append matching numbers with `result.append(x)` and return `result`.",
      "1) `return [x for x in nums if x % 2 == 0]`.",
    ],
    solutionCode: `def get_evens(nums):
    result = []
    for x in nums:
        if x % 2 == 0:
            result.append(x)
    return result

values = [int(x) for x in input().split()]
evens = get_evens(values)
print(" ".join(str(x) for x in evens) if evens else "None")`,
    solutionExplanation:
      "Returning a new filtered list avoids mutating the caller's original list (`values`).",
  },
  {
    slug: "functions-gcd-function",
    title: "GCD Helper Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Medium",
    shortDescription: "Write `gcd(a, b)` using Euclid's algorithm.",
    problemStatement:
      "Define a function `gcd(a, b)` that returns the Greatest Common Divisor of two positive integers `a` and `b` using Euclid's algorithm (`while b != 0: a, b = b, a % b`).",
    inputDescription: "Two positive integers `a` (Line 1) and `b` (Line 2).",
    outputDescription: "Integer GCD of `a` and `b`.",
    constraints: ["1 <= a, b <= 10^9"],
    starterCode: `def gcd(a, b):
    # Return greatest common divisor of a and b
    pass

x = int(input())
y = int(input())
print(gcd(x, y))
`,
    testCases: [
      { id: "fn25-1", input: "48\n18", expectedOutput: "6", isHidden: false, label: "Sample Test 1" },
      { id: "fn25-2", input: "17\n13", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "fn25-3", input: "100\n25", expectedOutput: "25", isHidden: true, label: "Hidden Test 3" },
      { id: "fn25-4", input: "54\n24", expectedOutput: "6", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `gcd(a, b)`, loop `while b != 0:`.",
      "Update `a, b = b, a % b` on every step.",
      "When `b` reaches `0`, `a` holds the GCD.",
      "1) `while b != 0: a, b = b, a % b`, 2) `return a`.",
    ],
    solutionCode: `def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

x = int(input())
y = int(input())
print(gcd(x, y))`,
    solutionExplanation:
      "Euclid's algorithm repeatedly replaces `(a, b)` with `(b, a % b)` inside `gcd()` without modifying caller variables.",
  },

  // =========================================================================
  // LEVEL 3: COMPOSITION, RECURSION & ADVANCED FUNCTIONS (HARD - 10 QUESTIONS)
  // =========================================================================
  {
    slug: "functions-lcm-using-gcd",
    title: "LCM Reusing gcd() Helper",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write `gcd(a, b)` and compose `lcm(a, b)` by calling `gcd(a, b)`.",
    problemStatement:
      "Write two functions: `gcd(a, b)` and `lcm(a, b)`. Compute `lcm(a, b)` by calling your `gcd(a, b)` helper using `(a // gcd(a, b)) * b`. Read two positive integers and print `lcm(a, b)`.",
    inputDescription: "Two positive integers `a` (Line 1) and `b` (Line 2).",
    outputDescription: "Integer LCM of `a` and `b`.",
    constraints: ["1 <= a, b <= 10^6"],
    starterCode: `def gcd(a, b):
    # Return GCD of a and b
    pass

def lcm(a, b):
    # Reuse gcd(a, b) to compute LCM
    pass

a = int(input())
b = int(input())
print(lcm(a, b))
`,
    testCases: [
      { id: "fn26-1", input: "12\n18", expectedOutput: "36", isHidden: false, label: "Sample Test 1" },
      { id: "fn26-2", input: "7\n5", expectedOutput: "35", isHidden: false, label: "Sample Test 2" },
      { id: "fn26-3", input: "24\n8", expectedOutput: "24", isHidden: true, label: "Hidden Test 3" },
      { id: "fn26-4", input: "15\n20", expectedOutput: "60", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Implement `gcd(a, b)` first using `while b != 0: a, b = b, a % b`.",
      "LCM formula: `(a * b) // gcd(a, b)` or `(a // gcd(a, b)) * b`.",
      "Do not duplicate the Euclidean loop inside `lcm` — call `gcd(a, b)`.",
      "1) Implement `gcd(a, b)`, 2) In `lcm(a, b)` return `(a // gcd(a, b)) * b`.",
    ],
    solutionCode: `def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def lcm(a, b):
    return (a // gcd(a, b)) * b

a = int(input())
b = int(input())
print(lcm(a, b))`,
    solutionExplanation:
      "Function composition lets `lcm` reuse `gcd` as a building block instead of repeating math logic.",
  },
  {
    slug: "functions-fibonacci-nth",
    title: "Nth Fibonacci Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write `fib(n)` returning the `n`-th Fibonacci number (`fib(0)=0, fib(1)=1`).",
    problemStatement:
      "Define a function `fib(n)` that returns the `n`-th Fibonacci number where `fib(0) = 0`, `fib(1) = 1`, and `fib(n) = fib(n-1) + fib(n-2)`. Make sure it runs fast up to `n = 40`.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "The `n`-th Fibonacci integer.",
    constraints: ["0 <= n <= 40"],
    starterCode: `def fib(n):
    # Return the n-th Fibonacci number (0-indexed)
    pass

n = int(input())
print(fib(n))
`,
    testCases: [
      { id: "fn27-1", input: "7", expectedOutput: "13", isHidden: false, label: "Sample Test 1" },
      { id: "fn27-2", input: "0", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "fn27-3", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "fn27-4", input: "35", expectedOutput: "9227465", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Naive recursion `fib(n-1) + fib(n-2)` without memoization is too slow at `n = 35..40`!",
      "Either use an iterative loop `a, b = 0, 1` for `n` steps OR memoize with a dictionary.",
      "With `a, b = 0, 1`, repeat `n` times: `a, b = b, a + b`, then `return a`.",
      "1) `a, b = 0, 1`, 2) `for _ in range(n): a, b = b, a + b`, 3) `return a`.",
    ],
    solutionCode: `def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

n = int(input())
print(fib(n))`,
    solutionExplanation:
      "Iterative tuple swapping inside `fib(n)` computes any Fibonacci number up to `n = 40` in linear `O(n)` time without stack overhead.",
  },
  {
    slug: "functions-recursive-sum-digits",
    title: "Recursive Sum of Digits",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write a recursive function `sum_digits(n)` returning the sum of digits of `n`.",
    problemStatement:
      "Define a **recursive** function `sum_digits(n)` that returns the sum of the digits of a non-negative integer `n` by breaking off the last digit (`n % 10`) and recursing on `n // 10`.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Sum of digits of `n`.",
    constraints: ["0 <= n <= 10^12"],
    starterCode: `def sum_digits(n):
    # Base case + recursive step
    pass

num = int(input())
print(sum_digits(num))
`,
    testCases: [
      { id: "fn28-1", input: "4729", expectedOutput: "22", isHidden: false, label: "Sample Test 1" },
      { id: "fn28-2", input: "0", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "fn28-3", input: "9", expectedOutput: "9", isHidden: true, label: "Hidden Test 3" },
      { id: "fn28-4", input: "10005", expectedOutput: "6", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: when `n < 10`, `n` has only one digit, so `return n`.",
      "Recursive step: `(n % 10) + sum_digits(n // 10)`.",
      "Each recursive call shrinks `n` by one digit until `n < 10`.",
      "1) `if n < 10: return n`, 2) `return (n % 10) + sum_digits(n // 10)`.",
    ],
    solutionCode: `def sum_digits(n):
    if n < 10:
        return n
    return (n % 10) + sum_digits(n // 10)

num = int(input())
print(sum_digits(num))`,
    solutionExplanation:
      "`n < 10` stops recursion cleanly (handling `0` too), while `(n % 10) + sum_digits(n // 10)` adds each stripped digit.",
  },
  {
    slug: "functions-recursive-power",
    title: "Recursive Fast Power",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write a recursive function `rec_power(base, exp)` without `**` or `pow()`.",
    problemStatement:
      "Define a recursive function `rec_power(base, exp)` that computes `base` raised to non-negative integer `exp` without using `**` or `pow()`. Bonus: optimize even exponents using `half = rec_power(base, exp // 2)`!",
    inputDescription: "Two integers `base` (Line 1) and `exp` (Line 2, `exp >= 0`).",
    outputDescription: "Integer result of `base` raised to `exp`.",
    constraints: ["-10 <= base <= 10", "0 <= exp <= 20"],
    starterCode: `def rec_power(base, exp):
    # Compute base^exp recursively without ** or pow()
    pass

b = int(input())
e = int(input())
print(rec_power(b, e))
`,
    testCases: [
      { id: "fn29-1", input: "2\n10", expectedOutput: "1024", isHidden: false, label: "Sample Test 1" },
      { id: "fn29-2", input: "5\n0", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "fn29-3", input: "-3\n3", expectedOutput: "-27", isHidden: true, label: "Hidden Test 3" },
      { id: "fn29-4", input: "3\n7", expectedOutput: "2187", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: `if exp == 0: return 1`.",
      "Fast recursive split: `half = rec_power(base, exp // 2)`.",
      "If `exp % 2 == 0`, return `half * half`; else return `base * half * half`.",
      "1) `if exp == 0: return 1`, 2) Compute `half = rec_power(base, exp // 2)`, 3) Square `half` (times `base` if `exp` is odd).",
    ],
    solutionCode: `def rec_power(base, exp):
    if exp == 0:
        return 1
    half = rec_power(base, exp // 2)
    if exp % 2 == 0:
        return half * half
    return base * half * half

b = int(input())
e = int(input())
print(rec_power(b, e))`,
    solutionExplanation:
      "Exponentiation by squaring halves `exp` on each recursive call (`O(log exp)`), reducing multiplications dramatically.",
  },
  {
    slug: "functions-char-frequency-dict",
    title: "Character Frequency Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write `char_freq(s)` returning a dictionary of non-space character counts.",
    problemStatement:
      "Define a function `char_freq(s)` that returns a dictionary mapping each non-space character in `s` (lowercased) to its frequency count. The caller prints `<char>:<count>` pairs sorted alphabetically by character.",
    inputDescription: "A non-empty string `s`.",
    outputDescription: "Space-separated `<char>:<count>` sorted alphabetically.",
    constraints: ["1 <= len(s) <= 200", "Contains at least one non-space character"],
    starterCode: `def char_freq(s):
    # Return dict of lowercased non-space character frequencies
    pass

text = input()
freq = char_freq(text)
print(" ".join(f"{k}:{freq[k]}" for k in sorted(freq)))
`,
    testCases: [
      { id: "fn30-1", input: "Banana", expectedOutput: "a:3 b:1 n:2", isHidden: false, label: "Sample Test 1" },
      { id: "fn30-2", input: "Py Vision", expectedOutput: "i:2 n:1 o:1 p:1 s:1 v:1 y:1", isHidden: false, label: "Sample Test 2" },
      { id: "fn30-3", input: "aaa", expectedOutput: "a:3", isHidden: true, label: "Hidden Test 3" },
      { id: "fn30-4", input: "Code", expectedOutput: "c:1 d:1 e:1 o:1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Create `counts = {}` inside `char_freq(s)`.",
      "Loop `for ch in s.lower():` and skip spaces (`if ch == \" \": continue`).",
      "Use `counts[ch] = counts.get(ch, 0) + 1`.",
      "1) `counts = {}`, 2) Skip spaces, 3) Increment `counts[ch]`, 4) `return counts`.",
    ],
    solutionCode: `def char_freq(s):
    counts = {}
    for ch in s.lower():
        if ch == " ":
            continue
        counts[ch] = counts.get(ch, 0) + 1
    return counts

text = input()
freq = char_freq(text)
print(" ".join(f"{k}:{freq[k]}" for k in sorted(freq)))`,
    solutionExplanation:
      "`counts.get(ch, 0) + 1` cleanly initializes new keys and increments existing keys in one line.",
  },
  {
    slug: "functions-second-largest",
    title: "Second Largest Unique Element",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write `second_largest(nums)` returning the second largest unique integer or `None`.",
    problemStatement:
      "Define a function `second_largest(nums)` that takes a list of integers and returns the second largest **distinct** integer, or `None` if fewer than 2 distinct values exist (handle duplicates and negative numbers cleanly).",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "Second largest unique integer, or `None`.",
    constraints: ["1 <= len(nums) <= 200"],
    starterCode: `def second_largest(nums):
    # Return second largest distinct integer, or None
    pass

values = [int(x) for x in input().split()]
print(second_largest(values))
`,
    testCases: [
      { id: "fn31-1", input: "10 20 20 5 8", expectedOutput: "10", isHidden: false, label: "Sample Test 1" },
      { id: "fn31-2", input: "7 7 7", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "fn31-3", input: "-10 -3 -1 -1", expectedOutput: "-3", isHidden: true, label: "Hidden Test 3" },
      { id: "fn31-4", input: "42", expectedOutput: "None", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Track two variables `first = None` and `second = None`.",
      "When `first is None or x > first`, shift `second = first` and `first = x` (ignoring `x == first`).",
      "Otherwise if `x != first and (second is None or x > second)`, set `second = x`.",
      "1) Track `first` and `second` in one pass, 2) Skip duplicates of `first`, 3) `return second`.",
    ],
    solutionCode: `def second_largest(nums):
    first = None
    second = None
    for x in nums:
        if first is None or x > first:
            if x != first:
                second = first
                first = x
        elif x != first and (second is None or x > second):
            second = x
    return second

values = [int(x) for x in input().split()]
print(second_largest(values))`,
    solutionExplanation:
      "Using `None` sentinels instead of `0` handles negative lists and single/all-equal inputs in a single `O(n)` pass.",
  },
  {
    slug: "functions-apply-to-list",
    title: "Higher-Order Transform Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write `apply_to_all(fn, nums)` accepting a function `fn` as an argument.",
    problemStatement:
      "Define a higher-order function `apply_to_all(fn, nums)` that takes another function `fn` and a list `nums`, and returns `[fn(x) for x in nums]`. Also define `double(x)` (`x * 2`) and `triple(x)` (`x * 3`). Read operation (`double` or `triple`) on Line 1 and integers on Line 2.",
    inputDescription: "Line 1: `double` or `triple`. Line 2: space-separated integers.",
    outputDescription: "Space-separated transformed integers.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `def double(x):
    return x * 2

def triple(x):
    return x * 3

def apply_to_all(fn, nums):
    # Call fn on each element of nums and return the new list
    pass

op = input().strip()
values = [int(x) for x in input().split()]
fn = double if op == "double" else triple
res = apply_to_all(fn, values)
print(" ".join(str(x) for x in res))
`,
    testCases: [
      { id: "fn32-1", input: "double\n1 2 3 4", expectedOutput: "2 4 6 8", isHidden: false, label: "Sample Test 1" },
      { id: "fn32-2", input: "triple\n2 -3 5", expectedOutput: "6 -9 15", isHidden: false, label: "Sample Test 2" },
      { id: "fn32-3", input: "double\n0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "fn32-4", input: "triple\n10 20", expectedOutput: "30 60", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python, functions are objects and can be passed as arguments just like numbers or strings!",
      "Inside `apply_to_all(fn, nums)`, call `fn(x)` for each `x` in `nums`.",
      "Collect each `fn(x)` in a new list and return it.",
      "1) Write `return [fn(x) for x in nums]`.",
    ],
    solutionCode: `def double(x):
    return x * 2

def triple(x):
    return x * 3

def apply_to_all(fn, nums):
    return [fn(x) for x in nums]

op = input().strip()
values = [int(x) for x in input().split()]
fn = double if op == "double" else triple
res = apply_to_all(fn, values)
print(" ".join(str(x) for x in res))`,
    solutionExplanation:
      "`apply_to_all` demonstrates first-class functions in Python: passing `double` or `triple` decouples iteration from the per-item rule.",
  },
  {
    slug: "functions-memoized-climb-stairs",
    title: "Climbing Stairs (Memoized Function)",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Count distinct ways to climb `n` stairs (1 or 2 steps at a time) using a memo dict.",
    problemStatement:
      "You can climb `1` or `2` steps at a time. Write a function `climb_ways(n, memo=None)` using recursion + memoization (careful not to use a mutable `{}` directly as a default argument!) to return how many distinct ways reach step `n`.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Number of distinct ways to reach step `n`.",
    constraints: ["1 <= n <= 35"],
    starterCode: `def climb_ways(n, memo=None):
    # Initialize memo safely when None, then compute ways(n)
    pass

steps = int(input())
print(climb_ways(steps))
`,
    testCases: [
      { id: "fn33-1", input: "4", expectedOutput: "5", isHidden: false, label: "Sample Test 1" },
      { id: "fn33-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "fn33-3", input: "2", expectedOutput: "2", isHidden: true, label: "Hidden Test 3" },
      { id: "fn33-4", input: "30", expectedOutput: "1346269", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Always start with `if memo is None: memo = {}` (avoid mutable default `{}`).",
      "Base cases: `n == 1` -> `1`, `n == 2` -> `2`.",
      "If `n in memo`, return `memo[n]` immediately.",
      "1) Check `memo`, 2) Store `memo[n] = climb_ways(n - 1, memo) + climb_ways(n - 2, memo)`, 3) Return `memo[n]`.",
    ],
    solutionCode: `def climb_ways(n, memo=None):
    if memo is None:
        memo = {}
    if n <= 2:
        return n
    if n in memo:
        return memo[n]
    memo[n] = climb_ways(n - 1, memo) + climb_ways(n - 2, memo)
    return memo[n]

steps = int(input())
print(climb_ways(steps))`,
    solutionExplanation:
      "`memo=None` avoids Python's shared mutable default bug, and caching subproblems makes `n = 30` finish instantly.",
  },
  {
    slug: "functions-validate-password",
    title: "Password Strength Validator Function",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Write `is_strong_password(pw)` checking length >= 8, uppercase, lowercase, and digit.",
    problemStatement:
      "Define `is_strong_password(pw)` returning `True` only if ALL 4 conditions hold:\n1. At least 8 characters long\n2. Contains at least one uppercase letter (`A-Z`)\n3. Contains at least one lowercase letter (`a-z`)\n4. Contains at least one digit (`0-9`)\nOtherwise return `False`.",
    inputDescription: "A single password string `pw`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(pw) <= 100"],
    starterCode: `def is_strong_password(pw):
    # Return True if pw satisfies all 4 strength rules
    pass

pw = input()
print(is_strong_password(pw))
`,
    testCases: [
      { id: "fn34-1", input: "PyVision9", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "fn34-2", input: "python123", expectedOutput: "False", isHidden: false, label: "Sample Test 2 (No Uppercase)" },
      { id: "fn34-3", input: "Ab1", expectedOutput: "False", isHidden: true, label: "Hidden Test 3 (Too Short)" },
      { id: "fn34-4", input: "StrongPass", expectedOutput: "False", isHidden: true, label: "Hidden Test 4 (No Digit)" },
    ],
    hints: [
      "Check `if len(pw) < 8: return False` right at the start.",
      "Use boolean flags `has_upper`, `has_lower`, `has_digit` or `any(...)` with `.isupper()`, `.islower()`, `.isdigit()`.",
      "Return `has_upper and has_lower and has_digit`.",
      "1) Length check `>= 8`, 2) Scan `ch` in `pw` with `isupper()`, `islower()`, `isdigit()`, 3) Return `True` only if all three flags are `True`.",
    ],
    solutionCode: `def is_strong_password(pw):
    if len(pw) < 8:
        return False
    has_upper = False
    has_lower = False
    has_digit = False
    for ch in pw:
        if ch.isupper():
            has_upper = True
        elif ch.islower():
            has_lower = True
        elif ch.isdigit():
            has_digit = True
    return has_upper and has_lower and has_digit

pw = input()
print(is_strong_password(pw))`,
    solutionExplanation:
      "Combining an early length guard with boolean flags keeps validation readable and single-pass.",
  },
  {
    slug: "functions-compose-pipeline",
    title: "Function Pipeline: Discount Then Tax",
    topic: "Functions",
    questionType: "coding",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription: "Compose `apply_coupon(amount, pct)` and `add_tax(amount, tax_pct=18)` in `checkout_total`.",
    problemStatement:
      "Write three clean functions:\n1. `apply_coupon(amount, discount_pct)` -> subtracts `discount_pct%` from `amount`\n2. `add_tax(amount, tax_pct=18)` -> adds `tax_pct%` GST to `amount`\n3. `checkout_total(amount, discount_pct)` -> applies coupon FIRST, then adds 18% tax, and returns `round(final, 2)`.",
    inputDescription: "Line 1: float `amount`. Line 2: float `discount_pct`.",
    outputDescription: "Final checkout total rounded to 2 decimal places.",
    constraints: ["0 <= amount <= 10^6", "0 <= discount_pct <= 100"],
    starterCode: `def apply_coupon(amount, discount_pct):
    # Return amount after discount_pct% reduction
    pass

def add_tax(amount, tax_pct=18):
    # Return amount with tax_pct% added
    pass

def checkout_total(amount, discount_pct):
    # Compose apply_coupon then add_tax, rounded to 2 decimals
    pass

amt = float(input())
disc = float(input())
print(checkout_total(amt, disc))
`,
    testCases: [
      { id: "fn35-1", input: "1000\n10", expectedOutput: "1062.0", isHidden: false, label: "Sample Test 1" },
      { id: "fn35-2", input: "500\n0", expectedOutput: "590.0", isHidden: false, label: "Sample Test 2" },
      { id: "fn35-3", input: "250\n20", expectedOutput: "236.0", isHidden: true, label: "Hidden Test 3" },
      { id: "fn35-4", input: "199.99\n15", expectedOutput: "200.59", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`apply_coupon(amount, discount_pct)` returns `amount * (1 - discount_pct / 100)`.",
      "`add_tax(amount, tax_pct=18)` returns `amount * (1 + tax_pct / 100)`.",
      "In `checkout_total`, pass the result of `apply_coupon` into `add_tax`.",
      "1) `after_coupon = apply_coupon(amount, discount_pct)`, 2) `return round(add_tax(after_coupon), 2)`.",
    ],
    solutionCode: `def apply_coupon(amount, discount_pct):
    return amount * (1 - discount_pct / 100)

def add_tax(amount, tax_pct=18):
    return amount * (1 + tax_pct / 100)

def checkout_total(amount, discount_pct):
    after_coupon = apply_coupon(amount, discount_pct)
    return round(add_tax(after_coupon), 2)

amt = float(input())
disc = float(input())
print(checkout_total(amt, disc))`,
    solutionExplanation:
      "Splitting pricing rules into small, single-purpose functions makes the checkout pipeline easy to read, verify, and reuse.",
  },
];
