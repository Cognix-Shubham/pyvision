import type { PracticeQuestion } from "@/lib/evaluator";

export const DATA_TYPES_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "datatypes-string-to-int-sum",
    title: "Convert Text Numbers & Add",
    topic: "Data Types",
    difficulty: "Easy",
    shortDescription:
      "Convert two string inputs to integers and print their numeric sum.",
    problemStatement:
      "Two numbers arrive as text from `input()`. Without converting them, `+` joins them as text instead of adding! Convert them with `int()` and print their true sum.",
    inputDescription: "Line 1: integer string. Line 2: integer string.",
    outputDescription: "Sum of the two integers.",
    constraints: ["-10000 <= a, b <= 10000"],
    starterCode: `a_text = input()
b_text = input()

# Convert to int and print sum
`,
    testCases: [
      { id: "dt1-1", input: "12\n8", expectedOutput: "20", isHidden: false, label: "Sample Test 1" },
      { id: "dt1-2", input: "100\n250", expectedOutput: "350", isHidden: false, label: "Sample Test 2" },
      { id: "dt1-3", input: "-5\n15", expectedOutput: "10", isHidden: true, label: "Hidden Test 3" },
      { id: "dt1-4", input: "0\n0", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`input()` returns strings — `\"12\" + \"8\"` would give `\"128\"`!",
      "Convert both values using `int(a_text)` and `int(b_text)`.",
      "Write `total = int(a_text) + int(b_text)`.",
      "1) `a = int(a_text)`, 2) `b = int(b_text)`, 3) `print(a + b)`.",
    ],
    solutionCode: `a_text = input()
b_text = input()
print(int(a_text) + int(b_text))`,
    solutionExplanation:
      "`int()` converts numeric text into real integers so `+` performs addition instead of string concatenation.",
  },
  {
    slug: "datatypes-float-bill",
    title: "Decimal Price Total",
    topic: "Data Types",
    difficulty: "Easy",
    shortDescription:
      "Multiply a float unit price by an integer quantity and print the total.",
    problemStatement:
      "Line 1 gives an item's decimal price (`float`) and Line 2 gives the quantity (`int`). Calculate and print the total cost.",
    inputDescription: "Line 1: float price. Line 2: integer quantity.",
    outputDescription: "Total cost (float).",
    constraints: ["0 < price <= 10000", "1 <= qty <= 1000"],
    starterCode: `price = float(input())
qty = int(input())

# Print total cost
`,
    testCases: [
      { id: "dt2-1", input: "12.5\n4", expectedOutput: "50.0", isHidden: false, label: "Sample Test 1" },
      { id: "dt2-2", input: "9.25\n2", expectedOutput: "18.5", isHidden: false, label: "Sample Test 2" },
      { id: "dt2-3", input: "10.0\n3", expectedOutput: "30.0", isHidden: true, label: "Hidden Test 3" },
      { id: "dt2-4", input: "4.5\n5", expectedOutput: "22.5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Decimal inputs require `float()`, not `int()`.",
      "`price` is a float and `qty` is an int — multiplying them produces a `float`.",
      "Write `print(price * qty)`.",
      "1) `price = float(input())`, 2) `qty = int(input())`, 3) `print(price * qty)`.",
    ],
    solutionCode: `price = float(input())
qty = int(input())
print(price * qty)`,
    solutionExplanation:
      "`float()` converts decimal text to a floating-point number, and `float * int` always returns a `float`.",
  },
  {
    slug: "datatypes-string-length",
    title: "Text Length Check",
    topic: "Data Types",
    difficulty: "Easy",
    shortDescription:
      "Print the total character length of an input string using `len()`.",
    problemStatement:
      "Read a word or sentence as input and print how many characters it contains (including spaces).",
    inputDescription: "A string on one line.",
    outputDescription: "Character count (integer).",
    constraints: ["1 <= len(text) <= 500"],
    starterCode: `text = input()

# Print number of characters in text
`,
    testCases: [
      { id: "dt3-1", input: "Python", expectedOutput: "6", isHidden: false, label: "Sample Test 1" },
      { id: "dt3-2", input: "Hi AI", expectedOutput: "5", isHidden: false, label: "Sample Test 2" },
      { id: "dt3-3", input: "A", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "dt3-4", input: "PyVision 2026", expectedOutput: "13", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Python has a built-in function to count characters in a string.",
      "The function is named `len`.",
      "Write `print(len(text))`.",
      "1) `text = input()`, 2) `print(len(text))`.",
    ],
    solutionCode: `text = input()
print(len(text))`,
    solutionExplanation:
      "`len(text)` counts every character inside a string (including spaces and digits) and returns an integer.",
  },
  {
    slug: "datatypes-boolean-adult",
    title: "Boolean Threshold Check",
    topic: "Data Types",
    difficulty: "Medium",
    shortDescription:
      "Read an integer age and print `True` or `False` for `age >= 18`.",
    problemStatement:
      "Read a user's `age` (integer). Without writing `if-else`, use a Boolean comparison expression to print whether `age >= 18` (`True` or `False`).",
    inputDescription: "An integer `age`.",
    outputDescription: "`True` if age is 18 or older, else `False`.",
    constraints: ["0 <= age <= 120"],
    starterCode: `age = int(input())

# Store boolean result and print it
`,
    testCases: [
      { id: "dt4-1", input: "20", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "dt4-2", input: "16", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "dt4-3", input: "18", expectedOutput: "True", isHidden: true, label: "Hidden Test 3 (Boundary)" },
      { id: "dt4-4", input: "17", expectedOutput: "False", isHidden: true, label: "Hidden Test 4 (Boundary)" },
    ],
    hints: [
      "Comparison operators directly return `True` or `False` (Boolean).",
      "Age 18 is included, so use `>=` instead of `>`.",
      "Write `is_adult = age >= 18` and print it.",
      "1) `age = int(input())`, 2) `is_adult = age >= 18`, 3) `print(is_adult)`.",
    ],
    solutionCode: `age = int(input())
is_adult = age >= 18
print(is_adult)`,
    solutionExplanation:
      "`age >= 18` evaluates straight to a `bool` (`True` or `False`), which can be printed directly.",
  },
  {
    slug: "datatypes-double-number-message",
    title: "Convert, Double, and Join Text",
    topic: "Data Types",
    difficulty: "Hard",
    shortDescription:
      "Convert a digit string to int, double it, and join it back with text using str().",
    problemStatement:
      "Line 1 gives an integer as text (e.g. `\"15\"`). Convert it with `int()`, double it (`* 2`), and print the exact message `Double is <value>`.",
    inputDescription: "An integer string.",
    outputDescription: "`Double is <value>`",
    constraints: ["-1000 <= number <= 1000"],
    starterCode: `num_str = input()

# Convert to int, double it, and print "Double is <value>"
`,
    testCases: [
      { id: "dt5-1", input: "15", expectedOutput: "Double is 30", isHidden: false, label: "Sample Test 1" },
      { id: "dt5-2", input: "7", expectedOutput: "Double is 14", isHidden: false, label: "Sample Test 2" },
      { id: "dt5-3", input: "0", expectedOutput: "Double is 0", isHidden: true, label: "Hidden Test 3" },
      { id: "dt5-4", input: "-8", expectedOutput: "Double is -16", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Using `* 2` on a string repeats it (`\"15\" * 2` = `\"1515\"`)! Convert with `int()` first.",
      "After doubling, use `str()` or an f-string to combine it with text.",
      '`ans = int(num_str) * 2` and `print("Double is " + str(ans))`.',
      '1) `num = int(num_str)`, 2) `doubled = num * 2`, 3) `print("Double is " + str(doubled))`.',
    ],
    solutionCode: `num_str = input()
doubled = int(num_str) * 2
print("Double is " + str(doubled))`,
    solutionExplanation:
      "Converting with `int(num_str)` allows numeric doubling, and `str(doubled)` converts the result back into text for `+` concatenation.",
  },
  {
    slug: "datatypes-bool-positive-count",
    title: "Count Positives Using Booleans",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Convert comparison booleans to integers by adding `True`/`False` values.",
    problemStatement:
      "Read three integers `a`, `b`, `c` on separate lines. In Python, `True` equals `1` and `False` equals `0` in arithmetic. Without using `if`, compute `(a > 0) + (b > 0) + (c > 0)` and print how many are strictly positive.",
    inputDescription: "3 lines: integers `a`, `b`, `c`.",
    outputDescription: "Count of positive integers (0 to 3).",
    constraints: ["-1000 <= a, b, c <= 1000"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())

# Add boolean comparisons (a > 0) + (b > 0) + (c > 0)
`,
    testCases: [
      { id: "dt6-1", input: "5\n-2\n9", expectedOutput: "2", isHidden: false, label: "Sample Test 1" },
      { id: "dt6-2", input: "0\n-1\n-5", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "dt6-3", input: "1\n2\n3", expectedOutput: "3", isHidden: true, label: "Hidden Test 3" },
      { id: "dt6-4", input: "0\n4\n0", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember `bool` is a subclass of `int` in Python (`True == 1`, `False == 0`).",
      "`(a > 0)` produces `True` or `False`.",
      "Adding three booleans counts how many are `True`!",
      "1) `count = (a > 0) + (b > 0) + (c > 0)`, 2) `print(count)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
count = (a > 0) + (b > 0) + (c > 0)
print(count)`,
    solutionExplanation:
      "Because `bool` inherits from `int` (`True` is `1` and `False` is `0`), summing boolean conditions directly counts matches.",
  },
  {
    slug: "datatypes-float-truncate-round",
    title: "Truncate vs Round a Float",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Compare `int(x)` truncation against `round(x)` rounding.",
    problemStatement:
      "Read a positive decimal number `x` (`float`). Print `<int(x)> <round(x)>` separated by a space to see the difference between truncating and rounding.",
    inputDescription: "A positive float `x`.",
    outputDescription: "`<int(x)> <round(x)>`",
    constraints: ["0 <= x <= 10000"],
    starterCode: `x = float(input())

# Print int(x) and round(x) separated by a space
`,
    testCases: [
      { id: "dt7-1", input: "4.8", expectedOutput: "4 5", isHidden: false, label: "Sample Test 1" },
      { id: "dt7-2", input: "7.2", expectedOutput: "7 7", isHidden: false, label: "Sample Test 2" },
      { id: "dt7-3", input: "9.99", expectedOutput: "9 10", isHidden: true, label: "Hidden Test 3" },
      { id: "dt7-4", input: "0.6", expectedOutput: "0 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`int(4.8)` drops the `.8` and gives `4`.",
      "`round(4.8)` rounds to the nearest integer `5`.",
      "Print both with `print(int(x), round(x))`.",
      "1) `x = float(input())`, 2) `print(int(x), round(x))`.",
    ],
    solutionCode: `x = float(input())
print(int(x), round(x))`,
    solutionExplanation:
      "`int()` truncates toward zero while `round()` rounds to the nearest whole number.",
  },
  {
    slug: "datatypes-string-multiplier",
    title: "Repeat String N Times",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Multiply a `str` by an `int` to repeat text.",
    problemStatement:
      "Read a `pattern` (`str`, Line 1) and a positive integer `times` (`int`, Line 2). Repeat `pattern` `times` times using `*` and print the resulting string.",
    inputDescription: "Line 1: string `pattern`. Line 2: integer `times`.",
    outputDescription: "Repeated string.",
    constraints: ["1 <= times <= 20"],
    starterCode: `pattern = input()
times = int(input())

# Repeat pattern 'times' times
`,
    testCases: [
      { id: "dt8-1", input: "*\n5", expectedOutput: "*****", isHidden: false, label: "Sample Test 1" },
      { id: "dt8-2", input: "Ha\n3", expectedOutput: "HaHaHa", isHidden: false, label: "Sample Test 2" },
      { id: "dt8-3", input: "Py\n4", expectedOutput: "PyPyPyPy", isHidden: true, label: "Hidden Test 3" },
      { id: "dt8-4", input: "-=\n2", expectedOutput: "-=-=", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`times` must be converted to `int`, while `pattern` stays a `str`.",
      "In Python, `str * int` repeats the string.",
      "Write `print(pattern * times)`.",
      "1) `pattern = input()`, `times = int(input())`, 2) `print(pattern * times)`.",
    ],
    solutionCode: `pattern = input()
times = int(input())
print(pattern * times)`,
    solutionExplanation:
      "Multiplying a `str` by an `int` repeats the text; multiplying two `str` values would raise a `TypeError`.",
  },
  {
    slug: "datatypes-string-vs-int-equality",
    title: "Numeric Equality After int() Cast",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Easy",
    shortDescription: "Compare two digit strings as integers (`007` vs `7`) and print `True` or `False`.",
    problemStatement:
      "Read two digit strings `s1` and `s2` on separate lines (for example `\"007\"` and `\"7\"`). Convert both to `int` and print whether their numeric values are equal (`True` or `False`).",
    inputDescription: "Line 1: digit string `s1`. Line 2: digit string `s2`.",
    outputDescription: "`True` or `False`.",
    constraints: ["Both strings represent valid integers."],
    starterCode: `s1 = input()
s2 = input()

# Print True if int(s1) == int(s2), else False
`,
    testCases: [
      { id: "dt9-1", input: "007\n7", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "dt9-2", input: "12\n21", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "dt9-3", input: "00\n0", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "dt9-4", input: "-5\n5", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "As strings, `\"007\" == \"7\"` is `False` because of the leading zeros!",
      "Convert both with `int()` before comparing with `==`.",
      "Write `print(int(s1) == int(s2))`.",
      "1) `s1 = input()`, `s2 = input()`, 2) `print(int(s1) == int(s2))`.",
    ],
    solutionCode: `s1 = input()
s2 = input()
print(int(s1) == int(s2))`,
    solutionExplanation:
      "`int(\"007\")` strips leading zeros to become `7`, making numeric equality `True`.",
  },
  {
    slug: "datatypes-char-to-ascii",
    title: "Character to ASCII Code",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription: "Use `ord()` to print the integer Unicode/ASCII code of a character.",
    problemStatement:
      "Read a single character `ch` and print its integer character code using Python's built-in `ord()` function.",
    inputDescription: "A single character `ch`.",
    outputDescription: "Integer Unicode/ASCII code.",
    constraints: ["len(ch) == 1"],
    starterCode: `ch = input()

# Print integer character code of ch
`,
    testCases: [
      { id: "dt10-1", input: "A", expectedOutput: "65", isHidden: false, label: "Sample Test 1" },
      { id: "dt10-2", input: "a", expectedOutput: "97", isHidden: false, label: "Sample Test 2" },
      { id: "dt10-3", input: "0", expectedOutput: "48", isHidden: true, label: "Hidden Test 3" },
      { id: "dt10-4", input: "Z", expectedOutput: "90", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`ord()` takes a 1-character string and returns its integer code point.",
      "Notice `'A'` is 65 and `'a'` is 97.",
      "Write `print(ord(ch))`.",
      "1) `ch = input()`, 2) `print(ord(ch))`.",
    ],
    solutionCode: `ch = input()
print(ord(ch))`,
    solutionExplanation:
      "`ord()` converts a single character string into its underlying integer code point.",
  },
  {
    slug: "datatypes-ascii-to-char",
    title: "ASCII Code to Character",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription: "Convert an integer code to its character using `chr()`.",
    problemStatement:
      "Read an integer `code` (65 to 122) and print its corresponding character using Python's built-in `chr()` function.",
    inputDescription: "An integer `code`.",
    outputDescription: "Single character string.",
    constraints: ["65 <= code <= 122"],
    starterCode: `code = int(input())

# Convert integer code to character
`,
    testCases: [
      { id: "dt11-1", input: "65", expectedOutput: "A", isHidden: false, label: "Sample Test 1" },
      { id: "dt11-2", input: "122", expectedOutput: "z", isHidden: false, label: "Sample Test 2" },
      { id: "dt11-3", input: "99", expectedOutput: "c", isHidden: true, label: "Hidden Test 3" },
      { id: "dt11-4", input: "77", expectedOutput: "M", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`chr()` expects an `int`, so convert input with `int(input())` first.",
      "Passing a string to `chr()` raises `TypeError`.",
      "Write `print(chr(code))`.",
      "1) `code = int(input())`, 2) `print(chr(code))`.",
    ],
    solutionCode: `code = int(input())
print(chr(code))`,
    solutionExplanation:
      "`chr()` is the inverse of `ord()` — it converts an integer code point back into a character.",
  },
  {
    slug: "datatypes-truthy-nonblank-check",
    title: "Boolean Non-Empty Input Check",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription: "Use `bool()` after `.strip()` to check if input contains non-space text.",
    problemStatement:
      "Read a line `text` with `input()`. Strip surrounding spaces and print `bool(text.strip())` (`True` if any non-whitespace character exists, `False` if blank/spaces only).",
    inputDescription: "A line of text (possibly only spaces).",
    outputDescription: "`True` or `False`.",
    constraints: ["Line contains at least 1 character (may be spaces)."],
    starterCode: `text = input()

# Print bool(text.strip())
`,
    testCases: [
      { id: "dt12-1", input: "Python", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "dt12-2", input: "   ", expectedOutput: "False", isHidden: false, label: "Sample Test 2 (Spaces only)" },
      { id: "dt12-3", input: "  hi  ", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "dt12-4", input: " ", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A string of spaces `\"   \"` has `bool(\"   \") == True` because its length is 3!",
      "Calling `.strip()` turns space-only strings into `\"\"`.",
      "`bool(\"\")` is `False`.",
      "1) `text = input()`, 2) `print(bool(text.strip()))`.",
    ],
    solutionCode: `text = input()
print(bool(text.strip()))`,
    solutionExplanation:
      "Any non-empty string is truthy in Python, so `.strip()` must remove whitespace before converting to `bool`.",
  },
  {
    slug: "datatypes-mixed-type-tag",
    title: "Combine String, Int, and Float",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Medium",
    shortDescription: "Convert `int` and `float` inputs and format a mixed-type product label.",
    problemStatement:
      "Read `item` (str, Line 1), `qty` (int, Line 2), and `rating` (float, Line 3). Print `<item> x<qty> (<rating>)` (for example, `Book x2 (4.5)`).",
    inputDescription: "Line 1: str `item`. Line 2: int `qty`. Line 3: float `rating`.",
    outputDescription: "`<item> x<qty> (<rating>)`",
    constraints: ["1 <= qty <= 99", "0.0 <= rating <= 5.0"],
    starterCode: `item = input()
qty = int(input())
rating = float(input())

# Print <item> x<qty> (<rating>)
`,
    testCases: [
      { id: "dt13-1", input: "Book\n2\n4.5", expectedOutput: "Book x2 (4.5)", isHidden: false, label: "Sample Test 1" },
      { id: "dt13-2", input: "Pen\n10\n4.0", expectedOutput: "Pen x10 (4.0)", isHidden: false, label: "Sample Test 2" },
      { id: "dt13-3", input: "Lamp\n1\n3.8", expectedOutput: "Lamp x1 (3.8)", isHidden: true, label: "Hidden Test 3" },
      { id: "dt13-4", input: "Mouse\n3\n5", expectedOutput: "Mouse x3 (5.0)", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Notice `5` read via `float(input())` prints as `5.0`.",
      "If using `+` concatenation, wrap `str(qty)` and `str(rating)`.",
      'Or use an f-string: `print(f"{item} x{qty} ({rating})")`.',
      '1) Read `item, qty, rating`, 2) `print(f"{item} x{qty} ({rating})")`.',
    ],
    solutionCode: `item = input()
qty = int(input())
rating = float(input())
print(f"{item} x{qty} ({rating})")`,
    solutionExplanation:
      "Converting `qty` to `int` and `rating` to `float` ensures standard Python numeric formatting (`5` -> `5.0`).",
  },
  {
    slug: "datatypes-three-digit-product",
    title: "Product of Three String Digits",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Hard",
    shortDescription: "Extract 3 characters from a digit string, cast each to `int`, and multiply.",
    problemStatement:
      "Read a 3-digit string `code` (e.g. `\"245\"`). Extract `code[0]`, `code[1]`, and `code[2]`, convert each character to `int()`, and print their product.",
    inputDescription: "A 3-character string of digits.",
    outputDescription: "Integer product of the 3 digits.",
    constraints: ["len(code) == 3", "All characters are digits '0'..'9'."],
    starterCode: `code = input()

# Convert code[0], code[1], code[2] to int and print their product
`,
    testCases: [
      { id: "dt14-1", input: "245", expectedOutput: "40", isHidden: false, label: "Sample Test 1" },
      { id: "dt14-2", input: "109", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "dt14-3", input: "999", expectedOutput: "729", isHidden: true, label: "Hidden Test 3" },
      { id: "dt14-4", input: "321", expectedOutput: "6", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep `code` as a string so you can index `code[0]`, `code[1]`, `code[2]`!",
      "Convert each character separately: `int(code[0]) * int(code[1]) * int(code[2])`.",
      "Do NOT convert `code` to `int` before indexing (integers are not subscriptable).",
      "1) `ans = int(code[0]) * int(code[1]) * int(code[2])`, 2) `print(ans)`.",
    ],
    solutionCode: `code = input()
ans = int(code[0]) * int(code[1]) * int(code[2])
print(ans)`,
    solutionExplanation:
      "Keeping the input as `str` lets you access individual character positions before converting each digit to `int`.",
  },
  {
    slug: "datatypes-binary-to-decimal",
    title: "Binary String to Decimal Int",
    topic: "Data Types",
    questionType: "coding",
    moduleId: 2,
    difficulty: "Hard",
    shortDescription: "Convert a base-2 binary string to a decimal integer using `int(b, 2)`.",
    problemStatement:
      "Read a binary string `b` consisting of `'0'` and `'1'` characters (e.g. `\"1011\"`). Convert it into a base-10 integer using `int(b, 2)` and print the result.",
    inputDescription: "A non-empty binary string `b`.",
    outputDescription: "Base-10 integer value.",
    constraints: ["1 <= len(b) <= 16"],
    starterCode: `b = input()

# Convert binary string b to base-10 integer
`,
    testCases: [
      { id: "dt15-1", input: "1011", expectedOutput: "11", isHidden: false, label: "Sample Test 1" },
      { id: "dt15-2", input: "1000", expectedOutput: "8", isHidden: false, label: "Sample Test 2" },
      { id: "dt15-3", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "dt15-4", input: "11111111", expectedOutput: "255", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`int()` accepts an optional second argument specifying the number base.",
      "Pass `2` as the base: `int(b, 2)`.",
      "Keep `b` as a string (not `int(input())`) when passing it to `int(b, 2)`!",
      "1) `b = input()`, 2) `print(int(b, 2))`.",
    ],
    solutionCode: `b = input()
print(int(b, 2))`,
    solutionExplanation:
      "`int(text, base)` parses strings in bases other than 10 — base `2` converts binary directly to decimal.",
  },
];
