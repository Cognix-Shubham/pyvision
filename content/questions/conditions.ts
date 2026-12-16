import type { PracticeQuestion } from "@/lib/evaluator";

export const CONDITIONS_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "conditions-even-or-odd",
    title: "Even or Odd Classifier",
    topic: "Conditions",
    difficulty: "Easy",
    shortDescription:
      "Read an integer and print whether it is Even or Odd.",
    problemStatement:
      "Read an integer `n`. If `n` is even, print `Even`; otherwise print `Odd`.",
    inputDescription: "An integer `n`.",
    outputDescription: "`Even` or `Odd`.",
    constraints: ["-100000 <= n <= 100000"],
    starterCode: `n = int(input())

# Check even or odd using if-else
`,
    testCases: [
      { id: "co1-1", input: "8", expectedOutput: "Even", isHidden: false, label: "Sample Test 1" },
      { id: "co1-2", input: "13", expectedOutput: "Odd", isHidden: false, label: "Sample Test 2" },
      { id: "co1-3", input: "0", expectedOutput: "Even", isHidden: true, label: "Hidden Test 3" },
      { id: "co1-4", input: "-7", expectedOutput: "Odd", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A number that leaves remainder 0 when divided by 2 is Even.",
      "Use the modulo operator: `n % 2 == 0`.",
      'Write `if n % 2 == 0: print("Even")` and `else: print("Odd")`.',
      "1) `n = int(input())`, 2) `if n % 2 == 0:`, 3) `    print(\"Even\")`, 4) `else:`, 5) `    print(\"Odd\")`.",
    ],
    solutionCode: `n = int(input())
if n % 2 == 0:
    print("Even")
else:
    print("Odd")`,
    solutionExplanation:
      "`n % 2 == 0` accurately checks parity for positive, zero, and negative integers.",
  },
  {
    slug: "conditions-largest-of-three",
    title: "Largest of Three Numbers",
    topic: "Conditions",
    difficulty: "Medium",
    shortDescription:
      "Find the largest among three integers using `if-elif-else`.",
    problemStatement:
      "You are given three integers `a`, `b`, `c` on three separate lines. Print the largest (maximum) of the three.",
    inputDescription: "3 lines, one integer per line.",
    outputDescription: "The largest integer.",
    constraints: ["-100000 <= a, b, c <= 100000"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Find and print the largest without using max()
`,
    testCases: [
      { id: "co2-1", input: "10\n25\n15", expectedOutput: "25", isHidden: false, label: "Sample Test 1" },
      { id: "co2-2", input: "9\n9\n4", expectedOutput: "9", isHidden: false, label: "Sample Test 2" },
      { id: "co2-3", input: "-5\n-2\n-10", expectedOutput: "-2", isHidden: true, label: "Hidden Test 3 (Negatives)" },
      { id: "co2-4", input: "7\n7\n7", expectedOutput: "7", isHidden: true, label: "Hidden Test 4 (All Equal)" },
    ],
    hints: [
      "Compare each number against the other two — use `>=` so tied largest values still match!",
      "If `a >= b and a >= c:` is True, then `a` is largest.",
      "Otherwise check `elif b >= a and b >= c:`, and fall back to `else: print(c)`.",
      "1) Read `a, b, c`, 2) Check `a >= b and a >= c`, 3) `elif b >= a and b >= c`, 4) `else: print(c)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())

if a >= b and a >= c:
    print(a)
elif b >= a and b >= c:
    print(b)
else:
    print(c)`,
    solutionExplanation:
      "Using `>=` handles ties cleanly (like `9, 9, 4`) while returning the maximum value.",
  },
  {
    slug: "conditions-grade-calculator",
    title: "Exam Grade Classifier",
    topic: "Conditions",
    difficulty: "Medium",
    shortDescription:
      "Print grade A, B, C, or F based on exam marks.",
    problemStatement:
      "Read a student's `marks` (integer 0 to 100) and print the grade:\n- 90 or above -> `A`\n- 75 to 89 -> `B`\n- 40 to 74 -> `C`\n- Below 40 -> `F`",
    inputDescription: "An integer `marks`.",
    outputDescription: "Single letter grade: `A`, `B`, `C`, or `F`.",
    constraints: ["0 <= marks <= 100"],
    starterCode: `marks = int(input())

# Print A, B, C, or F
`,
    testCases: [
      { id: "co3-1", input: "92", expectedOutput: "A", isHidden: false, label: "Sample Test 1" },
      { id: "co3-2", input: "75", expectedOutput: "B", isHidden: false, label: "Sample Test 2 (Boundary)" },
      { id: "co3-3", input: "40", expectedOutput: "C", isHidden: true, label: "Hidden Test 3 (Boundary)" },
      { id: "co3-4", input: "39", expectedOutput: "F", isHidden: true, label: "Hidden Test 4" },
      { id: "co3-5", input: "90", expectedOutput: "A", isHidden: true, label: "Hidden Test 5 (Boundary)" },
    ],
    hints: [
      "Check the highest threshold (`>= 90`) first from top to bottom.",
      "Boundary values `90`, `75`, and `40` are included, so use `>=`.",
      "`if marks >= 90: ... elif marks >= 75: ... elif marks >= 40: ... else: ...`",
      "1) `marks = int(input())`, 2) Chain `>= 90` -> A, `>= 75` -> B, `>= 40` -> C, `else` -> F.",
    ],
    solutionCode: `marks = int(input())
if marks >= 90:
    print("A")
elif marks >= 75:
    print("B")
elif marks >= 40:
    print("C")
else:
    print("F")`,
    solutionExplanation:
      "In an `elif` chain, lower ranges only run after higher thresholds fail, so `marks >= 75` cleanly covers 75..89.",
  },
  {
    slug: "conditions-fizzbuzz-single",
    title: "FizzBuzz Check",
    topic: "Conditions",
    difficulty: "Hard",
    shortDescription:
      "Print FizzBuzz, Fizz, Buzz, or the number based on divisibility by 3 and 5.",
    problemStatement:
      "Read an integer `n`:\n- If `n` is divisible by BOTH 3 and 5 -> print `FizzBuzz`\n- If divisible only by 3 -> print `Fizz`\n- If divisible only by 5 -> print `Buzz`\n- Otherwise print `n` itself.",
    inputDescription: "An integer `n`.",
    outputDescription: "`FizzBuzz`, `Fizz`, `Buzz`, or `n`.",
    constraints: ["1 <= n <= 10000"],
    starterCode: `n = int(input())

# Check 3 and 5 divisibility carefully
`,
    testCases: [
      { id: "co4-1", input: "15", expectedOutput: "FizzBuzz", isHidden: false, label: "Sample Test 1" },
      { id: "co4-2", input: "9", expectedOutput: "Fizz", isHidden: false, label: "Sample Test 2" },
      { id: "co4-3", input: "10", expectedOutput: "Buzz", isHidden: true, label: "Hidden Test 3" },
      { id: "co4-4", input: "7", expectedOutput: "7", isHidden: true, label: "Hidden Test 4" },
      { id: "co4-5", input: "30", expectedOutput: "FizzBuzz", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "If you put `if n % 3 == 0:` first, then `15` will print `Fizz` instead of `FizzBuzz`!",
      "Put the combined condition (`n % 3 == 0 and n % 5 == 0`) first.",
      "Follow with `elif n % 3 == 0:`, then `elif n % 5 == 0:`, and `else: print(n)`.",
      "Order: 1) both 3 & 5 -> FizzBuzz, 2) 3 -> Fizz, 3) 5 -> Buzz, 4) else -> n.",
    ],
    solutionCode: `n = int(input())
if n % 3 == 0 and n % 5 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)`,
    solutionExplanation:
      "`elif` stops at the first matching condition, so checking divisibility by both 3 and 5 must come first.",
  },
  {
    slug: "conditions-leap-year",
    title: "Leap Year Checker",
    topic: "Conditions",
    difficulty: "Hard",
    shortDescription:
      "Check whether a year is a Leap Year or Not Leap Year using calendar rules.",
    problemStatement:
      "Read a positive integer `year` and print `Leap Year` or `Not Leap Year`.\nRule: Divisible by 400 -> Leap Year; else if divisible by 100 -> Not Leap Year; else if divisible by 4 -> Leap Year; otherwise Not Leap Year.",
    inputDescription: "A positive integer `year`.",
    outputDescription: "`Leap Year` or `Not Leap Year`.",
    constraints: ["1 <= year <= 9999"],
    starterCode: `year = int(input())

# Apply leap year conditions
`,
    testCases: [
      { id: "co5-1", input: "2024", expectedOutput: "Leap Year", isHidden: false, label: "Sample Test 1" },
      { id: "co5-2", input: "1900", expectedOutput: "Not Leap Year", isHidden: false, label: "Sample Test 2 (Century)" },
      { id: "co5-3", input: "2000", expectedOutput: "Leap Year", isHidden: true, label: "Hidden Test 3 (400 rule)" },
      { id: "co5-4", input: "2023", expectedOutput: "Not Leap Year", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "1900 and 2000 are century years — the 400 and 100 rules decide them.",
      "Follow the exact order: first `% 400 == 0`, then `% 100 == 0`, then `% 4 == 0`.",
      "Or use one condition: `(year % 400 == 0) or (year % 4 == 0 and year % 100 != 0)`.",
      "1) `year = int(input())`, 2) Check `% 400 == 0` -> Leap, `% 100 == 0` -> Not Leap, `% 4 == 0` -> Leap, else -> Not Leap.",
    ],
    solutionCode: `year = int(input())
if year % 400 == 0:
    print("Leap Year")
elif year % 100 == 0:
    print("Not Leap Year")
elif year % 4 == 0:
    print("Leap Year")
else:
    print("Not Leap Year")`,
    solutionExplanation:
      "Checking `% 400` first and `% 100` second handles century years like `2000` (Leap) and `1900` (Not Leap) accurately.",
  },
  // ===========================================================================
  // 12 DIVERSE if-elif-else LADDER QUESTIONS
  // ===========================================================================
  {
    slug: "conditions-ladder-electricity-bill",
    title: "Slab Electricity Bill (if-elif-else Ladder)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Hard",
    shortDescription: "Compute tiered electricity charges across three progressive unit slabs.",
    problemStatement:
      "Read integer electricity `units` consumed and compute the bill using an `if-elif-else` slab ladder:\n- First `100` units (`0..100`): Rs 3 per unit\n- Next `100` units (`101..200`): Rs 5 per unit\n- Above `200` units: Rs 8 per unit\nPrint the total integer bill amount.",
    inputDescription: "A non-negative integer `units`.",
    outputDescription: "Total integer bill.",
    constraints: ["0 <= units <= 10000"],
    starterCode: `units = int(input())

# Compute progressive slab bill using if-elif-else
`,
    testCases: [
      { id: "co6-1", input: "80", expectedOutput: "240", isHidden: false, label: "Sample Test 1 (Slab 1)" },
      { id: "co6-2", input: "150", expectedOutput: "550", isHidden: false, label: "Sample Test 2 (Slab 2)" },
      { id: "co6-3", input: "250", expectedOutput: "1200", isHidden: true, label: "Hidden Test 3 (Slab 3)" },
      { id: "co6-4", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Only the units ABOVE 100 are billed at Rs 5, and only units ABOVE 200 are billed at Rs 8!",
      "For `150` units: `100 * 3 + 50 * 5 = 550`.",
      "For `units > 200`: `100 * 3 + 100 * 5 + (units - 200) * 8`.",
      "1) `if units <= 100: bill = units * 3`, 2) `elif units <= 200: bill = 300 + (units - 100) * 5`, 3) `else: bill = 800 + (units - 200) * 8`.",
    ],
    solutionCode: `units = int(input())
if units <= 100:
    bill = units * 3
elif units <= 200:
    bill = 100 * 3 + (units - 100) * 5
else:
    bill = 100 * 3 + 100 * 5 + (units - 200) * 8
print(bill)`,
    solutionExplanation:
      "Each `elif` branch adds the fixed cost of lower slabs before multiplying only the excess units in the current tier.",
  },
  {
    slug: "conditions-ladder-bmi-category",
    title: "BMI Category Ladder (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Compute BMI and classify it into Underweight, Normal, Overweight, or Obese.",
    problemStatement:
      "Read `weight` in kg (`float`, Line 1) and `height` in meters (`float`, Line 2). Calculate `bmi = weight / (height ** 2)` and classify:\n- `bmi < 18.5` -> `Underweight`\n- `18.5 <= bmi < 25` -> `Normal`\n- `25 <= bmi < 30` -> `Overweight`\n- `bmi >= 30` -> `Obese`",
    inputDescription: "Line 1: float `weight`. Line 2: float `height`.",
    outputDescription: "`Underweight`, `Normal`, `Overweight`, or `Obese`.",
    constraints: ["20 <= weight <= 300", "1.0 <= height <= 2.5"],
    starterCode: `weight = float(input())
height = float(input())

# Compute bmi and classify using if-elif-else
`,
    testCases: [
      { id: "co7-1", input: "50\n1.75", expectedOutput: "Underweight", isHidden: false, label: "Sample Test 1" },
      { id: "co7-2", input: "68\n1.70", expectedOutput: "Normal", isHidden: false, label: "Sample Test 2" },
      { id: "co7-3", input: "82\n1.75", expectedOutput: "Overweight", isHidden: true, label: "Hidden Test 3" },
      { id: "co7-4", input: "105\n1.70", expectedOutput: "Obese", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compute `bmi = weight / (height ** 2)` first.",
      "Order thresholds ascending (`< 18.5`, `< 25`, `< 30`) or descending (`>= 30`, `>= 25`, `>= 18.5`).",
      "Because `elif` skips earlier matched ranges, `< 25` cleanly covers `18.5 <= bmi < 25`.",
      '1) `if bmi < 18.5: print("Underweight")`, 2) `elif bmi < 25: print("Normal")`, 3) `elif bmi < 30: print("Overweight")`, 4) `else: print("Obese")`.',
    ],
    solutionCode: `weight = float(input())
height = float(input())
bmi = weight / (height ** 2)
if bmi < 18.5:
    print("Underweight")
elif bmi < 25:
    print("Normal")
elif bmi < 30:
    print("Overweight")
else:
    print("Obese")`,
    solutionExplanation:
      "Checking strict ascending thresholds in an `if-elif-else` ladder classifies continuous ranges cleanly.",
  },
  {
    slug: "conditions-ladder-triangle-type",
    title: "Triangle Type Classifier (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Hard",
    shortDescription: "Classify three side lengths as Invalid, Equilateral, Isosceles, or Scalene.",
    problemStatement:
      "Read three integer side lengths `a`, `b`, `c` on separate lines and classify using `if-elif-else`:\n- If they cannot form a valid triangle (`a + b <= c` or `a + c <= b` or `b + c <= a` or any side `<= 0`) -> `Invalid`\n- Else if all 3 sides are equal -> `Equilateral`\n- Else if any 2 sides are equal -> `Isosceles`\n- Else -> `Scalene`",
    inputDescription: "3 lines: integers `a`, `b`, `c`.",
    outputDescription: "`Invalid`, `Equilateral`, `Isosceles`, or `Scalene`.",
    constraints: ["-100 <= a, b, c <= 1000"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Check validity first, then Equilateral / Isosceles / Scalene
`,
    testCases: [
      { id: "co8-1", input: "5\n5\n5", expectedOutput: "Equilateral", isHidden: false, label: "Sample Test 1" },
      { id: "co8-2", input: "5\n5\n8", expectedOutput: "Isosceles", isHidden: false, label: "Sample Test 2" },
      { id: "co8-3", input: "3\n4\n5", expectedOutput: "Scalene", isHidden: true, label: "Hidden Test 3" },
      { id: "co8-4", input: "1\n2\n3", expectedOutput: "Invalid", isHidden: true, label: "Hidden Test 4" },
      { id: "co8-5", input: "2\n2\n10", expectedOutput: "Invalid", isHidden: true, label: "Hidden Test 5 (Isosceles invalid)" },
    ],
    hints: [
      "Always check triangle validity FIRST — `2, 2, 10` has two equal sides yet is `Invalid`!",
      "Check `Equilateral` (`a == b == c`) BEFORE `Isosceles` (`a == b or b == c or a == c`).",
      "If none of those match, the `else` branch is `Scalene`.",
      "Order: 1) Invalid check, 2) `a == b == c`, 3) `a == b or b == c or a == c`, 4) `else: Scalene`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
if a <= 0 or b <= 0 or c <= 0 or a + b <= c or a + c <= b or b + c <= a:
    print("Invalid")
elif a == b == c:
    print("Equilateral")
elif a == b or b == c or a == c:
    print("Isosceles")
else:
    print("Scalene")`,
    solutionExplanation:
      "Ladder ordering ensures invalid triangles and equilateral triangles are caught before the broader `Isosceles` check.",
  },
  {
    slug: "conditions-ladder-quadrant",
    title: "2D Coordinate Quadrant Finder (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Identify Origin, X-Axis, Y-Axis, or Quadrant 1–4 for point `(x, y)`.",
    problemStatement:
      "Read integers `x` (Line 1) and `y` (Line 2) and classify the point `(x, y)`:\n- `x == 0` and `y == 0` -> `Origin`\n- `y == 0` (and `x != 0`) -> `X-Axis`\n- `x == 0` (and `y != 0`) -> `Y-Axis`\n- `x > 0` and `y > 0` -> `Quadrant 1`\n- `x < 0` and `y > 0` -> `Quadrant 2`\n- `x < 0` and `y < 0` -> `Quadrant 3`\n- `x > 0` and `y < 0` -> `Quadrant 4`",
    inputDescription: "Line 1: int `x`. Line 2: int `y`.",
    outputDescription: "Point location label.",
    constraints: ["-1000 <= x, y <= 1000"],
    starterCode: `x = int(input())
y = int(input())

# Classify (x, y) using an if-elif-else ladder
`,
    testCases: [
      { id: "co9-1", input: "3\n4", expectedOutput: "Quadrant 1", isHidden: false, label: "Sample Test 1" },
      { id: "co9-2", input: "-5\n2", expectedOutput: "Quadrant 2", isHidden: false, label: "Sample Test 2" },
      { id: "co9-3", input: "0\n0", expectedOutput: "Origin", isHidden: true, label: "Hidden Test 3" },
      { id: "co9-4", input: "0\n-7", expectedOutput: "Y-Axis", isHidden: true, label: "Hidden Test 4" },
      { id: "co9-5", input: "6\n0", expectedOutput: "X-Axis", isHidden: true, label: "Hidden Test 5" },
      { id: "co9-6", input: "-2\n-9", expectedOutput: "Quadrant 3", isHidden: true, label: "Hidden Test 6" },
      { id: "co9-7", input: "8\n-1", expectedOutput: "Quadrant 4", isHidden: true, label: "Hidden Test 7" },
    ],
    hints: [
      "Check `x == 0 and y == 0` (`Origin`) before individual axis checks!",
      "Then check `y == 0` (`X-Axis`) and `x == 0` (`Y-Axis`).",
      "The remaining 4 branches handle the 4 sign combinations of `x` and `y`.",
      "Order: Origin -> X-Axis -> Y-Axis -> Q1 -> Q2 -> Q3 -> else Q4.",
    ],
    solutionCode: `x = int(input())
y = int(input())
if x == 0 and y == 0:
    print("Origin")
elif y == 0:
    print("X-Axis")
elif x == 0:
    print("Y-Axis")
elif x > 0 and y > 0:
    print("Quadrant 1")
elif x < 0 and y > 0:
    print("Quadrant 2")
elif x < 0 and y < 0:
    print("Quadrant 3")
else:
    print("Quadrant 4")`,
    solutionExplanation:
      "Checking `(0, 0)` first prevents the origin from being misclassified as X-Axis or Y-Axis.",
  },
  {
    slug: "conditions-ladder-ticket-fare",
    title: "Age-Based Ticket Fare (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Determine museum ticket fare across 4 age groups.",
    problemStatement:
      "Read a visitor's integer `age` and print the ticket fare:\n- `age < 5` -> `Free`\n- `5 <= age <= 12` -> `100`\n- `13 <= age <= 59` -> `200`\n- `age >= 60` -> `120`",
    inputDescription: "A non-negative integer `age`.",
    outputDescription: "`Free`, `100`, `200`, or `120`.",
    constraints: ["0 <= age <= 120"],
    starterCode: `age = int(input())

# Print ticket fare using if-elif-else
`,
    testCases: [
      { id: "co10-1", input: "3", expectedOutput: "Free", isHidden: false, label: "Sample Test 1" },
      { id: "co10-2", input: "12", expectedOutput: "100", isHidden: false, label: "Sample Test 2 (Boundary)" },
      { id: "co10-3", input: "25", expectedOutput: "200", isHidden: true, label: "Hidden Test 3" },
      { id: "co10-4", input: "60", expectedOutput: "120", isHidden: true, label: "Hidden Test 4 (Senior)" },
    ],
    hints: [
      "Check age boundaries in order: `< 5`, `<= 12`, `<= 59`, `else`.",
      "Watch inclusive endpoints (`12`, `59`, `60`).",
      '1) `if age < 5: print("Free")`, 2) `elif age <= 12: print(100)`, ...',
      "Order: `< 5` -> Free, `<= 12` -> 100, `<= 59` -> 200, `else` -> 120.",
    ],
    solutionCode: `age = int(input())
if age < 5:
    print("Free")
elif age <= 12:
    print(100)
elif age <= 59:
    print(200)
else:
    print(120)`,
    solutionExplanation:
      "Sequential `<=` checks partition all non-negative ages into four mutually exclusive fare tiers.",
  },
  {
    slug: "conditions-ladder-water-state",
    title: "Water State by Temperature (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Classify water as Solid, Liquid, or Gas based on Celsius temperature.",
    problemStatement:
      "Read an integer temperature `temp` in Celsius and print the physical state of water:\n- `temp <= 0` -> `Solid`\n- `0 < temp < 100` -> `Liquid`\n- `temp >= 100` -> `Gas`",
    inputDescription: "An integer `temp`.",
    outputDescription: "`Solid`, `Liquid`, or `Gas`.",
    constraints: ["-273 <= temp <= 1000"],
    starterCode: `temp = int(input())

# Print Solid, Liquid, or Gas
`,
    testCases: [
      { id: "co11-1", input: "-5", expectedOutput: "Solid", isHidden: false, label: "Sample Test 1" },
      { id: "co11-2", input: "25", expectedOutput: "Liquid", isHidden: false, label: "Sample Test 2" },
      { id: "co11-3", input: "0", expectedOutput: "Solid", isHidden: true, label: "Hidden Test 3 (Freezing point)" },
      { id: "co11-4", input: "100", expectedOutput: "Gas", isHidden: true, label: "Hidden Test 4 (Boiling point)" },
    ],
    hints: [
      "At `0`, water is `Solid`; at `100`, it is `Gas`.",
      "Start with `if temp <= 0:`, then `elif temp < 100:`, then `else:`.",
      "Do not forget boundary `<= 0` and `< 100`.",
      '1) `if temp <= 0: print("Solid")`, 2) `elif temp < 100: print("Liquid")`, 3) `else: print("Gas")`.',
    ],
    solutionCode: `temp = int(input())
if temp <= 0:
    print("Solid")
elif temp < 100:
    print("Liquid")
else:
    print("Gas")`,
    solutionExplanation:
      "Boundary conditions `<= 0` and `< 100` separate freezing, liquid, and boiling phases cleanly.",
  },
  {
    slug: "conditions-ladder-char-classifier",
    title: "Character Type Classifier (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Classify a character as Vowel, Consonant, Digit, or Symbol.",
    problemStatement:
      "Read a single character `ch` and classify it using `if-elif-else`:\n- If it is a digit (`'0'`–`'9'`) -> `Digit`\n- Else if it is an English vowel (`a, e, i, o, u` case-insensitive) -> `Vowel`\n- Else if it is an English letter -> `Consonant`\n- Otherwise -> `Symbol`",
    inputDescription: "A single character `ch`.",
    outputDescription: "`Digit`, `Vowel`, `Consonant`, or `Symbol`.",
    constraints: ["len(ch) == 1"],
    starterCode: `ch = input()

# Classify ch as Digit, Vowel, Consonant, or Symbol
`,
    testCases: [
      { id: "co12-1", input: "E", expectedOutput: "Vowel", isHidden: false, label: "Sample Test 1" },
      { id: "co12-2", input: "7", expectedOutput: "Digit", isHidden: false, label: "Sample Test 2" },
      { id: "co12-3", input: "k", expectedOutput: "Consonant", isHidden: true, label: "Hidden Test 3" },
      { id: "co12-4", input: "#", expectedOutput: "Symbol", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`ch.isdigit()` checks digits, and `ch.isalpha()` checks letters.",
      "Check `ch.lower() in \"aeiou\"` BEFORE `ch.isalpha()`, otherwise vowels match `Consonant`!",
      "Anything that is neither a digit nor an alphabet letter falls into `else: print(\"Symbol\")`.",
      "Order: 1) `isdigit()`, 2) `lower() in \"aeiou\"`, 3) `isalpha()`, 4) `else: Symbol`.",
    ],
    solutionCode: `ch = input()
if ch.isdigit():
    print("Digit")
elif ch.lower() in "aeiou":
    print("Vowel")
elif ch.isalpha():
    print("Consonant")
else:
    print("Symbol")`,
    solutionExplanation:
      "Checking vowels before general `isalpha()` ensures vowels are not swallowed by the broader letter check.",
  },
  {
    slug: "conditions-ladder-month-days",
    title: "Days in a Month (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Print 28, 30, 31, or Invalid for a given month number 1–12.",
    problemStatement:
      "Read an integer `month` (non-leap year) and print the number of days:\n- `month == 2` -> `28`\n- `month` is `4, 6, 9,` or `11` -> `30`\n- Any other valid month (`1..12`) -> `31`\n- Anything else (`< 1` or `> 12`) -> `Invalid`",
    inputDescription: "An integer `month`.",
    outputDescription: "`28`, `30`, `31`, or `Invalid`.",
    constraints: ["-10 <= month <= 20"],
    starterCode: `month = int(input())

# Print 28, 30, 31, or Invalid using if-elif-else
`,
    testCases: [
      { id: "co13-1", input: "2", expectedOutput: "28", isHidden: false, label: "Sample Test 1" },
      { id: "co13-2", input: "4", expectedOutput: "30", isHidden: false, label: "Sample Test 2" },
      { id: "co13-3", input: "7", expectedOutput: "31", isHidden: true, label: "Hidden Test 3" },
      { id: "co13-4", input: "13", expectedOutput: "Invalid", isHidden: true, label: "Hidden Test 4" },
      { id: "co13-5", input: "0", expectedOutput: "Invalid", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Validate `month < 1 or month > 12` FIRST so out-of-range months never reach the `else: 31` branch!",
      "Check `month == 2` next for `28`.",
      "Check `month in (4, 6, 9, 11)` for `30`.",
      "1) Invalid range -> Invalid, 2) 2 -> 28, 3) 4,6,9,11 -> 30, 4) else -> 31.",
    ],
    solutionCode: `month = int(input())
if month < 1 or month > 12:
    print("Invalid")
elif month == 2:
    print(28)
elif month in (4, 6, 9, 11):
    print(30)
else:
    print(31)`,
    solutionExplanation:
      "Guarding invalid month numbers at the top of the `elif` ladder lets the `else` branch cleanly handle all 31-day months.",
  },
  {
    slug: "conditions-ladder-speed-fine",
    title: "Highway Speed Fine Ladder (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Determine traffic penalty tier from vehicle speed.",
    problemStatement:
      "Read vehicle `speed` (integer km/h) and print the penalty:\n- `speed <= 60` -> `No Fine`\n- `61 <= speed <= 80` -> `Warning`\n- `81 <= speed <= 100` -> `Fine 500`\n- `speed > 100` -> `Fine 2000`",
    inputDescription: "A non-negative integer `speed`.",
    outputDescription: "`No Fine`, `Warning`, `Fine 500`, or `Fine 2000`.",
    constraints: ["0 <= speed <= 300"],
    starterCode: `speed = int(input())

# Classify speed tier using if-elif-else
`,
    testCases: [
      { id: "co14-1", input: "60", expectedOutput: "No Fine", isHidden: false, label: "Sample Test 1" },
      { id: "co14-2", input: "75", expectedOutput: "Warning", isHidden: false, label: "Sample Test 2" },
      { id: "co14-3", input: "100", expectedOutput: "Fine 500", isHidden: true, label: "Hidden Test 3" },
      { id: "co14-4", input: "120", expectedOutput: "Fine 2000", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check ascending speed thresholds: `<= 60`, `<= 80`, `<= 100`, `else`.",
      "Make sure exact boundary speeds `60`, `80`, and `100` use `<=`.",
      'Output strings must match capitalization (`No Fine`, `Warning`, `Fine 500`, `Fine 2000`).',
      '1) `<= 60` -> No Fine, 2) `<= 80` -> Warning, 3) `<= 100` -> Fine 500, 4) `else` -> Fine 2000.',
    ],
    solutionCode: `speed = int(input())
if speed <= 60:
    print("No Fine")
elif speed <= 80:
    print("Warning")
elif speed <= 100:
    print("Fine 500")
else:
    print("Fine 2000")`,
    solutionExplanation:
      "An ascending `<=` ladder cleanly assigns each speed reading to one penalty bracket.",
  },
  {
    slug: "conditions-ladder-mini-calculator",
    title: "Four-Operation Calculator (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Dispatch `+`, `-`, `*`, `/` operations and guard against division by zero.",
    problemStatement:
      "Read `a` (`int`, Line 1), `op` (`str`, Line 2: one of `+`, `-`, `*`, `/`), and `b` (`int`, Line 3). Using `if-elif-else`:\n- `+` -> `a + b`\n- `-` -> `a - b`\n- `*` -> `a * b`\n- `/` -> if `b == 0` print `Zero Division Error`, else print `f\"{a / b:.2f}\"`\n- Any other operator -> `Invalid Operator`",
    inputDescription: "Line 1: int `a`. Line 2: string `op`. Line 3: int `b`.",
    outputDescription: "Computed result or error message.",
    constraints: ["-1000 <= a, b <= 1000"],
    starterCode: `a = int(input())
op = input().strip()
b = int(input())

# Dispatch op using if-elif-else
`,
    testCases: [
      { id: "co15-1", input: "10\n+\n5", expectedOutput: "15", isHidden: false, label: "Sample Test 1" },
      { id: "co15-2", input: "7\n/\n2", expectedOutput: "3.50", isHidden: false, label: "Sample Test 2" },
      { id: "co15-3", input: "9\n/\n0", expectedOutput: "Zero Division Error", isHidden: true, label: "Hidden Test 3" },
      { id: "co15-4", input: "4\n*\n6", expectedOutput: "24", isHidden: true, label: "Hidden Test 4" },
      { id: "co15-5", input: "8\n%\n3", expectedOutput: "Invalid Operator", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Branch on `op == \"+\"`, `elif op == \"-\"`, `elif op == \"*\"`, `elif op == \"/\"`.",
      "Inside the `/` branch, check `if b == 0:` before dividing!",
      'Format normal division with `f"{a / b:.2f}"`.',
      'Use `else: print("Invalid Operator")` as the final fallback.',
    ],
    solutionCode: `a = int(input())
op = input().strip()
b = int(input())
if op == "+":
    print(a + b)
elif op == "-":
    print(a - b)
elif op == "*":
    print(a * b)
elif op == "/":
    if b == 0:
        print("Zero Division Error")
    else:
        print(f"{a / b:.2f}")
else:
    print("Invalid Operator")`,
    solutionExplanation:
      "An `if-elif-else` command dispatcher handles each operator and safely catches division by zero or invalid symbols.",
  },
  {
    slug: "conditions-ladder-shipping-fee",
    title: "Parcel Shipping Tier (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Determine flat shipping fee from parcel weight in kilograms.",
    problemStatement:
      "Read parcel `weight` in kg (`float`) and print the shipping cost:\n- `weight <= 1.0` -> `50`\n- `1.0 < weight <= 5.0` -> `120`\n- `5.0 < weight <= 20.0` -> `250`\n- `weight > 20.0` -> `500`",
    inputDescription: "A positive float `weight`.",
    outputDescription: "Integer shipping fee (`50`, `120`, `250`, or `500`).",
    constraints: ["0.1 <= weight <= 100.0"],
    starterCode: `weight = float(input())

# Determine shipping cost using if-elif-else
`,
    testCases: [
      { id: "co16-1", input: "0.8", expectedOutput: "50", isHidden: false, label: "Sample Test 1" },
      { id: "co16-2", input: "5.0", expectedOutput: "120", isHidden: false, label: "Sample Test 2 (Boundary)" },
      { id: "co16-3", input: "12.5", expectedOutput: "250", isHidden: true, label: "Hidden Test 3" },
      { id: "co16-4", input: "25.0", expectedOutput: "500", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read `weight = float(input())` since weights can be decimals like `0.8`.",
      "Check thresholds `<= 1.0`, `<= 5.0`, `<= 20.0`, `else`.",
      "Boundary `5.0` falls into the `120` tier.",
      "1) `<= 1.0` -> 50, 2) `<= 5.0` -> 120, 3) `<= 20.0` -> 250, 4) `else` -> 500.",
    ],
    solutionCode: `weight = float(input())
if weight <= 1.0:
    print(50)
elif weight <= 5.0:
    print(120)
elif weight <= 20.0:
    print(250)
else:
    print(500)`,
    solutionExplanation:
      "Ascending `<=` comparisons map continuous float weights into discrete flat shipping rates.",
  },
  {
    slug: "conditions-ladder-tax-brackets",
    title: "Progressive Income Tax (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Hard",
    shortDescription: "Compute progressive income tax across four annual income brackets.",
    problemStatement:
      "Read annual `income` (integer) and compute integer tax using progressive brackets:\n- Up to `250000`: `0`\n- `250001` to `500000`: 5% of `(income - 250000)`\n- `500001` to `1000000`: `12500` + 20% of `(income - 500000)`\n- Above `1000000`: `112500` + 30% of `(income - 1000000)`\nUse `// 100` for percentages and print the integer tax.",
    inputDescription: "A non-negative integer `income`.",
    outputDescription: "Total integer tax.",
    constraints: ["0 <= income <= 10000000", "income % 100 == 0"],
    starterCode: `income = int(input())

# Calculate progressive income tax using if-elif-else
`,
    testCases: [
      { id: "co17-1", input: "200000", expectedOutput: "0", isHidden: false, label: "Sample Test 1 (Exempt)" },
      { id: "co17-2", input: "400000", expectedOutput: "7500", isHidden: false, label: "Sample Test 2 (5% slab)" },
      { id: "co17-3", input: "800000", expectedOutput: "72500", isHidden: true, label: "Hidden Test 3 (20% slab)" },
      { id: "co17-4", input: "1200000", expectedOutput: "172500", isHidden: true, label: "Hidden Test 4 (30% slab)" },
    ],
    hints: [
      "Only the portion of income INSIDE each bracket is taxed at that bracket's rate.",
      "Notice `250000 * 5 // 100 == 12500` and `12500 + 500000 * 20 // 100 == 112500`.",
      "Use `// 100` so the result stays an integer without `.0`.",
      "1) `<= 250000` -> 0, 2) `<= 500000` -> `(income - 250000) * 5 // 100`, 3) `<= 1000000` -> `12500 + (income - 500000) * 20 // 100`, 4) `else` -> `112500 + (income - 1000000) * 30 // 100`.",
    ],
    solutionCode: `income = int(input())
if income <= 250000:
    tax = 0
elif income <= 500000:
    tax = (income - 250000) * 5 // 100
elif income <= 1000000:
    tax = 12500 + (income - 500000) * 20 // 100
else:
    tax = 112500 + (income - 1000000) * 30 // 100
print(tax)`,
    solutionExplanation:
      "Each `elif` slab carries forward the cumulative tax from lower brackets and taxes only the excess income.",
  },
  // ===========================================================================
  // 8 OTHER CONDITIONALS QUESTIONS (if, if-else, nested if, compound checks)
  // ===========================================================================
  {
    slug: "conditions-pass-fail-check",
    title: "Exam Pass or Fail",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Print `Pass` if marks >= 40, otherwise `Fail`.",
    problemStatement:
      "Read integer `marks` (0–100). If `marks >= 40`, print `Pass`; otherwise print `Fail`.",
    inputDescription: "An integer `marks`.",
    outputDescription: "`Pass` or `Fail`.",
    constraints: ["0 <= marks <= 100"],
    starterCode: `marks = int(input())

# Use if-else to print Pass or Fail
`,
    testCases: [
      { id: "co18-1", input: "40", expectedOutput: "Pass", isHidden: false, label: "Sample Test 1 (Boundary)" },
      { id: "co18-2", input: "39", expectedOutput: "Fail", isHidden: false, label: "Sample Test 2" },
      { id: "co18-3", input: "95", expectedOutput: "Pass", isHidden: true, label: "Hidden Test 3" },
      { id: "co18-4", input: "0", expectedOutput: "Fail", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Passing threshold is `40` inclusive, so use `>= 40`.",
      "Use a two-way `if-else` statement.",
      'Write `if marks >= 40: print("Pass")` and `else: print("Fail")`.',
      '1) `if marks >= 40: print("Pass")`, 2) `else: print("Fail")`.',
    ],
    solutionCode: `marks = int(input())
if marks >= 40:
    print("Pass")
else:
    print("Fail")`,
    solutionExplanation:
      "A two-branch `if-else` handles binary pass/fail decisions cleanly.",
  },
  {
    slug: "conditions-vowel-or-consonant",
    title: "Vowel or Consonant Letter",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Check whether an English letter is a Vowel or Consonant.",
    problemStatement:
      "Read a single English alphabet letter `ch` (lowercase or uppercase). Print `Vowel` if it is `a, e, i, o, u` (any case), otherwise print `Consonant`.",
    inputDescription: "A single English letter `ch`.",
    outputDescription: "`Vowel` or `Consonant`.",
    constraints: ["`ch` is an alphabet character."],
    starterCode: `ch = input()

# Print Vowel or Consonant
`,
    testCases: [
      { id: "co19-1", input: "a", expectedOutput: "Vowel", isHidden: false, label: "Sample Test 1" },
      { id: "co19-2", input: "B", expectedOutput: "Consonant", isHidden: false, label: "Sample Test 2" },
      { id: "co19-3", input: "O", expectedOutput: "Vowel", isHidden: true, label: "Hidden Test 3" },
      { id: "co19-4", input: "z", expectedOutput: "Consonant", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Normalize uppercase letters with `ch.lower()` first.",
      "Check membership with `in \"aeiou\"`.",
      'Print `"Vowel"` when True, else `"Consonant"`.',
      '1) `if ch.lower() in "aeiou": print("Vowel")`, 2) `else: print("Consonant")`.',
    ],
    solutionCode: `ch = input()
if ch.lower() in "aeiou":
    print("Vowel")
else:
    print("Consonant")`,
    solutionExplanation:
      "Converting to lowercase before checking `in \"aeiou\"` handles both lowercase and uppercase letters.",
  },
  {
    slug: "conditions-clamp-negative-to-zero",
    title: "Floor Negative Numbers to Zero",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Use a single `if` statement to clamp negative inputs to `0`.",
    problemStatement:
      "Read an integer `n`. If `n < 0`, reset `n = 0`. Otherwise keep `n` unchanged. Print `n`.",
    inputDescription: "An integer `n`.",
    outputDescription: "`0` if `n < 0`, otherwise `n`.",
    constraints: ["-10000 <= n <= 10000"],
    starterCode: `n = int(input())

# If n < 0, set n = 0

print(n)
`,
    testCases: [
      { id: "co20-1", input: "-15", expectedOutput: "0", isHidden: false, label: "Sample Test 1" },
      { id: "co20-2", input: "42", expectedOutput: "42", isHidden: false, label: "Sample Test 2" },
      { id: "co20-3", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "co20-4", input: "-1", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "You only need an `if` block here — no `else` is required!",
      "Write `if n < 0:` and indent `n = 0` inside it.",
      "Print `n` after the `if` block.",
      "1) `if n < 0: n = 0`, 2) `print(n)`.",
    ],
    solutionCode: `n = int(input())
if n < 0:
    n = 0
print(n)`,
    solutionExplanation:
      "A single `if` statement acts as a guard that modifies `n` only when the condition holds.",
  },
  {
    slug: "conditions-manual-abs",
    title: "Absolute Value Without abs()",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Compute the non-negative magnitude of an integer using `if`.",
    problemStatement:
      "Read an integer `n` and print its absolute value (distance from 0) using `if` logic without calling `abs()`.",
    inputDescription: "An integer `n`.",
    outputDescription: "Non-negative integer.",
    constraints: ["-100000 <= n <= 100000"],
    starterCode: `n = int(input())

# Flip sign if n is negative, then print
`,
    testCases: [
      { id: "co21-1", input: "-27", expectedOutput: "27", isHidden: false, label: "Sample Test 1" },
      { id: "co21-2", input: "19", expectedOutput: "19", isHidden: false, label: "Sample Test 2" },
      { id: "co21-3", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "co21-4", input: "-100", expectedOutput: "100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If `n < 0`, negating it (`-n`) makes it positive!",
      "If `n >= 0`, `n` stays unchanged.",
      "Write `if n < 0: n = -n` and `print(n)`.",
      "1) `if n < 0: n = -n`, 2) `print(n)`.",
    ],
    solutionCode: `n = int(input())
if n < 0:
    n = -n
print(n)`,
    solutionExplanation:
      "Flipping the sign only when `n < 0` replicates `abs(n)` using a single conditional branch.",
  },
  {
    slug: "conditions-right-angled-triangle",
    title: "Right-Angled Triangle Check",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Use Pythagoras' theorem in an `if-else` condition to test 3 sides.",
    problemStatement:
      "Read three positive integers `a`, `b`, `c` on separate lines (in any order). Print `Right Triangle` if the square of one side equals the sum of the squares of the other two, otherwise print `Not Right Triangle`.",
    inputDescription: "3 lines: positive integers `a`, `b`, `c`.",
    outputDescription: "`Right Triangle` or `Not Right Triangle`.",
    constraints: ["1 <= a, b, c <= 1000"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Check Pythagoras condition in any side order
`,
    testCases: [
      { id: "co22-1", input: "3\n4\n5", expectedOutput: "Right Triangle", isHidden: false, label: "Sample Test 1" },
      { id: "co22-2", input: "13\n5\n12", expectedOutput: "Right Triangle", isHidden: false, label: "Sample Test 2 (Unsorted)" },
      { id: "co22-3", input: "4\n5\n6", expectedOutput: "Not Right Triangle", isHidden: true, label: "Hidden Test 3" },
      { id: "co22-4", input: "8\n15\n17", expectedOutput: "Right Triangle", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The longest side could be `a`, `b`, OR `c`!",
      "Check `(a*a + b*b == c*c) or (a*a + c*c == b*b) or (b*b + c*c == a*a)`.",
      'Print `"Right Triangle"` if True, else `"Not Right Triangle"`.',
      '1) Combine the 3 squared equations with `or`, 2) Print result with `if-else`.',
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
if a * a + b * b == c * c or a * a + c * c == b * b or b * b + c * c == a * a:
    print("Right Triangle")
else:
    print("Not Right Triangle")`,
    solutionExplanation:
      "Testing all three hypotenuse possibilities with `or` works regardless of the order sides are given.",
  },
  {
    slug: "conditions-nested-atm-withdrawal",
    title: "ATM Withdrawal Validation (Nested if)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Validate multiple-of-100 rule and account balance using nested `if`.",
    problemStatement:
      "Read `balance` (int, Line 1) and withdrawal `amount` (int, Line 2). Check rules in order:\n1. If `amount <= 0` or `amount % 100 != 0` -> print `Invalid Amount`\n2. Otherwise (nested check): if `amount > balance` -> print `Insufficient Balance`, else print `Remaining: <balance - amount>`.",
    inputDescription: "Line 1: int `balance`. Line 2: int `amount`.",
    outputDescription: "`Invalid Amount`, `Insufficient Balance`, or `Remaining: <new_balance>`.",
    constraints: ["0 <= balance <= 100000", "-1000 <= amount <= 100000"],
    starterCode: `balance = int(input())
amount = int(input())

# Validate amount multiple of 100, then check balance
`,
    testCases: [
      { id: "co23-1", input: "2000\n500", expectedOutput: "Remaining: 1500", isHidden: false, label: "Sample Test 1" },
      { id: "co23-2", input: "1000\n250", expectedOutput: "Invalid Amount", isHidden: false, label: "Sample Test 2" },
      { id: "co23-3", input: "400\n500", expectedOutput: "Insufficient Balance", isHidden: true, label: "Hidden Test 3" },
      { id: "co23-4", input: "500\n0", expectedOutput: "Invalid Amount", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "First check `if amount <= 0 or amount % 100 != 0:`.",
      "Inside the `else:` block, nest another `if amount > balance:` check.",
      "If both checks pass, subtract `amount` from `balance`.",
      '1) Invalid check -> `Invalid Amount`, 2) Nested `amount > balance` -> `Insufficient Balance`, 3) Else -> `Remaining: {balance - amount}`.',
    ],
    solutionCode: `balance = int(input())
amount = int(input())
if amount <= 0 or amount % 100 != 0:
    print("Invalid Amount")
else:
    if amount > balance:
        print("Insufficient Balance")
    else:
        print(f"Remaining: {balance - amount}")`,
    solutionExplanation:
      "Nesting the balance check inside the valid-denomination branch ensures invalid amounts are rejected first.",
  },
  {
    slug: "conditions-nested-login-pin",
    title: "Two-Step Login Check (Nested if)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Verify username first, then verify PIN inside a nested `if` block.",
    problemStatement:
      'Read `username` (Line 1) and `pin` (Line 2).\n- If `username == "admin"`, check `pin`: if `pin == "1234"`, print `Access Granted`, otherwise print `Wrong PIN`.\n- If `username != "admin"`, print `Unknown User`.',
    inputDescription: "Line 1: `username`. Line 2: `pin`.",
    outputDescription: "`Access Granted`, `Wrong PIN`, or `Unknown User`.",
    constraints: ["Inputs are single-line strings."],
    starterCode: `username = input().strip()
pin = input().strip()

# Check username first, then pin inside nested if
`,
    testCases: [
      { id: "co24-1", input: "admin\n1234", expectedOutput: "Access Granted", isHidden: false, label: "Sample Test 1" },
      { id: "co24-2", input: "admin\n9999", expectedOutput: "Wrong PIN", isHidden: false, label: "Sample Test 2" },
      { id: "co24-3", input: "guest\n1234", expectedOutput: "Unknown User", isHidden: true, label: "Hidden Test 3" },
      { id: "co24-4", input: "user\n0000", expectedOutput: "Unknown User", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep `pin` as a string (`.strip()`) so leading zeros like `\"0000\"` stay intact!",
      "Outer `if username == \"admin\":` holds the inner `if pin == \"1234\":` check.",
      'Outer `else:` prints `"Unknown User"`.',
      '1) `if username == "admin":`, 2) nested `if pin == "1234": ... else: ...`, 3) outer `else: print("Unknown User")`.',
    ],
    solutionCode: `username = input().strip()
pin = input().strip()
if username == "admin":
    if pin == "1234":
        print("Access Granted")
    else:
        print("Wrong PIN")
else:
    print("Unknown User")`,
    solutionExplanation:
      "A nested `if-else` inside `username == \"admin\"` checks the PIN only when the user exists.",
  },
  {
    slug: "conditions-scholarship-compound",
    title: "Scholarship Eligibility Rules",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Hard",
    shortDescription: "Evaluate compound `and`/`or` scholarship criteria.",
    problemStatement:
      "Read `gpa` (`float`, Line 1), `attendance` (`int`, Line 2), and `family_income` (`int`, Line 3). A student is `Eligible` if:\n- `attendance >= 75`, AND\n- either `gpa >= 8.5` OR (`gpa >= 7.5` and `family_income <= 300000`).\nOtherwise print `Not Eligible`.",
    inputDescription: "Line 1: float `gpa`. Line 2: int `attendance`. Line 3: int `family_income`.",
    outputDescription: "`Eligible` or `Not Eligible`.",
    constraints: ["0 <= gpa <= 10", "0 <= attendance <= 100", "0 <= family_income <= 10000000"],
    starterCode: `gpa = float(input())
attendance = int(input())
family_income = int(input())

# Evaluate compound eligibility rules
`,
    testCases: [
      { id: "co25-1", input: "8.6\n80\n800000", expectedOutput: "Eligible", isHidden: false, label: "Sample Test 1 (Merit)" },
      { id: "co25-2", input: "7.8\n90\n250000", expectedOutput: "Eligible", isHidden: false, label: "Sample Test 2 (Need + GPA)" },
      { id: "co25-3", input: "9.2\n70\n100000", expectedOutput: "Not Eligible", isHidden: true, label: "Hidden Test 3 (Low attendance)" },
      { id: "co25-4", input: "7.8\n85\n500000", expectedOutput: "Not Eligible", isHidden: true, label: "Hidden Test 4 (High income)" },
    ],
    hints: [
      "Parentheses are critical when mixing `and` and `or`!",
      "`attendance >= 75` MUST be true in all cases.",
      "Combine: `if attendance >= 75 and (gpa >= 8.5 or (gpa >= 7.5 and family_income <= 300000)):`.",
      '1) Check compound condition with parentheses, 2) Print `"Eligible"` or `"Not Eligible"`.',
    ],
    solutionCode: `gpa = float(input())
attendance = int(input())
family_income = int(input())
if attendance >= 75 and (gpa >= 8.5 or (gpa >= 7.5 and family_income <= 300000)):
    print("Eligible")
else:
    print("Not Eligible")`,
    solutionExplanation:
      "Grouping `or` inside parentheses forces `attendance >= 75` to apply to both merit and need-based paths.",
  },
  // ===========================================================================
  // 12 ADDITIONAL DIVERSE if-elif-else LADDER QUESTIONS
  // ===========================================================================
  {
    slug: "conditions-ladder-traffic-signal",
    title: "Traffic Signal Action (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Map a traffic light color to Stop, Slow Down, Go, or Invalid Signal.",
    problemStatement:
      'Read a traffic light `color` string (case-insensitive) and print the driver action using `if-elif-else`:\n- `"red"` -> `Stop`\n- `"yellow"` -> `Slow Down`\n- `"green"` -> `Go`\n- Anything else -> `Invalid Signal`',
    inputDescription: "A string `color`.",
    outputDescription: "`Stop`, `Slow Down`, `Go`, or `Invalid Signal`.",
    constraints: ["1 <= len(color) <= 20"],
    starterCode: `color = input().strip().lower()

# Use if-elif-else on color
`,
    testCases: [
      { id: "co26-1", input: "Red", expectedOutput: "Stop", isHidden: false, label: "Sample Test 1" },
      { id: "co26-2", input: "yellow", expectedOutput: "Slow Down", isHidden: false, label: "Sample Test 2" },
      { id: "co26-3", input: "GREEN", expectedOutput: "Go", isHidden: true, label: "Hidden Test 3" },
      { id: "co26-4", input: "blue", expectedOutput: "Invalid Signal", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Normalize input with `.strip().lower()` so `'RED'` and `'red'` both match.",
      "Chain `if color == \"red\":`, `elif color == \"yellow\":`, `elif color == \"green\":`, `else:`.",
      'Check exact output casing: `"Slow Down"` and `"Invalid Signal"`.',
      '1) `color = input().strip().lower()`, 2) `if color == "red": print("Stop")`, 3) `elif` yellow/green, 4) `else: print("Invalid Signal")`.',
    ],
    solutionCode: `color = input().strip().lower()
if color == "red":
    print("Stop")
elif color == "yellow":
    print("Slow Down")
elif color == "green":
    print("Go")
else:
    print("Invalid Signal")`,
    solutionExplanation:
      "Normalizing case before an `if-elif-else` string dispatch handles any capitalization cleanly.",
  },
  {
    slug: "conditions-ladder-season-finder",
    title: "Season From Month Number (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Classify a month number (1–12) into Winter, Spring, Summer, or Autumn.",
    problemStatement:
      "Read an integer `month` and print the season:\n- `12, 1, 2` -> `Winter`\n- `3, 4, 5` -> `Spring`\n- `6, 7, 8` -> `Summer`\n- `9, 10, 11` -> `Autumn`\n- Anything else -> `Invalid Month`",
    inputDescription: "An integer `month`.",
    outputDescription: "`Winter`, `Spring`, `Summer`, `Autumn`, or `Invalid Month`.",
    constraints: ["-10 <= month <= 25"],
    starterCode: `month = int(input())

# Classify month into season using if-elif-else
`,
    testCases: [
      { id: "co27-1", input: "12", expectedOutput: "Winter", isHidden: false, label: "Sample Test 1" },
      { id: "co27-2", input: "4", expectedOutput: "Spring", isHidden: false, label: "Sample Test 2" },
      { id: "co27-3", input: "7", expectedOutput: "Summer", isHidden: true, label: "Hidden Test 3" },
      { id: "co27-4", input: "10", expectedOutput: "Autumn", isHidden: true, label: "Hidden Test 4" },
      { id: "co27-5", input: "15", expectedOutput: "Invalid Month", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Use `month in (12, 1, 2)` or `or` conditions in each branch.",
      "Cover all four season groups before the `else: print(\"Invalid Month\")` fallback.",
      "Do not forget negative or > 12 months should print `Invalid Month`.",
      "1) Check `(12, 1, 2)` -> Winter, `(3, 4, 5)` -> Spring, `(6, 7, 8)` -> Summer, `(9, 10, 11)` -> Autumn, `else` -> Invalid Month.",
    ],
    solutionCode: `month = int(input())
if month in (12, 1, 2):
    print("Winter")
elif month in (3, 4, 5):
    print("Spring")
elif month in (6, 7, 8):
    print("Summer")
elif month in (9, 10, 11):
    print("Autumn")
else:
    print("Invalid Month")`,
    solutionExplanation:
      "Using tuple membership `month in (...)` inside `if-elif-else` keeps multi-value branches readable.",
  },
  {
    slug: "conditions-ladder-shopping-discount",
    title: "Tiered Cart Discount (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Apply 0%, 10%, 15%, or 25% discount based on cart total.",
    problemStatement:
      "Read shopping cart `amount` (`float`). Apply a tiered discount using `if-elif-else`:\n- `amount < 500` -> `0%` discount\n- `500 <= amount < 1000` -> `10%` discount\n- `1000 <= amount < 2500` -> `15%` discount\n- `amount >= 2500` -> `25%` discount\nPrint the final payable amount formatted to 2 decimal places.",
    inputDescription: "A non-negative float `amount`.",
    outputDescription: "Final payable amount (`:.2f`).",
    constraints: ["0 <= amount <= 100000"],
    starterCode: `amount = float(input())

# Determine discount rate via if-elif-else and print final price
`,
    testCases: [
      { id: "co28-1", input: "400", expectedOutput: "400.00", isHidden: false, label: "Sample Test 1 (0%)" },
      { id: "co28-2", input: "500", expectedOutput: "450.00", isHidden: false, label: "Sample Test 2 (10%)" },
      { id: "co28-3", input: "1200", expectedOutput: "1020.00", isHidden: true, label: "Hidden Test 3 (15%)" },
      { id: "co28-4", input: "3000", expectedOutput: "2250.00", isHidden: true, label: "Hidden Test 4 (25%)" },
    ],
    hints: [
      "Set `rate` in each branch (`0.0`, `0.10`, `0.15`, `0.25`) using `< 500`, `< 1000`, `< 2500`, `else`.",
      "Compute `final_price = amount * (1 - rate)`.",
      'Print `f"{final_price:.2f}"`.',
      '1) Determine `rate` via `if-elif-else`, 2) `print(f"{amount * (1 - rate):.2f}")`.',
    ],
    solutionCode: `amount = float(input())
if amount < 500:
    rate = 0.0
elif amount < 1000:
    rate = 0.10
elif amount < 2500:
    rate = 0.15
else:
    rate = 0.25
final_price = amount * (1 - rate)
print(f"{final_price:.2f}")`,
    solutionExplanation:
      "Using the `if-elif-else` ladder to select `rate` avoids repeating the final calculation across every branch.",
  },
  {
    slug: "conditions-ladder-sign-and-parity",
    title: "Number Sign & Parity Classifier (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Classify an integer into Zero, Positive/Negative Even, or Positive/Negative Odd.",
    problemStatement:
      "Read an integer `n` and classify it into one of 5 categories:\n- `Zero` (if `n == 0`)\n- `Positive Even`\n- `Positive Odd`\n- `Negative Even`\n- `Negative Odd`",
    inputDescription: "An integer `n`.",
    outputDescription: "One of the 5 classification labels.",
    constraints: ["-100000 <= n <= 100000"],
    starterCode: `n = int(input())

# Classify into Zero, Positive Even/Odd, or Negative Even/Odd
`,
    testCases: [
      { id: "co29-1", input: "0", expectedOutput: "Zero", isHidden: false, label: "Sample Test 1" },
      { id: "co29-2", input: "14", expectedOutput: "Positive Even", isHidden: false, label: "Sample Test 2" },
      { id: "co29-3", input: "9", expectedOutput: "Positive Odd", isHidden: true, label: "Hidden Test 3" },
      { id: "co29-4", input: "-8", expectedOutput: "Negative Even", isHidden: true, label: "Hidden Test 4" },
      { id: "co29-5", input: "-11", expectedOutput: "Negative Odd", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "`0 % 2 == 0` is True, so check `if n == 0:` FIRST!",
      "Then check `elif n > 0 and n % 2 == 0:`, `elif n > 0:`, `elif n % 2 == 0:`, `else:`.",
      "The final two branches only run when `n < 0`.",
      "Order: 1) `n == 0`, 2) `n > 0 and even`, 3) `n > 0`, 4) `n % 2 == 0`, 5) `else`.",
    ],
    solutionCode: `n = int(input())
if n == 0:
    print("Zero")
elif n > 0 and n % 2 == 0:
    print("Positive Even")
elif n > 0:
    print("Positive Odd")
elif n % 2 == 0:
    print("Negative Even")
else:
    print("Negative Odd")`,
    solutionExplanation:
      "Checking `n == 0` at the top prevents zero from matching `Positive Even` or `Negative Even`.",
  },
  {
    slug: "conditions-ladder-richter-scale",
    title: "Earthquake Magnitude Scale (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Classify a Richter scale float into Micro, Minor, Moderate, Strong, or Major.",
    problemStatement:
      "Read an earthquake magnitude `mag` (`float`) and classify it:\n- `mag < 2.0` -> `Micro`\n- `2.0 <= mag < 4.0` -> `Minor`\n- `4.0 <= mag < 6.0` -> `Moderate`\n- `6.0 <= mag < 7.0` -> `Strong`\n- `mag >= 7.0` -> `Major`",
    inputDescription: "A non-negative float `mag`.",
    outputDescription: "`Micro`, `Minor`, `Moderate`, `Strong`, or `Major`.",
    constraints: ["0.0 <= mag <= 10.0"],
    starterCode: `mag = float(input())

# Classify Richter magnitude using if-elif-else
`,
    testCases: [
      { id: "co30-1", input: "1.5", expectedOutput: "Micro", isHidden: false, label: "Sample Test 1" },
      { id: "co30-2", input: "3.9", expectedOutput: "Minor", isHidden: false, label: "Sample Test 2" },
      { id: "co30-3", input: "4.0", expectedOutput: "Moderate", isHidden: true, label: "Hidden Test 3 (Boundary)" },
      { id: "co30-4", input: "6.5", expectedOutput: "Strong", isHidden: true, label: "Hidden Test 4" },
      { id: "co30-5", input: "7.8", expectedOutput: "Major", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Read `mag = float(input())`.",
      "Use ascending `<` checks: `< 2.0`, `< 4.0`, `< 6.0`, `< 7.0`, `else`.",
      "Notice `4.0` fails `< 4.0` and enters `Moderate`.",
      "1) `< 2.0` -> Micro, 2) `< 4.0` -> Minor, 3) `< 6.0` -> Moderate, 4) `< 7.0` -> Strong, 5) `else` -> Major.",
    ],
    solutionCode: `mag = float(input())
if mag < 2.0:
    print("Micro")
elif mag < 4.0:
    print("Minor")
elif mag < 6.0:
    print("Moderate")
elif mag < 7.0:
    print("Strong")
else:
    print("Major")`,
    solutionExplanation:
      "A clean ascending `<` ladder partitions decimal Richter readings into 5 named categories.",
  },
  {
    slug: "conditions-ladder-roman-numeral",
    title: "Integer to Roman (1–5) Ladder",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Convert integers 1 through 5 to Roman numerals I–V using `if-elif-else`.",
    problemStatement:
      "Read an integer `n` and print its Roman numeral if it is between `1` and `5` (`1->I`, `2->II`, `3->III`, `4->IV`, `5->V`), otherwise print `Out of Range`.",
    inputDescription: "An integer `n`.",
    outputDescription: "`I`, `II`, `III`, `IV`, `V`, or `Out of Range`.",
    constraints: ["-100 <= n <= 100"],
    starterCode: `n = int(input())

# Convert 1..5 to Roman numeral using if-elif-else
`,
    testCases: [
      { id: "co31-1", input: "4", expectedOutput: "IV", isHidden: false, label: "Sample Test 1" },
      { id: "co31-2", input: "2", expectedOutput: "II", isHidden: false, label: "Sample Test 2" },
      { id: "co31-3", input: "5", expectedOutput: "V", isHidden: true, label: "Hidden Test 3" },
      { id: "co31-4", input: "0", expectedOutput: "Out of Range", isHidden: true, label: "Hidden Test 4" },
      { id: "co31-5", input: "6", expectedOutput: "Out of Range", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Write exact equality branches `if n == 1:`, `elif n == 2:`, ..., `elif n == 5:`.",
      'Add `else: print("Out of Range")` at the bottom.',
      "Check uppercase Roman letters (`I`, `II`, `III`, `IV`, `V`).",
      "1) `n == 1` -> I ... `n == 5` -> V, 2) `else` -> Out of Range.",
    ],
    solutionCode: `n = int(input())
if n == 1:
    print("I")
elif n == 2:
    print("II")
elif n == 3:
    print("III")
elif n == 4:
    print("IV")
elif n == 5:
    print("V")
else:
    print("Out of Range")`,
    solutionExplanation:
      "Exact-match `elif` branches map discrete codes to labels with a safe `else` fallback.",
  },
  {
    slug: "conditions-ladder-battery-status",
    title: "Battery Level Status (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Easy",
    shortDescription: "Validate battery percentage (0–100) and classify into 5 charge states.",
    problemStatement:
      "Read integer battery percentage `pct` and print:\n- `pct < 0 or pct > 100` -> `Invalid`\n- `pct == 0` -> `Empty`\n- `1 <= pct <= 20` -> `Low`\n- `21 <= pct <= 80` -> `Normal`\n- `81 <= pct <= 99` -> `High`\n- `pct == 100` -> `Full`",
    inputDescription: "An integer `pct`.",
    outputDescription: "`Invalid`, `Empty`, `Low`, `Normal`, `High`, or `Full`.",
    constraints: ["-50 <= pct <= 150"],
    starterCode: `pct = int(input())

# Validate range 0..100 first, then classify battery status
`,
    testCases: [
      { id: "co32-1", input: "-5", expectedOutput: "Invalid", isHidden: false, label: "Sample Test 1" },
      { id: "co32-2", input: "0", expectedOutput: "Empty", isHidden: false, label: "Sample Test 2" },
      { id: "co32-3", input: "20", expectedOutput: "Low", isHidden: true, label: "Hidden Test 3" },
      { id: "co32-4", input: "55", expectedOutput: "Normal", isHidden: true, label: "Hidden Test 4" },
      { id: "co32-5", input: "95", expectedOutput: "High", isHidden: true, label: "Hidden Test 5" },
      { id: "co32-6", input: "100", expectedOutput: "Full", isHidden: true, label: "Hidden Test 6" },
    ],
    hints: [
      "Always check `pct < 0 or pct > 100` FIRST so `120` doesn't hit `else: Full`!",
      "Then check `pct == 0`, `pct <= 20`, `pct <= 80`, `pct <= 99`, and `else: Full`.",
      "Verify boundaries `20`, `80`, `99`, and `100`.",
      "Order: Invalid -> Empty -> Low -> Normal -> High -> Full.",
    ],
    solutionCode: `pct = int(input())
if pct < 0 or pct > 100:
    print("Invalid")
elif pct == 0:
    print("Empty")
elif pct <= 20:
    print("Low")
elif pct <= 80:
    print("Normal")
elif pct <= 99:
    print("High")
else:
    print("Full")`,
    solutionExplanation:
      "Validating out-of-range values first guarantees the remaining `<=` tiers only process `0..100`.",
  },
  {
    slug: "conditions-ladder-quadratic-roots",
    title: "Nature of Quadratic Roots (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Classify quadratic equation roots using discriminant `b^2 - 4ac`.",
    problemStatement:
      "Read integers `a`, `b`, `c` (`a != 0`) across 3 lines for `ax^2 + bx + c = 0`. Compute `d = b*b - 4*a*c` and print:\n- `d > 0` -> `Two Real Roots`\n- `d == 0` -> `One Real Root`\n- `d < 0` -> `Complex Roots`",
    inputDescription: "3 lines: integers `a`, `b`, `c`.",
    outputDescription: "`Two Real Roots`, `One Real Root`, or `Complex Roots`.",
    constraints: ["-100 <= a, b, c <= 100", "a != 0"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Compute discriminant d and classify using if-elif-else
`,
    testCases: [
      { id: "co33-1", input: "1\n-5\n6", expectedOutput: "Two Real Roots", isHidden: false, label: "Sample Test 1 (d > 0)" },
      { id: "co33-2", input: "1\n-4\n4", expectedOutput: "One Real Root", isHidden: false, label: "Sample Test 2 (d == 0)" },
      { id: "co33-3", input: "1\n2\n5", expectedOutput: "Complex Roots", isHidden: true, label: "Hidden Test 3 (d < 0)" },
      { id: "co33-4", input: "2\n4\n2", expectedOutput: "One Real Root", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Calculate `d = b * b - 4 * a * c` first.",
      "Branch into `if d > 0:`, `elif d == 0:`, `else:`.",
      "Do not take square root — only the sign of `d` matters!",
      "1) `d = b * b - 4 * a * c`, 2) `if d > 0: ... elif d == 0: ... else: ...`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
d = b * b - 4 * a * c
if d > 0:
    print("Two Real Roots")
elif d == 0:
    print("One Real Root")
else:
    print("Complex Roots")`,
    solutionExplanation:
      "A 3-way `if-elif-else` ladder on the discriminant `d` cleanly separates positive, zero, and negative cases.",
  },
  {
    slug: "conditions-ladder-parking-fee",
    title: "Vehicle Parking Fee Calculator (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Hard",
    shortDescription: "Calculate parking fees by vehicle type (`bike`, `car`, `truck`) and hours.",
    problemStatement:
      'Read `vehicle` (`str`, Line 1, lowercase) and `hours` (`int >= 1`, Line 2). Compute the integer parking fee:\n- `"bike"`: first 2 hours free (`0`), each extra hour `10`\n- `"car"`: first 2 hours flat `30`, each extra hour `20`\n- `"truck"`: `50` per hour for all hours\n- Any other vehicle -> print `Invalid Vehicle`',
    inputDescription: "Line 1: string `vehicle`. Line 2: int `hours`.",
    outputDescription: "Integer fee or `Invalid Vehicle`.",
    constraints: ["1 <= hours <= 48"],
    starterCode: `vehicle = input().strip().lower()
hours = int(input())

# Dispatch vehicle rules using if-elif-else
`,
    testCases: [
      { id: "co34-1", input: "bike\n2", expectedOutput: "0", isHidden: false, label: "Sample Test 1 (bike <= 2h)" },
      { id: "co34-2", input: "bike\n5", expectedOutput: "30", isHidden: false, label: "Sample Test 2 (bike > 2h)" },
      { id: "co34-3", input: "car\n4", expectedOutput: "70", isHidden: true, label: "Hidden Test 3 (car)" },
      { id: "co34-4", input: "truck\n3", expectedOutput: "150", isHidden: true, label: "Hidden Test 4 (truck)" },
      { id: "co34-5", input: "bus\n2", expectedOutput: "Invalid Vehicle", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "`extra = max(0, hours - 2)` avoids negative extra hours when `hours <= 2`!",
      'For `"bike"`, fee is `extra * 10`.',
      'For `"car"`, fee is `30 + extra * 20`.',
      'For `"truck"`, fee is `hours * 50`; `else: print("Invalid Vehicle")`.',
    ],
    solutionCode: `vehicle = input().strip().lower()
hours = int(input())
extra = max(0, hours - 2)
if vehicle == "bike":
    print(extra * 10)
elif vehicle == "car":
    print(30 + extra * 20)
elif vehicle == "truck":
    print(hours * 50)
else:
    print("Invalid Vehicle")`,
    solutionExplanation:
      "Combining an `if-elif-else` vehicle dispatcher with `max(0, hours - 2)` handles base and overtime hours cleanly.",
  },
  {
    slug: "conditions-ladder-compass-bearing",
    title: "Eight-Point Compass Direction (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Convert a compass degree (0–359) into North, East, South, West, or diagonals.",
    problemStatement:
      "Read an integer angle `deg` and print the compass direction:\n- `< 0` or `>= 360` -> `Invalid`\n- `0` -> `North`\n- `1..89` -> `North-East`\n- `90` -> `East`\n- `91..179` -> `South-East`\n- `180` -> `South`\n- `181..269` -> `South-West`\n- `270` -> `West`\n- `271..359` -> `North-West`",
    inputDescription: "An integer `deg`.",
    outputDescription: "Compass direction or `Invalid`.",
    constraints: ["-360 <= deg <= 720"],
    starterCode: `deg = int(input())

# Map degree 0..359 to 8 compass directions via if-elif-else
`,
    testCases: [
      { id: "co35-1", input: "0", expectedOutput: "North", isHidden: false, label: "Sample Test 1" },
      { id: "co35-2", input: "45", expectedOutput: "North-East", isHidden: false, label: "Sample Test 2" },
      { id: "co35-3", input: "180", expectedOutput: "South", isHidden: true, label: "Hidden Test 3" },
      { id: "co35-4", input: "225", expectedOutput: "South-West", isHidden: true, label: "Hidden Test 4" },
      { id: "co35-5", input: "270", expectedOutput: "West", isHidden: true, label: "Hidden Test 5" },
      { id: "co35-6", input: "360", expectedOutput: "Invalid", isHidden: true, label: "Hidden Test 6" },
    ],
    hints: [
      "Check `deg < 0 or deg >= 360` first!",
      "Then step clockwise: `== 0`, `< 90`, `== 90`, `< 180`, `== 180`, `< 270`, `== 270`, `else: North-West`.",
      "Notice alternating exact-angle checks (`==`) and `<` range checks works neatly clockwise.",
      "Follow clockwise order from `0` up to `359` after checking invalid bounds.",
    ],
    solutionCode: `deg = int(input())
if deg < 0 or deg >= 360:
    print("Invalid")
elif deg == 0:
    print("North")
elif deg < 90:
    print("North-East")
elif deg == 90:
    print("East")
elif deg < 180:
    print("South-East")
elif deg == 180:
    print("South")
elif deg < 270:
    print("South-West")
elif deg == 270:
    print("West")
else:
    print("North-West")`,
    solutionExplanation:
      "Alternating exact cardinal angles (`0, 90, 180, 270`) and `<` quadrant checks covers all 360 degrees cleanly.",
  },
  {
    slug: "conditions-ladder-password-strength",
    title: "Password Strength Grader (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Hard",
    shortDescription: "Grade a password as Weak, Medium, or Strong using length and character rules.",
    problemStatement:
      "Read a password string `pw` and classify its strength using `if-elif-else`:\n- If `len(pw) < 6` -> `Weak`\n- Else if `len(pw) >= 8` AND `pw` has at least one digit AND at least one uppercase letter -> `Strong`\n- Else if `pw` has at least one digit OR at least one uppercase letter -> `Medium`\n- Otherwise -> `Weak`",
    inputDescription: "A password string `pw`.",
    outputDescription: "`Weak`, `Medium`, or `Strong`.",
    constraints: ["1 <= len(pw) <= 50"],
    starterCode: `pw = input()
has_digit = any(c.isdigit() for c in pw)
has_upper = any(c.isupper() for c in pw)

# Classify pw as Weak, Medium, or Strong
`,
    testCases: [
      { id: "co36-1", input: "Ab1", expectedOutput: "Weak", isHidden: false, label: "Sample Test 1 (Too short)" },
      { id: "co36-2", input: "PyVision9", expectedOutput: "Strong", isHidden: false, label: "Sample Test 2" },
      { id: "co36-3", input: "python9", expectedOutput: "Medium", isHidden: true, label: "Hidden Test 3" },
      { id: "co36-4", input: "password123", expectedOutput: "Medium", isHidden: true, label: "Hidden Test 4 (No uppercase)" },
      { id: "co36-5", input: "onlylowercase", expectedOutput: "Weak", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Check `len(pw) < 6` first so short strings like `\"Ab1\"` cannot pass `Medium`!",
      "Check `Strong` (`len(pw) >= 8 and has_digit and has_upper`) BEFORE `Medium`.",
      "`Medium` checks `elif has_digit or has_upper:`.",
      '1) `< 6` -> Weak, 2) `>= 8 and has_digit and has_upper` -> Strong, 3) `has_digit or has_upper` -> Medium, 4) `else` -> Weak.',
    ],
    solutionCode: `pw = input()
has_digit = any(c.isdigit() for c in pw)
has_upper = any(c.isupper() for c in pw)
if len(pw) < 6:
    print("Weak")
elif len(pw) >= 8 and has_digit and has_upper:
    print("Strong")
elif has_digit or has_upper:
    print("Medium")
else:
    print("Weak")`,
    solutionExplanation:
      "Ordering strict length/complexity rules ahead of partial rules ensures passwords are graded accurately.",
  },
  {
    slug: "conditions-ladder-rock-paper-scissors",
    title: "Rock Paper Scissors Judge (if-elif-else)",
    topic: "Conditions",
    questionType: "coding",
    moduleId: 5,
    difficulty: "Medium",
    shortDescription: "Determine Draw, Player 1 Wins, Player 2 Wins, or Invalid Move.",
    problemStatement:
      'Read two moves `p1` (Line 1) and `p2` (Line 2) in lowercase (`"rock"`, `"paper"`, or `"scissors"`). Print:\n- `Invalid Move` if either move is not one of the three valid choices\n- `Draw` if `p1 == p2`\n- `Player 1 Wins` if `p1` beats `p2`\n- `Player 2 Wins` otherwise',
    inputDescription: "Line 1: string `p1`. Line 2: string `p2`.",
    outputDescription: "`Invalid Move`, `Draw`, `Player 1 Wins`, or `Player 2 Wins`.",
    constraints: ["Inputs are single words."],
    starterCode: `p1 = input().strip().lower()
p2 = input().strip().lower()

# Judge the Rock-Paper-Scissors round using if-elif-else
`,
    testCases: [
      { id: "co37-1", input: "rock\nscissors", expectedOutput: "Player 1 Wins", isHidden: false, label: "Sample Test 1" },
      { id: "co37-2", input: "paper\npaper", expectedOutput: "Draw", isHidden: false, label: "Sample Test 2" },
      { id: "co37-3", input: "rock\npaper", expectedOutput: "Player 2 Wins", isHidden: true, label: "Hidden Test 3" },
      { id: "co37-4", input: "lizard\nrock", expectedOutput: "Invalid Move", isHidden: true, label: "Hidden Test 4" },
      { id: "co37-5", input: "scissors\npaper", expectedOutput: "Player 1 Wins", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      'Check validity FIRST: `valid = ("rock", "paper", "scissors")`; `if p1 not in valid or p2 not in valid:`.',
      "Otherwise `'lizard'` vs `'lizard'` would wrongly print `Draw`!",
      "Next check `elif p1 == p2:` for `Draw`.",
      "Then check the 3 winning combinations for `p1` (`rock > scissors`, `scissors > paper`, `paper > rock`), else `Player 2 Wins`.",
    ],
    solutionCode: `p1 = input().strip().lower()
p2 = input().strip().lower()
valid = ("rock", "paper", "scissors")
if p1 not in valid or p2 not in valid:
    print("Invalid Move")
elif p1 == p2:
    print("Draw")
elif (p1 == "rock" and p2 == "scissors") or (p1 == "scissors" and p2 == "paper") or (p1 == "paper" and p2 == "rock"):
    print("Player 1 Wins")
else:
    print("Player 2 Wins")`,
    solutionExplanation:
      "Validating moves before equality and win rules guarantees invalid inputs never cause a false Draw or Win.",
  },
];
