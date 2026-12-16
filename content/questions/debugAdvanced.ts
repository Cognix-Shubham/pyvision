import type { PracticeQuestion } from "@/lib/evaluator";

export const DEBUG_ADVANCED_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "debug-adv-mutable-default-arg",
    title: "Debug: Fix Shared Mutable Default List Bug",
    topic: "Functions",
    questionType: "debug",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription:
      "Fix Python's mutable default argument trap so separate function calls do not share state.",
    problemStatement:
      "The function `add_item(item, bucket=[])` is supposed to return a fresh list containing only `[item]` when called without a second argument, or append `item` if an existing list is passed. Instead, Python reuses the same default list across calls! Fix `add_item` so two independent calls do not leak items into each other.",
    inputDescription: "Line 1: first item string. Line 2: second item string.",
    outputDescription:
      "Two lines showing independent single-item lists (`<item1>` and `<item2>`).",
    constraints: ["Use `bucket=None` as the safe default parameter."],
    starterCode: `def add_item(item, bucket=[]):
    bucket.append(item)
    return bucket

first = input().strip()
second = input().strip()
print(",".join(add_item(first)))
print(",".join(add_item(second)))
`,
    testCases: [
      { id: "dadv1-1", input: "apple\nbanana", expectedOutput: "apple\nbanana", isHidden: false, label: "Sample Test 1" },
      { id: "dadv1-2", input: "py\nvision", expectedOutput: "py\nvision", isHidden: false, label: "Sample Test 2" },
      { id: "dadv1-3", input: "x\ny", expectedOutput: "x\ny", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv1-4", input: "one\ntwo", expectedOutput: "one\ntwo", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python, default parameter values like `bucket=[]` are evaluated ONLY ONCE when `def` executes, not on each function call.",
      "So every call to `add_item(first)` and `add_item(second)` mutates the exact same list object!",
      "Change the signature to `def add_item(item, bucket=None):`.",
      "Inside `add_item`, add `if bucket is None: bucket = []` before `bucket.append(item)`.",
    ],
    solutionCode: `def add_item(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket

first = input().strip()
second = input().strip()
print(",".join(add_item(first)))
print(",".join(add_item(second)))`,
    solutionExplanation:
      "Using `bucket=None` and creating a new `[]` inside the function body ensures each call gets its own independent list when no list is provided.",
  },
  {
    slug: "debug-adv-late-binding-closure",
    title: "Debug: Fix Late-Binding Loop Closure Bug",
    topic: "Functions",
    questionType: "debug",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription:
      "Fix the classic Python closure trap where lambdas built inside a loop all use the final loop value.",
    problemStatement:
      "`build_multipliers(n)` should return `n` functions that multiply a given number `x` by `1, 2, ..., n`. Because Python closures bind loop variables by reference (late binding), every lambda ends up multiplying by `n`! Fix the closure so `fn(x)` multiplies by `1..n` respectively.",
    inputDescription: "Line 1: integer `n`. Line 2: integer `x`.",
    outputDescription: "Space-separated products `x*1 x*2 ... x*n`.",
    constraints: ["1 <= n <= 20", "-100 <= x <= 100"],
    starterCode: `def build_multipliers(n):
    funcs = []
    for i in range(1, n + 1):
        funcs.append(lambda x: x * i)
    return funcs

n = int(input())
x = int(input())
results = [str(fn(x)) for fn in build_multipliers(n)]
print(" ".join(results))
`,
    testCases: [
      { id: "dadv2-1", input: "4\n3", expectedOutput: "3 6 9 12", isHidden: false, label: "Sample Test 1" },
      { id: "dadv2-2", input: "3\n5", expectedOutput: "5 10 15", isHidden: false, label: "Sample Test 2" },
      { id: "dadv2-3", input: "1\n9", expectedOutput: "9", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv2-4", input: "5\n-2", expectedOutput: "-2 -4 -6 -8 -10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `lambda x: x * i`, Python looks up `i` when the lambda is CALLED, not when it was created — by then the loop has ended and `i == n`.",
      "You need to capture the current value of `i` on every iteration of the loop.",
      "Bind `i` as a default argument in the lambda: `lambda x, factor=i: x * factor`.",
      "1) Replace `lambda x: x * i` with `lambda x, factor=i: x * factor`.",
    ],
    solutionCode: `def build_multipliers(n):
    funcs = []
    for i in range(1, n + 1):
        funcs.append(lambda x, factor=i: x * factor)
    return funcs

n = int(input())
x = int(input())
results = [str(fn(x)) for fn in build_multipliers(n)]
print(" ".join(results))`,
    solutionExplanation:
      "Default arguments (`factor=i`) are evaluated at function-creation time, freezing each iteration's value inside its own closure.",
  },
  {
    slug: "debug-adv-list-aliasing-mutation",
    title: "Debug: Fix List Aliasing & Mutating During Iteration",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription:
      "Fix both list aliasing (`original = nums`) and skipping elements when removing items during `for` iteration.",
    problemStatement:
      "The program should keep `original` intact, remove all negative numbers from `cleaned`, and print both lists. Currently `original = nums` creates an alias (mutating both!) AND `nums.remove(x)` inside `for x in nums:` skips consecutive negative numbers. Fix both bugs.",
    inputDescription: "Space-separated integers on one line.",
    outputDescription:
      "Line 1: `Original: <space-separated ints>`. Line 2: `Cleaned: <space-separated non-negative ints or None>`.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
original = nums

for x in nums:
    if x < 0:
        nums.remove(x)

print("Original:", " ".join(str(x) for x in original))
print("Cleaned:", " ".join(str(x) for x in nums) if nums else "None")
`,
    testCases: [
      { id: "dadv3-1", input: "3 -1 -2 5 -4", expectedOutput: "Original: 3 -1 -2 5 -4\nCleaned: 3 5", isHidden: false, label: "Sample Test 1 (Adjacent Negatives)" },
      { id: "dadv3-2", input: "-5 -6 -7", expectedOutput: "Original: -5 -6 -7\nCleaned: None", isHidden: false, label: "Sample Test 2 (All Negative)" },
      { id: "dadv3-3", input: "10 0 20", expectedOutput: "Original: 10 0 20\nCleaned: 10 0 20", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv3-4", input: "-1 2 -3 -4 5", expectedOutput: "Original: -1 2 -3 -4 5\nCleaned: 2 5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`original = nums` does not copy the list — both names point to the exact same list in memory.",
      "Removing from a list while iterating over it shifts indices left, causing Python to skip the item right after a removed item (`-2` after `-1`).",
      "Keep `original = nums` (or `nums[:]`), and build a new list `cleaned = [x for x in nums if x >= 0]` instead of calling `.remove()`.",
      "1) Leave `original` untouched, 2) Build `cleaned = [x for x in nums if x >= 0]`, 3) Print `original` and `cleaned`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
original = nums[:]
cleaned = [x for x in nums if x >= 0]

print("Original:", " ".join(str(x) for x in original))
print("Cleaned:", " ".join(str(x) for x in cleaned) if cleaned else "None")`,
    solutionExplanation:
      "Using a slice copy (`nums[:]`) and building a fresh filtered list (`cleaned`) avoids both aliasing side effects and index-skipping bugs.",
  },
  {
    slug: "debug-adv-shallow-copy-nested-matrix",
    title: "Debug: Fix Shared Row Reference in 2D Grid",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription:
      "Fix `[[0] * n] * n` matrix initialization where updating one cell updates every row.",
    problemStatement:
      "This program builds an `n x n` zero matrix and sets a single cell `(r, c)` to `1`. Because `[[0] * n] * n` copies the same inner row reference `n` times, setting `grid[r][c] = 1` sets column `c` to `1` in every row! Fix the grid initialization so only cell `(r, c)` becomes `1`.",
    inputDescription: "Line 1: `n`. Line 2: `r`. Line 3: `c` (0-indexed).",
    outputDescription: "`n` lines of space-separated `0`/`1` integers.",
    constraints: ["1 <= n <= 10", "0 <= r, c < n"],
    starterCode: `n = int(input())
r = int(input())
c = int(input())

grid = [[0] * n] * n
grid[r][c] = 1

for row in grid:
    print(" ".join(str(val) for val in row))
`,
    testCases: [
      { id: "dadv4-1", input: "3\n1\n2", expectedOutput: "0 0 0\n0 0 1\n0 0 0", isHidden: false, label: "Sample Test 1" },
      { id: "dadv4-2", input: "2\n0\n0", expectedOutput: "1 0\n0 0", isHidden: false, label: "Sample Test 2" },
      { id: "dadv4-3", input: "1\n0\n0", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv4-4", input: "4\n2\n1", expectedOutput: "0 0 0 0\n0 0 0 0\n0 1 0 0\n0 0 0 0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Multiplying a list of lists (`[[0] * n] * n`) creates `n` references to the SAME inner list object.",
      "Any modification `grid[r][c] = 1` mutates that shared row object, appearing in all rows.",
      "Use a list comprehension so each row is created as a brand-new list.",
      "1) Replace `[[0] * n] * n` with `[[0] * n for _ in range(n)]`.",
    ],
    solutionCode: `n = int(input())
r = int(input())
c = int(input())

grid = [[0] * n for _ in range(n)]
grid[r][c] = 1

for row in grid:
    print(" ".join(str(val) for val in row))`,
    solutionExplanation:
      "A list comprehension `[[0] * n for _ in range(n)]` allocates `n` distinct row lists in memory instead of aliasing one row.",
  },
  {
    slug: "debug-adv-unbound-local-scope",
    title: "Debug: Fix UnboundLocalError in Nested Function",
    topic: "Functions",
    questionType: "debug",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription:
      "Fix the `UnboundLocalError` when an inner helper function updates an enclosing variable.",
    problemStatement:
      "`count_above(nums, limit)` defines an inner helper `check(val)` that increments `count` in the outer function whenever `val > limit`. Because `count += 1` makes Python treat `count` as a local variable inside `check`, it crashes with `UnboundLocalError`. Fix the scope declaration so it works cleanly.",
    inputDescription: "Line 1: space-separated integers. Line 2: integer `limit`.",
    outputDescription: "Count of numbers strictly greater than `limit`.",
    constraints: ["1 <= len(nums) <= 100"],
    starterCode: `def count_above(nums, limit):
    count = 0

    def check(val):
        if val > limit:
            count += 1

    for x in nums:
        check(x)
    return count

values = [int(x) for x in input().split()]
limit = int(input())
print(count_above(values, limit))
`,
    testCases: [
      { id: "dadv5-1", input: "3 10 7 15 2\n6", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "dadv5-2", input: "1 2 3\n10", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "dadv5-3", input: "-5 0 5 10\n0", expectedOutput: "2", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv5-4", input: "8\n8", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Assigning `count += 1` inside `check()` tells Python that `count` is local to `check()` unless declared otherwise.",
      "Reading `count` before it has been assigned locally raises `UnboundLocalError`.",
      "To rebind a variable from the enclosing function (`count_above`), use the `nonlocal` keyword.",
      "1) Add `nonlocal count` as the first line inside `def check(val):`.",
    ],
    solutionCode: `def count_above(nums, limit):
    count = 0

    def check(val):
        nonlocal count
        if val > limit:
            count += 1

    for x in nums:
        check(x)
    return count

values = [int(x) for x in input().split()]
limit = int(input())
print(count_above(values, limit))`,
    solutionExplanation:
      "`nonlocal count` tells Python that `check()` should read and rebind the `count` variable from the enclosing `count_above` scope.",
  },
  {
    slug: "debug-adv-binary-search-bounds",
    title: "Debug: Fix Binary Search Boundary & Loop Condition",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription:
      "Fix the off-by-one loop condition and midpoint update in binary search so edge targets are found.",
    problemStatement:
      "This binary search function `binary_search(nums, target)` should return the 0-based index of `target` in a sorted list `nums`, or `-1` if absent. Because `while left < right:` stops early and `right = mid` / `left = mid + 1` mis-handles boundary elements (like a 1-element list or the last element), it misses valid targets. Fix the search loop and bounds.",
    inputDescription: "Line 1: sorted space-separated unique integers. Line 2: integer `target`.",
    outputDescription: "0-based index of `target`, or `-1`.",
    constraints: ["1 <= len(nums) <= 10^4"],
    starterCode: `def binary_search(nums, target):
    left = 0
    right = len(nums) - 1
    while left < right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

arr = [int(x) for x in input().split()]
target = int(input())
print(binary_search(arr, target))
`,
    testCases: [
      { id: "dadv6-1", input: "2 5 8 12 16 23\n23", expectedOutput: "5", isHidden: false, label: "Sample Test 1 (Last Element)" },
      { id: "dadv6-2", input: "10\n10", expectedOutput: "0", isHidden: false, label: "Sample Test 2 (Single Element)" },
      { id: "dadv6-3", input: "1 3 5 7 9\n4", expectedOutput: "-1", isHidden: true, label: "Hidden Test 3 (Missing)" },
      { id: "dadv6-4", input: "1 3 5 7 9\n1", expectedOutput: "0", isHidden: true, label: "Hidden Test 4 (First Element)" },
    ],
    hints: [
      "When `left == right`, there is still ONE uninspected element at `nums[left]`!",
      "`while left < right:` exits before checking that final candidate (which breaks 1-element lists and targets at the end).",
      "Change the loop condition to `while left <= right:`.",
      "1) Change `while left < right:` to `while left <= right:`.",
    ],
    solutionCode: `def binary_search(nums, target):
    left = 0
    right = len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

arr = [int(x) for x in input().split()]
target = int(input())
print(binary_search(arr, target))`,
    solutionExplanation:
      "Using `while left <= right:` with inclusive bounds `[left, right]` ensures the final single element (`left == right`) is always checked.",
  },
  {
    slug: "debug-adv-recursion-base-case",
    title: "Debug: Fix Recursive Palindrome Slice & Base Case",
    topic: "Functions",
    questionType: "debug",
    moduleId: 11,
    difficulty: "Hard",
    shortDescription:
      "Fix the base-case order and slice bounds in a recursive palindrome checker.",
    problemStatement:
      "`is_pal(s)` is meant to recursively check if lowercase string `s` is a palindrome. Currently it checks `s[0] != s[-1]` BEFORE the length check (crashing with `IndexError` on empty strings) AND slices `s[1:len(s)]` instead of trimming both ends (`s[1:-1]`). Fix both bugs.",
    inputDescription: "A single lowercase string `s`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(s) <= 100"],
    starterCode: `def is_pal(s):
    if s[0] != s[-1]:
        return False
    if len(s) <= 1:
        return True
    return is_pal(s[1:len(s)])

word = input().strip().lower()
print(is_pal(word))
`,
    testCases: [
      { id: "dadv7-1", input: "level", expectedOutput: "True", isHidden: false, label: "Sample Test 1 (Odd Length)" },
      { id: "dadv7-2", input: "noon", expectedOutput: "True", isHidden: false, label: "Sample Test 2 (Even Length)" },
      { id: "dadv7-3", input: "hello", expectedOutput: "False", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv7-4", input: "a", expectedOutput: "True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Always check the recursive base case (`len(s) <= 1`) BEFORE indexing `s[0]` or `s[-1]`.",
      "For an even-length palindrome like `'noon'`, stripping both ends (`'oo'`) leads to `''` (length 0), which crashes if `s[0]` runs first.",
      "`s[1:len(s)]` only strips the first character, not the last character.",
      "1) Put `if len(s) <= 1: return True` first, 2) Recurse with `is_pal(s[1:-1])`.",
    ],
    solutionCode: `def is_pal(s):
    if len(s) <= 1:
        return True
    if s[0] != s[-1]:
        return False
    return is_pal(s[1:-1])

word = input().strip().lower()
print(is_pal(word))`,
    solutionExplanation:
      "Checking `len(s) <= 1` first prevents `IndexError` on `''`, and `s[1:-1]` shrinks the string from both ends symmetrically.",
  },
  {
    slug: "debug-adv-sliding-window-index",
    title: "Debug: Fix Sliding Window Subarray Sum Bugs",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription:
      "Fix the `best = 0` negative-number bug and off-by-one outgoing element index in sliding window max sum.",
    problemStatement:
      "Given integers `nums` and window size `k`, `max_window_sum(nums, k)` should return the maximum sum of any `k` consecutive elements. Currently `best = 0` fails when all elements are negative, and `nums[i - k + 1]` removes the wrong outgoing element. Fix both bugs.",
    inputDescription: "Line 1: space-separated integers `nums`. Line 2: integer `k`.",
    outputDescription: "Maximum sum of any `k` consecutive integers.",
    constraints: ["1 <= k <= len(nums) <= 10^4"],
    starterCode: `def max_window_sum(nums, k):
    window_sum = sum(nums[:k])
    best = 0
    for i in range(k, len(nums)):
        window_sum = window_sum + nums[i] - nums[i - k + 1]
        if window_sum > best:
            best = window_sum
    return best

arr = [int(x) for x in input().split()]
k = int(input())
print(max_window_sum(arr, k))
`,
    testCases: [
      { id: "dadv8-1", input: "2 1 5 1 3 2\n3", expectedOutput: "9", isHidden: false, label: "Sample Test 1" },
      { id: "dadv8-2", input: "-4 -2 -7 -1 -5\n2", expectedOutput: "-6", isHidden: false, label: "Sample Test 2 (All Negative)" },
      { id: "dadv8-3", input: "10 20 30\n3", expectedOutput: "60", isHidden: true, label: "Hidden Test 3 (k == len)" },
      { id: "dadv8-4", input: "5 -1 2 8 -3\n2", expectedOutput: "10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Initializing `best = 0` fails whenever the first window is already the maximum (e.g., `k == len(nums)`) or all sums are negative.",
      "Initialize `best = window_sum` right after computing the first window.",
      "When adding `nums[i]`, the element leaving the window of size `k` is at index `i - k`, not `i - k + 1`.",
      "1) Set `best = window_sum`, 2) Update `window_sum += nums[i] - nums[i - k]`.",
    ],
    solutionCode: `def max_window_sum(nums, k):
    window_sum = sum(nums[:k])
    best = window_sum
    for i in range(k, len(nums)):
        window_sum = window_sum + nums[i] - nums[i - k]
        if window_sum > best:
            best = window_sum
    return best

arr = [int(x) for x in input().split()]
k = int(input())
print(max_window_sum(arr, k))`,
    solutionExplanation:
      "Initializing `best = window_sum` handles negative arrays and full-array windows, and subtracting `nums[i - k]` maintains an exact `k`-element window.",
  },
  {
    slug: "debug-adv-anagram-set-trap",
    title: "Debug: Fix Anagram Checker Ignoring Counts & Spaces",
    topic: "Strings",
    questionType: "debug",
    moduleId: 7,
    difficulty: "Hard",
    shortDescription:
      "Fix the `set(...)` anagram bug that misses repeated letters and whitespace differences.",
    problemStatement:
      "A student tried to check whether two strings are anagrams (ignoring spaces and case) using `set(a.lower()) == set(b.lower())`. Because `set()` discards duplicate letters and keeps spaces, `'aab'` wrongly matches `'abb'` and `'Dormitory'` fails against `'Dirty room'`. Fix `are_anagrams(a, b)`.",
    inputDescription: "Line 1: string `a`. Line 2: string `b`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(a), len(b) <= 200"],
    starterCode: `def are_anagrams(a, b):
    return set(a.lower()) == set(b.lower())

s1 = input()
s2 = input()
print(are_anagrams(s1, s2))
`,
    testCases: [
      { id: "dadv9-1", input: "Dormitory\nDirty room", expectedOutput: "True", isHidden: false, label: "Sample Test 1 (With Spaces & Case)" },
      { id: "dadv9-2", input: "aab\nabb", expectedOutput: "False", isHidden: false, label: "Sample Test 2 (Duplicate Count Trap)" },
      { id: "dadv9-3", input: "Listen\nSilent", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv9-4", input: "hello\nbello", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Anagrams must have the EXACT same frequency of every non-space character, not just the same unique set of characters.",
      "Remove spaces (e.g., `.replace(' ', '')`) and lowercase both strings first.",
      "Compare `sorted(clean_a) == sorted(clean_b)` (or compare character frequency dictionaries).",
      "1) `clean_a = a.replace(' ', '').lower()`, 2) `clean_b = b.replace(' ', '').lower()`, 3) `return sorted(clean_a) == sorted(clean_b)`.",
    ],
    solutionCode: `def are_anagrams(a, b):
    clean_a = a.replace(" ", "").lower()
    clean_b = b.replace(" ", "").lower()
    return sorted(clean_a) == sorted(clean_b)

s1 = input()
s2 = input()
print(are_anagrams(s1, s2))`,
    solutionExplanation:
      "Stripping spaces, lowercasing, and comparing sorted character lists preserves character frequencies accurately.",
  },
  {
    slug: "debug-adv-hollow-diamond-formula",
    title: "Debug: Fix Hollow Diamond Spacing & Symmetry Bug",
    topic: "Loops",
    questionType: "debug",
    moduleId: 17,
    difficulty: "Hard",
    shortDescription:
      "Fix the inner-space width (`2*r - 1` vs `2*r - 3`) and duplicate middle row in a hollow diamond pattern.",
    problemStatement:
      "This script aims to print a `2n - 1` row hollow diamond of `*` characters. Currently it uses `2 * r - 1` inner spaces (two extra spaces per middle row!) AND loops `range(n, 0, -1)` in the bottom half, duplicating the widest middle row. Fix both bugs.",
    inputDescription: "A positive integer `n`.",
    outputDescription: "`2n - 1` lines forming a symmetric hollow diamond.",
    constraints: ["1 <= n <= 15"],
    starterCode: `n = int(input())

def row_str(r):
    lead = " " * (n - r)
    if r == 1:
        return lead + "*"
    return lead + "*" + " " * (2 * r - 1) + "*"

for r in range(1, n + 1):
    print(row_str(r))
for r in range(n, 0, -1):
    print(row_str(r))
`,
    testCases: [
      { id: "dadv10-1", input: "3", expectedOutput: "  *\n * *\n*   *\n * *\n  *", isHidden: false, label: "Sample Test 1" },
      { id: "dadv10-2", input: "1", expectedOutput: "*", isHidden: false, label: "Sample Test 2" },
      { id: "dadv10-3", input: "2", expectedOutput: " *\n* *\n *", isHidden: true, label: "Hidden Test 3" },
      { id: "dadv10-4", input: "4", expectedOutput: "   *\n  * *\n *   *\n*     *\n *   *\n  * *\n   *", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A row of total star-to-star width `2 * r - 1` already uses 2 positions for the two outer `*` characters.",
      "So the number of spaces BETWEEN the two stars is `(2 * r - 1) - 2 = 2 * r - 3`.",
      "To avoid repeating the widest middle row (`r = n`), start the bottom half at `n - 1`: `range(n - 1, 0, -1)`.",
      "1) Change `2 * r - 1` to `2 * r - 3`, 2) Change `range(n, 0, -1)` to `range(n - 1, 0, -1)`.",
    ],
    solutionCode: `n = int(input())

def row_str(r):
    lead = " " * (n - r)
    if r == 1:
        return lead + "*"
    return lead + "*" + " " * (2 * r - 3) + "*"

for r in range(1, n + 1):
    print(row_str(r))
for r in range(n - 1, 0, -1):
    print(row_str(r))`,
    solutionExplanation:
      "Subtracting the two outer `*` characters leaves `2 * r - 3` inner spaces, and looping `n - 1` down to `1` keeps the center row unique.",
  },
];
