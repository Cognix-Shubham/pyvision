import type { PracticeQuestion } from "@/lib/evaluator";

export const INPUT_OUTPUT_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "io-profile-summary-line",
    title: "Formatted Profile Bar",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Read name, age, and city and print a pipe-separated summary.",
    problemStatement:
      "Read `name` (Line 1), `age` (Line 2, integer), and `city` (Line 3) and print `Name: <name> | Age: <age> | City: <city>`.",
    inputDescription: "Line 1: `name`. Line 2: integer `age`. Line 3: `city`.",
    outputDescription: "`Name: <name> | Age: <age> | City: <city>`",
    constraints: ["1 <= age <= 120"],
    starterCode: `name = input()
age = int(input())
city = input()

# Print formatted profile bar using an f-string
`,
    testCases: [
      { id: "io1-1", input: "Aarav\n19\nPune", expectedOutput: "Name: Aarav | Age: 19 | City: Pune", isHidden: false, label: "Sample Test 1" },
      { id: "io1-2", input: "Riya\n22\nJaipur", expectedOutput: "Name: Riya | Age: 22 | City: Jaipur", isHidden: false, label: "Sample Test 2" },
      { id: "io1-3", input: "Kabir\n16\nDelhi", expectedOutput: "Name: Kabir | Age: 16 | City: Delhi", isHidden: true, label: "Hidden Test 3" },
      { id: "io1-4", input: "Meera\n25\nKochi", expectedOutput: "Name: Meera | Age: 25 | City: Kochi", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read all three inputs in the exact order they arrive.",
      "Use an f-string so `|` spacing stays exact.",
      'Write `print(f"Name: {name} | Age: {age} | City: {city}")`.',
      '1) Read inputs, 2) `print(f"Name: {name} | Age: {age} | City: {city}")`.',
    ],
    solutionCode: `name = input()
age = int(input())
city = input()
print(f"Name: {name} | Age: {age} | City: {city}")`,
    solutionExplanation:
      "An f-string lets you combine strings and numbers cleanly with exact separators.",
  },
  {
    slug: "io-slash-date-sep",
    title: "Slash Date Using sep",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Print day, month, and year separated by `/` using `sep`.",
    problemStatement:
      "Read `day`, `month`, and `year` on three lines and print `<day>/<month>/<year>` using `print(..., sep=\"/\")`.",
    inputDescription: "3 lines: `day`, `month`, `year`.",
    outputDescription: "`<day>/<month>/<year>`",
    constraints: ["Inputs are strings."],
    starterCode: `day = input()
month = input()
year = input()

# Use print() with sep="/"
`,
    testCases: [
      { id: "io2-1", input: "15\n08\n2026", expectedOutput: "15/08/2026", isHidden: false, label: "Sample Test 1" },
      { id: "io2-2", input: "01\n01\n2025", expectedOutput: "01/01/2025", isHidden: false, label: "Sample Test 2" },
      { id: "io2-3", input: "26\n01\n1950", expectedOutput: "26/01/1950", isHidden: true, label: "Hidden Test 3" },
      { id: "io2-4", input: "31\n12\n2030", expectedOutput: "31/12/2030", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "By default `print(a, b, c)` uses `sep=\" \"`.",
      "Pass `sep=\"/\"` as a keyword argument to `print(...)`.",
      'Write `print(day, month, year, sep="/")`.',
      '1) Read `day, month, year`, 2) `print(day, month, year, sep="/")`.',
    ],
    solutionCode: `day = input()
month = input()
year = input()
print(day, month, year, sep="/")`,
    solutionExplanation:
      "`sep=\"/\"` tells `print()` to place `/` instead of spaces between its arguments.",
  },
  {
    slug: "io-csv-record-sep",
    title: "CSV Row Builder",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Format four inputs into a single comma-separated CSV line.",
    problemStatement:
      "Read four fields (`id_code`, `name`, `dept`, `grade`) on four separate lines and print them as one CSV row `<id_code>,<name>,<dept>,<grade>` (no spaces around commas).",
    inputDescription: "4 lines: `id_code`, `name`, `dept`, `grade`.",
    outputDescription: "Comma-separated line.",
    constraints: ["None of the fields contain commas."],
    starterCode: `id_code = input()
name = input()
dept = input()
grade = input()

# Print comma-separated row
`,
    testCases: [
      { id: "io3-1", input: "101\nAsha\nCS\nA", expectedOutput: "101,Asha,CS,A", isHidden: false, label: "Sample Test 1" },
      { id: "io3-2", input: "204\nVikram\nECE\nB", expectedOutput: "204,Vikram,ECE,B", isHidden: false, label: "Sample Test 2" },
      { id: "io3-3", input: "309\nNisha\nIT\nA+", expectedOutput: "309,Nisha,IT,A+", isHidden: true, label: "Hidden Test 3" },
      { id: "io3-4", input: "412\nKaran\nME\nB+", expectedOutput: "412,Karan,ME,B+", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Pass all four variables to `print(...)` and set `sep=\",\"`.",
      "Do not add extra spaces after the comma.",
      'Write `print(id_code, name, dept, grade, sep=",")`.',
      '1) Read 4 inputs, 2) `print(id_code, name, dept, grade, sep=",")`.',
    ],
    solutionCode: `id_code = input()
name = input()
dept = input()
grade = input()
print(id_code, name, dept, grade, sep=",")`,
    solutionExplanation:
      "`sep=\",\"` joins multiple values with commas directly inside `print()`.",
  },
  {
    slug: "io-arrow-chain-end",
    title: "Pipeline Chain With end",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Join three stages on one line using `print(..., end=\" -> \")`.",
    problemStatement:
      "Read three stage names `s1`, `s2`, `s3` on separate lines. Print them on ONE line connected by arrows: `<s1> -> <s2> -> <s3>`.",
    inputDescription: "3 lines: `s1`, `s2`, `s3`.",
    outputDescription: "`<s1> -> <s2> -> <s3>`",
    constraints: ["Stage names are non-empty."],
    starterCode: `s1 = input()
s2 = input()
s3 = input()

# Print on one line connected with " -> "
`,
    testCases: [
      { id: "io4-1", input: "Input\nProcess\nOutput", expectedOutput: "Input -> Process -> Output", isHidden: false, label: "Sample Test 1" },
      { id: "io4-2", input: "Edit\nRun\nVerify", expectedOutput: "Edit -> Run -> Verify", isHidden: false, label: "Sample Test 2" },
      { id: "io4-3", input: "Read\nParse\nSave", expectedOutput: "Read -> Parse -> Save", isHidden: true, label: "Hidden Test 3" },
      { id: "io4-4", input: "Start\nMid\nEnd", expectedOutput: "Start -> Mid -> End", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `end=\" -> \"` on the first two `print()` calls so they stay on the same line.",
      "Keep the default newline on the third `print(s3)`.",
      'Alternatively, `print(s1, s2, s3, sep=" -> ")` works in one call!',
      '1) `print(s1, end=" -> ")`, `print(s2, end=" -> ")`, `print(s3)`.',
    ],
    solutionCode: `s1 = input()
s2 = input()
s3 = input()
print(s1, end=" -> ")
print(s2, end=" -> ")
print(s3)`,
    solutionExplanation:
      "`end=\" -> \"` overrides the default newline at the end of `print()`, chaining calls onto one line.",
  },
  {
    slug: "io-two-decimal-currency",
    title: "Two-Decimal Price Tag",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Format a floating-point price to exactly 2 decimal places.",
    problemStatement:
      "Read a decimal `price` (`float`) and print `Total: Rs. <price>` formatted to exactly 2 decimal places (e.g. `49.5` -> `Total: Rs. 49.50`).",
    inputDescription: "A non-negative float `price`.",
    outputDescription: "`Total: Rs. <price with 2 decimals>`",
    constraints: ["0 <= price <= 100000"],
    starterCode: `price = float(input())

# Format price to 2 decimal places using :.2f
`,
    testCases: [
      { id: "io5-1", input: "49.5", expectedOutput: "Total: Rs. 49.50", isHidden: false, label: "Sample Test 1" },
      { id: "io5-2", input: "120", expectedOutput: "Total: Rs. 120.00", isHidden: false, label: "Sample Test 2" },
      { id: "io5-3", input: "9.999", expectedOutput: "Total: Rs. 10.00", isHidden: true, label: "Hidden Test 3" },
      { id: "io5-4", input: "245.125", expectedOutput: "Total: Rs. 245.12", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Convert input with `float(input())`.",
      "Inside an f-string, `{price:.2f}` forces 2 digits after the decimal point.",
      'Write `print(f"Total: Rs. {price:.2f}")`.',
      '1) `price = float(input())`, 2) `print(f"Total: Rs. {price:.2f}")`.',
    ],
    solutionCode: `price = float(input())
print(f"Total: Rs. {price:.2f}")`,
    solutionExplanation:
      "The `:.2f` format specifier rounds and pads floats to two decimal digits.",
  },
  {
    slug: "io-exam-percentage",
    title: "Score Percentage Formatter",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Calculate score percentage and format it to 1 decimal place.",
    problemStatement:
      "Read `scored` (integer, Line 1) and `maximum` (integer, Line 2). Compute `(scored / maximum) * 100` and print `<percent>%` rounded to 1 decimal place.",
    inputDescription: "Line 1: `scored`. Line 2: `maximum`.",
    outputDescription: "`<percent:.1f>%`",
    constraints: ["0 <= scored <= maximum", "maximum > 0"],
    starterCode: `scored = int(input())
maximum = int(input())

# Compute percentage and print with 1 decimal + %
`,
    testCases: [
      { id: "io6-1", input: "45\n50", expectedOutput: "90.0%", isHidden: false, label: "Sample Test 1" },
      { id: "io6-2", input: "19\n25", expectedOutput: "76.0%", isHidden: false, label: "Sample Test 2" },
      { id: "io6-3", input: "2\n3", expectedOutput: "66.7%", isHidden: true, label: "Hidden Test 3" },
      { id: "io6-4", input: "0\n40", expectedOutput: "0.0%", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Percentage formula is `(scored / maximum) * 100`.",
      "Use `{pct:.1f}%` in an f-string (no space before `%`).",
      "Convert both inputs using `int(input())`.",
      '1) `pct = (scored / maximum) * 100`, 2) `print(f"{pct:.1f}%")`.',
    ],
    solutionCode: `scored = int(input())
maximum = int(input())
pct = (scored / maximum) * 100
print(f"{pct:.1f}%")`,
    solutionExplanation:
      "`{pct:.1f}%` formats the computed ratio to one decimal place right next to `%`.",
  },
  {
    slug: "io-decimal-input-sum",
    title: "Add Two Converted Floats",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Convert two string inputs to float, add them, and print 2 decimals.",
    problemStatement:
      "Read two numbers as input on separate lines (they may contain decimals), convert both using `float()`, and print their sum formatted to 2 decimal places.",
    inputDescription: "Line 1: float `a`. Line 2: float `b`.",
    outputDescription: "Sum formatted with `:.2f`.",
    constraints: ["-10000 <= a, b <= 10000"],
    starterCode: `a = float(input())
b = float(input())

# Print sum formatted to 2 decimal places
`,
    testCases: [
      { id: "io7-1", input: "12.34\n5.66", expectedOutput: "18.00", isHidden: false, label: "Sample Test 1" },
      { id: "io7-2", input: "0.1\n0.2", expectedOutput: "0.30", isHidden: false, label: "Sample Test 2" },
      { id: "io7-3", input: "100\n2.5", expectedOutput: "102.50", isHidden: true, label: "Hidden Test 3" },
      { id: "io7-4", input: "-4.5\n1.25", expectedOutput: "-3.25", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember: `0.1 + 0.2` in raw float prints `0.30000000000000004` without formatting!",
      "Using `:.2f` avoids ugly floating-point display artifacts.",
      'Write `print(f"{a + b:.2f}")`.',
      '1) Read floats `a`, `b`, 2) `print(f"{a + b:.2f}")`.',
    ],
    solutionCode: `a = float(input())
b = float(input())
print(f"{a + b:.2f}")`,
    solutionExplanation:
      "Formatting with `:.2f` converts binary float sums like `0.1 + 0.2` into clean `0.30` output.",
  },
  {
    slug: "io-item-receipt-line",
    title: "Store Receipt Line",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Read item name, quantity, and price and print a receipt line.",
    problemStatement:
      "Read `item` (string, Line 1), `qty` (int, Line 2), and `price` (float, Line 3). Print `<qty> x <item> = <total:.2f>`.",
    inputDescription: "Line 1: `item`. Line 2: int `qty`. Line 3: float `price`.",
    outputDescription: "`<qty> x <item> = <total:.2f>`",
    constraints: ["1 <= qty <= 100", "0 < price <= 10000"],
    starterCode: `item = input()
qty = int(input())
price = float(input())

# Print <qty> x <item> = <total:.2f>
`,
    testCases: [
      { id: "io8-1", input: "Notebook\n3\n45.5", expectedOutput: "3 x Notebook = 136.50", isHidden: false, label: "Sample Test 1" },
      { id: "io8-2", input: "Pen\n5\n10", expectedOutput: "5 x Pen = 50.00", isHidden: false, label: "Sample Test 2" },
      { id: "io8-3", input: "Marker\n2\n19.75", expectedOutput: "2 x Marker = 39.50", isHidden: true, label: "Hidden Test 3" },
      { id: "io8-4", input: "Folder\n4\n12.25", expectedOutput: "4 x Folder = 49.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compute `total = qty * price`.",
      "Notice `x` is the lowercase letter `x` with spaces around it.",
      'Use `print(f"{qty} x {item} = {total:.2f}")`.',
      '1) Read `item, qty, price`, 2) `total = qty * price`, 3) `print(f"{qty} x {item} = {total:.2f}")`.',
    ],
    solutionCode: `item = input()
qty = int(input())
price = float(input())
total = qty * price
print(f"{qty} x {item} = {total:.2f}")`,
    solutionExplanation:
      "Combining string, `int`, and `float` inputs lets you format complete billing lines.",
  },
  {
    slug: "io-aligned-price-menu",
    title: "Aligned Two-Row Menu",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Left-align item names (width 10) and right-align prices (width 5).",
    problemStatement:
      "Read two pairs of (`item`, integer `price`) across 4 lines (`item1`, `price1`, `item2`, `price2`). Print 2 lines where each `item` is left-aligned in 10 characters and `price` is right-aligned in 5 characters (`f\"{item:<10}{price:>5}\"`).",
    inputDescription: "4 lines: `item1`, `price1`, `item2`, `price2`.",
    outputDescription: "Two aligned menu lines.",
    constraints: ["1 <= len(item) <= 9", "0 <= price <= 9999"],
    starterCode: `item1 = input()
price1 = int(input())
item2 = input()
price2 = int(input())

# Print two aligned rows using :<10 and :>5
`,
    testCases: [
      { id: "io9-1", input: "Coffee\n80\nTea\n30", expectedOutput: "Coffee       80\nTea          30", isHidden: false, label: "Sample Test 1" },
      { id: "io9-2", input: "Burger\n150\nFries\n75", expectedOutput: "Burger      150\nFries        75", isHidden: false, label: "Sample Test 2" },
      { id: "io9-3", input: "Juice\n60\nCake\n120", expectedOutput: "Juice        60\nCake        120", isHidden: true, label: "Hidden Test 3" },
      { id: "io9-4", input: "Idli\n40\nDosa\n90", expectedOutput: "Idli         40\nDosa         90", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`{item:<10}` pads spaces on the right so the column is 10 characters wide.",
      "`{price:>5}` pads spaces on the left so the number aligns on the right.",
      "Do NOT put an extra space between `{item:<10}` and `{price:>5}`.",
      '1) `print(f"{item1:<10}{price1:>5}")`, 2) `print(f"{item2:<10}{price2:>5}")`.',
    ],
    solutionCode: `item1 = input()
price1 = int(input())
item2 = input()
price2 = int(input())
print(f"{item1:<10}{price1:>5}")
print(f"{item2:<10}{price2:>5}")`,
    solutionExplanation:
      "f-string alignment specifiers (`<` and `>`) pad strings and numbers into neat fixed-width columns.",
  },
  {
    slug: "io-zero-padded-time",
    title: "Digital Clock Formatter",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Format hours and minutes with leading zeros as `HH:MM`.",
    problemStatement:
      "Read integer `hours` (0–23) on Line 1 and integer `minutes` (0–59) on Line 2. Print them in 2-digit zero-padded 24-hour clock format `HH:MM`.",
    inputDescription: "Line 1: `hours`. Line 2: `minutes`.",
    outputDescription: "`HH:MM`",
    constraints: ["0 <= hours <= 23", "0 <= minutes <= 59"],
    starterCode: `hours = int(input())
minutes = int(input())

# Print zero-padded HH:MM
`,
    testCases: [
      { id: "io10-1", input: "9\n5", expectedOutput: "09:05", isHidden: false, label: "Sample Test 1" },
      { id: "io10-2", input: "14\n30", expectedOutput: "14:30", isHidden: false, label: "Sample Test 2" },
      { id: "io10-3", input: "0\n0", expectedOutput: "00:00", isHidden: true, label: "Hidden Test 3" },
      { id: "io10-4", input: "23\n9", expectedOutput: "23:09", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `:02d` in an f-string to pad integers to width 2 with leading zeros.",
      "For example, `9` becomes `09`, while `14` stays `14`.",
      'Write `print(f"{hours:02d}:{minutes:02d}")`.',
      '1) Read `hours`, `minutes`, 2) `print(f"{hours:02d}:{minutes:02d}")`.',
    ],
    solutionCode: `hours = int(input())
minutes = int(input())
print(f"{hours:02d}:{minutes:02d}")`,
    solutionExplanation:
      "`02d` formats integers with a minimum width of 2 using `0` as the fill character.",
  },
  {
    slug: "io-comma-thousands",
    title: "Readable Population Number",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Format a large integer with comma thousands separators.",
    problemStatement:
      "Read a large integer `n` and print `Users: <n>` with comma thousands separators (for example, `1250000` -> `Users: 1,250,000`).",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "`Users: <comma-formatted n>`",
    constraints: ["0 <= n <= 1000000000"],
    starterCode: `n = int(input())

# Format n with commas using :,
`,
    testCases: [
      { id: "io11-1", input: "1250000", expectedOutput: "Users: 1,250,000", isHidden: false, label: "Sample Test 1" },
      { id: "io11-2", input: "9500", expectedOutput: "Users: 9,500", isHidden: false, label: "Sample Test 2" },
      { id: "io11-3", input: "750", expectedOutput: "Users: 750", isHidden: true, label: "Hidden Test 3" },
      { id: "io11-4", input: "100000000", expectedOutput: "Users: 100,000,000", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Python's f-string format supports `:,` for grouping thousands.",
      "Make sure `n` is converted with `int(input())` before formatting.",
      'Write `print(f"Users: {n:,}")`.',
      '1) `n = int(input())`, 2) `print(f"Users: {n:,}")`.',
    ],
    solutionCode: `n = int(input())
print(f"Users: {n:,}")`,
    solutionExplanation:
      "`{n:,}` automatically inserts standard thousands commas into integer output.",
  },
  {
    slug: "io-centered-title-padding",
    title: "Centered Banner Text",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Center a word inside a given width padded with `-` characters.",
    problemStatement:
      "Read a `title` (string, Line 1) and an integer `width` (Line 2). Print `title` centered within `width` characters using `-` as the fill character (for example, `Python` with width `12` -> `---Python---`).",
    inputDescription: "Line 1: `title`. Line 2: integer `width`.",
    outputDescription: "Centered string padded with `-`.",
    constraints: ["len(title) <= width <= 50"],
    starterCode: `title = input()
width = int(input())

# Center title in width using '-' fill
`,
    testCases: [
      { id: "io12-1", input: "Python\n12", expectedOutput: "---Python---", isHidden: false, label: "Sample Test 1" },
      { id: "io12-2", input: "Hi\n6", expectedOutput: "--Hi--", isHidden: false, label: "Sample Test 2" },
      { id: "io12-3", input: "Quiz\n9", expectedOutput: "---Quiz--", isHidden: true, label: "Hidden Test 3" },
      { id: "io12-4", input: "End\n7", expectedOutput: "--End--", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "f-strings allow dynamic width inside `{value:fill^width}`.",
      "Or use `title.center(width, \"-\")`!",
      'Both `f"{title:-^{width}}"` and `title.center(width, "-")` match Python\'s exact centering rule.',
      '1) Read `title` and `width`, 2) `print(title.center(width, "-"))`.',
    ],
    solutionCode: `title = input()
width = int(input())
print(title.center(width, "-"))`,
    solutionExplanation:
      "`str.center(width, \"-\")` (or `f\"{title:-^{width}}\"`) centers text inside any dynamic width.",
  },
  {
    slug: "io-inline-name-age",
    title: "Single-Line Space-Separated Input",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Read space-separated `name` and `age` from one line.",
    problemStatement:
      "Read one line containing `<name> <age>` separated by a space. Print `<name> is <age> years old.`.",
    inputDescription: "One line: `<name> <age>`.",
    outputDescription: "`<name> is <age> years old.`",
    constraints: ["`name` has no spaces; `age` is an integer."],
    starterCode: `name, age = input().split()

# Print <name> is <age> years old.
`,
    testCases: [
      { id: "io13-1", input: "Aman 20", expectedOutput: "Aman is 20 years old.", isHidden: false, label: "Sample Test 1" },
      { id: "io13-2", input: "Tara 17", expectedOutput: "Tara is 17 years old.", isHidden: false, label: "Sample Test 2" },
      { id: "io13-3", input: "Zoya 24", expectedOutput: "Zoya is 24 years old.", isHidden: true, label: "Hidden Test 3" },
      { id: "io13-4", input: "Neel 14", expectedOutput: "Neel is 14 years old.", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`input().split()` splits one line at whitespace into a list of tokens.",
      "Unpacking `name, age = input().split()` stores each token in its own variable.",
      'Write `print(f"{name} is {age} years old.")`.',
      '1) `name, age = input().split()`, 2) `print(f"{name} is {age} years old.")`.',
    ],
    solutionCode: `name, age = input().split()
print(f"{name} is {age} years old.")`,
    solutionExplanation:
      "`input().split()` unpacks space-separated values provided on a single input line.",
  },
  {
    slug: "io-three-inline-ints-sum",
    title: "Sum Three Space-Separated Numbers",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Easy",
    shortDescription: "Read three integers on a single line and print their sum.",
    problemStatement:
      "Read three space-separated integers `a b c` from a single line and print `Sum: <a + b + c>`.",
    inputDescription: "One line with three space-separated integers.",
    outputDescription: "`Sum: <total>`",
    constraints: ["-10000 <= a, b, c <= 10000"],
    starterCode: `a, b, c = map(int, input().split())

# Print Sum: <a + b + c>
`,
    testCases: [
      { id: "io14-1", input: "10 20 30", expectedOutput: "Sum: 60", isHidden: false, label: "Sample Test 1" },
      { id: "io14-2", input: "-5 12 3", expectedOutput: "Sum: 10", isHidden: false, label: "Sample Test 2" },
      { id: "io14-3", input: "0 0 0", expectedOutput: "Sum: 0", isHidden: true, label: "Hidden Test 3" },
      { id: "io14-4", input: "100 200 300", expectedOutput: "Sum: 600", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`map(int, input().split())` converts all split tokens into integers.",
      "Add `a + b + c` after converting.",
      'Print `f"Sum: {a + b + c}"`.',
      '1) `a, b, c = map(int, input().split())`, 2) `print(f"Sum: {a + b + c}")`.',
    ],
    solutionCode: `a, b, c = map(int, input().split())
print(f"Sum: {a + b + c}")`,
    solutionExplanation:
      "`map(int, input().split())` converts multiple space-separated integers on one line cleanly.",
  },
  {
    slug: "io-celsius-fahrenheit-display",
    title: "Temperature Conversion Output",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Read Celsius temperature and print Celsius = Fahrenheit with 1 decimal.",
    problemStatement:
      "Read a float temperature `c` in Celsius. Convert it to Fahrenheit using `f = (c * 9 / 5) + 32` and print `<c:.1f> C = <f:.1f> F`.",
    inputDescription: "A float `c`.",
    outputDescription: "`<c:.1f> C = <f:.1f> F`",
    constraints: ["-100 <= c <= 200"],
    starterCode: `c = float(input())

# Convert to Fahrenheit and print <c:.1f> C = <f:.1f> F
`,
    testCases: [
      { id: "io15-1", input: "0", expectedOutput: "0.0 C = 32.0 F", isHidden: false, label: "Sample Test 1" },
      { id: "io15-2", input: "100", expectedOutput: "100.0 C = 212.0 F", isHidden: false, label: "Sample Test 2" },
      { id: "io15-3", input: "37", expectedOutput: "37.0 C = 98.6 F", isHidden: true, label: "Hidden Test 3" },
      { id: "io15-4", input: "-40", expectedOutput: "-40.0 C = -40.0 F", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read `c = float(input())`.",
      "Compute `f = (c * 9 / 5) + 32`.",
      'Print `f"{c:.1f} C = {f:.1f} F"`.',
      '1) `c = float(input())`, 2) `f = (c * 9 / 5) + 32`, 3) `print(f"{c:.1f} C = {f:.1f} F")`.',
    ],
    solutionCode: `c = float(input())
f = (c * 9 / 5) + 32
print(f"{c:.1f} C = {f:.1f} F")`,
    solutionExplanation:
      "Formatting both Celsius and Fahrenheit with `:.1f` produces consistent decimal precision.",
  },
  {
    slug: "io-dynamic-decimal-precision",
    title: "Dynamic Decimal Precision",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Hard",
    shortDescription: "Format a float `x` to `p` decimal places where `p` is also read from input.",
    problemStatement:
      "Read a float `x` on Line 1 and a non-negative integer `p` on Line 2. Print `x` formatted to `p` decimal places.",
    inputDescription: "Line 1: float `x`. Line 2: integer `p`.",
    outputDescription: "`x` rounded/formatted to `p` decimal digits.",
    constraints: ["0 <= p <= 6"],
    starterCode: `x = float(input())
p = int(input())

# Format x using dynamic precision p
`,
    testCases: [
      { id: "io16-1", input: "3.14159\n2", expectedOutput: "3.14", isHidden: false, label: "Sample Test 1" },
      { id: "io16-2", input: "7.5\n4", expectedOutput: "7.5000", isHidden: false, label: "Sample Test 2" },
      { id: "io16-3", input: "12.987\n1", expectedOutput: "13.0", isHidden: true, label: "Hidden Test 3" },
      { id: "io16-4", input: "9.8\n0", expectedOutput: "10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "f-strings support nested `{p}` inside format specifiers!",
      'Try `f"{x:.{p}f}"`.',
      "When `p` is 0, `:.0f` prints the rounded whole number without a decimal point.",
      '1) `x = float(input())`, `p = int(input())`, 2) `print(f"{x:.{p}f}")`.',
    ],
    solutionCode: `x = float(input())
p = int(input())
print(f"{x:.{p}f}")`,
    solutionExplanation:
      "Nested braces `{p}` inside `{x:.{p}f}` allow runtime precision control in Python f-strings.",
  },
  {
    slug: "io-mini-scoreboard-table",
    title: "Scoreboard Table Formatter",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Hard",
    shortDescription: "Print a 3-line scoreboard table with header and aligned rows.",
    problemStatement:
      "Read two players' names and integer scores across 4 lines (`n1`, `s1`, `n2`, `s2`). Print a 3-line table:\nLine 1: `Player    | Score`\nLine 2: `<n1:<10>| <s1:>5>`\nLine 3: `<n2:<10>| <s2:>5>`",
    inputDescription: "4 lines: `n1`, `s1`, `n2`, `s2`.",
    outputDescription: "Formatted 3-line table.",
    constraints: ["1 <= len(name) <= 9", "0 <= score <= 99999"],
    starterCode: `n1 = input()
s1 = int(input())
n2 = input()
s2 = int(input())

# Print header and two aligned rows
`,
    testCases: [
      {
        id: "io17-1",
        input: "Aarav\n95\nRiya\n100",
        expectedOutput: "Player    | Score\nAarav     |    95\nRiya      |   100",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "io17-2",
        input: "Dev\n8\nMeera\n42",
        expectedOutput: "Player    | Score\nDev       |     8\nMeera     |    42",
        isHidden: false,
        label: "Sample Test 2",
      },
      {
        id: "io17-3",
        input: "Kabir\n1200\nZoya\n950",
        expectedOutput: "Player    | Score\nKabir     |  1200\nZoya      |   950",
        isHidden: true,
        label: "Hidden Test 3",
      },
      {
        id: "io17-4",
        input: "Ananya\n0\nNeel\n75",
        expectedOutput: "Player    | Score\nAnanya    |     0\nNeel      |    75",
        isHidden: true,
        label: "Hidden Test 4",
      },
    ],
    hints: [
      "Notice the header uses `f\"{'Player':<10}| {'Score':>5}\"` — exact same widths!",
      "Each data row uses `f\"{name:<10}| {score:>5}\"`.",
      "Count spaces carefully around `| `.",
      '1) Print header `f"{\'Player\':<10}| {\'Score\':>5}"`, 2) Print both rows with the same format.',
    ],
    solutionCode: `n1 = input()
s1 = int(input())
n2 = input()
s2 = int(input())
print(f"{'Player':<10}| {'Score':>5}")
print(f"{n1:<10}| {s1:>5}")
print(f"{n2:<10}| {s2:>5}")`,
    solutionExplanation:
      "Using identical column width specifiers for both header and rows keeps table dividers perfectly aligned.",
  },
  {
    slug: "io-key-value-json-line",
    title: "Format Key-Value JSON Line",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Print a key and value inside braces with escaped double quotes.",
    problemStatement:
      'Read `key` on Line 1 and `value` on Line 2. Print `{"<key>": "<value>"}`.',
    inputDescription: "Line 1: `key`. Line 2: `value`.",
    outputDescription: '`{"<key>": "<value>"}`',
    constraints: ["Inputs have no double quotes or braces."],
    starterCode: `key = input()
value = input()

# Print {"<key>": "<value>"}
`,
    testCases: [
      { id: "io18-1", input: "lang\npython", expectedOutput: '{"lang": "python"}', isHidden: false, label: "Sample Test 1" },
      { id: "io18-2", input: "mode\ndebug", expectedOutput: '{"mode": "debug"}', isHidden: false, label: "Sample Test 2" },
      { id: "io18-3", input: "city\nPune", expectedOutput: '{"city": "Pune"}', isHidden: true, label: "Hidden Test 3" },
      { id: "io18-4", input: "role\nstudent", expectedOutput: '{"role": "student"}', isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside an f-string, literal `{` and `}` must be doubled as `{{` and `}}`!",
      "Wrap the f-string in single quotes `'...'` so `\"` can sit inside cleanly.",
      'Try `print(f\'{{"{key}": "{value}"}}\')`.',
      '1) Read `key`, `value`, 2) `print(f\'{{"{key}": "{value}"}}\')`.',
    ],
    solutionCode: `key = input()
value = input()
print(f'{{"{key}": "{value}"}}')`,
    solutionExplanation:
      "Doubling braces (`{{` and `}}`) escapes literal curly braces inside Python f-strings.",
  },
  {
    slug: "io-progress-ratio-line",
    title: "Course Progress Readout",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Medium",
    shortDescription: "Print completed/total count along with rounded integer percentage.",
    problemStatement:
      "Read integers `done` (Line 1) and `total` (Line 2). Print `Progress: <done>/<total> (<pct>%)` where `pct` is `(done / total) * 100` formatted with 0 decimal places (`:.0f`).",
    inputDescription: "Line 1: int `done`. Line 2: int `total`.",
    outputDescription: "`Progress: <done>/<total> (<pct>%)`",
    constraints: ["0 <= done <= total", "total > 0"],
    starterCode: `done = int(input())
total = int(input())

# Print Progress: <done>/<total> (<pct:.0f>%)
`,
    testCases: [
      { id: "io19-1", input: "3\n4", expectedOutput: "Progress: 3/4 (75%)", isHidden: false, label: "Sample Test 1" },
      { id: "io19-2", input: "5\n10", expectedOutput: "Progress: 5/10 (50%)", isHidden: false, label: "Sample Test 2" },
      { id: "io19-3", input: "1\n3", expectedOutput: "Progress: 1/3 (33%)", isHidden: true, label: "Hidden Test 3" },
      { id: "io19-4", input: "8\n8", expectedOutput: "Progress: 8/8 (100%)", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compute `pct = (done / total) * 100`.",
      "Use `{pct:.0f}` inside the parentheses.",
      'Write `print(f"Progress: {done}/{total} ({pct:.0f}%)")`.',
      '1) `pct = (done / total) * 100`, 2) `print(f"Progress: {done}/{total} ({pct:.0f}%)")`.',
    ],
    solutionCode: `done = int(input())
total = int(input())
pct = (done / total) * 100
print(f"Progress: {done}/{total} ({pct:.0f}%)")`,
    solutionExplanation:
      "`{pct:.0f}` rounds floating-point percentages to the nearest whole number for clean summaries.",
  },
  {
    slug: "io-split-bill-with-tip",
    title: "Restaurant Bill Splitter",
    topic: "Input/Output",
    questionType: "coding",
    moduleId: 3,
    difficulty: "Hard",
    shortDescription: "Compute total bill with tip percentage and print each person's share.",
    problemStatement:
      "Read `bill` (float, Line 1), `tip_percent` (int, Line 2), and `people` (int, Line 3). Add the tip (`bill * tip_percent / 100`), divide evenly among `people`, and print `Each pays: <share:.2f>`.",
    inputDescription: "Line 1: float `bill`. Line 2: int `tip_percent`. Line 3: int `people`.",
    outputDescription: "`Each pays: <share:.2f>`",
    constraints: ["bill > 0", "0 <= tip_percent <= 100", "1 <= people <= 50"],
    starterCode: `bill = float(input())
tip_percent = int(input())
people = int(input())

# Calculate total with tip and per-person share
`,
    testCases: [
      { id: "io20-1", input: "1000\n10\n4", expectedOutput: "Each pays: 275.00", isHidden: false, label: "Sample Test 1" },
      { id: "io20-2", input: "500\n0\n3", expectedOutput: "Each pays: 166.67", isHidden: false, label: "Sample Test 2" },
      { id: "io20-3", input: "250.5\n20\n2", expectedOutput: "Each pays: 150.30", isHidden: true, label: "Hidden Test 3" },
      { id: "io20-4", input: "840\n15\n5", expectedOutput: "Each pays: 193.20", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "First compute `total = bill + (bill * tip_percent / 100)`.",
      "Then compute `share = total / people`.",
      'Print with `print(f"Each pays: {share:.2f}")`.',
      '1) Read `bill`, `tip_percent`, `people`, 2) `share = (bill * (1 + tip_percent / 100)) / people`, 3) `print(f"Each pays: {share:.2f}")`.',
    ],
    solutionCode: `bill = float(input())
tip_percent = int(input())
people = int(input())
total = bill + (bill * tip_percent / 100)
share = total / people
print(f"Each pays: {share:.2f}")`,
    solutionExplanation:
      "Reading `float` and `int` inputs separately lets you calculate exact tips and format currency cleanly.",
  },
];
