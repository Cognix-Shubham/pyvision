import type { PracticeQuestion } from "@/lib/evaluator";

export const VARIABLES_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "variables-swap",
    title: "Swap Two Variables",
    topic: "Variables",
    difficulty: "Easy",
    shortDescription:
      "Swap the values of two variables and print the updated pair.",
    problemStatement:
      "You are given two inputs: `a` on the first line and `b` on the second line. Store them in variables, swap their values, and print the new `a` and `b` separated by a space on one line.",
    inputDescription:
      "Line 1: first value `a` (read with input()). Line 2: second value `b` (read with input()).",
    outputDescription: "One line with swapped values: `<new_a> <new_b>`.",
    constraints: [
      "Use input() without prompt text inside parentheses.",
      "Inputs can be any non-empty string or number.",
    ],
    starterCode: `a = input()
b = input()

# Swap a and b here

print(a, b)
`,
    testCases: [
      { id: "vs-1", input: "10\n20", expectedOutput: "20 10", isHidden: false, label: "Sample Test 1" },
      { id: "vs-2", input: "apple\nmango", expectedOutput: "mango apple", isHidden: false, label: "Sample Test 2" },
      { id: "vs-3", input: "5\n99", expectedOutput: "99 5", isHidden: true, label: "Hidden Test 3" },
      { id: "vs-4", input: "-3\n7", expectedOutput: "7 -3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If you write `a = b` directly, the original value of `a` will be lost!",
      "Save `a`'s original value inside a third temporary variable `temp` first.",
      "Write `temp = a`, then `a = b`, then `b = temp`.",
      "Step-by-step: 1) `a = input()`, 2) `b = input()`, 3) `temp = a`, 4) `a = b`, 5) `b = temp`, 6) `print(a, b)`.",
    ],
    solutionCode: `a = input()
b = input()

temp = a
a = b
b = temp

print(a, b)`,
    solutionExplanation:
      "We use a temporary variable `temp` to keep `a`'s old value safe before overwriting `a` with `b`, then move `temp` into `b`.",
  },
  {
    slug: "variables-profile-banner",
    title: "Store & Format User Tag",
    topic: "Variables",
    difficulty: "Easy",
    shortDescription:
      "Store name and city in variables and print a formatted line.",
    problemStatement:
      "Read a user's name and city on two separate lines, store them in variables, and print the exact format `Name: <name> | City: <city>`.",
    inputDescription: "Line 1: name (string). Line 2: city (string).",
    outputDescription: "Single line: `Name: <name> | City: <city>`",
    constraints: ["Use input() without prompt text."],
    starterCode: `name = input()
city = input()

# Print formatted line
`,
    testCases: [
      { id: "vpb-1", input: "Aarav\nPune", expectedOutput: "Name: Aarav | City: Pune", isHidden: false, label: "Sample Test 1" },
      { id: "vpb-2", input: "Riya\nJaipur", expectedOutput: "Name: Riya | City: Jaipur", isHidden: false, label: "Sample Test 2" },
      { id: "vpb-3", input: "Kabir\nDelhi", expectedOutput: "Name: Kabir | City: Delhi", isHidden: true, label: "Hidden Test 3" },
      { id: "vpb-4", input: "Meera\nKochi", expectedOutput: "Name: Meera | City: Kochi", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "You need two variables: `name` and `city`.",
      "An f-string makes it easy to keep exact spacing around `|`.",
      'Try `print(f"Name: {name} | City: {city}")`.',
      "1) `name = input()`, 2) `city = input()`, 3) `print(f\"Name: {name} | City: {city}\")`.",
    ],
    solutionCode: `name = input()
city = input()
print(f"Name: {name} | City: {city}")`,
    solutionExplanation:
      "We store both input strings in `name` and `city` and insert them into the formatted output using an f-string.",
  },
  {
    slug: "variables-score-tracker",
    title: "Reassigning Game Score",
    topic: "Variables",
    difficulty: "Easy",
    shortDescription:
      "Update a starting score by adding a bonus and subtracting a penalty.",
    problemStatement:
      "In a game, the player's starting `score` is given on the first line. The player earns a +50 bonus and then loses 20 as a penalty. Reassign the `score` variable and print the final score.",
    inputDescription: "An integer `score`.",
    outputDescription: "Final score (integer).",
    constraints: ["-1000 <= score <= 10000"],
    starterCode: `score = int(input())

# Add 50 and subtract 20

print(score)
`,
    testCases: [
      { id: "vst-1", input: "100", expectedOutput: "130", isHidden: false, label: "Sample Test 1" },
      { id: "vst-2", input: "0", expectedOutput: "30", isHidden: false, label: "Sample Test 2" },
      { id: "vst-3", input: "250", expectedOutput: "280", isHidden: true, label: "Hidden Test 3" },
      { id: "vst-4", input: "-10", expectedOutput: "20", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `score = score + ...` or `+=` to update `score`.",
      "First add 50, then subtract 20.",
      "Write `score = score + 50` and `score = score - 20`.",
      "1) `score = int(input())`, 2) `score += 50`, 3) `score -= 20`, 4) `print(score)`.",
    ],
    solutionCode: `score = int(input())
score = score + 50
score = score - 20
print(score)`,
    solutionExplanation:
      "Reassigning `score` with +50 and then -20 updates the same variable step by step to the final score.",
  },
  {
    slug: "variables-rectangle-area",
    title: "Rectangle Area Variable",
    topic: "Variables",
    difficulty: "Medium",
    shortDescription:
      "Calculate and print rectangle area from length and width variables.",
    problemStatement:
      "A rectangle's `length` and `width` (integers) are given on two lines. Create a variable `area`, store `length * width` inside it, and print `Area: <area>`.",
    inputDescription: "Line 1: integer length. Line 2: integer width.",
    outputDescription: "`Area: <area>`",
    constraints: ["1 <= length, width <= 10000"],
    starterCode: `length = int(input())
width = int(input())

# Compute area and print
`,
    testCases: [
      { id: "vra-1", input: "10\n5", expectedOutput: "Area: 50", isHidden: false, label: "Sample Test 1" },
      { id: "vra-2", input: "7\n3", expectedOutput: "Area: 21", isHidden: false, label: "Sample Test 2" },
      { id: "vra-3", input: "12\n12", expectedOutput: "Area: 144", isHidden: true, label: "Hidden Test 3" },
      { id: "vra-4", input: "1\n99", expectedOutput: "Area: 99", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Follow Input -> Process -> Output: read length and width, then multiply.",
      "Use the `*` operator for multiplication.",
      'Write `area = length * width` and `print("Area:", area)`.',
      "1) `length = int(input())`, 2) `width = int(input())`, 3) `area = length * width`, 4) `print(\"Area:\", area)`.",
    ],
    solutionCode: `length = int(input())
width = int(input())
area = length * width
print("Area:", area)`,
    solutionExplanation:
      "Convert both inputs to `int`, multiply them into `area`, and print the labeled output.",
  },
  {
    slug: "variables-triple-rotate",
    title: "Rotate Three Variables",
    topic: "Variables",
    difficulty: "Hard",
    shortDescription:
      "Rotate three variables a, b, c to the right (c->a, a->b, b->c).",
    problemStatement:
      "You are given three values `a`, `b`, `c` on three lines. Rotate them right so the new `a` gets old `c`, the new `b` gets old `a`, and the new `c` gets old `b`. Print all three separated by spaces on one line.",
    inputDescription: "3 lines: a, b, c.",
    outputDescription: "`<new_a> <new_b> <new_c>`",
    constraints: ["Values may be any non-empty strings or numbers."],
    starterCode: `a = input()
b = input()
c = input()

# Rotate right: new a = old c, new b = old a, new c = old b

print(a, b, c)
`,
    testCases: [
      { id: "vtr-1", input: "1\n2\n3", expectedOutput: "3 1 2", isHidden: false, label: "Sample Test 1" },
      { id: "vtr-2", input: "red\ngreen\nblue", expectedOutput: "blue red green", isHidden: false, label: "Sample Test 2" },
      { id: "vtr-3", input: "10\n20\n30", expectedOutput: "30 10 20", isHidden: true, label: "Hidden Test 3" },
      { id: "vtr-4", input: "x\ny\nz", expectedOutput: "z x y", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Save at least one value (`c`) in `temp` before overwriting anything.",
      "Assign in reverse order: first `c = b`, then `b = a`, then `a = temp`!",
      "Check: `temp = c`, `c = b`, `b = a`, `a = temp` — nothing gets lost!",
      "Step-by-step: `temp = c`, `c = b`, `b = a`, `a = temp`, then `print(a, b, c)`.",
    ],
    solutionCode: `a = input()
b = input()
c = input()

temp = c
c = b
b = a
a = temp

print(a, b, c)`,
    solutionExplanation:
      "Saving `c` in `temp` first lets us shift values backwards (`c = b`, `b = a`, `a = temp`) without losing any original value.",
  },
  {
    slug: "variables-salary-raise",
    title: "Ten Percent Salary Raise",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Reassign a salary variable after adding a 10% integer increment.",
    problemStatement:
      "Read an integer `salary` (multiple of 10). Calculate a 10% raise (`salary // 10`), reassign `salary = salary + raise_amt`, and print the updated `salary`.",
    inputDescription: "An integer `salary` divisible by 10.",
    outputDescription: "Updated integer `salary`.",
    constraints: ["100 <= salary <= 1000000", "salary % 10 == 0"],
    starterCode: `salary = int(input())

# Add 10% increment to salary and print
`,
    testCases: [
      { id: "v6-1", input: "5000", expectedOutput: "5500", isHidden: false, label: "Sample Test 1" },
      { id: "v6-2", input: "12000", expectedOutput: "13200", isHidden: false, label: "Sample Test 2" },
      { id: "v6-3", input: "800", expectedOutput: "880", isHidden: true, label: "Hidden Test 3" },
      { id: "v6-4", input: "45000", expectedOutput: "49500", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "10% of an integer multiple of 10 is `salary // 10`.",
      "Store `raise_amt = salary // 10`.",
      "Update `salary = salary + raise_amt` and print it.",
      "1) `raise_amt = salary // 10`, 2) `salary += raise_amt`, 3) `print(salary)`.",
    ],
    solutionCode: `salary = int(input())
raise_amt = salary // 10
salary = salary + raise_amt
print(salary)`,
    solutionExplanation:
      "Using floor division `// 10` keeps `salary` an exact integer after adding the 10% increment.",
  },
  {
    slug: "variables-wallet-balance",
    title: "Wallet Spend & Refund Tracker",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Update a wallet balance variable across a purchase and a cashback.",
    problemStatement:
      "Read starting `balance` (int, Line 1), `spent` (int, Line 2), and `cashback` (int, Line 3). Update `balance` by subtracting `spent` and then adding `cashback`. Print `Balance: <balance>`.",
    inputDescription: "3 lines: integers `balance`, `spent`, `cashback`.",
    outputDescription: "`Balance: <balance>`",
    constraints: ["0 <= balance, spent, cashback <= 100000"],
    starterCode: `balance = int(input())
spent = int(input())
cashback = int(input())

# Update balance and print Balance: <balance>
`,
    testCases: [
      { id: "v7-1", input: "500\n120\n30", expectedOutput: "Balance: 410", isHidden: false, label: "Sample Test 1" },
      { id: "v7-2", input: "1000\n1000\n50", expectedOutput: "Balance: 50", isHidden: false, label: "Sample Test 2" },
      { id: "v7-3", input: "250\n100\n0", expectedOutput: "Balance: 150", isHidden: true, label: "Hidden Test 3" },
      { id: "v7-4", input: "0\n40\n100", expectedOutput: "Balance: 60", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Subtract `spent` from `balance` first.",
      "Then add `cashback` to `balance`.",
      'Print `f"Balance: {balance}"`.',
      '1) `balance -= spent`, 2) `balance += cashback`, 3) `print(f"Balance: {balance}")`.',
    ],
    solutionCode: `balance = int(input())
spent = int(input())
cashback = int(input())
balance = balance - spent
balance = balance + cashback
print(f"Balance: {balance}")`,
    solutionExplanation:
      "Each transaction reassigns `balance` in order, just like updating a real account ledger.",
  },
  {
    slug: "variables-temp-delta",
    title: "Temperature Change Variable",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Compute the signed temperature change between morning and afternoon.",
    problemStatement:
      "Read `morning` temperature (int, Line 1) and `afternoon` temperature (int, Line 2). Store `change = afternoon - morning` and print `Change: <change>`.",
    inputDescription: "Line 1: int `morning`. Line 2: int `afternoon`.",
    outputDescription: "`Change: <change>`",
    constraints: ["-50 <= morning, afternoon <= 60"],
    starterCode: `morning = int(input())
afternoon = int(input())

# Compute change and print Change: <change>
`,
    testCases: [
      { id: "v8-1", input: "18\n27", expectedOutput: "Change: 9", isHidden: false, label: "Sample Test 1" },
      { id: "v8-2", input: "30\n22", expectedOutput: "Change: -8", isHidden: false, label: "Sample Test 2" },
      { id: "v8-3", input: "-5\n3", expectedOutput: "Change: 8", isHidden: true, label: "Hidden Test 3" },
      { id: "v8-4", input: "25\n25", expectedOutput: "Change: 0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Change is `afternoon - morning`, not `morning - afternoon`.",
      "Negative numbers mean the temperature dropped.",
      'Print `f"Change: {change}"`.',
      '1) `change = afternoon - morning`, 2) `print(f"Change: {change}")`.',
    ],
    solutionCode: `morning = int(input())
afternoon = int(input())
change = afternoon - morning
print(f"Change: {change}")`,
    solutionExplanation:
      "Subtracting the initial reading from the final reading captures both positive rises and negative drops.",
  },
  {
    slug: "variables-chained-discount-shipping",
    title: "Chained Price Reassignment",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription: "Apply a 20% discount to `price` and then add Rs 50 shipping.",
    problemStatement:
      "Read an item's `price` (`float`). Reassign `price` after applying a 20% discount (`price = price * 0.8`), then reassign `price` by adding a flat `50` shipping fee. Print the final `price` formatted to 2 decimal places.",
    inputDescription: "A positive float `price`.",
    outputDescription: "Final price formatted with `:.2f`.",
    constraints: ["1 <= price <= 50000"],
    starterCode: `price = float(input())

# Apply 20% discount, then add 50 shipping, then print :.2f
`,
    testCases: [
      { id: "v9-1", input: "500", expectedOutput: "450.00", isHidden: false, label: "Sample Test 1" },
      { id: "v9-2", input: "120", expectedOutput: "146.00", isHidden: false, label: "Sample Test 2" },
      { id: "v9-3", input: "249.5", expectedOutput: "249.60", isHidden: true, label: "Hidden Test 3" },
      { id: "v9-4", input: "1000", expectedOutput: "850.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "After a 20% discount, 80% of the price remains (`price * 0.8`).",
      "Add 50 AFTER discounting, not before.",
      'Print with `print(f"{price:.2f}")`.',
      '1) `price = price * 0.8`, 2) `price = price + 50`, 3) `print(f"{price:.2f}")`.',
    ],
    solutionCode: `price = float(input())
price = price * 0.8
price = price + 50
print(f"{price:.2f}")`,
    solutionExplanation:
      "Reassigning `price` step-by-step ensures the 20% discount applies only to the item price before adding shipping.",
  },
  {
    slug: "variables-step-transform",
    title: "Step-by-Step Number Transform",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Transform variable `x` through double, add 6, and halve steps.",
    problemStatement:
      "Read integer `x`. Update `x` in three steps:\n1. Double `x`\n2. Add `6` to `x`\n3. Floor-divide `x` by `2`\nPrint the final value of `x`.",
    inputDescription: "An integer `x`.",
    outputDescription: "Final integer `x`.",
    constraints: ["-10000 <= x <= 10000"],
    starterCode: `x = int(input())

# Double x, add 6, then floor-divide by 2
`,
    testCases: [
      { id: "v10-1", input: "4", expectedOutput: "7", isHidden: false, label: "Sample Test 1" },
      { id: "v10-2", input: "10", expectedOutput: "13", isHidden: false, label: "Sample Test 2" },
      { id: "v10-3", input: "0", expectedOutput: "3", isHidden: true, label: "Hidden Test 3" },
      { id: "v10-4", input: "-5", expectedOutput: "-2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Step 1: `x = x * 2`.",
      "Step 2: `x = x + 6`.",
      "Step 3: `x = x // 2`.",
      "1) `x *= 2`, 2) `x += 6`, 3) `x //= 2`, 4) `print(x)`.",
    ],
    solutionCode: `x = int(input())
x = x * 2
x = x + 6
x = x // 2
print(x)`,
    solutionExplanation:
      "Sequential reassignments trace how one variable changes value line by line (notice the answer is always `x + 3`).",
  },
  {
    slug: "variables-circle-metrics",
    title: "Circle Area & Circumference",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription: "Store pi = 3.14, area, and circumference in variables and print both.",
    problemStatement:
      "Read circle `radius` (`float`). Using `pi = 3.14`, compute `area = pi * radius * radius` and `circ = 2 * pi * radius`. Print `<area:.2f> <circ:.2f>`.",
    inputDescription: "A positive float `radius`.",
    outputDescription: "`<area:.2f> <circ:.2f>`",
    constraints: ["0 < radius <= 1000"],
    starterCode: `radius = float(input())
pi = 3.14

# Compute area and circ, then print both to 2 decimal places
`,
    testCases: [
      { id: "v11-1", input: "5", expectedOutput: "78.50 31.40", isHidden: false, label: "Sample Test 1" },
      { id: "v11-2", input: "1", expectedOutput: "3.14 6.28", isHidden: false, label: "Sample Test 2" },
      { id: "v11-3", input: "2.5", expectedOutput: "19.62 15.70", isHidden: true, label: "Hidden Test 3" },
      { id: "v11-4", input: "10", expectedOutput: "314.00 62.80", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Define `pi = 3.14` as instructed (do not use `math.pi`).",
      "`area = pi * radius * radius` and `circ = 2 * pi * radius`.",
      'Print `f"{area:.2f} {circ:.2f}"`.',
      '1) `area = pi * radius * radius`, 2) `circ = 2 * pi * radius`, 3) `print(f"{area:.2f} {circ:.2f}")`.',
    ],
    solutionCode: `radius = float(input())
pi = 3.14
area = pi * radius * radius
circ = 2 * pi * radius
print(f"{area:.2f} {circ:.2f}")`,
    solutionExplanation:
      "Storing `pi`, `area`, and `circ` in descriptive variables keeps multi-step formulas easy to read.",
  },
  {
    slug: "variables-left-rotate-four",
    title: "Left-Rotate Four Variables",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Hard",
    shortDescription: "Rotate four variables a, b, c, d one step left without losing values.",
    problemStatement:
      "Read four values `a`, `b`, `c`, `d` across 4 lines. Rotate them one step to the left (`new a = old b`, `new b = old c`, `new c = old d`, `new d = old a`) and print `a b c d` separated by single spaces.",
    inputDescription: "4 lines: `a`, `b`, `c`, `d`.",
    outputDescription: "`<new_a> <new_b> <new_c> <new_d>`",
    constraints: ["Inputs are non-empty strings."],
    starterCode: `a = input()
b = input()
c = input()
d = input()

# Rotate left: a<-b, b<-c, c<-d, d<-old a

print(a, b, c, d)
`,
    testCases: [
      { id: "v12-1", input: "1\n2\n3\n4", expectedOutput: "2 3 4 1", isHidden: false, label: "Sample Test 1" },
      { id: "v12-2", input: "N\nE\nS\nW", expectedOutput: "E S W N", isHidden: false, label: "Sample Test 2" },
      { id: "v12-3", input: "ant\nbat\ncat\ndog", expectedOutput: "bat cat dog ant", isHidden: true, label: "Hidden Test 3" },
      { id: "v12-4", input: "10\n20\n30\n40", expectedOutput: "20 30 40 10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Save `a` in `temp` before overwriting `a`!",
      "Then copy leftwards in order: `a = b`, `b = c`, `c = d`, `d = temp`.",
      "Or use tuple unpacking: `a, b, c, d = b, c, d, a`.",
      "1) `temp = a`, 2) `a = b`, `b = c`, `c = d`, `d = temp`, 3) `print(a, b, c, d)`.",
    ],
    solutionCode: `a = input()
b = input()
c = input()
d = input()
temp = a
a = b
b = c
c = d
d = temp
print(a, b, c, d)`,
    solutionExplanation:
      "Saving `a` first in `temp` allows shifting `b -> a`, `c -> b`, `d -> c`, and `temp -> d` cleanly.",
  },
  {
    slug: "variables-compound-savings",
    title: "Two-Year Compound Savings",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription: "Update a savings variable with 10% annual growth for two years.",
    problemStatement:
      "Read initial `savings` (`float`). Multiply `savings` by `1.1` for Year 1, then multiply the updated `savings` by `1.1` again for Year 2. Print the final balance to 2 decimal places.",
    inputDescription: "A non-negative float `savings`.",
    outputDescription: "Balance after 2 years (`:.2f`).",
    constraints: ["0 <= savings <= 1000000"],
    starterCode: `savings = float(input())

# Apply 10% growth twice to savings
`,
    testCases: [
      { id: "v13-1", input: "1000", expectedOutput: "1210.00", isHidden: false, label: "Sample Test 1" },
      { id: "v13-2", input: "500", expectedOutput: "605.00", isHidden: false, label: "Sample Test 2" },
      { id: "v13-3", input: "250.5", expectedOutput: "303.11", isHidden: true, label: "Hidden Test 3" },
      { id: "v13-4", input: "0", expectedOutput: "0.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Year 1: `savings = savings * 1.1`.",
      "Year 2: `savings = savings * 1.1` again on the new balance.",
      'Print with `print(f"{savings:.2f}")`.',
      '1) `savings *= 1.1` twice, 2) `print(f"{savings:.2f}")`.',
    ],
    solutionCode: `savings = float(input())
savings = savings * 1.1
savings = savings * 1.1
print(f"{savings:.2f}")`,
    solutionExplanation:
      "Compounding updates the same `savings` variable so Year 2's 10% applies to Year 1's new total.",
  },
  {
    slug: "variables-sum-diff-update",
    title: "Simultaneous Sum & Difference Update",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Hard",
    shortDescription: "Update x to x + y and y to original x - y cleanly.",
    problemStatement:
      "Read two integers `x` and `y` on separate lines. Update `x` to hold `old_x + old_y` and `y` to hold `old_x - old_y`. Print `<new_x> <new_y>`.",
    inputDescription: "Line 1: int `x`. Line 2: int `y`.",
    outputDescription: "`<new_x> <new_y>`",
    constraints: ["-10000 <= x, y <= 10000"],
    starterCode: `x = int(input())
y = int(input())

# Update x to old_x + old_y and y to old_x - old_y

print(x, y)
`,
    testCases: [
      { id: "v14-1", input: "10\n4", expectedOutput: "14 6", isHidden: false, label: "Sample Test 1" },
      { id: "v14-2", input: "5\n9", expectedOutput: "14 -4", isHidden: false, label: "Sample Test 2" },
      { id: "v14-3", input: "-3\n-7", expectedOutput: "-10 4", isHidden: true, label: "Hidden Test 3" },
      { id: "v14-4", input: "0\n8", expectedOutput: "8 -8", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If you update `x = x + y` first, `x` no longer holds `old_x` when computing `y`!",
      "Save `old_x = x` in a helper variable, or write `x, y = x + y, x - y`.",
      "Both approaches preserve `old_x` before overwriting.",
      "1) `x, y = x + y, x - y`, 2) `print(x, y)`.",
    ],
    solutionCode: `x = int(input())
y = int(input())
x, y = x + y, x - y
print(x, y)`,
    solutionExplanation:
      "Python evaluates the entire right-hand side `(x + y, x - y)` before assigning to `x` and `y`, avoiding stale overwrites.",
  },
  {
    slug: "variables-square-stats",
    title: "Square Perimeter & Area Tag",
    topic: "Variables",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Store perimeter and area in variables and print `P=<peri>, A=<area>`.",
    problemStatement:
      "Read an integer `side` of a square. Store `peri = 4 * side` and `area = side * side`, then print `P=<peri>, A=<area>`.",
    inputDescription: "A positive integer `side`.",
    outputDescription: "`P=<peri>, A=<area>`",
    constraints: ["1 <= side <= 1000"],
    starterCode: `side = int(input())

# Store peri and area, then print P=<peri>, A=<area>
`,
    testCases: [
      { id: "v15-1", input: "5", expectedOutput: "P=20, A=25", isHidden: false, label: "Sample Test 1" },
      { id: "v15-2", input: "10", expectedOutput: "P=40, A=100", isHidden: false, label: "Sample Test 2" },
      { id: "v15-3", input: "1", expectedOutput: "P=4, A=1", isHidden: true, label: "Hidden Test 3" },
      { id: "v15-4", input: "12", expectedOutput: "P=48, A=144", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compute `peri = 4 * side` and `area = side * side`.",
      'Check exact spacing: no spaces around `=`, one space after `,`.',
      'Print `f"P={peri}, A={area}"`.',
      '1) `peri = 4 * side`, `area = side * side`, 2) `print(f"P={peri}, A={area}")`.',
    ],
    solutionCode: `side = int(input())
peri = 4 * side
area = side * side
print(f"P={peri}, A={area}")`,
    solutionExplanation:
      "Storing intermediate formulas in named variables makes formatted output straightforward.",
  },
];
