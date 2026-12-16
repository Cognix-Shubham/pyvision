import type { PracticeQuestion } from "@/lib/evaluator";

export const PATTERN_QUESTIONS: PracticeQuestion[] = [
  // =========================================================================
  // LEVEL 1: BASIC SOLID & SIMPLE TRIANGLE PATTERNS (EASY - 7 QUESTIONS)
  // =========================================================================
  {
    slug: "pattern-solid-star-square",
    title: "Solid Square of Stars",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Easy",
    shortDescription: "Print an `n x n` solid square grid of `*` characters.",
    problemStatement:
      "Read a positive integer `n` and print `n` rows, where each row contains `n` asterisks `*` with no spaces between them.",
    inputDescription: "A single positive integer `n`.",
    outputDescription: "`n` lines, each containing `n` `*` characters.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Print an n x n square of *
`,
    testCases: [
      { id: "pat1-1", input: "3", expectedOutput: "***\n***\n***", isHidden: false, label: "Sample Test 1" },
      { id: "pat1-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat1-3", input: "4", expectedOutput: "****\n****\n****\n****", isHidden: true, label: "Hidden Test 3" },
      { id: "pat1-4", input: "5", expectedOutput: "*****\n*****\n*****\n*****\n*****", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "You need `n` identical rows.",
      "Outer loop runs `n` times: `for _ in range(n):`.",
      "Inside the loop, print `n` stars either using an inner loop or `'*' * n`.",
      "1) `for _ in range(n): print('*' * n)`.",
    ],
    solutionCode: `n = int(input())
for _ in range(n):
    row = ""
    for _ in range(n):
        row += "*"
    print(row)`,
    solutionExplanation:
      "The outer loop repeats `n` times for the rows, and the inner loop builds a string of `n` stars for each row.",
  },
  {
    slug: "pattern-solid-rectangle-stars",
    title: "Solid Rectangle of Stars",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Easy",
    shortDescription: "Print a solid rectangle of stars with `rows` rows and `cols` columns.",
    problemStatement:
      "Read two positive integers: `rows` (Line 1) and `cols` (Line 2). Print a rectangle of `rows` lines where every line has `cols` asterisks `*` (no spaces).",
    inputDescription: "Two integers `rows` and `cols` on separate lines.",
    outputDescription: "`rows` lines, each with `cols` `*` characters.",
    constraints: ["1 <= rows <= 20", "1 <= cols <= 20"],
    starterCode: `rows = int(input())
cols = int(input())

# Print rows lines with cols stars each
`,
    testCases: [
      { id: "pat2-1", input: "3\n5", expectedOutput: "*****\n*****\n*****", isHidden: false, label: "Sample Test 1" },
      { id: "pat2-2", input: "2\n2", expectedOutput: "**\n**", isHidden: false, label: "Sample Test 2" },
      { id: "pat2-3", input: "4\n1", expectedOutput: "*\n*\n*\n*", isHidden: true, label: "Hidden Test 3" },
      { id: "pat2-4", input: "1\n6", expectedOutput: "******", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The outer loop controls `rows`, and the inner loop controls `cols`.",
      "Use `for _ in range(rows):` as the outer loop.",
      "Build `cols` stars in the inner loop before calling `print()`.",
      "1) Loop `rows` times, 2) Print `'*' * cols` on each iteration.",
    ],
    solutionCode: `rows = int(input())
cols = int(input())
for _ in range(rows):
    line = ""
    for _ in range(cols):
        line += "*"
    print(line)`,
    solutionExplanation:
      "Separating `rows` (outer loop) and `cols` (inner loop) lets you print rectangular grids of any dimensions.",
  },
  {
    slug: "pattern-inverted-star-triangle",
    title: "Inverted Right-Angled Star Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Easy",
    shortDescription: "Print an upside-down star triangle from `n` stars down to `1`.",
    problemStatement:
      "Read a positive integer `n` and print `n` rows where the first row has `n` stars `*`, the second row has `n - 1` stars, and the last row has `1` star.",
    inputDescription: "A single positive integer `n`.",
    outputDescription: "`n` lines forming an inverted star triangle.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Print n stars down to 1 star
`,
    testCases: [
      { id: "pat3-1", input: "4", expectedOutput: "****\n***\n**\n*", isHidden: false, label: "Sample Test 1" },
      { id: "pat3-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat3-3", input: "3", expectedOutput: "***\n**\n*", isHidden: true, label: "Hidden Test 3" },
      { id: "pat3-4", input: "5", expectedOutput: "*****\n****\n***\n**\n*", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Count the star length backwards from `n` down to `1`.",
      "Use `range(n, 0, -1)` in your outer loop.",
      "In each pass `count`, print `count` asterisks.",
      "1) `for count in range(n, 0, -1): print('*' * count)`.",
    ],
    solutionCode: `n = int(input())
for count in range(n, 0, -1):
    line = ""
    for _ in range(count):
        line += "*"
    print(line)`,
    solutionExplanation:
      "Stepping backwards with `range(n, 0, -1)` decreases the star count by 1 on each line.",
  },
  {
    slug: "pattern-repeated-row-number",
    title: "Repeated Row Number Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Easy",
    shortDescription: "Print row `i` containing digit `i` repeated `i` times (`1`, `22`, `333`, ...).",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 9`) and print `n` rows where row `i` (`1..n`) prints the digit `i` repeated `i` times.",
    inputDescription: "An integer `n` (1 to 9).",
    outputDescription: "`n` lines where line `i` is `str(i) * i`.",
    constraints: ["1 <= n <= 9"],
    starterCode: `n = int(input())

# Row 1 -> 1, Row 2 -> 22, Row 3 -> 333 ...
`,
    testCases: [
      { id: "pat4-1", input: "4", expectedOutput: "1\n22\n333\n4444", isHidden: false, label: "Sample Test 1" },
      { id: "pat4-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "pat4-3", input: "3", expectedOutput: "1\n22\n333", isHidden: true, label: "Hidden Test 3" },
      { id: "pat4-4", input: "6", expectedOutput: "1\n22\n333\n4444\n55555\n666666", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `row` from `1` to `n` inclusive.",
      "On row `row`, every character in that row is `str(row)`.",
      "Repeat `str(row)` exactly `row` times.",
      "1) `for row in range(1, n + 1): print(str(row) * row)`.",
    ],
    solutionCode: `n = int(input())
for row in range(1, n + 1):
    line = ""
    for _ in range(row):
        line += str(row)
    print(line)`,
    solutionExplanation:
      "Each row uses the outer loop variable `row` both as the printed digit and as the inner loop repeat count.",
  },
  {
    slug: "pattern-inverted-number-triangle",
    title: "Inverted Number Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Easy",
    shortDescription: "Print an inverted triangle of digits starting from `123...n` down to `1`.",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 9`) and print `n` rows. Row `1` prints digits `1` through `n`, row `2` prints `1` through `n - 1`, continuing down to `1` on the last row.",
    inputDescription: "An integer `n` (1 to 9).",
    outputDescription: "`n` lines of shrinking digit sequences.",
    constraints: ["1 <= n <= 9"],
    starterCode: `n = int(input())

# Example for n=4:
# 1234
# 123
# 12
# 1
`,
    testCases: [
      { id: "pat5-1", input: "4", expectedOutput: "1234\n123\n12\n1", isHidden: false, label: "Sample Test 1" },
      { id: "pat5-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "pat5-3", input: "3", expectedOutput: "123\n12\n1", isHidden: true, label: "Hidden Test 3" },
      { id: "pat5-4", input: "5", expectedOutput: "12345\n1234\n123\n12\n1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Outer loop `limit` goes from `n` down to `1`: `range(n, 0, -1)`.",
      "Inner loop prints numbers `1` up to `limit`: `range(1, limit + 1)`.",
      "Concatenate `str(col)` into a `line` string for each row.",
      "1) Outer `limit` in `n..1`, 2) Inner `col` in `1..limit`, 3) Print `line`.",
    ],
    solutionCode: `n = int(input())
for limit in range(n, 0, -1):
    line = ""
    for col in range(1, limit + 1):
        line += str(col)
    print(line)`,
    solutionExplanation:
      "Decreasing the upper bound `limit` from `n` to `1` makes each row stop one digit earlier than the previous row.",
  },
  {
    slug: "pattern-repeated-alphabet-triangle",
    title: "Repeated Alphabet Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Easy",
    shortDescription: "Print an `n`-row triangle using uppercase letters (`A`, `BB`, `CCC`, ...).",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 26`) and print `n` rows where row `1` has `A`, row `2` has `BB`, row `3` has `CCC`, and row `i` has the `i`-th uppercase letter repeated `i` times.",
    inputDescription: "An integer `n` (1 to 26).",
    outputDescription: "`n` lines of repeated uppercase letters.",
    constraints: ["1 <= n <= 26"],
    starterCode: `n = int(input())

# Row 1: A, Row 2: BB, Row 3: CCC ...
`,
    testCases: [
      { id: "pat6-1", input: "4", expectedOutput: "A\nBB\nCCC\nDDDD", isHidden: false, label: "Sample Test 1" },
      { id: "pat6-2", input: "1", expectedOutput: "A", isHidden: false, label: "Sample Test 2" },
      { id: "pat6-3", input: "3", expectedOutput: "A\nBB\nCCC", isHidden: true, label: "Hidden Test 3" },
      { id: "pat6-4", input: "5", expectedOutput: "A\nBB\nCCC\nDDDD\nEEEEE", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `ord('A')` (65) and `chr(...)` to convert a row index into a letter.",
      "For 0-based `i` (`0..n-1`), the letter is `chr(ord('A') + i)`.",
      "Repeat that letter `i + 1` times on row `i`.",
      "1) `ch = chr(65 + i)`, 2) `print(ch * (i + 1))`.",
    ],
    solutionCode: `n = int(input())
for i in range(n):
    ch = chr(ord("A") + i)
    print(ch * (i + 1))`,
    solutionExplanation:
      "`ord('A') + i` shifts through ASCII uppercase letters, and `chr()` turns the code back into a character.",
  },
  {
    slug: "pattern-increasing-alphabet-triangle",
    title: "Increasing Alphabet Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Easy",
    shortDescription: "Print an `n`-row triangle where row `i` prints `A` through the `i`-th letter (`A`, `AB`, `ABC`).",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 26`) and print `n` rows where row `i` (`1..n`) prints consecutive uppercase letters starting from `A` up to the `i`-th letter.",
    inputDescription: "An integer `n` (1 to 26).",
    outputDescription: "`n` lines starting from `A` on each line.",
    constraints: ["1 <= n <= 26"],
    starterCode: `n = int(input())

# Row 1: A, Row 2: AB, Row 3: ABC ...
`,
    testCases: [
      { id: "pat7-1", input: "4", expectedOutput: "A\nAB\nABC\nABCD", isHidden: false, label: "Sample Test 1" },
      { id: "pat7-2", input: "1", expectedOutput: "A", isHidden: false, label: "Sample Test 2" },
      { id: "pat7-3", input: "3", expectedOutput: "A\nAB\nABC", isHidden: true, label: "Hidden Test 3" },
      { id: "pat7-4", input: "5", expectedOutput: "A\nAB\nABC\nABCD\nABCDE", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Outer loop `row` runs from `1` to `n`.",
      "Inner loop `col` runs from `0` to `row - 1`.",
      "Append `chr(ord('A') + col)` for each column.",
      "1) Reset `line = ''`, 2) Inner loop adds `chr(65 + col)`, 3) `print(line)`.",
    ],
    solutionCode: `n = int(input())
for row in range(1, n + 1):
    line = ""
    for col in range(row):
        line += chr(ord("A") + col)
    print(line)`,
    solutionExplanation:
      "For each row `1..n`, the inner loop steps `col` from `0` to `row - 1`, generating letters starting from `A`.",
  },

  // =========================================================================
  // LEVEL 2: ALIGNED, PYRAMID, BINARY & HOLLOW PATTERNS (MEDIUM - 10 QUESTIONS)
  // =========================================================================
  {
    slug: "pattern-right-aligned-star-triangle",
    title: "Right-Aligned Star Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print a right-aligned `n`-row star triangle using leading spaces.",
    problemStatement:
      "Read a positive integer `n` and print `n` rows of a right-aligned triangle. Row `i` (`1..n`) must have `n - i` leading spaces followed by `i` asterisks `*`.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines forming a right-aligned star triangle.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Print (n - row) spaces followed by row stars
`,
    testCases: [
      { id: "pat8-1", input: "4", expectedOutput: "   *\n  **\n ***\n****", isHidden: false, label: "Sample Test 1" },
      { id: "pat8-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat8-3", input: "3", expectedOutput: "  *\n **\n***", isHidden: true, label: "Hidden Test 3" },
      { id: "pat8-4", input: "5", expectedOutput: "    *\n   **\n  ***\n ****\n*****", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Every row has a total width of `n` characters: spaces first, then stars.",
      "On row `row` (`1..n`), print `n - row` spaces.",
      "Follow the spaces with `row` stars on the same line.",
      "1) `spaces = ' ' * (n - row)`, 2) `stars = '*' * row`, 3) `print(spaces + stars)`.",
    ],
    solutionCode: `n = int(input())
for row in range(1, n + 1):
    spaces = " " * (n - row)
    stars = "*" * row
    print(spaces + stars)`,
    solutionExplanation:
      "Leading spaces push the stars to the right edge so every row aligns cleanly at column `n`.",
  },
  {
    slug: "pattern-inverted-right-aligned-triangle",
    title: "Inverted Right-Aligned Star Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print an inverted right-aligned star triangle (`****`, ` ***`, `  **`, `   *`).",
    problemStatement:
      "Read a positive integer `n` and print `n` rows where row `i` (`0..n-1`) has `i` leading spaces followed by `n - i` asterisks `*`.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines forming an inverted right-aligned triangle.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Row 0: 0 spaces + n stars, Row 1: 1 space + (n-1) stars ...
`,
    testCases: [
      { id: "pat9-1", input: "4", expectedOutput: "****\n ***\n  **\n   *", isHidden: false, label: "Sample Test 1" },
      { id: "pat9-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat9-3", input: "3", expectedOutput: "***\n **\n  *", isHidden: true, label: "Hidden Test 3" },
      { id: "pat9-4", input: "5", expectedOutput: "*****\n ****\n  ***\n   **\n    *", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `i` from `0` to `n - 1`.",
      "The number of leading spaces equals `i`.",
      "The number of stars equals `n - i`.",
      "1) `print(' ' * i + '*' * (n - i))`.",
    ],
    solutionCode: `n = int(input())
for i in range(n):
    print(" " * i + "*" * (n - i))`,
    solutionExplanation:
      "As `i` increases from `0` to `n - 1`, leading spaces grow by 1 while stars shrink by 1, preserving right alignment.",
  },
  {
    slug: "pattern-centered-star-pyramid",
    title: "Centered Star Pyramid",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print a centered `n`-row pyramid with `1, 3, 5, ...` stars.",
    problemStatement:
      "Read a positive integer `n` and print a centered pyramid of `n` rows. Row `i` (`1..n`) has `n - i` leading spaces followed by `2 * i - 1` asterisks `*` (with no trailing spaces).",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines forming a centered star pyramid.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Print (n - row) spaces and (2 * row - 1) stars
`,
    testCases: [
      { id: "pat10-1", input: "4", expectedOutput: "   *\n  ***\n *****\n*******", isHidden: false, label: "Sample Test 1" },
      { id: "pat10-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat10-3", input: "3", expectedOutput: "  *\n ***\n*****", isHidden: true, label: "Hidden Test 3" },
      { id: "pat10-4", input: "5", expectedOutput: "    *\n   ***\n  *****\n *******\n*********", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A pyramid adds 2 stars per row: `1, 3, 5, 7, ...`, which is `2 * row - 1`.",
      "Leading spaces decrease from `n - 1` down to `0` (`n - row`).",
      "Do not add trailing spaces after the stars.",
      "1) `for row in range(1, n + 1): print(' ' * (n - row) + '*' * (2 * row - 1))`.",
    ],
    solutionCode: `n = int(input())
for row in range(1, n + 1):
    spaces = " " * (n - row)
    stars = "*" * (2 * row - 1)
    print(spaces + stars)`,
    solutionExplanation:
      "Using `n - row` leading spaces and `2 * row - 1` stars centers each odd-length star row symmetrically.",
  },
  {
    slug: "pattern-inverted-star-pyramid",
    title: "Inverted Star Pyramid",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print an upside-down centered star pyramid from `2n - 1` stars down to `1`.",
    problemStatement:
      "Read a positive integer `n` and print an inverted centered pyramid of `n` rows. Row `i` (`0..n-1`) has `i` leading spaces followed by `2 * (n - i) - 1` asterisks `*`.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines forming an inverted star pyramid.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Print inverted pyramid starting from 2*n - 1 stars
`,
    testCases: [
      { id: "pat11-1", input: "4", expectedOutput: "*******\n *****\n  ***\n   *", isHidden: false, label: "Sample Test 1" },
      { id: "pat11-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat11-3", input: "3", expectedOutput: "*****\n ***\n  *", isHidden: true, label: "Hidden Test 3" },
      { id: "pat11-4", input: "5", expectedOutput: "*********\n *******\n  *****\n   ***\n    *", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The first row has `0` spaces and `2 * n - 1` stars.",
      "Loop `row` backwards from `n` down to `1`: `range(n, 0, -1)`.",
      "On each `row`, spaces = `n - row` and stars = `2 * row - 1`.",
      "1) `for row in range(n, 0, -1): print(' ' * (n - row) + '*' * (2 * row - 1))`.",
    ],
    solutionCode: `n = int(input())
for row in range(n, 0, -1):
    print(" " * (n - row) + "*" * (2 * row - 1))`,
    solutionExplanation:
      "Reversing the centered pyramid's outer loop (`n` down to `1`) turns the pyramid upside down.",
  },
  {
    slug: "pattern-floyds-triangle",
    title: "Floyd's Number Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print `n` rows of Floyd's triangle with continuous space-separated integers.",
    problemStatement:
      "Read a positive integer `n` and print `n` rows of Floyd's triangle starting from `1`. Row `i` (`1..n`) prints `i` consecutive integers separated by a single space.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines of space-separated continuous numbers.",
    constraints: ["1 <= n <= 15"],
    starterCode: `n = int(input())

# Maintain a counter num = 1 across rows
`,
    testCases: [
      { id: "pat12-1", input: "4", expectedOutput: "1\n2 3\n4 5 6\n7 8 9 10", isHidden: false, label: "Sample Test 1" },
      { id: "pat12-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "pat12-3", input: "3", expectedOutput: "1\n2 3\n4 5 6", isHidden: true, label: "Hidden Test 3" },
      { id: "pat12-4", input: "5", expectedOutput: "1\n2 3\n4 5 6\n7 8 9 10\n11 12 13 14 15", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep `num = 1` outside both loops so it never resets between rows.",
      "On row `row`, collect `row` values in a list `vals` and increment `num += 1` each time.",
      "Print `' '.join(vals)` so there is no trailing space at the end of a row.",
      "1) Outer `row` `1..n`, 2) Inner `_` `0..row-1` appends `str(num)`, 3) `print(' '.join(vals))`.",
    ],
    solutionCode: `n = int(input())
num = 1
for row in range(1, n + 1):
    vals = []
    for _ in range(row):
        vals.append(str(num))
        num += 1
    print(" ".join(vals))`,
    solutionExplanation:
      "Keeping `num` outside the row loop preserves the running count across rows, while `' '.join()` avoids extra spaces.",
  },
  {
    slug: "pattern-binary-alternating-triangle",
    title: "Binary 0-1 Alternating Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print an `n`-row checkerboard triangle of `1`s and `0`s (`1`, `01`, `101`, `0101`).",
    problemStatement:
      "Read a positive integer `n` and print `n` rows of `1` and `0` without spaces. Odd-numbered rows start with `1`, even-numbered rows start with `0`, and digits alternate on every step.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines of alternating `0` and `1` digits.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Row 1: 1, Row 2: 01, Row 3: 101, Row 4: 0101
`,
    testCases: [
      { id: "pat13-1", input: "4", expectedOutput: "1\n01\n101\n0101", isHidden: false, label: "Sample Test 1" },
      { id: "pat13-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "pat13-3", input: "3", expectedOutput: "1\n01\n101", isHidden: true, label: "Hidden Test 3" },
      { id: "pat13-4", input: "5", expectedOutput: "1\n01\n101\n0101\n10101", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Think of a grid with 0-based indices `(r, c)` where `r` is row and `c` is column.",
      "When `(r + c)` is even, print `1`; when `(r + c)` is odd, print `0`.",
      "Equivalently, `1 - (r + c) % 2` produces `1` and `0` cleanly.",
      "1) Loop `r` in `range(n)`, 2) Loop `c` in `range(r + 1)`, 3) Append `str(1 - (r + c) % 2)`.",
    ],
    solutionCode: `n = int(input())
for r in range(n):
    line = ""
    for c in range(r + 1):
        if (r + c) % 2 == 0:
            line += "1"
        else:
            line += "0"
    print(line)`,
    solutionExplanation:
      "Using `(r + c) % 2 == 0` assigns `1` to even diagonal positions and `0` to odd ones, giving the alternating binary pattern.",
  },
  {
    slug: "pattern-number-palindrome-pyramid",
    title: "Palindromic Number Pyramid",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print a centered number pyramid that counts up to `i` and back down to `1` (`1`, `121`, `12321`).",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 9`) and print `n` centered rows. Row `i` (`1..n`) starts with `n - i` leading spaces, then digits ascending `1..i`, followed by digits descending `i-1..1`.",
    inputDescription: "An integer `n` (1 to 9).",
    outputDescription: "`n` lines forming a palindromic digit pyramid.",
    constraints: ["1 <= n <= 9"],
    starterCode: `n = int(input())

# Example for n=4:
#    1
#   121
#  12321
# 1234321
`,
    testCases: [
      { id: "pat14-1", input: "4", expectedOutput: "   1\n  121\n 12321\n1234321", isHidden: false, label: "Sample Test 1" },
      { id: "pat14-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "pat14-3", input: "3", expectedOutput: "  1\n 121\n12321", isHidden: true, label: "Hidden Test 3" },
      { id: "pat14-4", input: "5", expectedOutput: "    1\n   121\n  12321\n 1234321\n123454321", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Split each row into 3 parts: leading spaces, ascending digits `1..row`, descending digits `row-1..1`.",
      "Leading spaces = `' ' * (n - row)`.",
      "Ascending loop: `range(1, row + 1)`; descending loop: `range(row - 1, 0, -1)`.",
      "1) Add spaces, 2) Append `1..row`, 3) Append `row-1..1`, 4) `print(line)`.",
    ],
    solutionCode: `n = int(input())
for row in range(1, n + 1):
    line = " " * (n - row)
    for num in range(1, row + 1):
        line += str(num)
    for num in range(row - 1, 0, -1):
        line += str(num)
    print(line)`,
    solutionExplanation:
      "Combining an ascending loop `1..row` and a descending loop `row-1..1` after `n - row` spaces creates a symmetric palindrome on every row.",
  },
  {
    slug: "pattern-half-diamond-stars",
    title: "Half Diamond Star Pattern",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print a half-diamond of `2n - 1` rows growing from `1` to `n` stars and back to `1`.",
    problemStatement:
      "Read a positive integer `n` and print a left-aligned half-diamond of `2n - 1` rows: first growing from `1` star up to `n` stars, then shrinking from `n - 1` stars down to `1` star.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`2n - 1` lines forming a half diamond.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Upper half: 1..n stars, Lower half: (n-1)..1 stars
`,
    testCases: [
      { id: "pat15-1", input: "4", expectedOutput: "*\n**\n***\n****\n***\n**\n*", isHidden: false, label: "Sample Test 1" },
      { id: "pat15-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat15-3", input: "3", expectedOutput: "*\n**\n***\n**\n*", isHidden: true, label: "Hidden Test 3" },
      { id: "pat15-4", input: "2", expectedOutput: "*\n**\n*", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Split the pattern into two consecutive loops: an upper triangle and a lower inverted triangle.",
      "Upper loop runs `row` from `1` to `n`.",
      "Lower loop runs `row` from `n - 1` down to `1` (so the peak row of `n` stars isn't repeated twice).",
      "1) `for r in range(1, n + 1): print('*' * r)`, 2) `for r in range(n - 1, 0, -1): print('*' * r)`.",
    ],
    solutionCode: `n = int(input())
for r in range(1, n + 1):
    print("*" * r)
for r in range(n - 1, 0, -1):
    print("*" * r)`,
    solutionExplanation:
      "Two sequential loops handle the expanding phase (`1..n`) and the shrinking phase (`n-1..1`), cleanly handling `n = 1` too.",
  },
  {
    slug: "pattern-hollow-square",
    title: "Hollow Square of Stars",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print an `n x n` square where only the border has `*` and the inside has spaces.",
    problemStatement:
      "Read a positive integer `n` and print an `n x n` hollow square using `*` for border cells and spaces `' '` for interior cells.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines forming a hollow square of stars.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Print * on border cells, space on interior cells
`,
    testCases: [
      { id: "pat16-1", input: "4", expectedOutput: "****\n*  *\n*  *\n****", isHidden: false, label: "Sample Test 1" },
      { id: "pat16-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat16-3", input: "2", expectedOutput: "**\n**", isHidden: true, label: "Hidden Test 3" },
      { id: "pat16-4", input: "5", expectedOutput: "*****\n*   *\n*   *\n*   *\n*****", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Think of coordinates `(r, c)` with `0 <= r < n` and `0 <= c < n`.",
      "A cell is on the border if `r == 0` or `r == n - 1` or `c == 0` or `c == n - 1`.",
      "Print `*` for border cells and `' '` for all other cells.",
      "1) Nested loops `r`, `c` in `range(n)`, 2) `if r in (0, n - 1) or c in (0, n - 1):` add `'*'` else `' '`.",
    ],
    solutionCode: `n = int(input())
for r in range(n):
    line = ""
    for c in range(n):
        if r == 0 or r == n - 1 or c == 0 or c == n - 1:
            line += "*"
        else:
            line += " "
    print(line)`,
    solutionExplanation:
      "Checking the 4 boundary conditions (`r == 0`, `r == n - 1`, `c == 0`, `c == n - 1`) inside the nested loop prints the frame and leaves the interior hollow.",
  },
  {
    slug: "pattern-hollow-rectangle",
    title: "Hollow Rectangle of Stars",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print a `rows x cols` hollow rectangle with `*` on the border and spaces inside.",
    problemStatement:
      "Read two positive integers: `rows` (Line 1) and `cols` (Line 2). Print a hollow rectangle of `rows` lines and `cols` columns where border cells are `*` and interior cells are spaces `' '`.",
    inputDescription: "Two integers `rows` and `cols` on separate lines.",
    outputDescription: "`rows` lines forming a hollow rectangle.",
    constraints: ["1 <= rows <= 20", "1 <= cols <= 20"],
    starterCode: `rows = int(input())
cols = int(input())

# Print hollow rectangle of rows x cols
`,
    testCases: [
      { id: "pat17-1", input: "4\n6", expectedOutput: "******\n*    *\n*    *\n******", isHidden: false, label: "Sample Test 1" },
      { id: "pat17-2", input: "2\n3", expectedOutput: "***\n***", isHidden: false, label: "Sample Test 2" },
      { id: "pat17-3", input: "3\n3", expectedOutput: "***\n* *\n***", isHidden: true, label: "Hidden Test 3" },
      { id: "pat17-4", input: "5\n4", expectedOutput: "****\n*  *\n*  *\n*  *\n****", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `r` from `0` to `rows - 1` and `c` from `0` to `cols - 1`.",
      "A cell is on the border if `r == 0` or `r == rows - 1` or `c == 0` or `c == cols - 1`.",
      "Otherwise append a space `' '`.",
      "1) Nested loops over `rows` and `cols`, 2) Check `r` and `c` against `0` and `rows-1` / `cols-1`.",
    ],
    solutionCode: `rows = int(input())
cols = int(input())
for r in range(rows):
    line = ""
    for c in range(cols):
        if r == 0 or r == rows - 1 or c == 0 or c == cols - 1:
            line += "*"
        else:
            line += " "
    print(line)`,
    solutionExplanation:
      "Generalizing the hollow square border condition to separate `rows` and `cols` handles any rectangle size including `2x3`.",
  },

  // =========================================================================
  // LEVEL 3: HOLLOW, SYMMETRIC, CROSS & MATRIX PATTERNS (HARD - 8 QUESTIONS)
  // =========================================================================
  {
    slug: "pattern-full-diamond-stars",
    title: "Full Diamond Star Pattern",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print a symmetric `2n - 1` row solid diamond of `*` characters.",
    problemStatement:
      "Read a positive integer `n` and print a full symmetric diamond of `2n - 1` rows: an upper centered pyramid of `n` rows (`1, 3, ..., 2n - 1` stars) followed by an inverted pyramid of `n - 1` rows (`2n - 3, ..., 1` stars).",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`2n - 1` lines forming a centered diamond.",
    constraints: ["1 <= n <= 15"],
    starterCode: `n = int(input())

# Upper pyramid (1..n) + Lower inverted pyramid (n-1..1)
`,
    testCases: [
      { id: "pat18-1", input: "3", expectedOutput: "  *\n ***\n*****\n ***\n  *", isHidden: false, label: "Sample Test 1" },
      { id: "pat18-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat18-3", input: "2", expectedOutput: " *\n***\n *", isHidden: true, label: "Hidden Test 3" },
      { id: "pat18-4", input: "4", expectedOutput: "   *\n  ***\n *****\n*******\n *****\n  ***\n   *", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Combine the Centered Star Pyramid (`1..n`) and Inverted Star Pyramid (`n-1..1`).",
      "For any row `r` (`1..n`), spaces = `n - r` and stars = `2 * r - 1`.",
      "Do not repeat row `n` in the bottom half.",
      "1) Loop `r` from `1..n`, 2) Loop `r` from `n-1..1`, printing `' ' * (n - r) + '*' * (2 * r - 1)`.",
    ],
    solutionCode: `n = int(input())
for r in range(1, n + 1):
    print(" " * (n - r) + "*" * (2 * r - 1))
for r in range(n - 1, 0, -1):
    print(" " * (n - r) + "*" * (2 * r - 1))`,
    solutionExplanation:
      "Both halves share the exact same formula `' ' * (n - r) + '*' * (2 * r - 1)` — first increasing `r` from `1..n`, then decreasing `n-1..1`.",
  },
  {
    slug: "pattern-hollow-star-pyramid",
    title: "Hollow Star Pyramid",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print a centered hollow triangle pyramid with `*` borders and a solid base.",
    problemStatement:
      "Read a positive integer `n` and print a centered hollow star pyramid of `n` rows. Row `1` prints a single centered `*`, rows `2..n-1` print `*` only at the left and right edges with spaces between them, and row `n` prints a solid base of `2n - 1` stars.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines forming a hollow star pyramid.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Row 1: 1 star, Middle rows: * + spaces + *, Row n: 2*n - 1 stars
`,
    testCases: [
      { id: "pat19-1", input: "4", expectedOutput: "   *\n  * *\n *   *\n*******", isHidden: false, label: "Sample Test 1" },
      { id: "pat19-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat19-3", input: "3", expectedOutput: "  *\n * *\n*****", isHidden: true, label: "Hidden Test 3" },
      { id: "pat19-4", input: "5", expectedOutput: "    *\n   * *\n  *   *\n *     *\n*********", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Leading spaces on row `r` (`1..n`) are `n - r`.",
      "Row `1` has width 1 (`*`), and row `n` is solid (`'*' * (2 * n - 1)`).",
      "For middle rows `2 <= r < n`, inner spaces between the two `*` characters are `2 * r - 3`.",
      "1) Handle `r == 1` and `r == n`, 2) For middle rows print `' ' * (n - r) + '*' + ' ' * (2 * r - 3) + '*'`.",
    ],
    solutionCode: `n = int(input())
for r in range(1, n + 1):
    lead = " " * (n - r)
    if r == 1:
        print(lead + "*")
    elif r == n:
        print("*" * (2 * n - 1))
    else:
        inner = " " * (2 * r - 3)
        print(lead + "*" + inner + "*")`,
    solutionExplanation:
      "Each middle row of width `2r - 1` places stars at the two outer ends and `2r - 3` spaces between them, while row `n` closes the base.",
  },
  {
    slug: "pattern-hollow-diamond-stars",
    title: "Hollow Diamond Star Pattern",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print a `2n - 1` row hollow diamond outline of stars.",
    problemStatement:
      "Read a positive integer `n` and print a `2n - 1` row hollow diamond outline of `*` characters. The top and bottom tips print a single centered `*`, and every intermediate row prints two `*` characters separated by hollow spaces.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`2n - 1` lines forming a hollow diamond.",
    constraints: ["1 <= n <= 15"],
    starterCode: `n = int(input())

# Print hollow diamond of 2*n - 1 rows
`,
    testCases: [
      { id: "pat20-1", input: "3", expectedOutput: "  *\n * *\n*   *\n * *\n  *", isHidden: false, label: "Sample Test 1" },
      { id: "pat20-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat20-3", input: "2", expectedOutput: " *\n* *\n *", isHidden: true, label: "Hidden Test 3" },
      { id: "pat20-4", input: "4", expectedOutput: "   *\n  * *\n *   *\n*     *\n *   *\n  * *\n   *", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Think of a helper logic for a given `r` (`1..n`): row `1` is `' ' * (n - 1) + '*'`, and row `r > 1` is `' ' * (n - r) + '*' + ' ' * (2 * r - 3) + '*'`.",
      "Run `r` from `1` up to `n` for the top half.",
      "Run `r` from `n - 1` down to `1` for the bottom half.",
      "1) Define `format_row(r)`, 2) Loop `1..n` and `n-1..1`.",
    ],
    solutionCode: `n = int(input())

def build_row(r):
    lead = " " * (n - r)
    if r == 1:
        return lead + "*"
    return lead + "*" + " " * (2 * r - 3) + "*"

for r in range(1, n + 1):
    print(build_row(r))
for r in range(n - 1, 0, -1):
    print(build_row(r))`,
    solutionExplanation:
      "Extracting `build_row(r)` computes the exact leading and inner spaces for any distance `r` from the tip, making top and bottom halves symmetric.",
  },
  {
    slug: "pattern-hourglass-sandglass",
    title: "Hourglass (Sandglass) Star Pattern",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print a `2n - 1` row hourglass combining an inverted pyramid and an upright pyramid.",
    problemStatement:
      "Read a positive integer `n` and print a `2n - 1` row hourglass (sandglass) pattern: an inverted star pyramid from `2n - 1` stars down to `1` star, followed by an upright pyramid from `3` stars back up to `2n - 1` stars.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`2n - 1` lines forming a centered hourglass.",
    constraints: ["1 <= n <= 15"],
    starterCode: `n = int(input())

# Inverted pyramid (n..1) followed by upright pyramid (2..n)
`,
    testCases: [
      { id: "pat21-1", input: "3", expectedOutput: "*****\n ***\n  *\n ***\n*****", isHidden: false, label: "Sample Test 1" },
      { id: "pat21-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat21-3", input: "2", expectedOutput: "***\n *\n***", isHidden: true, label: "Hidden Test 3" },
      { id: "pat21-4", input: "4", expectedOutput: "*******\n *****\n  ***\n   *\n  ***\n *****\n*******", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "An hourglass is the opposite of a diamond: widest at top and bottom, narrowest (`1` star) in the middle.",
      "Top half loops `r` from `n` down to `1`.",
      "Bottom half loops `r` from `2` up to `n` (skipping `r = 1` so the center `*` appears once).",
      "1) `range(n, 0, -1)` then `range(2, n + 1)` with `' ' * (n - r) + '*' * (2 * r - 1)`.",
    ],
    solutionCode: `n = int(input())
for r in range(n, 0, -1):
    print(" " * (n - r) + "*" * (2 * r - 1))
for r in range(2, n + 1):
    print(" " * (n - r) + "*" * (2 * r - 1))`,
    solutionExplanation:
      "Starting the second loop at `r = 2` avoids duplicating the single-star waist row while mirroring the top half.",
  },
  {
    slug: "pattern-butterfly-stars",
    title: "Butterfly Star Pattern",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print a `2n`-row symmetric butterfly pattern of `*` wings separated by spaces.",
    problemStatement:
      "Read a positive integer `n` and print a `2n`-row butterfly pattern of width `2n`. On wing size `r` (`1..n` for the upper half, then `n..1` for the lower half), print `r` stars, `2 * (n - r)` spaces, and `r` stars.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`2n` lines forming a symmetric butterfly pattern.",
    constraints: ["1 <= n <= 15"],
    starterCode: `n = int(input())

# Each line: r stars + 2*(n - r) spaces + r stars
`,
    testCases: [
      { id: "pat22-1", input: "3", expectedOutput: "*    *\n**  **\n******\n******\n**  **\n*    *", isHidden: false, label: "Sample Test 1" },
      { id: "pat22-2", input: "1", expectedOutput: "**\n**", isHidden: false, label: "Sample Test 2" },
      { id: "pat22-3", input: "2", expectedOutput: "*  *\n****\n****\n*  *", isHidden: true, label: "Hidden Test 3" },
      { id: "pat22-4", input: "4", expectedOutput: "*      *\n**    **\n***  ***\n********\n********\n***  ***\n**    **\n*      *", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Every row has total length `2n`.",
      "Left wing has `r` stars, middle gap has `2 * (n - r)` spaces, right wing has `r` stars.",
      "Run `r` from `1` to `n` for the top half, then `n` down to `1` for the bottom half.",
      "1) `' * ' * r` -> `'*' * r + ' ' * (2 * (n - r)) + '*' * r`.",
    ],
    solutionCode: `n = int(input())
for r in range(1, n + 1):
    print("*" * r + " " * (2 * (n - r)) + "*" * r)
for r in range(n, 0, -1):
    print("*" * r + " " * (2 * (n - r)) + "*" * r)`,
    solutionExplanation:
      "Because each row has `r + 2*(n - r) + r = 2n` characters, mirroring `r` from `1..n` and `n..1` forms both butterfly wings cleanly.",
  },
  {
    slug: "pattern-pascals-triangle",
    title: "Pascal's Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print the first `n` rows of Pascal's Triangle as space-separated integers.",
    problemStatement:
      "Read a positive integer `n` and print the first `n` rows of Pascal's Triangle. Each row starts and ends with `1`, and every interior value is the sum of the two numbers directly above it. Print numbers on each row separated by a single space (no leading or trailing spaces).",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines representing Pascal's Triangle.",
    constraints: ["1 <= n <= 12"],
    starterCode: `n = int(input())

# Build each row from the previous row and print space-separated values
`,
    testCases: [
      { id: "pat23-1", input: "5", expectedOutput: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1", isHidden: false, label: "Sample Test 1" },
      { id: "pat23-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "pat23-3", input: "3", expectedOutput: "1\n1 1\n1 2 1", isHidden: true, label: "Hidden Test 3" },
      { id: "pat23-4", input: "6", expectedOutput: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep the previous row in a list `row = [1]` or compute each value using `val = val * (i - j) // (j + 1)`.",
      "If building from `prev`, the new row starts with `1`, adds `prev[j - 1] + prev[j]` for interior indices, and ends with `1`.",
      "Convert numbers to strings and join with `' '.join(...)`.",
      "1) Start `row = [1]`, 2) Print `' '.join(map(str, row))`, 3) Build next row from `row`.",
    ],
    solutionCode: `n = int(input())
row = [1]
for _ in range(n):
    print(" ".join(str(x) for x in row))
    next_row = [1]
    for j in range(1, len(row)):
        next_row.append(row[j - 1] + row[j])
    next_row.append(1)
    row = next_row`,
    solutionExplanation:
      "Each iteration prints the current row and derives the next row by summing adjacent pairs from `row` between outer `1`s.",
  },
  {
    slug: "pattern-x-cross-stars",
    title: "X-Cross Star Pattern",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print an `n x n` diagonal X pattern of `*` characters for an odd integer `n`.",
    problemStatement:
      "Read an odd positive integer `n` and print an `n x n` grid where `*` appears on both main diagonals (`r == c` and `r + c == n - 1`), and spaces `' '` appear everywhere else (with no trailing spaces after the last `*` on each line).",
    inputDescription: "An odd positive integer `n`.",
    outputDescription: "`n` lines forming an `X` star pattern.",
    constraints: ["1 <= n <= 21", "n is odd"],
    starterCode: `n = int(input())

# Print * when r == c or r + c == n - 1
`,
    testCases: [
      { id: "pat24-1", input: "5", expectedOutput: "*   *\n * *\n  *\n * *\n*   *", isHidden: false, label: "Sample Test 1" },
      { id: "pat24-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "pat24-3", input: "3", expectedOutput: "* *\n *\n* *", isHidden: true, label: "Hidden Test 3" },
      { id: "pat24-4", input: "7", expectedOutput: "*     *\n *   *\n  * *\n   *\n  * *\n *   *\n*     *", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use 0-based coordinates `r` and `c` from `0` to `n - 1`.",
      "The main diagonal satisfies `r == c`, and the anti-diagonal satisfies `r + c == n - 1`.",
      "Put `*` if either condition holds, otherwise a space `' '`, and strip trailing spaces with `.rstrip()`.",
      "1) Loop `r`, `c` in `range(n)`, 2) Check `r == c or r + c == n - 1`, 3) `print(line.rstrip())`.",
    ],
    solutionCode: `n = int(input())
for r in range(n):
    line = ""
    for c in range(n):
        if r == c or r + c == n - 1:
            line += "*"
        else:
            line += " "
    print(line.rstrip())`,
    solutionExplanation:
      "The two diagonal equations `r == c` and `r + c == n - 1` intersect at the center cell when `n` is odd, forming an `X`.",
  },
  {
    slug: "pattern-concentric-number-square",
    title: "Concentric Number Square",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription: "Print a `(2n - 1) x (2n - 1)` square of concentric rings counting down from `n` to `1`.",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 9`) and print a `(2n - 1) x (2n - 1)` grid of digits. The outermost border consists of `n`, the next inner ring is `n - 1`, and the single center cell is `1` (no spaces between digits).",
    inputDescription: "An integer `n` (1 to 9).",
    outputDescription: "`2n - 1` lines of concentric digit rings.",
    constraints: ["1 <= n <= 9"],
    starterCode: `n = int(input())

# Grid size is 2*n - 1; each cell value depends on distance from the nearest border
`,
    testCases: [
      { id: "pat25-1", input: "3", expectedOutput: "33333\n32223\n32123\n32223\n33333", isHidden: false, label: "Sample Test 1" },
      { id: "pat25-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "pat25-3", input: "2", expectedOutput: "222\n212\n222", isHidden: true, label: "Hidden Test 3" },
      { id: "pat25-4", input: "4", expectedOutput: "4444444\n4333334\n4322234\n4321234\n4322234\n4333334\n4444444", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Let `size = 2 * n - 1` with 0-based coordinates `r` and `c`.",
      "For cell `(r, c)`, compute its distance to all 4 edges: `r`, `c`, `size - 1 - r`, and `size - 1 - c`.",
      "The ring depth `dist` is `min(r, c, size - 1 - r, size - 1 - c)`.",
      "1) `value = n - min(r, c, size - 1 - r, size - 1 - c)`, 2) Append `str(value)` per column.",
    ],
    solutionCode: `n = int(input())
size = 2 * n - 1
for r in range(size):
    line = ""
    for c in range(size):
        dist = min(r, c, size - 1 - r, size - 1 - c)
        line += str(n - dist)
    print(line)`,
    solutionExplanation:
      "Every cell's value equals `n` minus its minimum distance to the four borders, producing clean concentric rings without special-case branching.",
  },
];
