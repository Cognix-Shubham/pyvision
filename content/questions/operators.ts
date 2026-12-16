import type { PracticeQuestion } from "@/lib/evaluator";

export const OPERATORS_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "operators-minutes-to-hours",
    title: "Minutes to Hours & Remaining Minutes",
    topic: "Operators",
    difficulty: "Easy",
    shortDescription:
      "Convert total minutes into hours and remaining minutes using `//` and `%`.",
    problemStatement:
      "Read total `minutes` (integer) and print `<hours> hrs <mins> mins` using floor division `//` and modulo `%`.",
    inputDescription: "A non-negative integer `minutes`.",
    outputDescription: "`<hours> hrs <mins> mins`",
    constraints: ["0 <= minutes <= 100000"],
    starterCode: `minutes = int(input())

# Use // and %
`,
    testCases: [
      { id: "op1-1", input: "135", expectedOutput: "2 hrs 15 mins", isHidden: false, label: "Sample Test 1" },
      { id: "op1-2", input: "60", expectedOutput: "1 hrs 0 mins", isHidden: false, label: "Sample Test 2" },
      { id: "op1-3", input: "45", expectedOutput: "0 hrs 45 mins", isHidden: true, label: "Hidden Test 3" },
      { id: "op1-4", input: "185", expectedOutput: "3 hrs 5 mins", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "There are 60 minutes in 1 hour.",
      "`minutes // 60` gives whole hours, and `minutes % 60` gives leftover minutes.",
      'Use `print(f"{hours} hrs {mins} mins")`.',
      "1) `hours = minutes // 60`, 2) `mins = minutes % 60`, 3) `print(hours, \"hrs\", mins, \"mins\")`.",
    ],
    solutionCode: `minutes = int(input())
hours = minutes // 60
mins = minutes % 60
print(f"{hours} hrs {mins} mins")`,
    solutionExplanation:
      "`//` counts complete 60-minute hours, and `%` returns the remaining minutes.",
  },
  {
    slug: "operators-last-digit",
    title: "Extract Last Digit",
    topic: "Operators",
    difficulty: "Easy",
    shortDescription:
      "Find the last digit of a non-negative integer using `%`.",
    problemStatement:
      "Read a non-negative integer `n` and print its last (ones-place) digit.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Last digit (0 to 9).",
    constraints: ["0 <= n <= 1000000"],
    starterCode: `n = int(input())

# Print last digit
`,
    testCases: [
      { id: "op2-1", input: "584", expectedOutput: "4", isHidden: false, label: "Sample Test 1" },
      { id: "op2-2", input: "120", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "op2-3", input: "9", expectedOutput: "9", isHidden: true, label: "Hidden Test 3" },
      { id: "op2-4", input: "98765", expectedOutput: "5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "What is the remainder when dividing any base-10 number by 10?",
      "Use modulo `% 10`!",
      "Write `print(n % 10)`.",
      "1) `n = int(input())`, 2) `print(n % 10)`.",
    ],
    solutionCode: `n = int(input())
print(n % 10)`,
    solutionExplanation:
      "Dividing by 10 leaves the ones-place digit as the remainder (`n % 10`).",
  },
  {
    slug: "operators-average-three",
    title: "Average of Three Scores",
    topic: "Operators",
    difficulty: "Medium",
    shortDescription:
      "Use parentheses `()` properly to calculate the average of 3 numbers.",
    problemStatement:
      "Three integer scores `a`, `b`, `c` are given on three separate lines. Calculate and print their average `(a + b + c) / 3`.",
    inputDescription: "3 lines, one integer per line.",
    outputDescription: "Average (float).",
    constraints: ["0 <= a, b, c <= 100"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Compute average carefully using parentheses
`,
    testCases: [
      { id: "op3-1", input: "10\n20\n30", expectedOutput: "20.0", isHidden: false, label: "Sample Test 1" },
      { id: "op3-2", input: "5\n10\n15", expectedOutput: "10.0", isHidden: false, label: "Sample Test 2" },
      { id: "op3-3", input: "80\n90\n100", expectedOutput: "90.0", isHidden: true, label: "Hidden Test 3" },
      { id: "op3-4", input: "0\n3\n6", expectedOutput: "3.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Writing `a + b + c / 3` divides only `c` by 3!",
      "Use parentheses `()` to add all three numbers first.",
      "Write `avg = (a + b + c) / 3`.",
      "1) Read all three `int(input())`, 2) `avg = (a + b + c) / 3`, 3) `print(avg)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
avg = (a + b + c) / 3
print(avg)`,
    solutionExplanation:
      "Because `/` has higher precedence than `+`, wrapping `(a + b + c)` in parentheses ensures the sum is computed before dividing by 3.",
  },
  {
    slug: "operators-square-cube-diff",
    title: "Cube Minus Square",
    topic: "Operators",
    difficulty: "Medium",
    shortDescription:
      "Use the power operator `**` to compute `n**3 - n**2`.",
    problemStatement:
      "Read an integer `n` and print the difference between its cube (`n ** 3`) and its square (`n ** 2`).",
    inputDescription: "An integer `n`.",
    outputDescription: "Value of `n**3 - n**2`.",
    constraints: ["0 <= n <= 100"],
    starterCode: `n = int(input())

# Calculate n**3 - n**2
`,
    testCases: [
      { id: "op4-1", input: "3", expectedOutput: "18", isHidden: false, label: "Sample Test 1" },
      { id: "op4-2", input: "2", expectedOutput: "4", isHidden: false, label: "Sample Test 2" },
      { id: "op4-3", input: "1", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "op4-4", input: "5", expectedOutput: "100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Python uses `**` for powers, not `^`.",
      "`n ** 3` computes the cube and `n ** 2` computes the square.",
      "Write `print(n ** 3 - n ** 2)`.",
      "1) `n = int(input())`, 2) `result = (n ** 3) - (n ** 2)`, 3) `print(result)`.",
    ],
    solutionCode: `n = int(input())
result = (n ** 3) - (n ** 2)
print(result)`,
    solutionExplanation:
      "`**` has higher precedence than `-`, so both powers evaluate first and then subtract.",
  },
  {
    slug: "operators-logical-range",
    title: "In Range & Even Check",
    topic: "Operators",
    difficulty: "Hard",
    shortDescription:
      "Use comparisons and `and` to check if a number is between 10 and 50 and even.",
    problemStatement:
      "Read an integer `n`. Without using `if`, print `True` or `False`: is `n` between 10 and 50 (inclusive) AND even?",
    inputDescription: "An integer `n`.",
    outputDescription: "`True` or `False`.",
    constraints: ["-1000 <= n <= 1000"],
    starterCode: `n = int(input())

# Check: 10 <= n <= 50 AND n is even
`,
    testCases: [
      { id: "op5-1", input: "24", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "op5-2", input: "25", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "op5-3", input: "10", expectedOutput: "True", isHidden: true, label: "Hidden Test 3 (Boundary)" },
      { id: "op5-4", input: "52", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
      { id: "op5-5", input: "8", expectedOutput: "False", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Combine three checks with `and`: `n >= 10`, `n <= 50`, and even check.",
      "Use `n % 2 == 0` to check if `n` is even.",
      "Write `ok = (n >= 10) and (n <= 50) and (n % 2 == 0)`.",
      "1) `n = int(input())`, 2) `ok = (n >= 10) and (n <= 50) and (n % 2 == 0)`, 3) `print(ok)`.",
    ],
    solutionCode: `n = int(input())
ok = (n >= 10) and (n <= 50) and (n % 2 == 0)
print(ok)`,
    solutionExplanation:
      "`and` evaluates to `True` only when both range bounds (`>= 10`, `<= 50`) and the even check (`% 2 == 0`) are all `True`.",
  },
  {
    slug: "operators-seconds-to-hms",
    title: "Seconds to Hours, Minutes & Seconds",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription: "Convert total seconds into `<h>h <m>m <s>s` using `//` and `%`.",
    problemStatement:
      "Read a non-negative integer `total_seconds` and convert it into hours, remaining minutes, and remaining seconds. Print `<h>h <m>m <s>s`.",
    inputDescription: "A non-negative integer `total_seconds`.",
    outputDescription: "`<h>h <m>m <s>s`",
    constraints: ["0 <= total_seconds <= 1000000"],
    starterCode: `total_seconds = int(input())

# Compute hours, mins, secs using // and %
`,
    testCases: [
      { id: "op6-1", input: "3665", expectedOutput: "1h 1m 5s", isHidden: false, label: "Sample Test 1" },
      { id: "op6-2", input: "125", expectedOutput: "0h 2m 5s", isHidden: false, label: "Sample Test 2" },
      { id: "op6-3", input: "7200", expectedOutput: "2h 0m 0s", isHidden: true, label: "Hidden Test 3" },
      { id: "op6-4", input: "45", expectedOutput: "0h 0m 45s", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "1 hour = 3600 seconds (`h = total_seconds // 3600`).",
      "Remaining seconds after hours: `rem = total_seconds % 3600`.",
      "From `rem`, `m = rem // 60` and `s = rem % 60`.",
      '1) `h = total_seconds // 3600`, `rem = total_seconds % 3600`, `m = rem // 60`, `s = rem % 60`, 2) `print(f"{h}h {m}m {s}s")`.',
    ],
    solutionCode: `total_seconds = int(input())
h = total_seconds // 3600
rem = total_seconds % 3600
m = rem // 60
s = rem % 60
print(f"{h}h {m}m {s}s")`,
    solutionExplanation:
      "Chaining `//` and `%` first by 3600 and then by 60 cleanly splits seconds into hours, minutes, and seconds.",
  },
  {
    slug: "operators-tens-digit",
    title: "Extract Tens-Place Digit",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription: "Find the tens digit of a non-negative integer using `//` and `%`.",
    problemStatement:
      "Read a non-negative integer `n` and print its tens-place digit (for example, `584` -> `8`, `7` -> `0`).",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Single digit (0 to 9).",
    constraints: ["0 <= n <= 1000000"],
    starterCode: `n = int(input())

# Drop the ones digit with // 10, then take % 10
`,
    testCases: [
      { id: "op7-1", input: "584", expectedOutput: "8", isHidden: false, label: "Sample Test 1" },
      { id: "op7-2", input: "7", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "op7-3", input: "1029", expectedOutput: "2", isHidden: true, label: "Hidden Test 3" },
      { id: "op7-4", input: "90", expectedOutput: "9", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`n // 10` removes the last (ones) digit.",
      "Now the tens digit is at the ones place of `n // 10`!",
      "Take `% 10` of `(n // 10)`.",
      "1) `n = int(input())`, 2) `print((n // 10) % 10)`.",
    ],
    solutionCode: `n = int(input())
print((n // 10) % 10)`,
    solutionExplanation:
      "`n // 10` shifts digits right by one place, and `% 10` extracts the new rightmost digit.",
  },
  {
    slug: "operators-arithmetic-swap",
    title: "Arithmetic Swap Without Temp",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Swap two integers `a` and `b` using `+` and `-` operators only.",
    problemStatement:
      "Read two integers `a` and `b` on separate lines. Swap their values using arithmetic (`a = a + b`, `b = a - b`, `a = a - b`) and print `a b`.",
    inputDescription: "Line 1: int `a`. Line 2: int `b`.",
    outputDescription: "Swapped values `<new_a> <new_b>`.",
    constraints: ["-10000 <= a, b <= 10000"],
    starterCode: `a = int(input())
b = int(input())

# Swap using + and - operators

print(a, b)
`,
    testCases: [
      { id: "op8-1", input: "12\n7", expectedOutput: "7 12", isHidden: false, label: "Sample Test 1" },
      { id: "op8-2", input: "-4\n9", expectedOutput: "9 -4", isHidden: false, label: "Sample Test 2" },
      { id: "op8-3", input: "0\n50", expectedOutput: "50 0", isHidden: true, label: "Hidden Test 3" },
      { id: "op8-4", input: "100\n25", expectedOutput: "25 100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "First store the sum: `a = a + b`.",
      "Now subtract `b` from the sum to recover old `a`: `b = a - b`.",
      "Finally subtract new `b` from the sum to recover old `b`: `a = a - b`.",
      "1) `a = a + b`, 2) `b = a - b`, 3) `a = a - b`, 4) `print(a, b)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
a = a + b
b = a - b
a = a - b
print(a, b)`,
    solutionExplanation:
      "Temporarily storing `a + b` inside `a` lets you extract both original numbers via subtraction.",
  },
  {
    slug: "operators-simple-interest",
    title: "Simple Interest Calculator",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription: "Compute `(P * R * T) / 100` and format to 2 decimal places.",
    problemStatement:
      "Read `principal` (`float`, Line 1), `rate` (`float`, Line 2), and `time_years` (`float`, Line 3). Compute simple interest `si = (principal * rate * time_years) / 100` and print `f\"{si:.2f}\"`.",
    inputDescription: "3 lines: floats `principal`, `rate`, `time_years`.",
    outputDescription: "Simple interest (`:.2f`).",
    constraints: ["0 <= principal <= 1000000", "0 <= rate <= 100", "0 <= time_years <= 50"],
    starterCode: `principal = float(input())
rate = float(input())
time_years = float(input())

# Compute simple interest (P * R * T) / 100
`,
    testCases: [
      { id: "op9-1", input: "1000\n5\n2", expectedOutput: "100.00", isHidden: false, label: "Sample Test 1" },
      { id: "op9-2", input: "2500\n7.5\n3", expectedOutput: "562.50", isHidden: false, label: "Sample Test 2" },
      { id: "op9-3", input: "500\n10\n0.5", expectedOutput: "25.00", isHidden: true, label: "Hidden Test 3" },
      { id: "op9-4", input: "1200\n4\n1", expectedOutput: "48.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Formula: `si = (principal * rate * time_years) / 100`.",
      "Read all three inputs as `float`.",
      'Print `f"{si:.2f}"`.',
      '1) `si = (principal * rate * time_years) / 100`, 2) `print(f"{si:.2f}")`.',
    ],
    solutionCode: `principal = float(input())
rate = float(input())
time_years = float(input())
si = (principal * rate * time_years) / 100
print(f"{si:.2f}")`,
    solutionExplanation:
      "Multiplying `P * R * T` before dividing by `100` computes exact simple interest.",
  },
  {
    slug: "operators-compound-assignment-ops",
    title: "Compound Assignment Pipeline",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription: "Apply `+= 10`, `*= 2`, `-= 4`, and `//= 3` in sequence.",
    problemStatement:
      "Read an integer `val`. Apply four compound assignments in order:\n1. `val += 10`\n2. `val *= 2`\n3. `val -= 4`\n4. `val //= 3`\nPrint the final value of `val`.",
    inputDescription: "An integer `val`.",
    outputDescription: "Final integer `val`.",
    constraints: ["-1000 <= val <= 1000"],
    starterCode: `val = int(input())

# Apply += 10, *= 2, -= 4, //= 3 in order
`,
    testCases: [
      { id: "op10-1", input: "5", expectedOutput: "8", isHidden: false, label: "Sample Test 1" },
      { id: "op10-2", input: "0", expectedOutput: "5", isHidden: false, label: "Sample Test 2" },
      { id: "op10-3", input: "14", expectedOutput: "14", isHidden: true, label: "Hidden Test 3" },
      { id: "op10-4", input: "-2", expectedOutput: "4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compound operators update `val` in-place one line at a time.",
      "Write `val += 10`, then `val *= 2`, then `val -= 4`, then `val //= 3`.",
      "Order matters — follow steps 1 to 4 top-to-bottom.",
      "1) `val += 10`, `val *= 2`, `val -= 4`, `val //= 3`, 2) `print(val)`.",
    ],
    solutionCode: `val = int(input())
val += 10
val *= 2
val -= 4
val //= 3
print(val)`,
    solutionExplanation:
      "Compound assignment operators (`+=`, `*=`, `-=`, `//=`) provide concise shorthand for updating a variable.",
  },
  {
    slug: "operators-km-to-miles",
    title: "Kilometers to Miles Converter",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription: "Convert kilometers to miles using `km * 0.621371`.",
    problemStatement:
      "Read distance `km` (`float`). Multiply by `0.621371` to convert to miles and print the result formatted to 2 decimal places.",
    inputDescription: "A non-negative float `km`.",
    outputDescription: "Miles rounded to 2 decimal places.",
    constraints: ["0 <= km <= 100000"],
    starterCode: `km = float(input())

# Multiply by 0.621371 and print :.2f
`,
    testCases: [
      { id: "op11-1", input: "10", expectedOutput: "6.21", isHidden: false, label: "Sample Test 1" },
      { id: "op11-2", input: "5.5", expectedOutput: "3.42", isHidden: false, label: "Sample Test 2" },
      { id: "op11-3", input: "42.195", expectedOutput: "26.22", isHidden: true, label: "Hidden Test 3" },
      { id: "op11-4", input: "0", expectedOutput: "0.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "1 km is approximately `0.621371` miles.",
      "Compute `miles = km * 0.621371`.",
      'Print `f"{miles:.2f}"`.',
      '1) `miles = km * 0.621371`, 2) `print(f"{miles:.2f}")`.',
    ],
    solutionCode: `km = float(input())
miles = km * 0.621371
print(f"{miles:.2f}")`,
    solutionExplanation:
      "Multiplying by the conversion factor and formatting with `:.2f` gives clean distance output.",
  },
  {
    slug: "operators-boxes-and-leftover",
    title: "Pack Full Boxes & Leftovers",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription: "Calculate full boxes and leftover items using `//` and `%`.",
    problemStatement:
      "You have `items` (int, Line 1) and each box holds `capacity` items (int, Line 2). Print `<full_boxes> <leftover>`.",
    inputDescription: "Line 1: int `items`. Line 2: int `capacity`.",
    outputDescription: "`<full_boxes> <leftover>`",
    constraints: ["0 <= items <= 100000", "1 <= capacity <= 1000"],
    starterCode: `items = int(input())
capacity = int(input())

# Print full_boxes and leftover separated by a space
`,
    testCases: [
      { id: "op12-1", input: "25\n6", expectedOutput: "4 1", isHidden: false, label: "Sample Test 1" },
      { id: "op12-2", input: "20\n5", expectedOutput: "4 0", isHidden: false, label: "Sample Test 2" },
      { id: "op12-3", input: "3\n8", expectedOutput: "0 3", isHidden: true, label: "Hidden Test 3" },
      { id: "op12-4", input: "100\n12", expectedOutput: "8 4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`items // capacity` counts completely filled boxes.",
      "`items % capacity` gives remaining items that don't fill a box.",
      "Print both with `print(full_boxes, leftover)`.",
      "1) `full_boxes = items // capacity`, 2) `leftover = items % capacity`, 3) `print(full_boxes, leftover)`.",
    ],
    solutionCode: `items = int(input())
capacity = int(input())
print(items // capacity, items % capacity)`,
    solutionExplanation:
      "Integer division `//` and modulo `%` always satisfy `(items // capacity) * capacity + (items % capacity) == items`.",
  },
  {
    slug: "operators-strictly-increasing-chain",
    title: "Strictly Increasing Comparison Chain",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Use chained comparisons `a < b < c` to print `True` or `False`.",
    problemStatement:
      "Read three integers `a`, `b`, `c` on separate lines. Without using `if`, print `True` if they are strictly increasing (`a < b < c`), otherwise `False`.",
    inputDescription: "3 lines: integers `a`, `b`, `c`.",
    outputDescription: "`True` or `False`.",
    constraints: ["-10000 <= a, b, c <= 10000"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Check strictly increasing: a < b < c
`,
    testCases: [
      { id: "op13-1", input: "3\n7\n12", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "op13-2", input: "3\n3\n9", expectedOutput: "False", isHidden: false, label: "Sample Test 2 (Equal)" },
      { id: "op13-3", input: "10\n5\n2", expectedOutput: "False", isHidden: true, label: "Hidden Test 3" },
      { id: "op13-4", input: "-10\n-2\n0", expectedOutput: "True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Strictly increasing means `<`, NOT `<=`.",
      "Python lets you chain comparisons directly as `a < b < c` (which equals `a < b and b < c`).",
      "Write `print(a < b < c)`.",
      "1) Read `a, b, c`, 2) `print(a < b < c)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
print(a < b < c)`,
    solutionExplanation:
      "Python supports chained comparisons like `a < b < c`, returning `True` only when both `a < b` and `b < c` hold.",
  },
  {
    slug: "operators-valid-triangle-bool",
    title: "Triangle Validity Boolean Check",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Check the triangle inequality with `and` without using `if`.",
    problemStatement:
      "Read three positive side lengths `a`, `b`, `c` (integers) on separate lines. Without using `if`, print `True` if they can form a valid triangle (`a + b > c`, `a + c > b`, and `b + c > a`), else `False`.",
    inputDescription: "3 lines: positive integers `a`, `b`, `c`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= a, b, c <= 10000"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Check all three triangle inequality conditions using 'and'
`,
    testCases: [
      { id: "op14-1", input: "3\n4\n5", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "op14-2", input: "1\n2\n3", expectedOutput: "False", isHidden: false, label: "Sample Test 2 (Degenerate)" },
      { id: "op14-3", input: "2\n10\n3", expectedOutput: "False", isHidden: true, label: "Hidden Test 3" },
      { id: "op14-4", input: "7\n7\n7", expectedOutput: "True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Sum of ANY two sides must be strictly greater (`>`) than the third side.",
      "Combine `(a + b > c)`, `(a + c > b)`, and `(b + c > a)` with `and`.",
      "Print the boolean expression directly.",
      "1) `valid = (a + b > c) and (a + c > b) and (b + c > a)`, 2) `print(valid)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
valid = (a + b > c) and (a + c > b) and (b + c > a)
print(valid)`,
    solutionExplanation:
      "Using `and` verifies all three triangle inequality pairs in a single boolean expression.",
  },
  {
    slug: "operators-leap-year-boolean",
    title: "Boolean Leap Year Expression",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Hard",
    shortDescription: "Evaluate leap year rules in a single boolean expression using `and`, `or`, `!=`.",
    problemStatement:
      "Read a positive integer `year`. Without using `if-else`, print `True` if `year` is a leap year and `False` otherwise.\nRule: `(year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)`.",
    inputDescription: "A positive integer `year`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= year <= 9999"],
    starterCode: `year = int(input())

# Evaluate leap year boolean expression without if
`,
    testCases: [
      { id: "op15-1", input: "2024", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "op15-2", input: "1900", expectedOutput: "False", isHidden: false, label: "Sample Test 2 (Century non-leap)" },
      { id: "op15-3", input: "2000", expectedOutput: "True", isHidden: true, label: "Hidden Test 3 (400-year leap)" },
      { id: "op15-4", input: "2025", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`and` has higher precedence than `or`, though parentheses make it much clearer.",
      "Check divisible by 400 OR (divisible by 4 AND NOT divisible by 100).",
      "Write `is_leap = (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)`.",
      "1) `year = int(input())`, 2) `print((year % 400 == 0) or (year % 4 == 0 and year % 100 != 0))`.",
    ],
    solutionCode: `year = int(input())
is_leap = (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)
print(is_leap)`,
    solutionExplanation:
      "Combining `%`, `==`, `!=`, `and`, and `or` captures the full Gregorian leap year rule as one boolean expression.",
  },
  {
    slug: "operators-quadratic-discriminant",
    title: "Quadratic Discriminant",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Evaluate `b**2 - 4*a*c` respecting operator precedence.",
    problemStatement:
      "Read integers `a`, `b`, `c` on three separate lines representing `ax^2 + bx + c = 0`. Compute and print the discriminant `b**2 - 4*a*c`.",
    inputDescription: "3 lines: integers `a`, `b`, `c`.",
    outputDescription: "Integer value of `b**2 - 4*a*c`.",
    constraints: ["-100 <= a, b, c <= 100"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Compute b**2 - 4*a*c
`,
    testCases: [
      { id: "op16-1", input: "1\n5\n6", expectedOutput: "1", isHidden: false, label: "Sample Test 1" },
      { id: "op16-2", input: "1\n-4\n4", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "op16-3", input: "2\n2\n5", expectedOutput: "-36", isHidden: true, label: "Hidden Test 3" },
      { id: "op16-4", input: "1\n0\n-9", expectedOutput: "36", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember `-4**2` is `-16` in Python because `**` runs before unary `-`! Wrap `b` in `(b) ** 2` or `b * b`.",
      "Actually `b ** 2` when `b` is a variable holding `-4` gives `16`, because `(-4) ** 2 == 16`.",
      "Subtract `4 * a * c` from `b ** 2`.",
      "1) Read `a, b, c`, 2) `print(b ** 2 - 4 * a * c)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
print(b ** 2 - 4 * a * c)`,
    solutionExplanation:
      "`**` evaluates first, then `*`, and finally `-`, matching standard algebraic order of operations.",
  },
  {
    slug: "operators-manhattan-distance",
    title: "Grid Manhattan Distance",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Compute `abs(x1 - x2) + abs(y1 - y2)` between two grid points.",
    problemStatement:
      "Read four integers `x1`, `y1`, `x2`, `y2` across 4 lines representing two grid points `(x1, y1)` and `(x2, y2)`. Print their Manhattan distance `abs(x1 - x2) + abs(y1 - y2)`.",
    inputDescription: "4 lines: integers `x1`, `y1`, `x2`, `y2`.",
    outputDescription: "Non-negative integer Manhattan distance.",
    constraints: ["-1000 <= x1, y1, x2, y2 <= 1000"],
    starterCode: `x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())

# Compute abs(x1 - x2) + abs(y1 - y2)
`,
    testCases: [
      { id: "op17-1", input: "1\n2\n4\n6", expectedOutput: "7", isHidden: false, label: "Sample Test 1" },
      { id: "op17-2", input: "-3\n5\n2\n-1", expectedOutput: "11", isHidden: false, label: "Sample Test 2" },
      { id: "op17-3", input: "0\n0\n0\n0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "op17-4", input: "10\n3\n4\n8", expectedOutput: "11", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Manhattan distance sums horizontal and vertical steps without diagonals.",
      "`abs(...)` removes negative signs from coordinate differences.",
      "Write `dist = abs(x1 - x2) + abs(y1 - y2)`.",
      "1) Read `x1, y1, x2, y2`, 2) `print(abs(x1 - x2) + abs(y1 - y2))`.",
    ],
    solutionCode: `x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())
print(abs(x1 - x2) + abs(y1 - y2))`,
    solutionExplanation:
      "`abs(x1 - x2) + abs(y1 - y2)` measures grid travel distance regardless of point order.",
  },
  {
    slug: "operators-reverse-two-digit-math",
    title: "Reverse 2-Digit Number With Math",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Easy",
    shortDescription: "Reverse a 2-digit integer using `//` and `%` without strings.",
    problemStatement:
      "Read a 2-digit positive integer `n` (10 to 99, not ending in 0) and print the reversed integer computed arithmetically using `//` and `%`.",
    inputDescription: "A 2-digit integer `n`.",
    outputDescription: "Reversed 2-digit integer.",
    constraints: ["10 <= n <= 99", "n % 10 != 0"],
    starterCode: `n = int(input())

# Reverse digits using // 10 and % 10
`,
    testCases: [
      { id: "op18-1", input: "47", expectedOutput: "74", isHidden: false, label: "Sample Test 1" },
      { id: "op18-2", input: "19", expectedOutput: "91", isHidden: false, label: "Sample Test 2" },
      { id: "op18-3", input: "82", expectedOutput: "28", isHidden: true, label: "Hidden Test 3" },
      { id: "op18-4", input: "55", expectedOutput: "55", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`ones = n % 10` and `tens = n // 10`.",
      "To place `ones` in the tens position, multiply it by `10`.",
      "Compute `reversed_n = (n % 10) * 10 + (n // 10)`.",
      "1) `n = int(input())`, 2) `print((n % 10) * 10 + (n // 10))`.",
    ],
    solutionCode: `n = int(input())
print((n % 10) * 10 + (n // 10))`,
    solutionExplanation:
      "Swapping place values with `(n % 10) * 10 + (n // 10)` reverses two-digit integers purely with arithmetic.",
  },
  {
    slug: "operators-arithmetic-series-sum",
    title: "Sum 1 to N Without Loops",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Use Gauss's formula `n * (n + 1) // 2` with integer division.",
    problemStatement:
      "Read a positive integer `n` and compute the sum `1 + 2 + ... + n` in O(1) time using `n * (n + 1) // 2`.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Integer sum `1 + ... + n`.",
    constraints: ["1 <= n <= 1000000"],
    starterCode: `n = int(input())

# Compute n * (n + 1) // 2
`,
    testCases: [
      { id: "op19-1", input: "10", expectedOutput: "55", isHidden: false, label: "Sample Test 1" },
      { id: "op19-2", input: "100", expectedOutput: "5050", isHidden: false, label: "Sample Test 2" },
      { id: "op19-3", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "op19-4", input: "1000", expectedOutput: "500500", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Using `/` gives a float like `55.0`; use `//` so the answer stays an exact `int`.",
      "Formula: `n * (n + 1) // 2`.",
      "Write `print(n * (n + 1) // 2)`.",
      "1) `n = int(input())`, 2) `print(n * (n + 1) // 2)`.",
    ],
    solutionCode: `n = int(input())
print(n * (n + 1) // 2)`,
    solutionExplanation:
      "`// 2` guarantees exact integer division without floating-point precision loss for large `n`.",
  },
  {
    slug: "operators-ceiling-pages",
    title: "Minimum Pages Needed (Ceiling Division)",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Hard",
    shortDescription: "Compute ceiling division `(total + per_page - 1) // per_page`.",
    problemStatement:
      "You have `total` items (int, Line 1) and each page fits up to `per_page` items (int, Line 2). Without using `math.ceil` or `if`, calculate and print the minimum number of pages needed using integer arithmetic.",
    inputDescription: "Line 1: int `total`. Line 2: int `per_page`.",
    outputDescription: "Minimum pages needed (integer).",
    constraints: ["0 <= total <= 100000", "1 <= per_page <= 1000"],
    starterCode: `total = int(input())
per_page = int(input())

# Compute ceiling division using // only
`,
    testCases: [
      { id: "op20-1", input: "10\n3", expectedOutput: "4", isHidden: false, label: "Sample Test 1" },
      { id: "op20-2", input: "12\n4", expectedOutput: "3", isHidden: false, label: "Sample Test 2 (Exact)" },
      { id: "op20-3", input: "1\n10", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "op20-4", input: "0\n5", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Normal `total // per_page` rounds DOWN — `10 // 3` gives `3`, missing the 10th item!",
      "Adding `per_page - 1` before `// per_page` bumps any non-zero remainder up by 1 page.",
      "Check when `total == 12, per_page == 4`: `(12 + 3) // 4 == 15 // 4 == 3`!",
      "1) `pages = (total + per_page - 1) // per_page`, 2) `print(pages)`.",
    ],
    solutionCode: `total = int(input())
per_page = int(input())
print((total + per_page - 1) // per_page)`,
    solutionExplanation:
      "`(total + per_page - 1) // per_page` is the classic integer ceiling-division trick that avoids floating-point rounding.",
  },
  {
    slug: "operators-exactly-one-positive",
    title: "Exclusive OR: Exactly One Positive",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Hard",
    shortDescription: "Print `True` if strictly one of two numbers is positive (`> 0`).",
    problemStatement:
      "Read two integers `a` and `b` on separate lines. Without using `if`, print `True` if EXACTLY ONE of them is strictly positive (`> 0`), and `False` if both are positive or neither is positive.",
    inputDescription: "Line 1: int `a`. Line 2: int `b`.",
    outputDescription: "`True` or `False`.",
    constraints: ["-1000 <= a, b <= 1000"],
    starterCode: `a = int(input())
b = int(input())

# True when strictly one of (a > 0) and (b > 0) is True
`,
    testCases: [
      { id: "op21-1", input: "5\n-3", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "op21-2", input: "4\n9", expectedOutput: "False", isHidden: false, label: "Sample Test 2 (Both positive)" },
      { id: "op21-3", input: "-2\n0", expectedOutput: "False", isHidden: true, label: "Hidden Test 3 (Neither)" },
      { id: "op21-4", input: "0\n7", expectedOutput: "True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Store booleans `p1 = a > 0` and `p2 = b > 0`.",
      "When are two booleans different (one `True`, one `False`)? When `p1 != p2`!",
      "Or use `(p1 and not p2) or (not p1 and p2)`.",
      "1) `p1 = a > 0`, `p2 = b > 0`, 2) `print(p1 != p2)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
print((a > 0) != (b > 0))`,
    solutionExplanation:
      "Comparing two booleans with `!=` (or `^`) implements logical XOR: `True` only when exactly one condition holds.",
  },
  {
    slug: "operators-compound-vs-simple",
    title: "Compound vs Simple Interest Difference",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Hard",
    shortDescription: "Use `**` to compute compound interest minus simple interest.",
    problemStatement:
      "Read `p` (`float`, principal), `r` (`float`, annual % rate), and `t` (`int`, years) across 3 lines. Compute:\n- Compound Interest: `ci = p * ((1 + r / 100) ** t) - p`\n- Simple Interest: `si = (p * r * t) / 100`\nPrint `ci - si` formatted to 2 decimal places.",
    inputDescription: "Line 1: float `p`. Line 2: float `r`. Line 3: int `t`.",
    outputDescription: "`ci - si` formatted with `:.2f`.",
    constraints: ["100 <= p <= 100000", "1 <= r <= 30", "1 <= t <= 10"],
    starterCode: `p = float(input())
r = float(input())
t = int(input())

# Compute ci - si and print to 2 decimal places
`,
    testCases: [
      { id: "op22-1", input: "1000\n10\n2", expectedOutput: "10.00", isHidden: false, label: "Sample Test 1" },
      { id: "op22-2", input: "5000\n8\n3", expectedOutput: "98.56", isHidden: false, label: "Sample Test 2" },
      { id: "op22-3", input: "2000\n5\n1", expectedOutput: "0.00", isHidden: true, label: "Hidden Test 3 (t=1)" },
      { id: "op22-4", input: "10000\n12\n2", expectedOutput: "144.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `**` for exponentiation in `((1 + r / 100) ** t)`.",
      "Wrap parentheses carefully so `- p` runs after multiplying by `p`.",
      'Print `f"{ci - si:.2f}"`.',
      '1) `ci = p * ((1 + r / 100) ** t) - p`, 2) `si = (p * r * t) / 100`, 3) `print(f"{ci - si:.2f}")`.',
    ],
    solutionCode: `p = float(input())
r = float(input())
t = int(input())
ci = p * ((1 + r / 100) ** t) - p
si = (p * r * t) / 100
print(f"{ci - si:.2f}")`,
    solutionExplanation:
      "Using `**` with clear parentheses evaluates compound interest accurately before subtracting simple interest.",
  },
  {
    slug: "operators-outside-valid-range",
    title: "Out-of-Bounds Sensor Flag",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Use `or` to check whether a reading is outside `[0, 100]`.",
    problemStatement:
      "Read an integer sensor reading `x`. Without using `if`, print `True` if `x` is out of the safe range `[0, 100]` (`x < 0` or `x > 100`), otherwise print `False`.",
    inputDescription: "An integer `x`.",
    outputDescription: "`True` if `x < 0` or `x > 100`, else `False`.",
    constraints: ["-1000 <= x <= 1000"],
    starterCode: `x = int(input())

# Print True if x is outside 0..100
`,
    testCases: [
      { id: "op23-1", input: "120", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "op23-2", input: "50", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "op23-3", input: "0", expectedOutput: "False", isHidden: true, label: "Hidden Test 3 (Boundary)" },
      { id: "op23-4", input: "-1", expectedOutput: "True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`0` and `100` are inside the safe range, so use `< 0` and `> 100`.",
      "Combine both checks using `or`.",
      "Write `print(x < 0 or x > 100)`.",
      "1) `x = int(input())`, 2) `print((x < 0) or (x > 100))`.",
    ],
    solutionCode: `x = int(input())
print(x < 0 or x > 100)`,
    solutionExplanation:
      "`or` returns `True` if either boundary is violated (`< 0` or `> 100`), flagging invalid readings.",
  },
  {
    slug: "operators-swap-four-digit-halves",
    title: "Swap 4-Digit Halves",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Hard",
    shortDescription: "Split a 4-digit number at 100 using `// 100` and `% 100` and swap halves.",
    problemStatement:
      "Read a 4-digit integer `n` (1000–9999, where the last two digits are >= 10). Swap its first two digits and last two digits using `// 100` and `% 100`, and print the resulting 4-digit integer.",
    inputDescription: "A 4-digit integer `n`.",
    outputDescription: "4-digit integer with first and last halves swapped.",
    constraints: ["1010 <= n <= 9999", "n % 100 >= 10"],
    starterCode: `n = int(input())

# Split using // 100 and % 100, then recombine swapped
`,
    testCases: [
      { id: "op24-1", input: "1234", expectedOutput: "3412", isHidden: false, label: "Sample Test 1" },
      { id: "op24-2", input: "5678", expectedOutput: "7856", isHidden: false, label: "Sample Test 2" },
      { id: "op24-3", input: "1099", expectedOutput: "9910", isHidden: true, label: "Hidden Test 3" },
      { id: "op24-4", input: "4512", expectedOutput: "1245", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`left = n // 100` gets the first two digits (e.g., `12` from `1234`).",
      "`right = n % 100` gets the last two digits (e.g., `34` from `1234`).",
      "Multiply `right` by `100` and add `left`: `right * 100 + left`.",
      "1) `left = n // 100`, `right = n % 100`, 2) `print(right * 100 + left)`.",
    ],
    solutionCode: `n = int(input())
left = n // 100
right = n % 100
print(right * 100 + left)`,
    solutionExplanation:
      "`// 100` and `% 100` split base-10 integers at the hundreds boundary so halves can be reassembled in reverse.",
  },
  {
    slug: "operators-weighted-final-score",
    title: "Weighted Exam Average",
    topic: "Operators",
    questionType: "coding",
    moduleId: 4,
    difficulty: "Medium",
    shortDescription: "Compute weighted score: 20% quiz + 30% midterm + 50% final.",
    problemStatement:
      "Read three float scores across 3 lines: `quiz` (weight 20%), `midterm` (weight 30%), and `final` (weight 50%). Compute `0.2 * quiz + 0.3 * midterm + 0.5 * final` and print it formatted to 2 decimal places.",
    inputDescription: "3 lines: floats `quiz`, `midterm`, `final`.",
    outputDescription: "Weighted total formatted with `:.2f`.",
    constraints: ["0 <= quiz, midterm, final <= 100"],
    starterCode: `quiz = float(input())
midterm = float(input())
final = float(input())

# Compute weighted score (20%, 30%, 50%)
`,
    testCases: [
      { id: "op25-1", input: "80\n70\n90", expectedOutput: "82.00", isHidden: false, label: "Sample Test 1" },
      { id: "op25-2", input: "100\n50\n60", expectedOutput: "65.00", isHidden: false, label: "Sample Test 2" },
      { id: "op25-3", input: "75\n85\n95", expectedOutput: "88.00", isHidden: true, label: "Hidden Test 3" },
      { id: "op25-4", input: "60\n60\n60", expectedOutput: "60.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Multiply each score by its decimal weight: `0.2`, `0.3`, `0.5`.",
      "Add all three weighted parts together.",
      'Print `f"{total:.2f}"`.',
      '1) `total = 0.2 * quiz + 0.3 * midterm + 0.5 * final`, 2) `print(f"{total:.2f}")`.',
    ],
    solutionCode: `quiz = float(input())
midterm = float(input())
final = float(input())
total = (0.2 * quiz) + (0.3 * midterm) + (0.5 * final)
print(f"{total:.2f}")`,
    solutionExplanation:
      "Each weighted term scales its component before summing to the overall course grade.",
  },
];
