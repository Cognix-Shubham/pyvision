import type { PracticeQuestion } from "@/lib/evaluator";

export const RECURSION_QUESTIONS: PracticeQuestion[] = [
  // =========================================================================
  // LEVEL 1: BASIC RECURSION & CALL STACK (EASY - 9 QUESTIONS)
  // =========================================================================
  {
    slug: "rec-countdown-to-one",
    title: "Recursive Countdown from N to 1",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Print numbers from `n` down to `1` using a recursive function.",
    problemStatement:
      "Read a positive integer `n`. Write a recursive function `countdown(n)` (no loops!) that prints each number from `n` down to `1`, one per line, followed by `Go!` when the base case (`n == 0`) is reached.",
    inputDescription: "A single positive integer `n`.",
    outputDescription: "`n` lines counting down to `1`, then `Go!`.",
    constraints: ["1 <= n <= 30", "Use recursion without for/while loops"],
    starterCode: `n = int(input())

def countdown(k):
    # Base case and recursive step
    pass

countdown(n)
`,
    testCases: [
      { id: "rec1-1", input: "3", expectedOutput: "3\n2\n1\nGo!", isHidden: false, label: "Sample Test 1" },
      { id: "rec1-2", input: "1", expectedOutput: "1\nGo!", isHidden: false, label: "Sample Test 2" },
      { id: "rec1-3", input: "5", expectedOutput: "5\n4\n3\n2\n1\nGo!", isHidden: true, label: "Hidden Test 3" },
      { id: "rec1-4", input: "2", expectedOutput: "2\n1\nGo!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "What should happen when `k == 0`? Print `\"Go!\"` and `return`.",
      "If `k > 0`, print `k` BEFORE calling `countdown(k - 1)`.",
      "Each call shrinks `k` by 1 until `k == 0` stops the stack.",
      "1) `if k == 0: print(\"Go!\"); return`, 2) `print(k); countdown(k - 1)`.",
    ],
    solutionCode: `n = int(input())

def countdown(k):
    if k == 0:
        print("Go!")
        return
    print(k)
    countdown(k - 1)

countdown(n)`,
    solutionExplanation:
      "Printing before the recursive call outputs values while the call stack winds down from `n` to `1`.",
  },
  {
    slug: "rec-count-up-to-n",
    title: "Print 1 to N on Call Stack Unwind",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Print `1` to `n` space-separated by printing after the recursive call.",
    problemStatement:
      "Read a positive integer `n`. Write a recursive function `build_up(k)` that visits down to the base case first and prints `1` through `n` on a single line separated by spaces during call-stack unwinding.",
    inputDescription: "A single positive integer `n`.",
    outputDescription: "Numbers `1` to `n` separated by single spaces.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

def print_up(k):
    # Recurse down to base case first, then collect/print on unwind
    pass
`,
    testCases: [
      { id: "rec2-1", input: "4", expectedOutput: "1 2 3 4", isHidden: false, label: "Sample Test 1" },
      { id: "rec2-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "rec2-3", input: "6", expectedOutput: "1 2 3 4 5 6", isHidden: true, label: "Hidden Test 3" },
      { id: "rec2-4", input: "2", expectedOutput: "1 2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Recurse with `k - 1` BEFORE handling `k`.",
      "Base case: when `k == 0`, return an empty list `[]` (or print nothing).",
      "Returning `collect(k - 1) + [str(k)]` builds `[\"1\", \"2\", ..., str(n)]` on unwind.",
      "1) `if k == 0: return []`, 2) `return collect(k - 1) + [str(k)]`, 3) `print(\" \".join(collect(n)))`.",
    ],
    solutionCode: `n = int(input())

def collect_up(k):
    if k == 0:
        return []
    return collect_up(k - 1) + [str(k)]

print(" ".join(collect_up(n)))`,
    solutionExplanation:
      "Placing `[str(k)]` after the recursive call builds the sequence in ascending order as stack frames unwind.",
  },
  {
    slug: "rec-sum-first-n",
    title: "Recursive Sum of First N Natural Numbers",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Compute `1 + 2 + ... + n` recursively.",
    problemStatement:
      "Read a non-negative integer `n`. Implement a recursive function `sum_n(n)` that returns `0` when `n == 0` and `n + sum_n(n - 1)` otherwise. Print the result.",
    inputDescription: "A single non-negative integer `n`.",
    outputDescription: "Integer sum from `1` to `n`.",
    constraints: ["0 <= n <= 500"],
    starterCode: `n = int(input())

def sum_n(k):
    # Return sum 1..k recursively
    pass

print(sum_n(n))
`,
    testCases: [
      { id: "rec3-1", input: "5", expectedOutput: "15", isHidden: false, label: "Sample Test 1" },
      { id: "rec3-2", input: "0", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (Base Case)" },
      { id: "rec3-3", input: "10", expectedOutput: "55", isHidden: true, label: "Hidden Test 3" },
      { id: "rec3-4", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: `if k == 0: return 0`.",
      "Recursive relation: sum of `1..k` equals `k + sum_n(k - 1)`.",
      "Trace `sum_n(3)` -> `3 + sum_n(2)` -> `3 + 2 + 1 + 0 = 6`.",
      "1) `if k <= 0: return 0`, 2) `return k + sum_n(k - 1)`.",
    ],
    solutionCode: `n = int(input())

def sum_n(k):
    if k <= 0:
        return 0
    return k + sum_n(k - 1)

print(sum_n(n))`,
    solutionExplanation:
      "Each frame suspends `k + (...)` on the stack until the base case `0` returns and additions unwind upward.",
  },
  {
    slug: "rec-factorial",
    title: "Recursive Factorial (N!)",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Compute `n!` recursively with base case `0! = 1`.",
    problemStatement:
      "Read a non-negative integer `n`. Write a recursive function `factorial(n)` returning `1` when `n <= 1` and `n * factorial(n - 1)` otherwise. Print `factorial(n)`.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "The value of `n!`.",
    constraints: ["0 <= n <= 20"],
    starterCode: `n = int(input())

def factorial(k):
    pass

print(factorial(n))
`,
    testCases: [
      { id: "rec4-1", input: "5", expectedOutput: "120", isHidden: false, label: "Sample Test 1" },
      { id: "rec4-2", input: "0", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (0! = 1)" },
      { id: "rec4-3", input: "7", expectedOutput: "5040", isHidden: true, label: "Hidden Test 3" },
      { id: "rec4-4", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "By definition `0! = 1` and `1! = 1`.",
      "Recursive step: `k * factorial(k - 1)`.",
      "Check base case `if k <= 1: return 1` first.",
      "1) `if k <= 1: return 1`, 2) `return k * factorial(k - 1)`.",
    ],
    solutionCode: `n = int(input())

def factorial(k):
    if k <= 1:
        return 1
    return k * factorial(k - 1)

print(factorial(n))`,
    solutionExplanation:
      "Classic value-returning recursion: frames multiply during unwinding from `1` up to `n`.",
  },
  {
    slug: "rec-power-base-exp",
    title: "Recursive Power Function (a^b)",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Compute `base ** exp` recursively without `**` or `pow()`.",
    problemStatement:
      "Read two integers `base` and `exp` (`exp >= 0`) on separate lines. Write a recursive function `rec_power(base, exp)` using `rec_power(base, 0) = 1` and `base * rec_power(base, exp - 1)`. Print the result.",
    inputDescription: "Line 1: `base`. Line 2: non-negative `exp`.",
    outputDescription: "Integer value of `base` raised to `exp`.",
    constraints: ["-20 <= base <= 20", "0 <= exp <= 20"],
    starterCode: `base = int(input())
exp = int(input())

def rec_power(b, e):
    pass

print(rec_power(base, exp))
`,
    testCases: [
      { id: "rec5-1", input: "2\n5", expectedOutput: "32", isHidden: false, label: "Sample Test 1" },
      { id: "rec5-2", input: "9\n0", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (exp=0)" },
      { id: "rec5-3", input: "-3\n3", expectedOutput: "-27", isHidden: true, label: "Hidden Test 3" },
      { id: "rec5-4", input: "5\n4", expectedOutput: "625", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Anything to the power `0` is `1` (`if e == 0: return 1`).",
      "For `e > 0`, `b^e = b * b^(e - 1)`.",
      "Do not forget to return the multiplication result.",
      "1) `if e == 0: return 1`, 2) `return b * rec_power(b, e - 1)`.",
    ],
    solutionCode: `base = int(input())
exp = int(input())

def rec_power(b, e):
    if e == 0:
        return 1
    return b * rec_power(b, e - 1)

print(rec_power(base, exp))`,
    solutionExplanation:
      "Reducing `exp` by `1` per call guarantees reaching the `e == 0` base case in `exp` stack frames.",
  },
  {
    slug: "rec-sum-digits",
    title: "Recursive Sum of Digits",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Find the sum of all digits of `n` using recursion (`% 10` and `// 10`).",
    problemStatement:
      "Read a non-negative integer `n`. Compute the sum of its digits using a recursive function `sum_digits(n)` without converting to a string.",
    inputDescription: "A single non-negative integer `n`.",
    outputDescription: "Sum of digits of `n`.",
    constraints: ["0 <= n <= 10**12"],
    starterCode: `n = int(input())

def sum_digits(num):
    pass

print(sum_digits(n))
`,
    testCases: [
      { id: "rec6-1", input: "452", expectedOutput: "11", isHidden: false, label: "Sample Test 1" },
      { id: "rec6-2", input: "0", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (Zero)" },
      { id: "rec6-3", input: "9999", expectedOutput: "36", isHidden: true, label: "Hidden Test 3" },
      { id: "rec6-4", input: "1005", expectedOutput: "6", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: when `num < 10`, return `num` itself.",
      "The last digit is `num % 10`, and the remaining prefix is `num // 10`.",
      "Combine: `(num % 10) + sum_digits(num // 10)`.",
      "1) `if num < 10: return num`, 2) `return (num % 10) + sum_digits(num // 10)`.",
    ],
    solutionCode: `n = int(input())

def sum_digits(num):
    if num < 10:
        return num
    return (num % 10) + sum_digits(num // 10)

print(sum_digits(n))`,
    solutionExplanation:
      "Integer division `// 10` strips one digit per recursive call until a single-digit base case remains.",
  },
  {
    slug: "rec-count-digits",
    title: "Recursive Digit Counter",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Count how many digits a non-negative integer `n` has recursively.",
    problemStatement:
      "Read a non-negative integer `n`. Write a recursive function `count_digits(n)` that returns the number of digits in `n` (note: `0` has `1` digit).",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Number of digits in `n`.",
    constraints: ["0 <= n <= 10**15"],
    starterCode: `n = int(input())

def count_digits(num):
    pass

print(count_digits(n))
`,
    testCases: [
      { id: "rec7-1", input: "7842", expectedOutput: "4", isHidden: false, label: "Sample Test 1" },
      { id: "rec7-2", input: "0", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (Zero)" },
      { id: "rec7-3", input: "100000", expectedOutput: "6", isHidden: true, label: "Hidden Test 3" },
      { id: "rec7-4", input: "9", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Any single-digit number (`num < 10`, including `0`) has `1` digit.",
      "Using `num < 10` as the base case avoids returning `0` for input `0`!",
      "Recursive step: `1 + count_digits(num // 10)`.",
      "1) `if num < 10: return 1`, 2) `return 1 + count_digits(num // 10)`.",
    ],
    solutionCode: `n = int(input())

def count_digits(num):
    if num < 10:
        return 1
    return 1 + count_digits(num // 10)

print(count_digits(n))`,
    solutionExplanation:
      "Choosing `num < 10` as the base case cleanly handles `n = 0` returning `1`.",
  },
  {
    slug: "rec-reverse-string",
    title: "Reverse a String Recursively",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Reverse a string using recursion without `[::-1]` or `reversed()`.",
    problemStatement:
      "Read a string `s`. Write a recursive function `rev(s)` that returns `s` reversed and print the result.",
    inputDescription: "A single line string `s` (may be single char or spaces).",
    outputDescription: "The reversed string.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

def rev(text):
    pass

print(rev(s))
`,
    testCases: [
      { id: "rec8-1", input: "pyvision", expectedOutput: "noisivyp", isHidden: false, label: "Sample Test 1" },
      { id: "rec8-2", input: "A", expectedOutput: "A", isHidden: false, label: "Sample Test 2" },
      { id: "rec8-3", input: "racecar!", expectedOutput: "!racecar", isHidden: true, label: "Hidden Test 3" },
      { id: "rec8-4", input: "hello world", expectedOutput: "dlrow olleh", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: if `len(text) <= 1`, return `text`.",
      "Reverse everything after index 0 first: `rev(text[1:])`.",
      "Append the first character `text[0]` to the end: `rev(text[1:]) + text[0]`.",
      "1) `if len(text) <= 1: return text`, 2) `return rev(text[1:]) + text[0]`.",
    ],
    solutionCode: `s = input()

def rev(text):
    if len(text) <= 1:
        return text
    return rev(text[1:]) + text[0]

print(rev(s))`,
    solutionExplanation:
      "Peeling off `text[0]` and placing it after `rev(text[1:])` reverses characters as frames unwind.",
  },
  {
    slug: "rec-string-length",
    title: "Recursive String Length",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Easy",
    shortDescription: "Compute the length of a string recursively without calling `len()`.",
    problemStatement:
      "Read a string `s`. Write a recursive function `str_len(s)` that computes its length without using Python's built-in `len()`.",
    inputDescription: "A single string `s`.",
    outputDescription: "Integer length of `s`.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

def str_len(text):
    pass

print(str_len(s))
`,
    testCases: [
      { id: "rec9-1", input: "stack", expectedOutput: "5", isHidden: false, label: "Sample Test 1" },
      { id: "rec9-2", input: "x", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "rec9-3", input: "python 3", expectedOutput: "8", isHidden: true, label: "Hidden Test 3" },
      { id: "rec9-4", input: "recursion", expectedOutput: "9", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check if `text == \"\"`: return `0`.",
      "Otherwise slice one character off: `1 + str_len(text[1:])`.",
      "Notice `text[1:]` turns a 1-character string into `\"\"` cleanly.",
      "1) `if text == \"\": return 0`, 2) `return 1 + str_len(text[1:])`.",
    ],
    solutionCode: `s = input()

def str_len(text):
    if text == "":
        return 0
    return 1 + str_len(text[1:])

print(str_len(s))`,
    solutionExplanation:
      "Slicing `text[1:]` shortens the string by 1 per call until `\"\"` hits the base case `0`.",
  },

  // =========================================================================
  // LEVEL 2: INTERMEDIATE RECURSION ON NUMBERS, STRINGS & LISTS (MEDIUM - 9)
  // =========================================================================
  {
    slug: "rec-fibonacci-nth",
    title: "Nth Fibonacci Number (Recursive)",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Compute the `n`-th Fibonacci number where `F(0)=0, F(1)=1`.",
    problemStatement:
      "Read a non-negative integer `n`. Write a recursive function `fib(n)` returning `n` when `n <= 1`, and `fib(n - 1) + fib(n - 2)` otherwise. Print `fib(n)`.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "The `n`-th Fibonacci integer.",
    constraints: ["0 <= n <= 25"],
    starterCode: `n = int(input())

def fib(k):
    pass

print(fib(n))
`,
    testCases: [
      { id: "rec10-1", input: "6", expectedOutput: "8", isHidden: false, label: "Sample Test 1" },
      { id: "rec10-2", input: "0", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (F0)" },
      { id: "rec10-3", input: "10", expectedOutput: "55", isHidden: true, label: "Hidden Test 3" },
      { id: "rec10-4", input: "1", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "There are TWO base cases: `F(0) = 0` and `F(1) = 1`, i.e. `if k <= 1: return k`.",
      "Recursive branching spawns two calls: `fib(k - 1) + fib(k - 2)`.",
      "With `n <= 25`, standard branching finishes quickly.",
      "1) `if k <= 1: return k`, 2) `return fib(k - 1) + fib(k - 2)`.",
    ],
    solutionCode: `n = int(input())

def fib(k):
    if k <= 1:
        return k
    return fib(k - 1) + fib(k - 2)

print(fib(n))`,
    solutionExplanation:
      "Fibonacci shows tree-shaped recursion where each frame branches into two smaller recursive calls before combining their returns.",
  },
  {
    slug: "rec-palindrome-check",
    title: "Recursive Palindrome Checker",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Check whether a string reads the same forward and backward using two-pointer recursion.",
    problemStatement:
      "Read a word `s`. Write a recursive helper `is_pal(s, left, right)` that checks whether `s` is a palindrome (case-sensitive). Print `YES` if palindrome, else `NO`.",
    inputDescription: "A non-empty string `s` without surrounding whitespace.",
    outputDescription: "`YES` or `NO`.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input().strip()

def is_pal(text, left, right):
    pass

print("YES" if is_pal(s, 0, len(s) - 1) else "NO")
`,
    testCases: [
      { id: "rec11-1", input: "level", expectedOutput: "YES", isHidden: false, label: "Sample Test 1" },
      { id: "rec11-2", input: "python", expectedOutput: "NO", isHidden: false, label: "Sample Test 2" },
      { id: "rec11-3", input: "abba", expectedOutput: "YES", isHidden: true, label: "Hidden Test 3" },
      { id: "rec11-4", input: "abca", expectedOutput: "NO", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If `left >= right`, all outer pairs matched — return `True`.",
      "If `text[left] != text[right]`, fail early and return `False`.",
      "Otherwise shrink inward: `return is_pal(text, left + 1, right - 1)`.",
      "Passing `(left, right)` indices avoids copying sliced strings at every step.",
    ],
    solutionCode: `s = input().strip()

def is_pal(text, left, right):
    if left >= right:
        return True
    if text[left] != text[right]:
        return False
    return is_pal(text, left + 1, right - 1)

print("YES" if is_pal(s, 0, len(s) - 1) else "NO")`,
    solutionExplanation:
      "Index-based recursion shrinks `[left, right]` by 2 characters per call with `O(1)` slicing overhead.",
  },
  {
    slug: "rec-array-sum",
    title: "Recursive List Sum by Index",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Compute the sum of a list of integers recursively without `sum()` or loops.",
    problemStatement:
      "Read a line of space-separated integers `nums`. Write a recursive function `arr_sum(nums, idx)` returning the sum from index `idx` to the end, and print `arr_sum(nums, 0)`.",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "Integer total sum.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `nums = list(map(int, input().split()))

def arr_sum(arr, idx):
    pass

print(arr_sum(nums, 0))
`,
    testCases: [
      { id: "rec12-1", input: "3 7 2 8", expectedOutput: "20", isHidden: false, label: "Sample Test 1" },
      { id: "rec12-2", input: "-5 10 -3", expectedOutput: "2", isHidden: false, label: "Sample Test 2 (Negatives)" },
      { id: "rec12-3", input: "42", expectedOutput: "42", isHidden: true, label: "Hidden Test 3" },
      { id: "rec12-4", input: "1 2 3 4 5", expectedOutput: "15", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: when `idx == len(arr)`, no elements remain, so return `0`.",
      "Recursive case: `arr[idx] + arr_sum(arr, idx + 1)`.",
      "Passing `idx` keeps the list intact without slicing copies.",
      "1) `if idx >= len(arr): return 0`, 2) `return arr[idx] + arr_sum(arr, idx + 1)`.",
    ],
    solutionCode: `nums = list(map(int, input().split()))

def arr_sum(arr, idx):
    if idx >= len(arr):
        return 0
    return arr[idx] + arr_sum(arr, idx + 1)

print(arr_sum(nums, 0))`,
    solutionExplanation:
      "Using an advancing `idx` pointer achieves `O(n)` total work instead of `O(n^2)` from slicing.",
  },
  {
    slug: "rec-array-max",
    title: "Find Maximum Element Recursively",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Find the largest integer in a list (including all-negative lists) recursively.",
    problemStatement:
      "Read space-separated integers `nums`. Write a recursive function `rec_max(nums, idx)` that returns the maximum value from `idx` onward without using `max()` or loops.",
    inputDescription: "At least one space-separated integer.",
    outputDescription: "Maximum integer in `nums`.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `nums = list(map(int, input().split()))

def rec_max(arr, idx):
    pass

print(rec_max(nums, 0))
`,
    testCases: [
      { id: "rec13-1", input: "4 19 2 8", expectedOutput: "19", isHidden: false, label: "Sample Test 1" },
      { id: "rec13-2", input: "-15 -3 -40", expectedOutput: "-3", isHidden: false, label: "Sample Test 2 (All Negative)" },
      { id: "rec13-3", input: "99", expectedOutput: "99", isHidden: true, label: "Hidden Test 3" },
      { id: "rec13-4", input: "5 5 10 5", expectedOutput: "10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "What is the maximum of a 1-element suffix (`idx == len(arr) - 1`)? That single element `arr[idx]`!",
      "Do NOT return `0` as the base case — that breaks all-negative inputs like `[-15, -3]`.",
      "Compare `arr[idx]` against `rest_max = rec_max(arr, idx + 1)`.",
      "1) `if idx == len(arr) - 1: return arr[idx]`, 2) `rest = rec_max(arr, idx + 1)`, 3) `return arr[idx] if arr[idx] > rest else rest`.",
    ],
    solutionCode: `nums = list(map(int, input().split()))

def rec_max(arr, idx):
    if idx == len(arr) - 1:
        return arr[idx]
    rest = rec_max(arr, idx + 1)
    return arr[idx] if arr[idx] > rest else rest

print(rec_max(nums, 0))`,
    solutionExplanation:
      "Stopping at the last element (`len(arr) - 1`) preserves correctness for negative numbers.",
  },
  {
    slug: "rec-count-occurrences",
    title: "Count Target Occurrences Recursively",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Count how many times `target` appears in a list recursively.",
    problemStatement:
      "Read space-separated integers `nums` on Line 1, and an integer `target` on Line 2. Recursively count how many times `target` appears in `nums` and print the count.",
    inputDescription: "Line 1: integers. Line 2: integer `target`.",
    outputDescription: "Frequency count of `target`.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `nums = list(map(int, input().split()))
target = int(input())

def count_val(arr, idx, target):
    pass

print(count_val(nums, 0, target))
`,
    testCases: [
      { id: "rec14-1", input: "2 5 2 8 2\n2", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "rec14-2", input: "1 2 3 4\n9", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (Not Found)" },
      { id: "rec14-3", input: "7 7 7\n7", expectedOutput: "3", isHidden: true, label: "Hidden Test 3" },
      { id: "rec14-4", input: "10\n10", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: `if idx >= len(arr): return 0`.",
      "Let `hit = 1 if arr[idx] == target else 0`.",
      "Return `hit + count_val(arr, idx + 1, target)`.",
      "Each frame contributes `1` or `0` to the final count during unwinding.",
    ],
    solutionCode: `nums = list(map(int, input().split()))
target = int(input())

def count_val(arr, idx, target):
    if idx >= len(arr):
        return 0
    hit = 1 if arr[idx] == target else 0
    return hit + count_val(arr, idx + 1, target)

print(count_val(nums, 0, target))`,
    solutionExplanation:
      "Converts each element check into `0` or `1` and accumulates counts cleanly across stack frames.",
  },
  {
    slug: "rec-is-sorted-strict",
    title: "Check If List Is Sorted Recursively",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Verify whether a list is sorted in non-decreasing order using recursion.",
    problemStatement:
      "Read space-separated integers `nums`. Write a recursive function `is_sorted(nums, idx)` returning `True` if every pair satisfies `nums[i] <= nums[i + 1]`, else `False`.",
    inputDescription: "Space-separated integers.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `nums = list(map(int, input().split()))

def is_sorted(arr, idx):
    pass

print(is_sorted(nums, 0))
`,
    testCases: [
      { id: "rec15-1", input: "1 3 3 7 9", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "rec15-2", input: "1 5 4 8", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "rec15-3", input: "10", expectedOutput: "True", isHidden: true, label: "Hidden Test 3 (Single)" },
      { id: "rec15-4", input: "9 8 7", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If `idx >= len(arr) - 1`, there are 0 or 1 items left — automatically sorted (`True`).",
      "If `arr[idx] > arr[idx + 1]`, return `False` immediately without recursing further.",
      "Otherwise return `is_sorted(arr, idx + 1)`.",
      "Early-return `False` acts like a short-circuit break inside recursion.",
    ],
    solutionCode: `nums = list(map(int, input().split()))

def is_sorted(arr, idx):
    if idx >= len(arr) - 1:
        return True
    if arr[idx] > arr[idx + 1]:
        return False
    return is_sorted(arr, idx + 1)

print(is_sorted(nums, 0))`,
    solutionExplanation:
      "Tail-recursive adjacent comparison terminates as soon as an inversion `arr[idx] > arr[idx + 1]` is seen.",
  },
  {
    slug: "rec-gcd-euclid",
    title: "Euclidean GCD Using Recursion",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Compute the Greatest Common Divisor of `a` and `b` using Euclid's recursive algorithm.",
    problemStatement:
      "Read two non-negative integers `a` and `b` (not both zero) on one line. Write a recursive function `gcd(a, b)` using Euclid's rule `gcd(a, b) = gcd(b, a % b)` with base case `gcd(a, 0) = a`. Print the result.",
    inputDescription: "Two space-separated integers `a b`.",
    outputDescription: "Greatest common divisor of `a` and `b`.",
    constraints: ["0 <= a, b <= 10**9", "a + b > 0"],
    starterCode: `a, b = map(int, input().split())

def gcd(x, y):
    pass

print(gcd(a, b))
`,
    testCases: [
      { id: "rec16-1", input: "48 18", expectedOutput: "6", isHidden: false, label: "Sample Test 1" },
      { id: "rec16-2", input: "17 13", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (Coprime)" },
      { id: "rec16-3", input: "0 25", expectedOutput: "25", isHidden: true, label: "Hidden Test 3" },
      { id: "rec16-4", input: "270 192", expectedOutput: "6", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: `if y == 0: return x`.",
      "Notice if `x < y`, `gcd(x, y)` automatically swaps to `gcd(y, x)` on the first step because `x % y == x`!",
      "Recursive call: `return gcd(y, x % y)`.",
      "1) `if y == 0: return x`, 2) `return gcd(y, x % y)`.",
    ],
    solutionCode: `a, b = map(int, input().split())

def gcd(x, y):
    if y == 0:
        return x
    return gcd(y, x % y)

print(gcd(a, b))`,
    solutionExplanation:
      "Euclid's algorithm shrinks the remainder rapidly in `O(log(min(a, b)))` stack frames.",
  },
  {
    slug: "rec-decimal-to-binary",
    title: "Decimal to Binary String Recursively",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Convert a non-negative integer into its binary representation recursively.",
    problemStatement:
      "Read a non-negative integer `n`. Write a recursive function `to_binary(n)` (without `bin()` or `format()`) returning the binary string of `n`, and print it.",
    inputDescription: "A non-negative integer `n`.",
    outputDescription: "Binary representation without `0b` prefix.",
    constraints: ["0 <= n <= 10**6"],
    starterCode: `n = int(input())

def to_binary(num):
    pass

print(to_binary(n))
`,
    testCases: [
      { id: "rec17-1", input: "13", expectedOutput: "1101", isHidden: false, label: "Sample Test 1" },
      { id: "rec17-2", input: "0", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (Zero)" },
      { id: "rec17-3", input: "32", expectedOutput: "100000", isHidden: true, label: "Hidden Test 3" },
      { id: "rec17-4", input: "19", expectedOutput: "10011", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: when `num < 2`, return `str(num)` (handles both `0` and `1`!).",
      "The highest bits come from `to_binary(num // 2)` and the lowest bit is `str(num % 2)`.",
      "Concatenate: `to_binary(num // 2) + str(num % 2)`.",
      "1) `if num < 2: return str(num)`, 2) `return to_binary(num // 2) + str(num % 2)`.",
    ],
    solutionCode: `n = int(input())

def to_binary(num):
    if num < 2:
        return str(num)
    return to_binary(num // 2) + str(num % 2)

print(to_binary(n))`,
    solutionExplanation:
      "Recursing on `num // 2` before appending `num % 2` produces bits in Most-Significant-Bit to Least-Significant-Bit order automatically.",
  },
  {
    slug: "rec-replace-char",
    title: "Replace Character in String Recursively",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Medium",
    shortDescription: "Replace every occurrence of character `old` with `new` using recursion.",
    problemStatement:
      "Read a string `s` (Line 1), a single target character `old` (Line 2), and replacement character `new` (Line 3). Write a recursive function `replace_char(s, old, new)` without using `.replace()`.",
    inputDescription: "Line 1: string `s`. Line 2: char `old`. Line 3: char `new`.",
    outputDescription: "Transformed string.",
    constraints: ["1 <= len(s) <= 200", "len(old) == len(new) == 1"],
    starterCode: `s = input()
old_ch = input()
new_ch = input()

def replace_char(text, old_c, new_c):
    pass

print(replace_char(s, old_ch, new_ch))
`,
    testCases: [
      { id: "rec18-1", input: "banana\na\no", expectedOutput: "bonono", isHidden: false, label: "Sample Test 1" },
      { id: "rec18-2", input: "hello\nz\nx", expectedOutput: "hello", isHidden: false, label: "Sample Test 2 (No Match)" },
      { id: "rec18-3", input: "aaaa\na\nb", expectedOutput: "bbbb", isHidden: true, label: "Hidden Test 3" },
      { id: "rec18-4", input: "py-vision\n-\n_", expectedOutput: "py_vision", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: `if text == \"\": return \"\"`.",
      "Check `head = new_c if text[0] == old_c else text[0]`.",
      "Combine: `head + replace_char(text[1:], old_c, new_c)`.",
      "Return empty string when empty, otherwise transform `text[0]` and recurse on `text[1:]`.",
    ],
    solutionCode: `s = input()
old_ch = input()
new_ch = input()

def replace_char(text, old_c, new_c):
    if text == "":
        return ""
    head = new_c if text[0] == old_c else text[0]
    return head + replace_char(text[1:], old_c, new_c)

print(replace_char(s, old_ch, new_ch))`,
    solutionExplanation:
      "Transforms one character at the head of each frame and combines with the recursively transformed tail.",
  },

  // =========================================================================
  // LEVEL 3: ADVANCED CALL STACK, DIVIDE & CONQUER & BACKTRACKING (HARD - 7)
  // =========================================================================
  {
    slug: "rec-binary-search",
    title: "Recursive Binary Search",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Hard",
    shortDescription: "Find the 0-based index of `target` in a sorted list using divide-and-conquer recursion.",
    problemStatement:
      "Read sorted space-separated integers `nums` (Line 1) and an integer `target` (Line 2). Implement recursive `binary_search(nums, target, lo, hi)` returning the 0-based index of `target`, or `-1` if absent.",
    inputDescription: "Line 1: strictly increasing integers. Line 2: `target`.",
    outputDescription: "Index (`0..len-1`) or `-1`.",
    constraints: ["1 <= len(nums) <= 1000", "Values strictly increasing"],
    starterCode: `nums = list(map(int, input().split()))
target = int(input())

def binary_search(arr, target, lo, hi):
    pass

print(binary_search(nums, target, 0, len(nums) - 1))
`,
    testCases: [
      { id: "rec19-1", input: "2 5 9 14 21 30\n14", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "rec19-2", input: "2 5 9 14 21 30\n15", expectedOutput: "-1", isHidden: false, label: "Sample Test 2 (Absent)" },
      { id: "rec19-3", input: "10 20 30 40\n10", expectedOutput: "0", isHidden: true, label: "Hidden Test 3 (First)" },
      { id: "rec19-4", input: "10 20 30 40\n40", expectedOutput: "3", isHidden: true, label: "Hidden Test 4 (Last)" },
    ],
    hints: [
      "Base case when search range becomes empty: `if lo > hi: return -1`.",
      "Compute `mid = (lo + hi) // 2`.",
      "If `arr[mid] == target`, return `mid`; if `arr[mid] < target`, search `(mid + 1, hi)`; else search `(lo, mid - 1)`.",
      "Don't forget `return` in front of the recursive calls!",
    ],
    solutionCode: `nums = list(map(int, input().split()))
target = int(input())

def binary_search(arr, target, lo, hi):
    if lo > hi:
        return -1
    mid = (lo + hi) // 2
    if arr[mid] == target:
        return mid
    if arr[mid] < target:
        return binary_search(arr, target, mid + 1, hi)
    return binary_search(arr, target, lo, mid - 1)

print(binary_search(nums, target, 0, len(nums) - 1))`,
    solutionExplanation:
      "Halving the search window `[lo, hi]` on every call cuts the problem in `O(log n)` stack depth.",
  },
  {
    slug: "rec-flatten-nested-list",
    title: "Flatten Arbitrarily Nested Lists",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Hard",
    shortDescription: "Recursively flatten nested Python lists of arbitrary depth into one flat list.",
    problemStatement:
      "Read a Python nested list literal on one line (parsed via `ast.literal_eval`), e.g. `[1, [2, [3, 4], 5], []]`. Write a recursive function `flatten(data)` returning a single flat list of integers, and print them space-separated (or `EMPTY` if no integers exist).",
    inputDescription: "A valid nested list literal of ints and sublists.",
    outputDescription: "Space-separated flattened integers, or `EMPTY`.",
    constraints: ["Depth <= 30", "Total elements <= 200"],
    starterCode: `import ast
data = ast.literal_eval(input())

def flatten(items):
    pass

res = flatten(data)
print(" ".join(map(str, res)) if res else "EMPTY")
`,
    testCases: [
      { id: "rec20-1", input: "[1, [2, [3, 4], 5], []]", expectedOutput: "1 2 3 4 5", isHidden: false, label: "Sample Test 1" },
      { id: "rec20-2", input: "[[], [[]]]", expectedOutput: "EMPTY", isHidden: false, label: "Sample Test 2 (All Empty)" },
      { id: "rec20-3", input: "[[10], 20, [[30, [40]]]]", expectedOutput: "10 20 30 40", isHidden: true, label: "Hidden Test 3" },
      { id: "rec20-4", input: "[7, 8, 9]", expectedOutput: "7 8 9", isHidden: true, label: "Hidden Test 4 (Already Flat)" },
    ],
    hints: [
      "Iterate through `items`: if `isinstance(item, list)`, extend `result` with `flatten(item)`.",
      "Otherwise `item` is an integer base element, so `result.append(item)`.",
      "Returning `[]` for empty sublists handles `[]` and `[[]]` automatically.",
      "1) `out = []`, 2) loop `for x in items:`, 3) `out.extend(flatten(x))` if list else `out.append(x)`.",
    ],
    solutionCode: `import ast
data = ast.literal_eval(input())

def flatten(items):
    out = []
    for x in items:
        if isinstance(x, list):
            out.extend(flatten(x))
        else:
            out.append(x)
    return out

res = flatten(data)
print(" ".join(map(str, res)) if res else "EMPTY")`,
    solutionExplanation:
      "Tree-shaped recursive flattening handles arbitrarily deep nesting that a fixed number of loops cannot.",
  },
  {
    slug: "rec-climb-stairs-memo",
    title: "Climb N Stairs with Memoized Recursion",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Hard",
    shortDescription: "Count distinct ways to climb `n` stairs (1 or 2 steps at a time) using memoization.",
    problemStatement:
      "You can climb `1` or `2` steps at a time. Read an integer `n` (`1 <= n <= 60`). Write a **memoized** recursive function `ways(n, memo)` (caching computed subproblems in a dict) so it runs instantly even for `n = 60` without timing out.",
    inputDescription: "Integer `n`.",
    outputDescription: "Number of distinct ways to reach step `n`.",
    constraints: ["1 <= n <= 60", "Naive un-memoized recursion will time out for n=50+"],
    starterCode: `n = int(input())
memo = {}

def ways(k):
    # Use memo dict to cache subproblems
    pass

print(ways(n))
`,
    testCases: [
      { id: "rec21-1", input: "4", expectedOutput: "5", isHidden: false, label: "Sample Test 1" },
      { id: "rec21-2", input: "1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "rec21-3", input: "40", expectedOutput: "165580141", isHidden: true, label: "Hidden Test 3 (Large N=40)" },
      { id: "rec21-4", input: "50", expectedOutput: "20365011074", isHidden: true, label: "Hidden Test 4 (Large N=50)" },
    ],
    hints: [
      "Base cases: `ways(0) = 1`, `ways(1) = 1` (or `ways(1) = 1, ways(2) = 2`).",
      "Before computing `ways(k)`, check `if k in memo: return memo[k]`.",
      "Store `memo[k] = ways(k - 1) + ways(k - 2)` before returning.",
      "Memoization cuts exponential `O(2^n)` calls down to linear `O(n)` calls.",
    ],
    solutionCode: `n = int(input())
memo = {}

def ways(k):
    if k <= 1:
        return 1
    if k in memo:
        return memo[k]
    memo[k] = ways(k - 1) + ways(k - 2)
    return memo[k]

print(ways(n))`,
    solutionExplanation:
      "Top-down Dynamic Programming (memoized recursion) eliminates duplicate subtrees from the recursion call graph.",
  },
  {
    slug: "rec-power-fast-exponentiation",
    title: "Fast Modular Exponentiation (Divide & Conquer)",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Hard",
    shortDescription: "Compute `(base ** exp) % mod` recursively in `O(log exp)` depth via exponent halving.",
    problemStatement:
      "Read three integers `base`, `exp`, and `mod` (`mod >= 1`) separated by spaces. Implement recursive binary exponentiation `mod_pow(base, exp, mod)` in `O(log exp)` depth (even when `exp = 10**12`!) without calling `pow(a, b, m)`.",
    inputDescription: "Space-separated integers `base exp mod`.",
    outputDescription: "Integer `(base ** exp) % mod`.",
    constraints: ["0 <= base <= 10**9", "0 <= exp <= 10**12", "1 <= mod <= 10**9"],
    starterCode: `base, exp, mod = map(int, input().split())

def mod_pow(b, e, m):
    pass

print(mod_pow(base, exp, mod))
`,
    testCases: [
      { id: "rec22-1", input: "2 10 1000", expectedOutput: "24", isHidden: false, label: "Sample Test 1" },
      { id: "rec22-2", input: "5 0 7", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (exp=0)" },
      { id: "rec22-3", input: "3 1000000000 1000000007", expectedOutput: "235939645", isHidden: true, label: "Hidden Test 3 (Huge exp)" },
      { id: "rec22-4", input: "7 13 1", expectedOutput: "0", isHidden: true, label: "Hidden Test 4 (mod=1)" },
    ],
    hints: [
      "Base case: `if e == 0: return 1 % m` (notice `1 % 1 == 0`!).",
      "Compute `half = mod_pow(b, e // 2, m)` ONCE per level and square it: `sq = (half * half) % m`.",
      "If `e % 2 == 1`, multiply by `b % m` modulo `m`.",
      "Halving `e` keeps stack depth under `~40` frames even for `exp = 10^12`.",
    ],
    solutionCode: `base, exp, mod = map(int, input().split())

def mod_pow(b, e, m):
    if e == 0:
        return 1 % m
    half = mod_pow(b, e // 2, m)
    res = (half * half) % m
    if e % 2 == 1:
        res = (res * (b % m)) % m
    return res

print(mod_pow(base, exp, mod))`,
    solutionExplanation:
      "Binary exponentiation halves `exp` at each call, avoiding `RecursionError` and large intermediate numbers via `% m`.",
  },
  {
    slug: "rec-all-subsequences",
    title: "Generate All Subsequences via Include/Exclude Recursion",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Hard",
    shortDescription: "Generate all non-empty subsequences of a string using include/exclude backtracking.",
    problemStatement:
      "Read a short string `s` of distinct characters (`1 <= len(s) <= 8`). Use include/exclude recursion to generate all **non-empty** subsequences of `s`, then print them sorted lexicographically, one per line.",
    inputDescription: "A string `s`.",
    outputDescription: "All `2^len(s) - 1` non-empty subsequences in sorted order, one per line.",
    constraints: ["1 <= len(s) <= 8"],
    starterCode: `s = input().strip()
results = []

def gen(idx, current):
    # Base case at idx == len(s): append current if non-empty
    # Include s[idx] and exclude s[idx]
    pass

gen(0, "")
for item in sorted(results):
    print(item)
`,
    testCases: [
      { id: "rec23-1", input: "ab", expectedOutput: "a\nab\nb", isHidden: false, label: "Sample Test 1" },
      { id: "rec23-2", input: "x", expectedOutput: "x", isHidden: false, label: "Sample Test 2" },
      { id: "rec23-3", input: "abc", expectedOutput: "a\nab\nabc\nac\nb\nbc\nc", isHidden: true, label: "Hidden Test 3" },
      { id: "rec23-4", input: "12", expectedOutput: "1\n12\n2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "At index `idx == len(s)`, if `current != \"\"`, append `current` to `results` and `return`.",
      "Two choices at `idx`: include `s[idx]` (`gen(idx + 1, current + s[idx])`) or exclude it (`gen(idx + 1, current)`).",
      "Sorting `results` ensures deterministic lexicographical output.",
      "1) `if idx == len(s): if current: results.append(current); return`, 2) branch include & exclude.",
    ],
    solutionCode: `s = input().strip()
results = []

def gen(idx, current):
    if idx == len(s):
        if current:
            results.append(current)
        return
    gen(idx + 1, current + s[idx])
    gen(idx + 1, current)

gen(0, "")
for item in sorted(results):
    print(item)`,
    solutionExplanation:
      "Every character independently chooses include or exclude, forming a binary recursion tree of depth `len(s)`.",
  },
  {
    slug: "rec-tower-of-hanoi",
    title: "Tower of Hanoi Recursive Moves",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Hard",
    shortDescription: "Print the sequence of optimal moves for `n` disks from rod `A` to `C` via `B`.",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 5`). Implement the recursive Tower of Hanoi solver `hanoi(n, src, aux, dst)` to move `n` disks from rod `A` to rod `C` using auxiliary rod `B`. Print each move as `Move disk <k> from <src> to <dst>`.",
    inputDescription: "Integer `n` (number of disks).",
    outputDescription: "`2^n - 1` lines describing disk moves.",
    constraints: ["1 <= n <= 5"],
    starterCode: `n = int(input())

def hanoi(k, src, aux, dst):
    pass

hanoi(n, "A", "B", "C")
`,
    testCases: [
      { id: "rec24-1", input: "2", expectedOutput: "Move disk 1 from A to B\nMove disk 2 from A to C\nMove disk 1 from B to C", isHidden: false, label: "Sample Test 1" },
      { id: "rec24-2", input: "1", expectedOutput: "Move disk 1 from A to C", isHidden: false, label: "Sample Test 2" },
      {
        id: "rec24-3",
        input: "3",
        expectedOutput:
          "Move disk 1 from A to C\nMove disk 2 from A to B\nMove disk 1 from C to B\nMove disk 3 from A to C\nMove disk 1 from B to A\nMove disk 2 from B to C\nMove disk 1 from A to C",
        isHidden: true,
        label: "Hidden Test 3",
      },
      { id: "rec24-4", input: "4", expectedOutput: "Move disk 1 from A to B\nMove disk 2 from A to C\nMove disk 1 from B to C\nMove disk 3 from A to B\nMove disk 1 from C to A\nMove disk 2 from C to B\nMove disk 1 from A to B\nMove disk 4 from A to C\nMove disk 1 from B to C\nMove disk 2 from B to A\nMove disk 1 from C to A\nMove disk 3 from B to C\nMove disk 1 from A to B\nMove disk 2 from A to C\nMove disk 1 from B to C", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Base case: when `k == 0`, return immediately (nothing to move).",
      "Step 1: Move top `k - 1` disks from `src` to `aux` using `dst`: `hanoi(k - 1, src, dst, aux)`.",
      "Step 2: Print `f\"Move disk {k} from {src} to {dst}\"`.",
      "Step 3: Move `k - 1` disks from `aux` to `dst` using `src`: `hanoi(k - 1, aux, src, dst)`.",
    ],
    solutionCode: `n = int(input())

def hanoi(k, src, aux, dst):
    if k == 0:
        return
    hanoi(k - 1, src, dst, aux)
    print(f"Move disk {k} from {src} to {dst}")
    hanoi(k - 1, aux, src, dst)

hanoi(n, "A", "B", "C")`,
    solutionExplanation:
      "Delegating `k - 1` disks to the helper calls solves an exponential puzzle in just 6 lines of recursion.",
  },
  {
    slug: "rec-call-stack-depth-trace",
    title: "Trace Call Stack Depth & Return Unwind",
    topic: "Recursion",
    questionType: "coding",
    moduleId: 13,
    difficulty: "Hard",
    shortDescription: "Log call-stack push (enter) and pop (return) frames with indentation depth.",
    problemStatement:
      "Read an integer `n` (`1 <= n <= 5`). Implement a traced factorial `traced_fact(n, depth=0)` that:\n1. On entry prints `\"  \" * depth + f\"enter({k})\"`\n2. If `k <= 1`, prints `\"  \" * depth + \"return(1)\"` and returns `1`\n3. Otherwise computes `ans = k * traced_fact(k - 1, depth + 1)`, prints `\"  \" * depth + f\"return({ans})\"`, and returns `ans`.\nPrint `f\"Final: {result}\"` at the end.",
    inputDescription: "Integer `n` (`1 <= n <= 5`).",
    outputDescription: "Indented enter/return trace lines followed by `Final: <n!>`.",
    constraints: ["1 <= n <= 5"],
    starterCode: `n = int(input())

def traced_fact(k, depth=0):
    pass

ans = traced_fact(n)
print(f"Final: {ans}")
`,
    testCases: [
      {
        id: "rec25-1",
        input: "3",
        expectedOutput: "enter(3)\n  enter(2)\n    enter(1)\n    return(1)\n  return(2)\nreturn(6)\nFinal: 6",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "rec25-2",
        input: "1",
        expectedOutput: "enter(1)\nreturn(1)\nFinal: 1",
        isHidden: false,
        label: "Sample Test 2",
      },
      {
        id: "rec25-3",
        input: "2",
        expectedOutput: "enter(2)\n  enter(1)\n  return(1)\nreturn(2)\nFinal: 2",
        isHidden: true,
        label: "Hidden Test 3",
      },
      {
        id: "rec25-4",
        input: "4",
        expectedOutput: "enter(4)\n  enter(3)\n    enter(2)\n      enter(1)\n      return(1)\n    return(2)\n  return(6)\nreturn(24)\nFinal: 24",
        isHidden: true,
        label: "Hidden Test 4",
      },
    ],
    hints: [
      "Compute `indent = \"  \" * depth` (2 spaces per depth level).",
      "Print `f\"{indent}enter({k})\"` immediately upon entering the frame.",
      "On `k <= 1`, print `f\"{indent}return(1)\"` and return `1`.",
      "Otherwise store `res = k * traced_fact(k - 1, depth + 1)`, print `f\"{indent}return({res})\"`, and return `res`.",
    ],
    solutionCode: `n = int(input())

def traced_fact(k, depth=0):
    indent = "  " * depth
    print(f"{indent}enter({k})")
    if k <= 1:
        print(f"{indent}return(1)")
        return 1
    res = k * traced_fact(k - 1, depth + 1)
    print(f"{indent}return({res})")
    return res

ans = traced_fact(n)
print(f"Final: {ans}")`,
    solutionExplanation:
      "Visualizing `depth` indentation reveals the exact LIFO call-stack push and pop symmetry.",
  },
];
