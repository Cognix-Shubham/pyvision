import type { PracticeQuestion } from "@/lib/evaluator";

export const LOOPS_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "loops-sum-to-n",
    title: "Sum From 1 to N",
    topic: "Loops",
    difficulty: "Easy",
    shortDescription:
      "Use a loop to compute and print the sum of integers from 1 to N.",
    problemStatement:
      "Read a positive integer `n`. Use a `for` or `while` loop to calculate and print the sum of all integers from 1 to `n` (inclusive).",
    inputDescription: "An integer `n`.",
    outputDescription: "Sum 1 + 2 + ... + n.",
    constraints: ["1 <= n <= 10000"],
    starterCode: `n = int(input())
total = 0

# Loop from 1 to n and accumulate in total

print(total)
`,
    testCases: [
      { id: "lp1-1", input: "5", expectedOutput: "15", isHidden: false, label: "Sample Test 1" },
      { id: "lp1-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "lp1-3", input: "10", expectedOutput: "55", isHidden: true, label: "Hidden Test 3" },
      { id: "lp1-4", input: "100", expectedOutput: "5050", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `range(1, n + 1)` so `n` itself is included.",
      "Add `total += i` inside the loop.",
      "Keep `print(total)` OUTSIDE the loop so only the final sum is printed.",
      "1) `total = 0`, 2) `for i in range(1, n + 1): total += i`, 3) `print(total)`.",
    ],
    solutionCode: `n = int(input())
total = 0
for i in range(1, n + 1):
    total += i
print(total)`,
    solutionExplanation:
      "`range(1, n + 1)` yields every integer from 1 to n, and `total` accumulates their running sum.",
  },
  {
    slug: "loops-multiplication-table",
    title: "Multiplication Table (First 5 Multiples)",
    topic: "Loops",
    difficulty: "Easy",
    shortDescription:
      "Print the first 5 multiples of N formatted as `N x i = N*i`.",
    problemStatement:
      "Read an integer `n` and print its first 5 multiples on 5 lines in the format `<n> x <i> = <n*i>`.",
    inputDescription: "An integer `n`.",
    outputDescription: "5 lines: `<n> x 1 = ...` up to `<n> x 5 = ...`.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())

# Loop i from 1 to 5 and print f"{n} x {i} = {n * i}"
`,
    testCases: [
      {
        id: "lp2-1",
        input: "3",
        expectedOutput: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "lp2-2",
        input: "7",
        expectedOutput: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35",
        isHidden: false,
        label: "Sample Test 2",
      },
      {
        id: "lp2-3",
        input: "1",
        expectedOutput: "1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5",
        isHidden: true,
        label: "Hidden Test 3",
      },
      {
        id: "lp2-4",
        input: "12",
        expectedOutput: "12 x 1 = 12\n12 x 2 = 24\n12 x 3 = 36\n12 x 4 = 48\n12 x 5 = 60",
        isHidden: true,
        label: "Hidden Test 4",
      },
    ],
    hints: [
      "`range(1, 6)` produces 1, 2, 3, 4, 5.",
      "An f-string makes exact formatting easy: `f\"{n} x {i} = {n * i}\"`.",
      "Note that `x` is the lowercase letter x, not `*`!",
      "1) `n = int(input())`, 2) `for i in range(1, 6): print(f\"{n} x {i} = {n * i}\")`.",
    ],
    solutionCode: `n = int(input())
for i in range(1, 6):
    print(f"{n} x {i} = {n * i}")`,
    solutionExplanation:
      "`for i in range(1, 6)` steps through multipliers 1..5 and prints one formatted equation per line.",
  },
  {
    slug: "loops-count-vowels",
    title: "Count Vowels in a Word",
    topic: "Loops",
    difficulty: "Medium",
    shortDescription:
      "Loop over a string and count total vowels (a, e, i, o, u).",
    problemStatement:
      "Read a word or sentence and print how many vowels (`a, e, i, o, u` — both lowercase and uppercase) appear inside it.",
    inputDescription: "A string `text`.",
    outputDescription: "Total vowel count (integer).",
    constraints: ["1 <= len(text) <= 500"],
    starterCode: `text = input()
count = 0

# Loop over characters in text

print(count)
`,
    testCases: [
      { id: "lp3-1", input: "education", expectedOutput: "5", isHidden: false, label: "Sample Test 1" },
      { id: "lp3-2", input: "Python", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "lp3-3", input: "AEIOU", expectedOutput: "5", isHidden: true, label: "Hidden Test 3 (Uppercase)" },
      { id: "lp3-4", input: "rhythm", expectedOutput: "0", isHidden: true, label: "Hidden Test 4 (Zero vowels)" },
    ],
    hints: [
      "Use `for ch in text:` to inspect each character.",
      "Check `ch in \"aeiouAEIOU\"` so both lowercase and uppercase vowels match.",
      "Increment `count += 1` when matched.",
      "1) `count = 0`, 2) `for ch in text: if ch in \"aeiouAEIOU\": count += 1`, 3) `print(count)`.",
    ],
    solutionCode: `text = input()
count = 0
for ch in text:
    if ch in "aeiouAEIOU":
        count += 1
print(count)`,
    solutionExplanation:
      "`for ch in text:` checks each character, and `in \"aeiouAEIOU\"` handles both lowercase and uppercase vowels.",
  },
  {
    slug: "loops-factorial",
    title: "Factorial of N",
    topic: "Loops",
    difficulty: "Medium",
    shortDescription:
      "Multiply integers from 1 to N to compute and print N! (factorial).",
    problemStatement:
      "Read a non-negative integer `n` and print its factorial `n!` (`1 * 2 * ... * n`, with `0! = 1`).",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Factorial of `n`.",
    constraints: ["0 <= n <= 12"],
    starterCode: `n = int(input())
fact = 1

# Multiply 1..n into fact

print(fact)
`,
    testCases: [
      { id: "lp4-1", input: "5", expectedOutput: "120", isHidden: false, label: "Sample Test 1" },
      { id: "lp4-2", input: "0", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (0! = 1)" },
      { id: "lp4-3", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "lp4-4", input: "6", expectedOutput: "720", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Sums start at `0`, while products start at `fact = 1`!",
      "When `n == 0`, `range(1, 1)` is empty — the loop runs 0 times and `fact = 1` prints automatically.",
      "Write `for i in range(1, n + 1): fact *= i`.",
      "1) `fact = 1`, 2) `for i in range(1, n + 1): fact *= i`, 3) `print(fact)`.",
    ],
    solutionCode: `n = int(input())
fact = 1
for i in range(1, n + 1):
    fact *= i
print(fact)`,
    solutionExplanation:
      "Starting `fact` at `1` preserves multiplication and naturally outputs `1` for `0!`.",
  },
  {
    slug: "loops-sum-of-digits",
    title: "Sum of Digits (while Loop)",
    topic: "Loops",
    difficulty: "Hard",
    shortDescription:
      "Use a `while` loop with `% 10` and `// 10` to sum the digits of an integer.",
    problemStatement:
      "Read a non-negative integer `n` and print the sum of its digits (for example, `452` -> `4 + 5 + 2 = 11`).",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Sum of all digits.",
    constraints: ["0 <= n <= 1000000000"],
    starterCode: `n = int(input())
digit_sum = 0

# Use while n > 0 with % 10 and // 10

print(digit_sum)
`,
    testCases: [
      { id: "lp5-1", input: "452", expectedOutput: "11", isHidden: false, label: "Sample Test 1" },
      { id: "lp5-2", input: "1009", expectedOutput: "10", isHidden: false, label: "Sample Test 2" },
      { id: "lp5-3", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "lp5-4", input: "999", expectedOutput: "27", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`n % 10` extracts the last digit, and `n // 10` removes the last digit!",
      "Use `while n > 0:` and update `n //= 10` each pass so it cannot loop forever.",
      "Loop body: `digit_sum += n % 10`, then `n //= 10`.",
      "1) `digit_sum = 0`, 2) `while n > 0:`, 3) `    digit_sum += n % 10`, 4) `    n //= 10`, 5) `print(digit_sum)`.",
    ],
    solutionCode: `n = int(input())
digit_sum = 0
while n > 0:
    digit_sum += n % 10
    n //= 10
print(digit_sum)`,
    solutionExplanation:
      "Each pass extracts the rightmost digit with `% 10` and drops it with `// 10` until `n` reaches 0.",
  },
  {
    slug: "loops-countdown-line",
    title: "While Loop Countdown",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription: "Use a `while` loop to print numbers from `n` down to `1` on one line.",
    problemStatement:
      "Read a positive integer `n` and print the countdown from `n` down to `1` separated by single spaces on one line.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Space-separated countdown `n n-1 ... 1`.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())

# Countdown from n to 1 using a while loop
`,
    testCases: [
      { id: "lp6-1", input: "5", expectedOutput: "5 4 3 2 1", isHidden: false, label: "Sample Test 1" },
      { id: "lp6-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "lp6-3", input: "8", expectedOutput: "8 7 6 5 4 3 2 1", isHidden: true, label: "Hidden Test 3" },
      { id: "lp6-4", input: "3", expectedOutput: "3 2 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Collect strings into a list and print `\" \".join(parts)` to avoid a trailing space!",
      "Or use `while n >= 1:` and decrease `n -= 1` each iteration.",
      "Do not forget `n -= 1` or the `while` loop will run forever.",
      '1) `out = []`, 2) `while n >= 1: out.append(str(n)); n -= 1`, 3) `print(" ".join(out))`.',
    ],
    solutionCode: `n = int(input())
out = []
while n >= 1:
    out.append(str(n))
    n -= 1
print(" ".join(out))`,
    solutionExplanation:
      "Decrementing `n` inside `while n >= 1` ensures termination and collecting values avoids trailing whitespace.",
  },
  {
    slug: "loops-sum-even-to-n",
    title: "Sum of Even Numbers to N",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription: "Use `range(2, n + 1, 2)` to sum even numbers from 1 to N.",
    problemStatement:
      "Read a positive integer `n` and print the sum of all even integers between `1` and `n` (inclusive).",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Integer sum of even numbers.",
    constraints: ["1 <= n <= 10000"],
    starterCode: `n = int(input())
total = 0

# Loop over even integers up to n
`,
    testCases: [
      { id: "lp7-1", input: "6", expectedOutput: "12", isHidden: false, label: "Sample Test 1" },
      { id: "lp7-2", input: "7", expectedOutput: "12", isHidden: false, label: "Sample Test 2" },
      { id: "lp7-3", input: "1", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "lp7-4", input: "10", expectedOutput: "30", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`range(2, n + 1, 2)` steps by 2 starting from 2!",
      "When `n == 1`, `range(2, 2, 2)` produces zero items so `total` stays `0`.",
      "Add each `i` to `total`.",
      "1) `for i in range(2, n + 1, 2): total += i`, 2) `print(total)`.",
    ],
    solutionCode: `n = int(input())
total = 0
for i in range(2, n + 1, 2):
    total += i
print(total)`,
    solutionExplanation:
      "Passing step `2` to `range(2, n + 1, 2)` visits only even numbers directly.",
  },
  {
    slug: "loops-count-divisible-by-3",
    title: "Count Multiples of 3 in Range",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription: "Loop from `a` to `b` inclusive and count multiples of 3.",
    problemStatement:
      "Read two integers `a` (Line 1) and `b` (Line 2) with `a <= b`. Use a loop to count how many integers from `a` to `b` (inclusive) are divisible by `3`.",
    inputDescription: "Line 1: int `a`. Line 2: int `b`.",
    outputDescription: "Count of integers divisible by 3.",
    constraints: ["-1000 <= a <= b <= 1000"],
    starterCode: `a = int(input())
b = int(input())
count = 0

# Loop from a to b inclusive and count i % 3 == 0
`,
    testCases: [
      { id: "lp8-1", input: "1\n10", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "lp8-2", input: "3\n9", expectedOutput: "3", isHidden: false, label: "Sample Test 2" },
      { id: "lp8-3", input: "4\n5", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "lp8-4", input: "-6\n6", expectedOutput: "5", isHidden: true, label: "Hidden Test 4 (With negatives & 0)" },
    ],
    hints: [
      "Remember `range(a, b + 1)` includes `b`.",
      "Check divisibility with `if i % 3 == 0:`.",
      "Increment `count += 1` inside the `if`.",
      "1) `for i in range(a, b + 1):`, 2) `if i % 3 == 0: count += 1`, 3) `print(count)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
count = 0
for i in range(a, b + 1):
    if i % 3 == 0:
        count += 1
print(count)`,
    solutionExplanation:
      "`range(a, b + 1)` iterates over every integer in `[a, b]` and counts those with `i % 3 == 0`.",
  },
  {
    slug: "loops-reverse-integer-while",
    title: "Reverse Integer Digits",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Build the reversed integer of `n` using a `while` loop.",
    problemStatement:
      "Read a non-negative integer `n` and print its digits in reverse order as an integer (for example, `1234` -> `4321`, `120` -> `21`, `0` -> `0`).",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Reversed integer.",
    constraints: ["0 <= n <= 1000000000"],
    starterCode: `n = int(input())
rev = 0

# Reverse digits using while n > 0
`,
    testCases: [
      { id: "lp9-1", input: "1234", expectedOutput: "4321", isHidden: false, label: "Sample Test 1" },
      { id: "lp9-2", input: "120", expectedOutput: "21", isHidden: false, label: "Sample Test 2 (Trailing zero)" },
      { id: "lp9-3", input: "0", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "lp9-4", input: "90705", expectedOutput: "50709", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Pop the last digit using `digit = n % 10`.",
      "Shift `rev` left by one decimal place and add `digit`: `rev = rev * 10 + digit`.",
      "Drop the last digit with `n //= 10`.",
      "1) `while n > 0: rev = rev * 10 + (n % 10); n //= 10`, 2) `print(rev)`.",
    ],
    solutionCode: `n = int(input())
rev = 0
while n > 0:
    rev = rev * 10 + (n % 10)
    n //= 10
print(rev)`,
    solutionExplanation:
      "`rev = rev * 10 + (n % 10)` appends each popped rightmost digit onto the reversed integer.",
  },
  {
    slug: "loops-count-digits-while",
    title: "Count Digits in an Integer",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription: "Count how many digits a non-negative integer has (handling `0` -> `1`).",
    problemStatement:
      "Read a non-negative integer `n` and count how many digits it has using a loop. Note that `0` has `1` digit.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Number of digits (integer >= 1).",
    constraints: ["0 <= n <= 1000000000"],
    starterCode: `n = int(input())

# Count digits of n (remember 0 has 1 digit!)
`,
    testCases: [
      { id: "lp10-1", input: "4521", expectedOutput: "4", isHidden: false, label: "Sample Test 1" },
      { id: "lp10-2", input: "0", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (Zero)" },
      { id: "lp10-3", input: "9", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "lp10-4", input: "100000", expectedOutput: "6", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Handle `n == 0` explicitly (or count once before checking `n > 0`).",
      "Inside `while n > 0:`, divide `n //= 10` and increment `digits += 1`.",
      "Check both `n == 0` -> `1` and `n == 9` -> `1`.",
      "1) `if n == 0: print(1)`, 2) `else: count = 0; while n > 0: count += 1; n //= 10; print(count)`.",
    ],
    solutionCode: `n = int(input())
if n == 0:
    print(1)
else:
    count = 0
    while n > 0:
        count += 1
        n //= 10
    print(count)`,
    solutionExplanation:
      "Repeatedly dividing by 10 strips one digit per iteration; handling `0` separately guarantees `1` digit.",
  },
  {
    slug: "loops-fibonacci-sequence",
    title: "First N Fibonacci Numbers",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Generate and print the first `n` Fibonacci terms starting from `0, 1`.",
    problemStatement:
      "Read a positive integer `n`. Print the first `n` terms of the Fibonacci sequence (`0, 1, 1, 2, 3, 5, ...`) separated by single spaces on one line.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "First `n` Fibonacci integers separated by spaces.",
    constraints: ["1 <= n <= 30"],
    starterCode: `n = int(input())

# Generate first n Fibonacci numbers starting with 0, 1
`,
    testCases: [
      { id: "lp11-1", input: "6", expectedOutput: "0 1 1 2 3 5", isHidden: false, label: "Sample Test 1" },
      { id: "lp11-2", input: "1", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "lp11-3", input: "2", expectedOutput: "0 1", isHidden: true, label: "Hidden Test 3" },
      { id: "lp11-4", input: "8", expectedOutput: "0 1 1 2 3 5 8 13", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start with `a, b = 0, 1`.",
      "In each of `n` iterations, append `str(a)`, then update `a, b = b, a + b`.",
      "Notice this single loop handles `n = 1` and `n = 2` cleanly without special cases!",
      '1) `a, b = 0, 1`, `terms = []`, 2) `for _ in range(n): terms.append(str(a)); a, b = b, a + b`, 3) `print(" ".join(terms))`.',
    ],
    solutionCode: `n = int(input())
a, b = 0, 1
terms = []
for _ in range(n):
    terms.append(str(a))
    a, b = b, a + b
print(" ".join(terms))`,
    solutionExplanation:
      "Simultaneous assignment `a, b = b, a + b` shifts the Fibonacci pair forward cleanly for every `n >= 1`.",
  },
  {
    slug: "loops-prime-checker",
    title: "Prime Number Checker",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Check whether an integer `n` is Prime or Not Prime using a divisor loop.",
    problemStatement:
      "Read an integer `n`. Print `Prime` if `n` has no divisors other than `1` and itself (remember `n <= 1` is NOT prime), otherwise print `Not Prime`.",
    inputDescription: "An integer `n`.",
    outputDescription: "`Prime` or `Not Prime`.",
    constraints: ["-100 <= n <= 10000"],
    starterCode: `n = int(input())

# Check if n is prime using a loop
`,
    testCases: [
      { id: "lp12-1", input: "7", expectedOutput: "Prime", isHidden: false, label: "Sample Test 1" },
      { id: "lp12-2", input: "1", expectedOutput: "Not Prime", isHidden: false, label: "Sample Test 2 (1 is not prime)" },
      { id: "lp12-3", input: "2", expectedOutput: "Prime", isHidden: true, label: "Hidden Test 3 (Smallest prime)" },
      { id: "lp12-4", input: "9", expectedOutput: "Not Prime", isHidden: true, label: "Hidden Test 4" },
      { id: "lp12-5", input: "97", expectedOutput: "Prime", isHidden: true, label: "Hidden Test 5" },
    ],
    hints: [
      "Numbers `<= 1` (like `0`, `1`, negatives) are always `Not Prime`.",
      "Loop `d` from `2` up to `int(n ** 0.5) + 1` (or `n`) and check if `n % d == 0`.",
      "If any divisor divides `n` evenly, set `is_prime = False` and `break`.",
      '1) Guard `n <= 1`, 2) Loop `d` from 2..sqrt(n), 3) Print `"Prime"` or `"Not Prime"`.',
    ],
    solutionCode: `n = int(input())
if n <= 1:
    print("Not Prime")
else:
    is_prime = True
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            is_prime = False
            break
    print("Prime" if is_prime else "Not Prime")`,
    solutionExplanation:
      "Testing divisors up to `sqrt(n)` and breaking early on the first factor determines primality efficiently.",
  },
  {
    slug: "loops-power-by-multiplication",
    title: "Power Using a Loop (No **)",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription: "Compute `base ** exp` by multiplying `base` in a loop `exp` times.",
    problemStatement:
      "Read integers `base` (Line 1) and `exp` (Line 2, `exp >= 0`). Compute `base` raised to the power `exp` using a loop starting from `result = 1` (without using `**` or `pow()`).",
    inputDescription: "Line 1: int `base`. Line 2: non-negative int `exp`.",
    outputDescription: "Integer value of `base` to the power `exp`.",
    constraints: ["-10 <= base <= 10", "0 <= exp <= 10"],
    starterCode: `base = int(input())
exp = int(input())
result = 1

# Multiply result by base 'exp' times
`,
    testCases: [
      { id: "lp13-1", input: "2\n5", expectedOutput: "32", isHidden: false, label: "Sample Test 1" },
      { id: "lp13-2", input: "7\n0", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (exp=0)" },
      { id: "lp13-3", input: "-3\n3", expectedOutput: "-27", isHidden: true, label: "Hidden Test 3" },
      { id: "lp13-4", input: "5\n4", expectedOutput: "625", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Initialize `result = 1` before the loop.",
      "Run `for _ in range(exp): result *= base`.",
      "When `exp == 0`, the loop runs 0 times and `1` prints automatically!",
      "1) `result = 1`, 2) `for _ in range(exp): result *= base`, 3) `print(result)`.",
    ],
    solutionCode: `base = int(input())
exp = int(input())
result = 1
for _ in range(exp):
    result *= base
print(result)`,
    solutionExplanation:
      "Initializing `result = 1` and multiplying `exp` times naturally handles `exp = 0` as well as negative bases.",
  },
  {
    slug: "loops-star-triangle-nested",
    title: "Right-Angled Star Triangle",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Print an `n`-row right-angled star triangle using nested loops.",
    problemStatement:
      "Read a positive integer `n` and print `n` rows where row `i` (`1..n`) has `i` asterisks `*` (no spaces between stars).",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`n` lines forming a star triangle.",
    constraints: ["1 <= n <= 20"],
    starterCode: `n = int(input())

# Print rows 1..n with i stars on row i
`,
    testCases: [
      { id: "lp14-1", input: "4", expectedOutput: "*\n**\n***\n****", isHidden: false, label: "Sample Test 1" },
      { id: "lp14-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "lp14-3", input: "3", expectedOutput: "*\n**\n***", isHidden: true, label: "Hidden Test 3" },
      { id: "lp14-4", input: "5", expectedOutput: "*\n**\n***\n****\n*****", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Outer loop: `for row in range(1, n + 1):`.",
      "Build each row using an inner loop `for _ in range(row):` or `\"*\" * row`.",
      "Make sure there are no trailing spaces on any line.",
      "1) `for row in range(1, n + 1): print('*' * row)`.",
    ],
    solutionCode: `n = int(input())
for row in range(1, n + 1):
    line = ""
    for _ in range(row):
        line += "*"
    print(line)`,
    solutionExplanation:
      "The outer loop controls row number `1..n` while the inner loop appends `row` stars per line.",
  },
  {
    slug: "loops-number-stair-pattern",
    title: "Number Staircase Pattern",
    topic: "Loops",
    questionType: "coding",
    moduleId: 17,
    difficulty: "Medium",
    shortDescription: "Use nested loops to print `1`, `12`, `123`, ..., up to row `n`.",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 9`) and print `n` rows where row `i` prints digits `1` through `i` joined together (for example, `n = 3` -> `1`, `12`, `123`).",
    inputDescription: "An integer `n` (1 to 9).",
    outputDescription: "`n` lines of ascending digit sequences.",
    constraints: ["1 <= n <= 9"],
    starterCode: `n = int(input())

# Use nested loops to build each row 1..row
`,
    testCases: [
      { id: "lp15-1", input: "3", expectedOutput: "1\n12\n123", isHidden: false, label: "Sample Test 1" },
      { id: "lp15-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "lp15-3", input: "5", expectedOutput: "1\n12\n123\n1234\n12345", isHidden: true, label: "Hidden Test 3" },
      { id: "lp15-4", input: "4", expectedOutput: "1\n12\n123\n1234", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Outer loop `for row in range(1, n + 1):` resets `line = \"\"` for each row.",
      "Inner loop `for col in range(1, row + 1):` appends `str(col)`.",
      "Print `line` after the inner loop finishes.",
      '1) Outer `row`, 2) Inner `col` from `1..row`, 3) `print(line)`.',
    ],
    solutionCode: `n = int(input())
for row in range(1, n + 1):
    line = ""
    for col in range(1, row + 1):
        line += str(col)
    print(line)`,
    solutionExplanation:
      "Resetting `line = \"\"` on every outer-loop pass lets the inner loop build `1..row` fresh per line.",
  },
  {
    slug: "loops-break-on-negative",
    title: "Sum Until First Negative (break)",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Sum space-separated integers and stop immediately via `break` at a negative number.",
    problemStatement:
      "Read space-separated integers on one line. Loop through them from left to right and add non-negative numbers to `total`. The moment you encounter a negative integer (`< 0`), stop the loop immediately with `break` and print `total`.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Sum of integers appearing before the first negative integer.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
total = 0

# Loop through nums, break on x < 0
`,
    testCases: [
      { id: "lp16-1", input: "4 7 2 -5 10", expectedOutput: "13", isHidden: false, label: "Sample Test 1" },
      { id: "lp16-2", input: "-1 5 6", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (First negative)" },
      { id: "lp16-3", input: "3 0 8 1", expectedOutput: "12", isHidden: true, label: "Hidden Test 3 (No negatives)" },
      { id: "lp16-4", input: "10 20 -3 40", expectedOutput: "30", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check `if x < 0: break` BEFORE adding `x` to `total`!",
      "Zero (`0`) is non-negative, so do not break on `0`.",
      "Print `total` after the loop.",
      "1) `for x in nums: if x < 0: break; total += x`, 2) `print(total)`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
total = 0
for x in nums:
    if x < 0:
        break
    total += x
print(total)`,
    solutionExplanation:
      "Checking `x < 0` and executing `break` exits the loop before any negative number or later items are added.",
  },
  {
    slug: "loops-continue-skip-fours",
    title: "Sum Skipping Multiples of 4 (continue)",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription: "Use `continue` to skip multiples of 4 when summing 1 to N.",
    problemStatement:
      "Read a positive integer `n`. Loop from `1` to `n` (inclusive), skip every multiple of `4` using `continue`, and print the sum of the remaining integers.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Sum of integers 1..n excluding multiples of 4.",
    constraints: ["1 <= n <= 1000"],
    starterCode: `n = int(input())
total = 0

# Loop 1..n, skip i % 4 == 0 with continue
`,
    testCases: [
      { id: "lp17-1", input: "6", expectedOutput: "17", isHidden: false, label: "Sample Test 1" },
      { id: "lp17-2", input: "4", expectedOutput: "6", isHidden: false, label: "Sample Test 2" },
      { id: "lp17-3", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "lp17-4", input: "10", expectedOutput: "43", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `for i in range(1, n + 1):`, check `if i % 4 == 0: continue`.",
      "`continue` jumps straight to the next `i`, skipping `total += i`.",
      "Print `total` after the loop.",
      "1) `if i % 4 == 0: continue`, 2) `total += i`, 3) `print(total)`.",
    ],
    solutionCode: `n = int(input())
total = 0
for i in range(1, n + 1):
    if i % 4 == 0:
        continue
    total += i
print(total)`,
    solutionExplanation:
      "`continue` skips just the current iteration whenever `i % 4 == 0`, continuing cleanly to `i + 1`.",
  },
  {
    slug: "loops-gcd-euclidean",
    title: "GCD Using Euclidean While Loop",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Hard",
    shortDescription: "Find the Greatest Common Divisor of two integers using `while b != 0`.",
    problemStatement:
      "Read two positive integers `a` (Line 1) and `b` (Line 2). Use Euclid's `while` loop (`a, b = b, a % b` while `b != 0`) to compute and print their Greatest Common Divisor (GCD).",
    inputDescription: "Line 1: int `a`. Line 2: int `b`.",
    outputDescription: "GCD of `a` and `b`.",
    constraints: ["1 <= a, b <= 1000000"],
    starterCode: `a = int(input())
b = int(input())

# Apply Euclidean while loop
`,
    testCases: [
      { id: "lp18-1", input: "48\n18", expectedOutput: "6", isHidden: false, label: "Sample Test 1" },
      { id: "lp18-2", input: "17\n5", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (Coprime)" },
      { id: "lp18-3", input: "24\n24", expectedOutput: "24", isHidden: true, label: "Hidden Test 3" },
      { id: "lp18-4", input: "100\n25", expectedOutput: "25", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "While `b != 0`, replace `(a, b)` with `(b, a % b)`.",
      "When `b` reaches `0`, `a` holds the GCD!",
      "Works regardless of whether `a > b` or `a < b` initially.",
      "1) `while b != 0: a, b = b, a % b`, 2) `print(a)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
while b != 0:
    a, b = b, a % b
print(a)`,
    solutionExplanation:
      "Euclid's algorithm repeatedly replaces `(a, b)` with `(b, a % b)` until remainder `b` becomes 0.",
  },
  {
    slug: "loops-lcm-while",
    title: "Least Common Multiple (LCM)",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Find the smallest positive multiple divisible by both `a` and `b`.",
    problemStatement:
      "Read two positive integers `a` (Line 1) and `b` (Line 2) and print their Least Common Multiple (LCM).",
    inputDescription: "Line 1: int `a`. Line 2: int `b`.",
    outputDescription: "LCM of `a` and `b`.",
    constraints: ["1 <= a, b <= 500"],
    starterCode: `a = int(input())
b = int(input())

# Find the smallest positive integer divisible by both a and b
`,
    testCases: [
      { id: "lp19-1", input: "4\n6", expectedOutput: "12", isHidden: false, label: "Sample Test 1" },
      { id: "lp19-2", input: "5\n7", expectedOutput: "35", isHidden: false, label: "Sample Test 2" },
      { id: "lp19-3", input: "12\n12", expectedOutput: "12", isHidden: true, label: "Hidden Test 3" },
      { id: "lp19-4", input: "9\n15", expectedOutput: "45", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start `step = max(a, b)` and keep adding `max(a, b)` until `candidate % a == 0 and candidate % b == 0`.",
      "Alternatively, compute GCD first and use `(a * b) // gcd`!",
      "Either approach works fast and reliably.",
      "1) `cand = max(a, b)`, 2) `while cand % a != 0 or cand % b != 0: cand += max(a, b)`, 3) `print(cand)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
step = max(a, b)
cand = step
while cand % a != 0 or cand % b != 0:
    cand += step
print(cand)`,
    solutionExplanation:
      "Stepping by `max(a, b)` guarantees finding the smallest common multiple quickly.",
  },
  {
    slug: "loops-palindrome-number",
    title: "Numeric Palindrome Check",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Check if a non-negative integer equals its reversed digits.",
    problemStatement:
      "Read a non-negative integer `n`. Reverse its digits using a `while` loop, compare with the original `n`, and print `Palindrome` if equal, else `Not Palindrome`.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "`Palindrome` or `Not Palindrome`.",
    constraints: ["0 <= n <= 1000000000"],
    starterCode: `n = int(input())
original = n
rev = 0

# Reverse n using while, then compare rev == original
`,
    testCases: [
      { id: "lp20-1", input: "121", expectedOutput: "Palindrome", isHidden: false, label: "Sample Test 1" },
      { id: "lp20-2", input: "123", expectedOutput: "Not Palindrome", isHidden: false, label: "Sample Test 2" },
      { id: "lp20-3", input: "0", expectedOutput: "Palindrome", isHidden: true, label: "Hidden Test 3" },
      { id: "lp20-4", input: "4554", expectedOutput: "Palindrome", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Save `original = n` BEFORE modifying `n` inside the `while` loop!",
      "Inside `while n > 0:`, compute `rev = rev * 10 + (n % 10)` and `n //= 10`.",
      'Compare `if rev == original: print("Palindrome")` else `print("Not Palindrome")`.',
      "1) Save `original = n`, 2) Reverse `n` into `rev`, 3) Compare `rev == original`.",
    ],
    solutionCode: `n = int(input())
original = n
rev = 0
while n > 0:
    rev = rev * 10 + (n % 10)
    n //= 10
if rev == original:
    print("Palindrome")
else:
    print("Not Palindrome")`,
    solutionExplanation:
      "Preserving `original` before reducing `n` to 0 lets you verify palindrome symmetry mathematically.",
  },
  {
    slug: "loops-armstrong-number",
    title: "Armstrong Number Checker",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Hard",
    shortDescription: "Check if the sum of each digit raised to the digit count equals `n`.",
    problemStatement:
      "Read a non-negative integer `n`. Let `k` be the number of digits in `n`. Print `Armstrong` if the sum of `digit ** k` across all digits equals `n` (for example, `153 = 1^3 + 5^3 + 3^3`), otherwise print `Not Armstrong`.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "`Armstrong` or `Not Armstrong`.",
    constraints: ["0 <= n <= 1000000"],
    starterCode: `n = int(input())

# Check if sum of (digit ** num_digits) == n
`,
    testCases: [
      { id: "lp21-1", input: "153", expectedOutput: "Armstrong", isHidden: false, label: "Sample Test 1" },
      { id: "lp21-2", input: "123", expectedOutput: "Not Armstrong", isHidden: false, label: "Sample Test 2" },
      { id: "lp21-3", input: "9474", expectedOutput: "Armstrong", isHidden: true, label: "Hidden Test 3 (4-digit)" },
      { id: "lp21-4", input: "7", expectedOutput: "Armstrong", isHidden: true, label: "Hidden Test 4 (1-digit)" },
    ],
    hints: [
      "`k = len(str(n))` gives the number of digits cleanly.",
      "Loop through `temp = n` extracting `d = temp % 10` and adding `d ** k`.",
      "Compare `total == n` after the loop.",
      '1) `k = len(str(n))`, 2) Loop `for ch in str(n): total += int(ch) ** k`, 3) Print `"Armstrong"` if `total == n` else `"Not Armstrong"`.',
    ],
    solutionCode: `n = int(input())
s = str(n)
k = len(s)
total = 0
for ch in s:
    total += int(ch) ** k
print("Armstrong" if total == n else "Not Armstrong")`,
    solutionExplanation:
      "Iterating over each digit and raising it to the number of digits `k` tests Armstrong numbers of any length.",
  },
  {
    slug: "loops-find-max-loop",
    title: "Find Maximum Over N Inputs",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Easy",
    shortDescription: "Read `n` integers one by one and track the largest using a loop.",
    problemStatement:
      "Line 1 gives an integer `n` (`>= 1`). The next `n` lines each contain one integer. Use a loop to track and print the largest of those `n` integers (works even when all numbers are negative).",
    inputDescription: "Line 1: int `n`. Next `n` lines: one integer per line.",
    outputDescription: "Maximum integer.",
    constraints: ["1 <= n <= 100", "-100000 <= value <= 100000"],
    starterCode: `n = int(input())

# Read n integers in a loop and track best_max
`,
    testCases: [
      { id: "lp22-1", input: "4\n12\n45\n7\n29", expectedOutput: "45", isHidden: false, label: "Sample Test 1" },
      { id: "lp22-2", input: "3\n-10\n-3\n-25", expectedOutput: "-3", isHidden: false, label: "Sample Test 2 (All negative)" },
      { id: "lp22-3", input: "1\n99", expectedOutput: "99", isHidden: true, label: "Hidden Test 3" },
      { id: "lp22-4", input: "5\n0\n-5\n0\n8\n8", expectedOutput: "8", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Don't initialize `best_max = 0` — if all inputs are negative, `0` would wrongly win!",
      "Read the first number into `best_max = int(input())`, then loop `range(n - 1)` for the rest.",
      "Inside the loop: `if val > best_max: best_max = val`.",
      "1) `best_max = int(input())`, 2) `for _ in range(n - 1): val = int(input()); ...`, 3) `print(best_max)`.",
    ],
    solutionCode: `n = int(input())
best_max = int(input())
for _ in range(n - 1):
    val = int(input())
    if val > best_max:
        best_max = val
print(best_max)`,
    solutionExplanation:
      "Seeding `best_max` with the first input avoids bugs when every input is negative.",
  },
  {
    slug: "loops-collatz-step-count",
    title: "Collatz Sequence Step Counter",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Hard",
    shortDescription: "Count steps to reach `1` using the `3n + 1` / `n // 2` while loop.",
    problemStatement:
      "Read a positive integer `n`. Repeat while `n > 1`:\n- If `n` is even -> `n = n // 2`\n- If `n` is odd -> `n = 3 * n + 1`\nCount and print how many steps it takes to reach `1`.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Integer step count.",
    constraints: ["1 <= n <= 10000"],
    starterCode: `n = int(input())
steps = 0

# Loop while n > 1 and count steps
`,
    testCases: [
      { id: "lp23-1", input: "6", expectedOutput: "8", isHidden: false, label: "Sample Test 1" },
      { id: "lp23-2", input: "1", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (Already 1)" },
      { id: "lp23-3", input: "7", expectedOutput: "16", isHidden: true, label: "Hidden Test 3" },
      { id: "lp23-4", input: "16", expectedOutput: "4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `while n > 1:` so `n == 1` takes `0` steps.",
      "Inside the loop: check `n % 2 == 0` for `n //= 2`, else `n = 3 * n + 1`.",
      "Increment `steps += 1` on each pass.",
      "1) `while n > 1:`, 2) update `n`, 3) `steps += 1`, 4) `print(steps)`.",
    ],
    solutionCode: `n = int(input())
steps = 0
while n > 1:
    if n % 2 == 0:
        n //= 2
    else:
        n = 3 * n + 1
    steps += 1
print(steps)`,
    solutionExplanation:
      "`while n > 1` simulates each Collatz transition and counts iterations until reaching `1`.",
  },
  {
    slug: "loops-alternating-series-sum",
    title: "Alternating Sign Sum (1 - 2 + 3 - 4 ...)",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Compute `1 - 2 + 3 - 4 + ... +/- n` using a loop.",
    problemStatement:
      "Read a positive integer `n`. Compute `1 - 2 + 3 - 4 + ...` up to `n` (odd numbers are added, even numbers are subtracted) and print the final integer result.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Alternating sum integer.",
    constraints: ["1 <= n <= 10000"],
    starterCode: `n = int(input())
total = 0

# Add odd i, subtract even i from 1 to n
`,
    testCases: [
      { id: "lp24-1", input: "4", expectedOutput: "-2", isHidden: false, label: "Sample Test 1" },
      { id: "lp24-2", input: "5", expectedOutput: "3", isHidden: false, label: "Sample Test 2" },
      { id: "lp24-3", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "lp24-4", input: "10", expectedOutput: "-5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `i` from `1` to `n` inclusive.",
      "If `i % 2 == 1` (odd), do `total += i`; else do `total -= i`.",
      "Print `total` after the loop ends.",
      "1) `for i in range(1, n + 1):`, 2) add odd / subtract even, 3) `print(total)`.",
    ],
    solutionCode: `n = int(input())
total = 0
for i in range(1, n + 1):
    if i % 2 == 1:
        total += i
    else:
        total -= i
print(total)`,
    solutionExplanation:
      "Checking `i % 2 == 1` inside the loop alternates addition and subtraction on every iteration.",
  },
  {
    slug: "loops-all-factors",
    title: "Print All Factors of N",
    topic: "Loops",
    questionType: "coding",
    moduleId: 6,
    difficulty: "Medium",
    shortDescription: "Find and print every positive divisor of `n` in ascending order.",
    problemStatement:
      "Read a positive integer `n` and print all positive factors (divisors) of `n` in ascending order separated by single spaces.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Space-separated factors of `n`.",
    constraints: ["1 <= n <= 10000"],
    starterCode: `n = int(input())
factors = []

# Loop 1..n and collect i where n % i == 0
`,
    testCases: [
      { id: "lp25-1", input: "12", expectedOutput: "1 2 3 4 6 12", isHidden: false, label: "Sample Test 1" },
      { id: "lp25-2", input: "7", expectedOutput: "1 7", isHidden: false, label: "Sample Test 2" },
      { id: "lp25-3", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "lp25-4", input: "16", expectedOutput: "1 2 4 8 16", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `i` from `1` to `n` inclusive using `range(1, n + 1)`.",
      "Whenever `n % i == 0`, append `str(i)` to `factors`.",
      'Print `" ".join(factors)`.',
      '1) `for i in range(1, n + 1): if n % i == 0: factors.append(str(i))`, 2) `print(" ".join(factors))`.',
    ],
    solutionCode: `n = int(input())
factors = []
for i in range(1, n + 1):
    if n % i == 0:
        factors.append(str(i))
print(" ".join(factors))`,
    solutionExplanation:
      "Iterating `1..n` checks every candidate divisor in ascending order and joins matches with single spaces.",
  },
];
