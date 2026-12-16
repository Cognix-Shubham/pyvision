import type { PracticeQuestion } from "@/lib/evaluator";

export const LISTS_EXTRA_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "lists-min-max-range",
    title: "List Range (Max Minus Min)",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription: "Find the difference between the largest and smallest integers in a list.",
    problemStatement:
      "Read space-separated integers into a list and print `max(nums) - min(nums)`.",
    inputDescription: "Space-separated integers (at least 1 number).",
    outputDescription: "Non-negative integer range.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Print max - min
`,
    testCases: [
      { id: "lx1-1", input: "10 4 25 8", expectedOutput: "21", isHidden: false, label: "Sample Test 1" },
      { id: "lx1-2", input: "7 7 7", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "lx1-3", input: "-10 -2 5", expectedOutput: "15", isHidden: true, label: "Hidden Test 3" },
      { id: "lx1-4", input: "42", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`max(nums)` finds the largest value and `min(nums)` finds the smallest.",
      "Subtract `max(nums) - min(nums)`.",
      "Works even with a 1-element list (`x - x == 0`).",
      "1) `print(max(nums) - min(nums))`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
print(max(nums) - min(nums))`,
    solutionExplanation:
      "Subtracting `min(nums)` from `max(nums)` computes the numerical spread of a list.",
  },
  {
    slug: "lists-reverse-items",
    title: "Reverse List Elements",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription: "Reverse a list of items and print them separated by spaces.",
    problemStatement:
      "Read space-separated items into a list, reverse their order, and print them separated by single spaces.",
    inputDescription: "Space-separated items.",
    outputDescription: "Items in reverse order separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `items = input().split()

# Reverse items and print separated by spaces
`,
    testCases: [
      { id: "lx2-1", input: "1 2 3 4", expectedOutput: "4 3 2 1", isHidden: false, label: "Sample Test 1" },
      { id: "lx2-2", input: "red green blue", expectedOutput: "blue green red", isHidden: false, label: "Sample Test 2" },
      { id: "lx2-3", input: "solo", expectedOutput: "solo", isHidden: true, label: "Hidden Test 3" },
      { id: "lx2-4", input: "a b", expectedOutput: "b a", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember `items.reverse()` mutates in-place and returns `None`!",
      "Or use `items[::-1]` to get a reversed copy cleanly.",
      'Join with `" ".join(...)`.',
      '1) `items = input().split()`, 2) `print(" ".join(items[::-1]))`.',
    ],
    solutionCode: `items = input().split()
print(" ".join(items[::-1]))`,
    solutionExplanation:
      "`items[::-1]` returns a reversed list slice that joins neatly into space-separated output.",
  },
  {
    slug: "lists-count-pos-neg-zero",
    title: "Count Positives, Negatives & Zeros",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription: "Count how many items in a list are > 0, < 0, and == 0.",
    problemStatement:
      "Read space-separated integers into a list. Count how many are positive (`> 0`), negative (`< 0`), and zero (`== 0`), and print `<pos> <neg> <zero>`.",
    inputDescription: "Space-separated integers.",
    outputDescription: "`<pos> <neg> <zero>`",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
pos = 0
neg = 0
zero = 0

# Loop over nums and classify each element
`,
    testCases: [
      { id: "lx3-1", input: "3 -1 0 7 -5 0", expectedOutput: "2 2 2", isHidden: false, label: "Sample Test 1" },
      { id: "lx3-2", input: "1 2 3", expectedOutput: "3 0 0", isHidden: false, label: "Sample Test 2" },
      { id: "lx3-3", input: "-4 -8", expectedOutput: "0 2 0", isHidden: true, label: "Hidden Test 3" },
      { id: "lx3-4", input: "0", expectedOutput: "0 0 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `for n in nums:` and use `if n > 0:`, `elif n < 0:`, `else:`.",
      "Increment the matching counter.",
      "Print `print(pos, neg, zero)`.",
      "1) Count `pos`, `neg`, `zero`, 2) `print(pos, neg, zero)`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
pos = 0
neg = 0
zero = 0
for n in nums:
    if n > 0:
        pos += 1
    elif n < 0:
        neg += 1
    else:
        zero += 1
print(pos, neg, zero)`,
    solutionExplanation:
      "One loop classifies every list element into positive, negative, or zero buckets.",
  },
  {
    slug: "lists-merge-and-sort",
    title: "Merge and Sort Two Lists",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription: "Combine two integer lists and print all elements sorted ascending.",
    problemStatement:
      "Read two lines of space-separated integers (`list1` on Line 1, `list2` on Line 2). Merge them into one list, sort in ascending order, and print the elements separated by spaces.",
    inputDescription: "Line 1: space-separated ints. Line 2: space-separated ints.",
    outputDescription: "Sorted merged integers separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `list1 = [int(x) for x in input().split()]
list2 = [int(x) for x in input().split()]

# Merge, sort ascending, and print
`,
    testCases: [
      { id: "lx4-1", input: "5 1 9\n2 8 3", expectedOutput: "1 2 3 5 8 9", isHidden: false, label: "Sample Test 1" },
      { id: "lx4-2", input: "10 20\n10 5", expectedOutput: "5 10 10 20", isHidden: false, label: "Sample Test 2" },
      { id: "lx4-3", input: "-3 0\n-10 4", expectedOutput: "-10 -3 0 4", isHidden: true, label: "Hidden Test 3" },
      { id: "lx4-4", input: "1\n1", expectedOutput: "1 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `merged = list1 + list2` (or `list1.extend(list2)`).",
      "Sort using `merged.sort()`.",
      'Convert integers back to strings to join: `" ".join(str(x) for x in merged)`.',
      '1) `merged = sorted(list1 + list2)`, 2) `print(" ".join(str(x) for x in merged))`.',
    ],
    solutionCode: `list1 = [int(x) for x in input().split()]
list2 = [int(x) for x in input().split()]
merged = sorted(list1 + list2)
print(" ".join(str(x) for x in merged))`,
    solutionExplanation:
      "`list1 + list2` concatenates both lists and `sorted(...)` returns a new ascending-sorted list.",
  },
  {
    slug: "lists-running-prefix-sum",
    title: "Running Prefix Sums",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Build a list where each item is the cumulative sum up to that index.",
    problemStatement:
      "Read space-separated integers into a list. Build and print the running prefix-sum list (where element `i` is the sum of elements `0..i`) separated by spaces.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Prefix sums separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
running = 0
prefix = []

# Accumulate running sum and append to prefix
`,
    testCases: [
      { id: "lx5-1", input: "1 2 3 4", expectedOutput: "1 3 6 10", isHidden: false, label: "Sample Test 1" },
      { id: "lx5-2", input: "5 -2 7 0", expectedOutput: "5 3 10 10", isHidden: false, label: "Sample Test 2" },
      { id: "lx5-3", input: "10", expectedOutput: "10", isHidden: true, label: "Hidden Test 3" },
      { id: "lx5-4", input: "-1 -1 -1", expectedOutput: "-1 -2 -3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep `running = 0` outside the loop.",
      "For each `n` in `nums`, update `running += n` and append `str(running)` to `prefix`.",
      'Join with `" ".join(prefix)`.',
      '1) `for n in nums: running += n; prefix.append(str(running))`, 2) `print(" ".join(prefix))`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
running = 0
prefix = []
for n in nums:
    running += n
    prefix.append(str(running))
print(" ".join(prefix))`,
    solutionExplanation:
      "Updating a running accumulator on every step produces all prefix sums in a single linear pass.",
  },
  {
    slug: "lists-common-elements",
    title: "Common Elements of Two Lists",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Find unique integers present in both lists in sorted order.",
    problemStatement:
      "Read two lines of space-separated integers (`a` on Line 1, `b` on Line 2). Find all unique integers that appear in BOTH lists, sort them ascending, and print them separated by spaces (or `None` if there are no common elements).",
    inputDescription: "Line 1: space-separated ints. Line 2: space-separated ints.",
    outputDescription: "Sorted unique common integers separated by spaces, or `None`.",
    constraints: ["1 <= length <= 100"],
    starterCode: `a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]

# Find unique common elements sorted ascending
`,
    testCases: [
      { id: "lx6-1", input: "1 2 3 4 2\n3 4 5 3", expectedOutput: "3 4", isHidden: false, label: "Sample Test 1" },
      { id: "lx6-2", input: "1 2\n3 4", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "lx6-3", input: "10 5 1\n1 10 20", expectedOutput: "1 10", isHidden: true, label: "Hidden Test 3" },
      { id: "lx6-4", input: "-2 0 5\n5 -2 8", expectedOutput: "-2 5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Collect `common = []`: for each `x` in `a`, if `x in b and x not in common: common.append(x)`.",
      "Sort `common.sort()`.",
      'If `common` is empty, print `"None"`.',
      '1) Build `common`, 2) Sort, 3) Print `" ".join(str(x) for x in common)` or `"None"`.',
    ],
    solutionCode: `a = [int(x) for x in input().split()]
b = [int(x) for x in input().split()]
common = sorted(set(a) & set(b))
if common:
    print(" ".join(str(x) for x in common))
else:
    print("None")`,
    solutionExplanation:
      "Set intersection `set(a) & set(b)` finds unique shared elements, and `sorted(...)` orders them ascending.",
  },
  {
    slug: "lists-move-zeros-end",
    title: "Move All Zeros to End",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Move all `0`s to the end while keeping non-zero order intact.",
    problemStatement:
      "Read space-separated integers into a list. Move all `0` values to the end of the list while preserving the relative order of all non-zero integers. Print the result separated by spaces.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Reordered integers separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Separate non-zeros and zeros, then combine
`,
    testCases: [
      { id: "lx7-1", input: "0 1 0 3 12", expectedOutput: "1 3 12 0 0", isHidden: false, label: "Sample Test 1" },
      { id: "lx7-2", input: "0 0 0", expectedOutput: "0 0 0", isHidden: false, label: "Sample Test 2" },
      { id: "lx7-3", input: "4 2 -1", expectedOutput: "4 2 -1", isHidden: true, label: "Hidden Test 3" },
      { id: "lx7-4", input: "5 0 0 2 0", expectedOutput: "5 2 0 0 0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Collect `non_zeros = [n for n in nums if n != 0]`.",
      "Count zeros with `zeros = [0] * nums.count(0)`.",
      "Combine `non_zeros + zeros`!",
      '1) `res = [n for n in nums if n != 0] + [0] * nums.count(0)`, 2) `print(" ".join(str(x) for x in res))`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
non_zeros = [n for n in nums if n != 0]
zeros = [0] * nums.count(0)
res = non_zeros + zeros
print(" ".join(str(x) for x in res))`,
    solutionExplanation:
      "Filtering non-zeros preserves their relative order, and appending `[0] * count` places all zeros at the end.",
  },
  {
    slug: "lists-is-sorted-ascending",
    title: "Check If List Is Sorted",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription: "Verify whether a list of integers is in non-decreasing sorted order.",
    problemStatement:
      "Read space-separated integers into a list. Print `Sorted` if every element is less than or equal to the next element (non-decreasing order), otherwise print `Not Sorted`.",
    inputDescription: "Space-separated integers.",
    outputDescription: "`Sorted` or `Not Sorted`.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Check if nums is in non-decreasing order
`,
    testCases: [
      { id: "lx8-1", input: "1 2 2 5 9", expectedOutput: "Sorted", isHidden: false, label: "Sample Test 1" },
      { id: "lx8-2", input: "1 5 3 8", expectedOutput: "Not Sorted", isHidden: false, label: "Sample Test 2" },
      { id: "lx8-3", input: "42", expectedOutput: "Sorted", isHidden: true, label: "Hidden Test 3" },
      { id: "lx8-4", input: "5 4 3 2 1", expectedOutput: "Not Sorted", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compare `nums == sorted(nums)`!",
      "Or loop `i` from `0` to `len(nums) - 2` and check if `nums[i] > nums[i + 1]`.",
      "Notice equal neighbors like `2 2` are still `Sorted`.",
      '1) `print("Sorted" if nums == sorted(nums) else "Not Sorted")`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
if nums == sorted(nums):
    print("Sorted")
else:
    print("Not Sorted")`,
    solutionExplanation:
      "Comparing `nums` with `sorted(nums)` checks non-decreasing order without mutating the original list.",
  },
  {
    slug: "lists-adjacent-pair-sums",
    title: "Adjacent Pair Sums",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Compute the sum of each consecutive pair `nums[i] + nums[i+1]`.",
    problemStatement:
      "Read space-separated integers (`length >= 2`). Build and print a list of sums of every adjacent pair (`nums[0] + nums[1], nums[1] + nums[2], ...`) separated by spaces.",
    inputDescription: "Space-separated integers (`length >= 2`).",
    outputDescription: "`len(nums) - 1` integers separated by spaces.",
    constraints: ["2 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Compute sums of nums[i] + nums[i + 1]
`,
    testCases: [
      { id: "lx9-1", input: "1 2 3 4", expectedOutput: "3 5 7", isHidden: false, label: "Sample Test 1" },
      { id: "lx9-2", input: "10 20", expectedOutput: "30", isHidden: false, label: "Sample Test 2" },
      { id: "lx9-3", input: "-5 5 10", expectedOutput: "0 15", isHidden: true, label: "Hidden Test 3" },
      { id: "lx9-4", input: "4 4 4 4", expectedOutput: "8 8 8", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `i` over `range(len(nums) - 1)` so `nums[i + 1]` never goes out of bounds!",
      "Append `str(nums[i] + nums[i + 1])` to a result list.",
      'Print `" ".join(pair_sums)`.',
      '1) `pairs = [str(nums[i] + nums[i + 1]) for i in range(len(nums) - 1)]`, 2) `print(" ".join(pairs))`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
pairs = [str(nums[i] + nums[i + 1]) for i in range(len(nums) - 1)]
print(" ".join(pairs))`,
    solutionExplanation:
      "Looping to `len(nums) - 1` safely pairs every element with its immediate right neighbor.",
  },
  {
    slug: "lists-find-all-indices",
    title: "All Indices of Target Value",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Print every 0-based index where a target integer appears, or `-1`.",
    problemStatement:
      "Line 1 gives space-separated integers `nums`. Line 2 gives an integer `target`. Print all 0-based indices where `target` occurs in `nums` separated by single spaces, or `-1` if `target` does not appear.",
    inputDescription: "Line 1: space-separated ints. Line 2: int `target`.",
    outputDescription: "Matching 0-based indices separated by spaces, or `-1`.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
target = int(input())

# Collect all indices i where nums[i] == target
`,
    testCases: [
      { id: "lx10-1", input: "4 2 4 7 4\n4", expectedOutput: "0 2 4", isHidden: false, label: "Sample Test 1" },
      { id: "lx10-2", input: "1 3 5\n2", expectedOutput: "-1", isHidden: false, label: "Sample Test 2" },
      { id: "lx10-3", input: "9 9\n9", expectedOutput: "0 1", isHidden: true, label: "Hidden Test 3" },
      { id: "lx10-4", input: "10 20 30\n30", expectedOutput: "2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`.index()` only returns the FIRST match and crashes if absent!",
      "Use `for i, val in enumerate(nums):` to inspect both index and value.",
      'If `indices` is empty after the loop, print `"-1"`.',
      '1) `indices = [str(i) for i, v in enumerate(nums) if v == target]`, 2) `print(" ".join(indices) if indices else -1)`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
target = int(input())
indices = [str(i) for i, val in enumerate(nums) if val == target]
if indices:
    print(" ".join(indices))
else:
    print(-1)`,
    solutionExplanation:
      "`enumerate(nums)` pairs each index with its value so all matching positions are collected cleanly.",
  },
  {
    slug: "lists-swap-ends",
    title: "Swap First and Last Elements",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription: "Swap index `0` and index `-1` of a list and print the updated list.",
    problemStatement:
      "Read space-separated items into a list. Swap the first item (`index 0`) and last item (`index -1`), then print all items separated by spaces.",
    inputDescription: "Space-separated items (at least 1 item).",
    outputDescription: "Updated items separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `items = input().split()

# Swap items[0] and items[-1]
`,
    testCases: [
      { id: "lx11-1", input: "10 20 30 40", expectedOutput: "40 20 30 10", isHidden: false, label: "Sample Test 1" },
      { id: "lx11-2", input: "A B", expectedOutput: "B A", isHidden: false, label: "Sample Test 2" },
      { id: "lx11-3", input: "only", expectedOutput: "only", isHidden: true, label: "Hidden Test 3" },
      { id: "lx11-4", input: "py is fun", expectedOutput: "fun is py", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use Python tuple swap: `items[0], items[-1] = items[-1], items[0]`.",
      "This works safely even when `len(items) == 1` (swapping index 0 with itself).",
      'Join with `" ".join(items)`.',
      '1) `items[0], items[-1] = items[-1], items[0]`, 2) `print(" ".join(items))`.',
    ],
    solutionCode: `items = input().split()
items[0], items[-1] = items[-1], items[0]
print(" ".join(items))`,
    solutionExplanation:
      "Tuple assignment swaps `items[0]` and `items[-1]` in-place without needing a temporary variable.",
  },
  {
    slug: "lists-kth-smallest",
    title: "K-th Smallest Element",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Sort a list and print the `k`-th smallest element (1-based index).",
    problemStatement:
      "Line 1 gives space-separated integers `nums`. Line 2 gives a 1-based integer `k` (`1 <= k <= len(nums)`). Sort `nums` in ascending order and print the `k`-th element (`sorted_nums[k - 1]`).",
    inputDescription: "Line 1: space-separated ints. Line 2: 1-based int `k`.",
    outputDescription: "The `k`-th smallest integer.",
    constraints: ["1 <= k <= len(nums) <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
k = int(input())

# Sort nums and print the k-th element (1-based)
`,
    testCases: [
      { id: "lx12-1", input: "40 10 30 20\n2", expectedOutput: "20", isHidden: false, label: "Sample Test 1" },
      { id: "lx12-2", input: "7 1 5 3\n1", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "lx12-3", input: "-5 0 10 2\n4", expectedOutput: "10", isHidden: true, label: "Hidden Test 3" },
      { id: "lx12-4", input: "5 2 5 1\n3", expectedOutput: "5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Remember Python lists are 0-indexed, while `k` is 1-based!",
      "After `nums.sort()`, the `k`-th element is at index `k - 1`.",
      "Write `print(nums[k - 1])`.",
      "1) `nums.sort()`, 2) `print(nums[k - 1])`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
k = int(input())
nums.sort()
print(nums[k - 1])`,
    solutionExplanation:
      "Sorting puts elements in non-decreasing order so 1-based position `k` maps to index `k - 1`.",
  },
  {
    slug: "lists-partition-even-odd",
    title: "Partition Evens Before Odds",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Group all even integers first, followed by all odd integers, preserving order.",
    problemStatement:
      "Read space-separated integers into a list. Output all even integers in their original order followed by all odd integers in their original order, separated by single spaces.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Partitioned integers separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Collect evens and odds separately, then combine
`,
    testCases: [
      { id: "lx13-1", input: "1 2 3 4 5 6", expectedOutput: "2 4 6 1 3 5", isHidden: false, label: "Sample Test 1" },
      { id: "lx13-2", input: "7 9 2 4", expectedOutput: "2 4 7 9", isHidden: false, label: "Sample Test 2" },
      { id: "lx13-3", input: "2 4 6", expectedOutput: "2 4 6", isHidden: true, label: "Hidden Test 3" },
      { id: "lx13-4", input: "1 3 5", expectedOutput: "1 3 5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Build `evens = []` and `odds = []` in one loop.",
      "If `n % 2 == 0`, append to `evens`; else append to `odds`.",
      "Combine `evens + odds` and print space-separated.",
      '1) Partition into `evens` and `odds`, 2) `print(" ".join(str(x) for x in evens + odds))`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
evens = [n for n in nums if n % 2 == 0]
odds = [n for n in nums if n % 2 != 0]
print(" ".join(str(x) for x in evens + odds))`,
    solutionExplanation:
      "Building `evens` and `odds` separately preserves the original relative order within each group.",
  },
  {
    slug: "lists-square-elements",
    title: "Square Every List Element",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription: "Transform every integer in a list to its square `n * n`.",
    problemStatement:
      "Read space-separated integers into a list, replace each integer with its square (`n ** 2`), and print the squared numbers separated by spaces.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Squared integers separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Compute square of each item and print space-separated
`,
    testCases: [
      { id: "lx14-1", input: "1 2 3 4", expectedOutput: "1 4 9 16", isHidden: false, label: "Sample Test 1" },
      { id: "lx14-2", input: "-3 0 5", expectedOutput: "9 0 25", isHidden: false, label: "Sample Test 2" },
      { id: "lx14-3", input: "10", expectedOutput: "100", isHidden: true, label: "Hidden Test 3" },
      { id: "lx14-4", input: "-2 -4", expectedOutput: "4 16", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use a list comprehension: `[str(n * n) for n in nums]`.",
      "Remember squaring a negative number gives a positive integer.",
      'Join with `" ".join(...)`.',
      '1) `squares = [str(n * n) for n in nums]`, 2) `print(" ".join(squares))`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
squares = [str(n * n) for n in nums]
print(" ".join(squares))`,
    solutionExplanation:
      "List comprehensions cleanly map every element `n` to `n * n` in one readable expression.",
  },
  {
    slug: "lists-two-sum-exists",
    title: "Two-Sum Pair Existence",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription: "Check whether two elements at distinct indices sum to `target`.",
    problemStatement:
      "Line 1 gives space-separated integers `nums`. Line 2 gives an integer `target`. Print `Yes` if there exist two DIFFERENT indices `i != j` such that `nums[i] + nums[j] == target`, otherwise print `No`.",
    inputDescription: "Line 1: space-separated ints. Line 2: int `target`.",
    outputDescription: "`Yes` or `No`.",
    constraints: ["1 <= len(nums) <= 200"],
    starterCode: `nums = [int(x) for x in input().split()]
target = int(input())

# Check if any pair (i < j) sums to target
`,
    testCases: [
      { id: "lx15-1", input: "2 7 11 15\n9", expectedOutput: "Yes", isHidden: false, label: "Sample Test 1" },
      { id: "lx15-2", input: "3 2 4\n6", expectedOutput: "Yes", isHidden: false, label: "Sample Test 2 (3 shouldn't pair with itself)" },
      { id: "lx15-3", input: "5 1 9\n100", expectedOutput: "No", isHidden: true, label: "Hidden Test 3" },
      { id: "lx15-4", input: "5\n10", expectedOutput: "No", isHidden: true, label: "Hidden Test 4 (Single element)" },
    ],
    hints: [
      "You cannot reuse the same index twice (so `[5]` with target `10` is `No`!).",
      "Use nested loops `for i in range(len(nums)):` and `for j in range(i + 1, len(nums)):`, or track a `seen` set.",
      "If `nums[i] + nums[j] == target`, set `found = True` and break.",
      '1) Check `target - x in seen` as you loop `for x in nums`, 2) Print `"Yes"` or `"No"`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
target = int(input())
seen = set()
found = False
for x in nums:
    if (target - x) in seen:
        found = True
        break
    seen.add(x)
print("Yes" if found else "No")`,
    solutionExplanation:
      "Checking `target - x in seen` before adding `x` guarantees two distinct indices and runs in linear time.",
  },
  {
    slug: "lists-missing-from-range",
    title: "Find Missing Number From 1 to N",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription: "Find the single missing integer from a list containing `1..n` except one number.",
    problemStatement:
      "Line 1 gives an integer `n` (`>= 2`). Line 2 gives `n - 1` distinct space-separated integers drawn from `1..n`. Find and print the missing integer.",
    inputDescription: "Line 1: int `n`. Line 2: `n - 1` space-separated integers.",
    outputDescription: "The missing integer in `1..n`.",
    constraints: ["2 <= n <= 10000"],
    starterCode: `n = int(input())
nums = [int(x) for x in input().split()]

# Find which integer from 1..n is missing
`,
    testCases: [
      { id: "lx16-1", input: "5\n1 2 4 5", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "lx16-2", input: "4\n2 3 4", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "lx16-3", input: "3\n1 2", expectedOutput: "3", isHidden: true, label: "Hidden Test 3" },
      { id: "lx16-4", input: "6\n6 4 2 1 3", expectedOutput: "5", isHidden: true, label: "Hidden Test 4 (Unsorted)" },
    ],
    hints: [
      "The expected sum of all numbers `1..n` is `expected = n * (n + 1) // 2`!",
      "Subtract `sum(nums)` from `expected` to get the missing number directly.",
      "Works even when `nums` is unsorted!",
      "1) `expected = n * (n + 1) // 2`, 2) `print(expected - sum(nums))`.",
    ],
    solutionCode: `n = int(input())
nums = [int(x) for x in input().split()]
expected = n * (n + 1) // 2
print(expected - sum(nums))`,
    solutionExplanation:
      "Subtracting the actual `sum(nums)` from `n * (n + 1) // 2` finds the missing number regardless of list order.",
  },
  {
    slug: "lists-frequency-summary",
    title: "Element Frequency Summary",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription: "Print `<item>:<count>` for each unique item in first-seen order.",
    problemStatement:
      "Read space-separated tokens into a list. For each unique token in first-seen order, format `<token>:<count>` and print all of them separated by single spaces.",
    inputDescription: "Space-separated tokens.",
    outputDescription: "Space-separated `<token>:<count>` pairs.",
    constraints: ["1 <= length <= 100"],
    starterCode: `items = input().split()

# Track counts per unique item preserving first-seen order
`,
    testCases: [
      { id: "lx17-1", input: "a b a c b a", expectedOutput: "a:3 b:2 c:1", isHidden: false, label: "Sample Test 1" },
      { id: "lx17-2", input: "10 20 10", expectedOutput: "10:2 20:1", isHidden: false, label: "Sample Test 2" },
      { id: "lx17-3", input: "py", expectedOutput: "py:1", isHidden: true, label: "Hidden Test 3" },
      { id: "lx17-4", input: "x y z", expectedOutput: "x:1 y:1 z:1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Maintain a list `seen = []` for order, or use a dictionary `counts = {}` (which preserves insertion order in Python 3.7+).",
      "For each `item`, increment `counts[item] = counts.get(item, 0) + 1`.",
      'Format each entry as `f"{k}:{v}"` and join with `" "`.',
      '1) Count into `counts` dict, 2) `print(" ".join(f"{k}:{v}" for k, v in counts.items()))`.',
    ],
    solutionCode: `items = input().split()
counts = {}
for item in items:
    counts[item] = counts.get(item, 0) + 1
print(" ".join(f"{k}:{v}" for k, v in counts.items()))`,
    solutionExplanation:
      "Python dictionaries preserve insertion order, letting you count occurrences and format `<token>:<count>` in first-seen order.",
  },
  {
    slug: "lists-second-smallest",
    title: "Second Smallest Distinct Value",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Find the second smallest distinct integer in a list (even with duplicates).",
    problemStatement:
      "Read space-separated integers into a list (guaranteed to contain at least 2 distinct values). Print the second smallest distinct integer.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Second smallest distinct integer.",
    constraints: ["2 <= number of unique values <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Deduplicate, sort, and print index 1
`,
    testCases: [
      { id: "lx18-1", input: "10 5 5 20 8", expectedOutput: "8", isHidden: false, label: "Sample Test 1 (Duplicate smallest)" },
      { id: "lx18-2", input: "3 1 4 2", expectedOutput: "2", isHidden: false, label: "Sample Test 2" },
      { id: "lx18-3", input: "-10 -10 -3 0", expectedOutput: "-3", isHidden: true, label: "Hidden Test 3" },
      { id: "lx18-4", input: "100 50", expectedOutput: "100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Notice `5` appears twice in `10 5 5 20 8` — sorting directly puts `5` at both index `0` and `1`!",
      "Remove duplicates first using `sorted(set(nums))`.",
      "Then index `[1]` is the second smallest distinct value.",
      "1) `unique_sorted = sorted(set(nums))`, 2) `print(unique_sorted[1])`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
unique_sorted = sorted(set(nums))
print(unique_sorted[1])`,
    solutionExplanation:
      "Deduplicating with `set(nums)` before sorting ensures duplicates of the minimum do not take index `1`.",
  },
  {
    slug: "lists-above-average-filter",
    title: "Elements Strictly Above Average",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription: "Print all numbers strictly greater than the list's average, or `None`.",
    problemStatement:
      "Read space-separated integers into a list. Compute the average `avg = sum(nums) / len(nums)`. Print all integers in their original order that are strictly greater than `avg`, separated by spaces, or `None` if no element exceeds `avg`.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Filtered integers separated by spaces, or `None`.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
avg = sum(nums) / len(nums)

# Filter n > avg in original order
`,
    testCases: [
      { id: "lx19-1", input: "10 20 30 40", expectedOutput: "30 40", isHidden: false, label: "Sample Test 1" },
      { id: "lx19-2", input: "5 5 5", expectedOutput: "None", isHidden: false, label: "Sample Test 2 (All equal)" },
      { id: "lx19-3", input: "1 2 9", expectedOutput: "9", isHidden: true, label: "Hidden Test 3" },
      { id: "lx19-4", input: "-10 0 10 20", expectedOutput: "10 20", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Compute `avg = sum(nums) / len(nums)` before filtering.",
      "Check strict greater than: `n > avg`.",
      'Print `"None"` when the filtered list is empty.',
      '1) `above = [str(n) for n in nums if n > avg]`, 2) `print(" ".join(above) if above else "None")`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
avg = sum(nums) / len(nums)
above = [str(n) for n in nums if n > avg]
print(" ".join(above) if above else "None")`,
    solutionExplanation:
      "Computing the mean once and filtering with `n > avg` preserves the order of qualifying values.",
  },
  {
    slug: "lists-rotate-left-k",
    title: "Rotate List Left by K Steps",
    topic: "Lists",
    questionType: "coding",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription: "Rotate a list left by `k` positions (handling `k >= len(items)`).",
    problemStatement:
      "Line 1 gives space-separated items. Line 2 gives a non-negative integer `k`. Rotate the list left by `k` positions (each left shift moves index 0 to the end) and print the rotated items separated by spaces.",
    inputDescription: "Line 1: space-separated items. Line 2: non-negative int `k`.",
    outputDescription: "Rotated items separated by spaces.",
    constraints: ["1 <= len(items) <= 100", "0 <= k <= 10000"],
    starterCode: `items = input().split()
k = int(input())

# Handle k >= len(items) using k % len(items) and slice
`,
    testCases: [
      { id: "lx20-1", input: "1 2 3 4 5\n2", expectedOutput: "3 4 5 1 2", isHidden: false, label: "Sample Test 1" },
      { id: "lx20-2", input: "a b c\n4", expectedOutput: "b c a", isHidden: false, label: "Sample Test 2 (k > len)" },
      { id: "lx20-3", input: "10 20 30\n0", expectedOutput: "10 20 30", isHidden: true, label: "Hidden Test 3 (k=0)" },
      { id: "lx20-4", input: "solo\n7", expectedOutput: "solo", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Rotating by `len(items)` brings the list back to where it started!",
      "Reduce `k` first with `k = k % len(items)`.",
      "Left rotation by `k` is simply `items[k:] + items[:k]`.",
      '1) `k = k % len(items)`, 2) `rotated = items[k:] + items[:k]`, 3) `print(" ".join(rotated))`.',
    ],
    solutionCode: `items = input().split()
k = int(input()) % len(items)
rotated = items[k:] + items[:k]
print(" ".join(rotated))`,
    solutionExplanation:
      "Taking `k % len(items)` handles arbitrary rotation counts, and `items[k:] + items[:k]` shifts left in O(n).",
  },
];
