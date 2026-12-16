import type { PracticeQuestion } from "@/lib/evaluator";

export const TUPLES_AND_SETS_QUESTIONS: PracticeQuestion[] = [
  // =========================================================================
  // LEVEL 1: BASIC TUPLES & SETS (EASY - 11 QUESTIONS)
  // =========================================================================
  {
    slug: "tuples-create-and-endpoints",
    title: "First & Last Element of a Tuple",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Convert space-separated integers into a `tuple` and print its first and last items.",
    problemStatement:
      "Read space-separated integers into a `tuple` `t` and print `<first> <last>` (if there is only 1 item, print it twice separated by a space).",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "`<first> <last>`.",
    constraints: ["1 <= len(t) <= 100"],
    starterCode: `t = tuple(int(x) for x in input().split())

# Print first and last element of tuple t
`,
    testCases: [
      { id: "ts1-1", input: "10 20 30 40", expectedOutput: "10 40", isHidden: false, label: "Sample Test 1" },
      { id: "ts1-2", input: "7", expectedOutput: "7 7", isHidden: false, label: "Sample Test 2 (Single Item)" },
      { id: "ts1-3", input: "-5 0 12", expectedOutput: "-5 12", isHidden: true, label: "Hidden Test 3" },
      { id: "ts1-4", input: "99 1", expectedOutput: "99 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Tuples support 0-based positive and negative indexing just like lists.",
      "`t[0]` gives the first item.",
      "`t[-1]` gives the last item even when length is 1.",
      "1) `print(t[0], t[-1])`.",
    ],
    solutionCode: `t = tuple(int(x) for x in input().split())
print(t[0], t[-1])`,
    solutionExplanation:
      "`t[0]` accesses the first element and `t[-1]` accesses the last element of the immutable tuple `t`.",
  },
  {
    slug: "tuples-unpack-pair",
    title: "Swap Values via Tuple Unpacking",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Use tuple packing and unpacking (`a, b = b, a`) to swap two inputs.",
    problemStatement:
      "Read two strings `a` (Line 1) and `b` (Line 2). Swap their values using Python's tuple unpacking (`a, b = b, a`) and print `<a_after> <b_after>`.",
    inputDescription: "Line 1: string `a`. Line 2: string `b`.",
    outputDescription: "Swapped values separated by a single space.",
    constraints: ["1 <= len(a), len(b) <= 50"],
    starterCode: `a = input().strip()
b = input().strip()

# Swap a and b using tuple unpacking
`,
    testCases: [
      { id: "ts2-1", input: "Python\nVision", expectedOutput: "Vision Python", isHidden: false, label: "Sample Test 1" },
      { id: "ts2-2", input: "10\n25", expectedOutput: "25 10", isHidden: false, label: "Sample Test 2" },
      { id: "ts2-3", input: "left\nright", expectedOutput: "right left", isHidden: true, label: "Hidden Test 3" },
      { id: "ts2-4", input: "same\nsame", expectedOutput: "same same", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python, `b, a` packs a temporary 2-element tuple `(b, a)` on the right side.",
      "Writing `a, b = b, a` unpacks that tuple into `a` and `b` simultaneously without a temporary variable.",
      "Print `a` and `b` after swapping.",
      "1) `a, b = b, a`, 2) `print(a, b)`.",
    ],
    solutionCode: `a = input().strip()
b = input().strip()
a, b = b, a
print(a, b)`,
    solutionExplanation:
      "Python evaluates the right-hand tuple `(b, a)` first and then unpacks both values into `a` and `b` in one clean line.",
  },
  {
    slug: "tuples-count-and-index",
    title: "Tuple .count() and .index() Lookup",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Find how many times `target` appears in a tuple and its first index (or `-1`).",
    problemStatement:
      "Read space-separated integers into a tuple `t` (Line 1) and an integer `target` (Line 2). Print `<count> <first_index>` where `first_index` is `-1` if `target` is not in `t`.",
    inputDescription: "Line 1: space-separated integers. Line 2: integer `target`.",
    outputDescription: "`<count> <first_index>`.",
    constraints: ["1 <= len(t) <= 100"],
    starterCode: `t = tuple(int(x) for x in input().split())
target = int(input())

# Use t.count(target) and t.index(target) safely
`,
    testCases: [
      { id: "ts3-1", input: "4 7 2 7 9 7\n7", expectedOutput: "3 1", isHidden: false, label: "Sample Test 1" },
      { id: "ts3-2", input: "1 2 3 4\n9", expectedOutput: "0 -1", isHidden: false, label: "Sample Test 2 (Missing)" },
      { id: "ts3-3", input: "5 5 5\n5", expectedOutput: "3 0", isHidden: true, label: "Hidden Test 3" },
      { id: "ts3-4", input: "8 3 6\n6", expectedOutput: "1 2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`t.count(target)` returns how many times `target` appears (0 if absent).",
      "`t.index(target)` raises `ValueError` if `target` is missing — guard it with `if target in t:`!",
      "If `target not in t`, set `idx = -1`.",
      "1) `cnt = t.count(target)`, 2) `idx = t.index(target) if target in t else -1`, 3) `print(cnt, idx)`.",
    ],
    solutionCode: `t = tuple(int(x) for x in input().split())
target = int(input())
cnt = t.count(target)
idx = t.index(target) if target in t else -1
print(cnt, idx)`,
    solutionExplanation:
      "Tuples expose `.count()` and `.index()` just like lists; checking `target in t` prevents `ValueError` when absent.",
  },
  {
    slug: "tuples-slice-middle",
    title: "Tuple Slicing (Trim Ends)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Slice a tuple `t[1:-1]` to drop the first and last items.",
    problemStatement:
      "Read space-separated integers into a tuple `t`. Create `inner = t[1:-1]` (removing the first and last items) and print its elements space-separated, or `Empty` if `inner` has 0 items.",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "Space-separated elements of `t[1:-1]`, or `Empty`.",
    constraints: ["1 <= len(t) <= 100"],
    starterCode: `t = tuple(int(x) for x in input().split())

# Slice t[1:-1] and print items or "Empty"
`,
    testCases: [
      { id: "ts4-1", input: "10 20 30 40 50", expectedOutput: "20 30 40", isHidden: false, label: "Sample Test 1" },
      { id: "ts4-2", input: "5 9", expectedOutput: "Empty", isHidden: false, label: "Sample Test 2 (2 Items)" },
      { id: "ts4-3", input: "42", expectedOutput: "Empty", isHidden: true, label: "Hidden Test 3 (1 Item)" },
      { id: "ts4-4", input: "1 2 3", expectedOutput: "2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Slicing a tuple returns a new tuple: `inner = t[1:-1]`.",
      "When `len(t) <= 2`, `t[1:-1]` is the empty tuple `()`.",
      "Use `' '.join(str(x) for x in inner)` when `inner` is non-empty.",
      "1) `inner = t[1:-1]`, 2) `print(' '.join(str(x) for x in inner) if inner else 'Empty')`.",
    ],
    solutionCode: `t = tuple(int(x) for x in input().split())
inner = t[1:-1]
print(" ".join(str(x) for x in inner) if inner else "Empty")`,
    solutionExplanation:
      "Tuple slicing `t[1:-1]` safely returns an empty tuple `()` when the tuple has 2 or fewer elements.",
  },
  {
    slug: "tuples-convert-list-to-tuple",
    title: "Sort List and Freeze as Tuple",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Sort integer inputs and convert them into an immutable `tuple`.",
    problemStatement:
      "Read space-separated integers, sort them in ascending order, convert the result into a `tuple`, and print `Tuple: (<items>)` (standard Python `str(t)` format).",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "`Tuple: <str(sorted_tuple)>`.",
    constraints: ["2 <= count <= 50"],
    starterCode: `nums = [int(x) for x in input().split()]

# Sort nums, convert to tuple, and print Tuple: ...
`,
    testCases: [
      { id: "ts5-1", input: "9 2 7 4", expectedOutput: "Tuple: (2, 4, 7, 9)", isHidden: false, label: "Sample Test 1" },
      { id: "ts5-2", input: "5 -1 0", expectedOutput: "Tuple: (-1, 0, 5)", isHidden: false, label: "Sample Test 2" },
      { id: "ts5-3", input: "3 3 1", expectedOutput: "Tuple: (1, 3, 3)", isHidden: true, label: "Hidden Test 3" },
      { id: "ts5-4", input: "100 20", expectedOutput: "Tuple: (20, 100)", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Tuples do not have a `.sort()` method because they are immutable!",
      "Use `sorted(nums)` (which returns a sorted list) and wrap it in `tuple(...)`.",
      "Print `print(\"Tuple:\", tuple(sorted(nums)))`.",
      "1) `t = tuple(sorted(nums))`, 2) `print(\"Tuple:\", t)`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
t = tuple(sorted(nums))
print("Tuple:", t)`,
    solutionExplanation:
      "Because tuples cannot be sorted in-place with `.sort()`, `tuple(sorted(nums))` sorts first and freezes the result into a tuple.",
  },
  {
    slug: "sets-unique-count",
    title: "Count Unique Items Using a Set",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Convert a sequence of words into a `set` to count distinct words.",
    problemStatement:
      "Read a line of space-separated words (lowercase) and print how many **unique** words appear using a `set`.",
    inputDescription: "Space-separated words on one line.",
    outputDescription: "Integer count of unique words.",
    constraints: ["1 <= number of words <= 200"],
    starterCode: `words = input().split()

# Print number of unique words using set()
`,
    testCases: [
      { id: "ts6-1", input: "red blue red green blue red", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "ts6-2", input: "python python python", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "ts6-3", input: "a b c d", expectedOutput: "4", isHidden: true, label: "Hidden Test 3" },
      { id: "ts6-4", input: "hi hello hi world", expectedOutput: "3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Passing a list to `set(words)` automatically removes all duplicates.",
      "Use `len(...)` on the resulting set.",
      "Print `len(set(words))`.",
      "1) `unique_words = set(words)`, 2) `print(len(unique_words))`.",
    ],
    solutionCode: `words = input().split()
unique_words = set(words)
print(len(unique_words))`,
    solutionExplanation:
      "A Python `set` stores only unique hashable items, so `len(set(words))` immediately gives the distinct count.",
  },
  {
    slug: "sets-membership-check",
    title: "Fast Set Membership Check",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Check if a query word exists in a set of allowed tags.",
    problemStatement:
      "Read space-separated allowed tags (Line 1) into a `set`, and a `query` tag (Line 2). Print `Allowed` if `query` is in the set, otherwise `Denied`.",
    inputDescription: "Line 1: space-separated tags. Line 2: `query` string.",
    outputDescription: "`Allowed` or `Denied`.",
    constraints: ["1 <= number of tags <= 100"],
    starterCode: `allowed = set(input().split())
query = input().strip()

# Check membership in allowed set
`,
    testCases: [
      { id: "ts7-1", input: "admin editor viewer\neditor", expectedOutput: "Allowed", isHidden: false, label: "Sample Test 1" },
      { id: "ts7-2", input: "admin editor viewer\nguest", expectedOutput: "Denied", isHidden: false, label: "Sample Test 2" },
      { id: "ts7-3", input: "python py\npy", expectedOutput: "Allowed", isHidden: true, label: "Hidden Test 3" },
      { id: "ts7-4", input: "alpha beta\ngamma", expectedOutput: "Denied", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Set membership uses `in` just like lists, but runs in average `O(1)` time.",
      "Write `if query in allowed:`.",
      "Print `'Allowed'` or `'Denied'`.",
      "1) `print('Allowed' if query in allowed else 'Denied')`.",
    ],
    solutionCode: `allowed = set(input().split())
query = input().strip()
print("Allowed" if query in allowed else "Denied")`,
    solutionExplanation:
      "`query in allowed` uses hash-table lookup on the `set`, checking membership cleanly in constant average time.",
  },
  {
    slug: "sets-add-and-discard",
    title: "Safe Set .add() and .discard()",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Add one item with `.add()` and safely remove another with `.discard()`.",
    problemStatement:
      "Read space-separated integers into a `set` `s` (Line 1), `to_add` (Line 2), and `to_remove` (Line 3). Add `to_add` to `s` using `.add()`, safely remove `to_remove` using `.discard()` (must not crash if absent!), and print the sorted items space-separated (or `Empty`).",
    inputDescription: "Line 1: space-separated ints. Line 2: `to_add`. Line 3: `to_remove`.",
    outputDescription: "Sorted space-separated integers, or `Empty`.",
    constraints: ["1 <= len(s) <= 100"],
    starterCode: `s = set(int(x) for x in input().split())
to_add = int(input())
to_remove = int(input())

# Add to_add, discard to_remove, print sorted result
`,
    testCases: [
      { id: "ts8-1", input: "10 20 30\n40\n20", expectedOutput: "10 30 40", isHidden: false, label: "Sample Test 1" },
      { id: "ts8-2", input: "1 2 3\n4\n99", expectedOutput: "1 2 3 4", isHidden: false, label: "Sample Test 2 (Absent Discard)" },
      { id: "ts8-3", input: "5\n5\n5", expectedOutput: "Empty", isHidden: true, label: "Hidden Test 3 (Becomes Empty)" },
      { id: "ts8-4", input: "8 3\n1\n8", expectedOutput: "1 3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `s.add(to_add)` to insert `to_add`.",
      "Unlike `s.remove(x)` (which crashes with `KeyError` if `x` is missing), `s.discard(x)` safely does nothing when `x` is not present.",
      "Because sets are unordered, wrap with `sorted(s)` before printing.",
      "1) `s.add(to_add)`, 2) `s.discard(to_remove)`, 3) `print(' '.join(str(x) for x in sorted(s)) if s else 'Empty')`.",
    ],
    solutionCode: `s = set(int(x) for x in input().split())
to_add = int(input())
to_remove = int(input())
s.add(to_add)
s.discard(to_remove)
print(" ".join(str(x) for x in sorted(s)) if s else "Empty")`,
    solutionExplanation:
      "`.discard()` prevents `KeyError` when removing a value that might not exist in the set, and `sorted(s)` yields deterministic output.",
  },
  {
    slug: "sets-union-two-groups",
    title: "Set Union of Two Groups",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Combine two sets without duplicates using set union (`|`) and print sorted.",
    problemStatement:
      "Read two lines of space-separated integers representing Group A and Group B. Print all unique integers present in either group in ascending order.",
    inputDescription: "Line 1: Group A integers. Line 2: Group B integers.",
    outputDescription: "Sorted space-separated union of both sets.",
    constraints: ["1 <= group size <= 100"],
    starterCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())

# Compute union of a and b and print sorted
`,
    testCases: [
      { id: "ts9-1", input: "1 3 5\n3 4 5 6", expectedOutput: "1 3 4 5 6", isHidden: false, label: "Sample Test 1" },
      { id: "ts9-2", input: "10 20\n30 40", expectedOutput: "10 20 30 40", isHidden: false, label: "Sample Test 2" },
      { id: "ts9-3", input: "7 7\n7", expectedOutput: "7", isHidden: true, label: "Hidden Test 3" },
      { id: "ts9-4", input: "-2 0\n-2 5", expectedOutput: "-2 0 5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The union of two sets `a` and `b` is written `a | b` or `a.union(b)`.",
      "Sort the resulting set with `sorted(a | b)`.",
      "Join numbers into a single space-separated line.",
      "1) `combined = sorted(a | b)`, 2) `print(' '.join(str(x) for x in combined))`.",
    ],
    solutionCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())
combined = sorted(a | b)
print(" ".join(str(x) for x in combined))`,
    solutionExplanation:
      "`a | b` merges both sets while automatically deduplicating overlapping items.",
  },
  {
    slug: "sets-intersection-common",
    title: "Common Items via Set Intersection",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Find elements present in BOTH sets using `&` (intersection).",
    problemStatement:
      "Read two lines of space-separated integers into sets `a` and `b`. Print the common elements in ascending order, or `None` if there is no overlap.",
    inputDescription: "Line 1: Set A integers. Line 2: Set B integers.",
    outputDescription: "Sorted common integers space-separated, or `None`.",
    constraints: ["1 <= group size <= 100"],
    starterCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())

# Compute intersection of a and b
`,
    testCases: [
      { id: "ts10-1", input: "1 2 3 4\n3 4 5 6", expectedOutput: "3 4", isHidden: false, label: "Sample Test 1" },
      { id: "ts10-2", input: "1 2\n3 4", expectedOutput: "None", isHidden: false, label: "Sample Test 2 (Disjoint)" },
      { id: "ts10-3", input: "5 10 15\n15 5", expectedOutput: "5 15", isHidden: true, label: "Hidden Test 3" },
      { id: "ts10-4", input: "9\n9", expectedOutput: "9", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Set intersection is written `a & b` or `a.intersection(b)`.",
      "Sort the intersection with `sorted(a & b)`.",
      "Print `'None'` when the intersection is empty.",
      "1) `common = sorted(a & b)`, 2) `print(' '.join(str(x) for x in common) if common else 'None')`.",
    ],
    solutionCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())
common = sorted(a & b)
print(" ".join(str(x) for x in common) if common else "None")`,
    solutionExplanation:
      "`a & b` keeps only elements present in both `a` and `b`.",
  },
  {
    slug: "sets-difference-only-first",
    title: "Items Only in First Set (Difference)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Easy",
    shortDescription: "Use `a - b` to find elements in Set A that are NOT in Set B.",
    problemStatement:
      "Read Set A (Line 1) and Set B (Line 2) of space-separated integers. Print all integers that are in A but NOT in B, sorted ascending (or `None` if empty).",
    inputDescription: "Line 1: Set A integers. Line 2: Set B integers.",
    outputDescription: "Sorted items in `A - B`, or `None`.",
    constraints: ["1 <= group size <= 100"],
    starterCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())

# Compute a - b and print sorted or "None"
`,
    testCases: [
      { id: "ts11-1", input: "1 2 3 4 5\n2 4 6", expectedOutput: "1 3 5", isHidden: false, label: "Sample Test 1" },
      { id: "ts11-2", input: "1 2\n1 2 3", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "ts11-3", input: "10 20 30\n40", expectedOutput: "10 20 30", isHidden: true, label: "Hidden Test 3" },
      { id: "ts11-4", input: "9 3 6\n3 9", expectedOutput: "6", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Set difference is `a - b` (or `a.difference(b)`).",
      "Unlike union/intersection, `a - b` is NOT symmetric: order matters!",
      "Sort the result and handle empty set with `'None'`.",
      "1) `only_a = sorted(a - b)`, 2) `print(' '.join(str(x) for x in only_a) if only_a else 'None')`.",
    ],
    solutionCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())
only_a = sorted(a - b)
print(" ".join(str(x) for x in only_a) if only_a else "None")`,
    solutionExplanation:
      "`a - b` removes every element of `b` from `a`, leaving only items exclusive to `a`.",
  },

  // =========================================================================
  // LEVEL 2: UNPACKING, SORTED PAIRS, SET ALGORITHMS (MEDIUM - 12 QUESTIONS)
  // =========================================================================
  {
    slug: "tuples-star-unpacking",
    title: "Extended Star Unpacking (*middle)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Use `first, *middle, last = t` to separate endpoints from middle items.",
    problemStatement:
      "Read at least 2 space-separated integers into a tuple `t`. Unpack it using `first, *middle, last = t` and print `First=<first>, MiddleSum=<sum(middle)>, Last=<last>`.",
    inputDescription: "Space-separated integers (`>= 2` items).",
    outputDescription: "`First=<first>, MiddleSum=<sum(middle)>, Last=<last>`.",
    constraints: ["2 <= len(t) <= 100"],
    starterCode: `t = tuple(int(x) for x in input().split())

# Unpack with first, *middle, last = t
`,
    testCases: [
      { id: "ts12-1", input: "10 20 30 40 50", expectedOutput: "First=10, MiddleSum=90, Last=50", isHidden: false, label: "Sample Test 1" },
      { id: "ts12-2", input: "5 9", expectedOutput: "First=5, MiddleSum=0, Last=9", isHidden: false, label: "Sample Test 2 (Empty Middle)" },
      { id: "ts12-3", input: "1 2 3", expectedOutput: "First=1, MiddleSum=2, Last=3", isHidden: true, label: "Hidden Test 3" },
      { id: "ts12-4", input: "-3 4 6 10", expectedOutput: "First=-3, MiddleSum=10, Last=10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`first, *middle, last = t` assigns the first item to `first`, the last item to `last`, and a list of all remaining items to `middle`.",
      "If `t` has only 2 items, `middle` is `[]`, and `sum(middle)` is `0`.",
      "Format with an f-string: `f\"First={first}, MiddleSum={sum(middle)}, Last={last}\"`.",
      "1) `first, *middle, last = t`, 2) `print(f\"First={first}, MiddleSum={sum(middle)}, Last={last}\")`.",
    ],
    solutionCode: `t = tuple(int(x) for x in input().split())
first, *middle, last = t
print(f"First={first}, MiddleSum={sum(middle)}, Last={last}")`,
    solutionExplanation:
      "Starred unpacking (`*middle`) captures zero or more middle elements cleanly into a list while binding both ends.",
  },
  {
    slug: "tuples-sort-pairs-by-second",
    title: "Sort Tuple Records by Score",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Store `(name, score)` tuples and sort descending by score, then ascending by name.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of `<name> <score>`. Store each as a tuple `(name, int(score))` and print them sorted by **highest score first**; break ties alphabetically by `name`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `name score`.",
    outputDescription: "`n` lines formatted as `<name>:<score>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
records = []
for _ in range(n):
    name, score = input().split()
    records.append((name, int(score)))

# Sort by (-score, name) and print name:score
`,
    testCases: [
      { id: "ts13-1", input: "3\nRiya 85\nAarav 92\nKabir 85", expectedOutput: "Aarav:92\nKabir:85\nRiya:85", isHidden: false, label: "Sample Test 1" },
      { id: "ts13-2", input: "2\nZoya 70\nDev 90", expectedOutput: "Dev:90\nZoya:70", isHidden: false, label: "Sample Test 2" },
      { id: "ts13-3", input: "1\nSolo 100", expectedOutput: "Solo:100", isHidden: true, label: "Hidden Test 3" },
      { id: "ts13-4", input: "3\nBob 50\nAmy 50\nCal 50", expectedOutput: "Amy:50\nBob:50\nCal:50", isHidden: true, label: "Hidden Test 4 (All Ties)" },
    ],
    hints: [
      "Tuples are compared lexicographically element-by-element in Python!",
      "If your sort key returns `(-item[1], item[0])`, larger scores become smaller negative numbers (so highest score comes first) and ties sort alphabetically by `item[0]`.",
      "Use `records.sort(key=lambda item: (-item[1], item[0]))`.",
      "1) Sort with `key=lambda r: (-r[1], r[0])`, 2) Print `f\"{name}:{score}\"`.",
    ],
    solutionCode: `n = int(input())
records = []
for _ in range(n):
    name, score = input().split()
    records.append((name, int(score)))

records.sort(key=lambda item: (-item[1], item[0]))
for name, score in records:
    print(f"{name}:{score}")`,
    solutionExplanation:
      "Returning a tuple key `(-score, name)` gives multi-criteria sorting in one clean pass using Python's tuple comparison.",
  },
  {
    slug: "tuples-zip-two-lists",
    title: "Pair Two Lists with zip() into Tuples",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Combine names and scores using `zip()` into `(name, score)` pairs.",
    problemStatement:
      "Read space-separated names (Line 1) and equal-length space-separated scores (Line 2). Use `zip(names, scores)` to pair them into tuples and print `<name> -> <score>` on each line.",
    inputDescription: "Line 1: names. Line 2: scores.",
    outputDescription: "One `<name> -> <score>` line per pair.",
    constraints: ["1 <= count <= 50"],
    starterCode: `names = input().split()
scores = [int(x) for x in input().split()]

# Pair names and scores using zip()
`,
    testCases: [
      { id: "ts14-1", input: "Aarav Priya Dev\n88 95 79", expectedOutput: "Aarav -> 88\nPriya -> 95\nDev -> 79", isHidden: false, label: "Sample Test 1" },
      { id: "ts14-2", input: "Solo\n100", expectedOutput: "Solo -> 100", isHidden: false, label: "Sample Test 2" },
      { id: "ts14-3", input: "A B\n10 20", expectedOutput: "A -> 10\nB -> 20", isHidden: true, label: "Hidden Test 3" },
      { id: "ts14-4", input: "X Y Z\n0 50 100", expectedOutput: "X -> 0\nY -> 50\nZ -> 100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`zip(names, scores)` yields `(name, score)` tuples one pair at a time.",
      "You can unpack directly in the `for` header: `for name, score in zip(names, scores):`.",
      "Print `f\"{name} -> {score}\"`.",
      "1) `for name, score in zip(names, scores): print(f\"{name} -> {score}\")`.",
    ],
    solutionCode: `names = input().split()
scores = [int(x) for x in input().split()]
for name, score in zip(names, scores):
    print(f"{name} -> {score}")`,
    solutionExplanation:
      "`zip()` produces 2-element tuples pairing corresponding elements from both iterables, which unpack directly inside `for`.",
  },
  {
    slug: "tuples-euclidean-distance-squared",
    title: "Squared Distance Between Point Tuples",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Represent 2D points as `(x, y)` tuples and compute squared distance `(x2-x1)^2 + (y2-y1)^2`.",
    problemStatement:
      "Read point 1 (`x1 y1` on Line 1) and point 2 (`x2 y2` on Line 2) as 2-element tuples `p1` and `p2`. Print the integer squared Euclidean distance `(p2[0] - p1[0]) ** 2 + (p2[1] - p1[1]) ** 2`.",
    inputDescription: "Line 1: `x1 y1`. Line 2: `x2 y2`.",
    outputDescription: "Integer squared distance.",
    constraints: ["-10^4 <= x, y <= 10^4"],
    starterCode: `x1, y1 = (int(v) for v in input().split())
x2, y2 = (int(v) for v in input().split())
p1 = (x1, y1)
p2 = (x2, y2)

# Unpack p1 and p2 to compute squared distance
`,
    testCases: [
      { id: "ts15-1", input: "1 2\n4 6", expectedOutput: "25", isHidden: false, label: "Sample Test 1" },
      { id: "ts15-2", input: "0 0\n0 0", expectedOutput: "0", isHidden: false, label: "Sample Test 2" },
      { id: "ts15-3", input: "-2 3\n1 -1", expectedOutput: "25", isHidden: true, label: "Hidden Test 3" },
      { id: "ts15-4", input: "5 5\n5 10", expectedOutput: "25", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Unpack `dx = p2[0] - p1[0]` and `dy = p2[1] - p1[1]`.",
      "Squared distance is `dx * dx + dy * dy`.",
      "Notice squaring avoids floating-point square-root rounding!",
      "1) `(x1, y1) = p1`, `(x2, y2) = p2`, 2) `print((x2 - x1) ** 2 + (y2 - y1) ** 2)`.",
    ],
    solutionCode: `x1, y1 = (int(v) for v in input().split())
x2, y2 = (int(v) for v in input().split())
p1 = (x1, y1)
p2 = (x2, y2)
dx = p2[0] - p1[0]
dy = p2[1] - p1[1]
print(dx * dx + dy * dy)`,
    solutionExplanation:
      "Representing coordinates as `(x, y)` tuples keeps fixed-size point data grouped and immutable.",
  },
  {
    slug: "tuples-max-sum-pair",
    title: "Pair Tuple with Maximum Sum",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Find the `(a, b)` tuple with the largest `a + b` sum.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of two integers `a b` stored as tuples `(a, b)`. Print the tuple `a b` whose sum `a + b` is largest (if tied, keep the earlier one).",
    inputDescription: "Line 1: `n`. Next `n` lines: `a b`.",
    outputDescription: "`<a> <b>` for the pair with maximum sum.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
pairs = []
for _ in range(n):
    a, b = (int(v) for v in input().split())
    pairs.append((a, b))

# Find and print the pair with the maximum sum
`,
    testCases: [
      { id: "ts16-1", input: "3\n2 5\n9 1\n4 4", expectedOutput: "9 1", isHidden: false, label: "Sample Test 1" },
      { id: "ts16-2", input: "2\n-5 -2\n-1 -3", expectedOutput: "-1 -3", isHidden: false, label: "Sample Test 2 (Negative)" },
      { id: "ts16-3", input: "3\n5 5\n10 0\n3 7", expectedOutput: "5 5", isHidden: true, label: "Hidden Test 3 (Tie)" },
      { id: "ts16-4", input: "1\n12 8", expectedOutput: "12 8", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start with `best = pairs[0]`.",
      "Compare `if a + b > best[0] + best[1]: best = (a, b)` (using strict `>` preserves the earlier pair on ties).",
      "Print `best[0], best[1]`.",
      "1) `best = pairs[0]`, 2) Loop `for pair in pairs[1:]` updating when sum is strictly greater, 3) `print(best[0], best[1])`.",
    ],
    solutionCode: `n = int(input())
pairs = []
for _ in range(n):
    a, b = (int(v) for v in input().split())
    pairs.append((a, b))

best = pairs[0]
for pair in pairs[1:]:
    if pair[0] + pair[1] > best[0] + best[1]:
        best = pair
print(best[0], best[1])`,
    solutionExplanation:
      "Comparing `pair[0] + pair[1] > best[0] + best[1]` strictly keeps the first tuple in case of ties and works with negative numbers.",
  },
  {
    slug: "sets-symmetric-difference",
    title: "Symmetric Difference Across Two Sets",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Find elements in EITHER Set A or Set B, but NOT in both (`a ^ b`).",
    problemStatement:
      "Read two lines of space-separated integers into sets `a` and `b`. Print all elements that belong to **exactly one** of the two sets (`a ^ b`), sorted ascending (or `None` if empty).",
    inputDescription: "Line 1: Set A ints. Line 2: Set B ints.",
    outputDescription: "Sorted space-separated symmetric difference, or `None`.",
    constraints: ["1 <= group size <= 100"],
    starterCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())

# Print elements in a or b but not both (a ^ b)
`,
    testCases: [
      { id: "ts17-1", input: "1 2 3 4\n3 4 5 6", expectedOutput: "1 2 5 6", isHidden: false, label: "Sample Test 1" },
      { id: "ts17-2", input: "7 8 9\n9 8 7", expectedOutput: "None", isHidden: false, label: "Sample Test 2 (Identical Sets)" },
      { id: "ts17-3", input: "1 2\n3 4", expectedOutput: "1 2 3 4", isHidden: true, label: "Hidden Test 3" },
      { id: "ts17-4", input: "10 20 30\n20", expectedOutput: "10 30", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Symmetric difference is `(a - b) | (b - a)`, written concisely in Python as `a ^ b`.",
      "Sort the result with `sorted(a ^ b)`.",
      "If `a == b`, `a ^ b` is empty — print `'None'`.",
      "1) `diff = sorted(a ^ b)`, 2) `print(' '.join(str(x) for x in diff) if diff else 'None')`.",
    ],
    solutionCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())
diff = sorted(a ^ b)
print(" ".join(str(x) for x in diff) if diff else "None")`,
    solutionExplanation:
      "The `^` operator (`symmetric_difference`) returns elements unique to `a` combined with elements unique to `b`.",
  },
  {
    slug: "sets-subset-superset-check",
    title: "Subset Check (Required Skills)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Check whether all required skills are present in candidate skills using `<=` / `.issubset()`.",
    problemStatement:
      "Read space-separated `required` skills (Line 1) and `candidate` skills (Line 2). Print `Qualified` if every required skill is in `candidate` (`required <= candidate`), otherwise print `Missing: <sorted missing skills>`.",
    inputDescription: "Line 1: required skills. Line 2: candidate skills.",
    outputDescription: "`Qualified` or `Missing: <space-separated sorted skills>`.",
    constraints: ["1 <= skill count <= 50"],
    starterCode: `required = set(input().split())
candidate = set(input().split())

# Check if required is a subset of candidate
`,
    testCases: [
      { id: "ts18-1", input: "python sql\ngit python sql docker", expectedOutput: "Qualified", isHidden: false, label: "Sample Test 1" },
      { id: "ts18-2", input: "python sql git\npython html", expectedOutput: "Missing: git sql", isHidden: false, label: "Sample Test 2" },
      { id: "ts18-3", input: "loops\nloops", expectedOutput: "Qualified", isHidden: true, label: "Hidden Test 3" },
      { id: "ts18-4", input: "a b c\nd e", expectedOutput: "Missing: a b c", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`required.issubset(candidate)` (or `required <= candidate`) is `True` when every required skill exists in `candidate`.",
      "The missing skills are `sorted(required - candidate)`.",
      "Print `'Qualified'` when `missing` is empty.",
      "1) `if required <= candidate: print('Qualified')`, 2) `else: print('Missing:', ' '.join(sorted(required - candidate)))`.",
    ],
    solutionCode: `required = set(input().split())
candidate = set(input().split())
if required <= candidate:
    print("Qualified")
else:
    print("Missing:", " ".join(sorted(required - candidate)))`,
    solutionExplanation:
      "`required <= candidate` checks subset containment directly, and `required - candidate` isolates exact missing skills.",
  },
  {
    slug: "sets-disjoint-check",
    title: "Disjoint Sets Check (.isdisjoint)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Determine whether two schedules share zero overlapping slots using `.isdisjoint()`.",
    problemStatement:
      "Read two lines of space-separated time-slot IDs into sets `a` and `b`. Print `No Conflict` if the two sets have no elements in common (`a.isdisjoint(b)`), otherwise print `Conflict: <sorted shared slots>`.",
    inputDescription: "Line 1: Schedule A slot IDs. Line 2: Schedule B slot IDs.",
    outputDescription: "`No Conflict` or `Conflict: <sorted space-separated slots>`.",
    constraints: ["1 <= slot count <= 50"],
    starterCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())

# Check if a and b are disjoint
`,
    testCases: [
      { id: "ts19-1", input: "9 10 11\n14 15 16", expectedOutput: "No Conflict", isHidden: false, label: "Sample Test 1" },
      { id: "ts19-2", input: "9 11 14\n10 14 11", expectedOutput: "Conflict: 11 14", isHidden: false, label: "Sample Test 2" },
      { id: "ts19-3", input: "1\n1", expectedOutput: "Conflict: 1", isHidden: true, label: "Hidden Test 3" },
      { id: "ts19-4", input: "2 4 6\n1 3 5", expectedOutput: "No Conflict", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`a.isdisjoint(b)` returns `True` if and only if `a & b` is empty.",
      "When not disjoint, find the conflicting slots with `sorted(a & b)`.",
      "Format as `'Conflict: ' + ' '.join(...)`.",
      "1) `if a.isdisjoint(b): print('No Conflict')`, 2) `else: print('Conflict:', ' '.join(str(x) for x in sorted(a & b)))`.",
    ],
    solutionCode: `a = set(int(x) for x in input().split())
b = set(int(x) for x in input().split())
if a.isdisjoint(b):
    print("No Conflict")
else:
    print("Conflict:", " ".join(str(x) for x in sorted(a & b)))`,
    solutionExplanation:
      "`.isdisjoint()` short-circuits as soon as a single common item is found, making overlap checks clean and fast.",
  },
  {
    slug: "sets-remove-duplicates-preserve-order",
    title: "Deduplicate Preserving Order (Seen Set)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Use a `seen` set to remove duplicates while keeping the original first-seen order.",
    problemStatement:
      "Read space-separated integers `nums`. Calling `set(nums)` loses the original order! Instead, use an auxiliary `seen = set()` to keep only the first occurrence of each number in its original order and print space-separated.",
    inputDescription: "Space-separated integers on one line.",
    outputDescription: "Order-preserved deduplicated integers.",
    constraints: ["1 <= len(nums) <= 200"],
    starterCode: `nums = [int(x) for x in input().split()]

# Use seen = set() and result = [] to preserve order
`,
    testCases: [
      { id: "ts20-1", input: "5 3 5 2 3 9 2", expectedOutput: "5 3 2 9", isHidden: false, label: "Sample Test 1" },
      { id: "ts20-2", input: "10 10 10", expectedOutput: "10", isHidden: false, label: "Sample Test 2" },
      { id: "ts20-3", input: "9 1 8 2", expectedOutput: "9 1 8 2", isHidden: true, label: "Hidden Test 3" },
      { id: "ts20-4", input: "-1 0 -1 4 0", expectedOutput: "-1 0 4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep `seen = set()` for `O(1)` lookup and `result = []` for order.",
      "For each `x` in `nums`: if `x not in seen`, do `seen.add(x)` and `result.append(x)`.",
      "Print `' '.join(str(x) for x in result)`.",
      "1) Loop `nums`, 2) Check `if x not in seen:`, 3) Add to both `seen` and `result`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
seen = set()
result = []
for x in nums:
    if x not in seen:
        seen.add(x)
        result.append(x)
print(" ".join(str(x) for x in result))`,
    solutionExplanation:
      "Pairing a `set` (for fast `O(1)` membership tests) with a `list` (for order) solves order-preserving deduplication in `O(n)` time.",
  },
  {
    slug: "sets-missing-from-1-to-n",
    title: "Find Missing Numbers in 1..N (Set)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Use `set(range(1, n + 1)) - present` to find all missing numbers in `1..n`.",
    problemStatement:
      "Read an integer `n` (Line 1) and space-separated integers `nums` (Line 2, all between `1` and `n`). Using sets, find and print all integers in `1..n` that are missing from `nums` in ascending order (or `None` if complete).",
    inputDescription: "Line 1: `n`. Line 2: space-separated integers.",
    outputDescription: "Missing integers sorted ascending, or `None`.",
    constraints: ["1 <= n <= 200"],
    starterCode: `n = int(input())
present = set(int(x) for x in input().split())

# Find missing numbers from 1..n using set difference
`,
    testCases: [
      { id: "ts21-1", input: "6\n4 2 6 2 1", expectedOutput: "3 5", isHidden: false, label: "Sample Test 1" },
      { id: "ts21-2", input: "4\n3 1 4 2", expectedOutput: "None", isHidden: false, label: "Sample Test 2 (Complete)" },
      { id: "ts21-3", input: "5\n5", expectedOutput: "1 2 3 4", isHidden: true, label: "Hidden Test 3" },
      { id: "ts21-4", input: "1\n1", expectedOutput: "None", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Build the expected full set: `expected = set(range(1, n + 1))`.",
      "Subtract `present`: `missing = sorted(expected - present)`.",
      "Print `'None'` when `missing` is empty.",
      "1) `missing = sorted(set(range(1, n + 1)) - present)`, 2) Print joined or `'None'`.",
    ],
    solutionCode: `n = int(input())
present = set(int(x) for x in input().split())
missing = sorted(set(range(1, n + 1)) - present)
print(" ".join(str(x) for x in missing) if missing else "None")`,
    solutionExplanation:
      "`set(range(1, n + 1)) - present` cleanly finds all missing values in one expression regardless of duplicates in the input.",
  },
  {
    slug: "sets-pangram-checker",
    title: "Pangram Checker Using Alphabet Set",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Check if a sentence contains every letter `a-z` using sets.",
    problemStatement:
      "A pangram is a sentence containing every letter of the English alphabet (`a` to `z`) at least once (case-insensitive). Read `sentence` and print `Pangram` if all 26 letters appear, otherwise `Not Pangram`.",
    inputDescription: "A single line of text `sentence`.",
    outputDescription: "`Pangram` or `Not Pangram`.",
    constraints: ["1 <= len(sentence) <= 500"],
    starterCode: `sentence = input().lower()

# Collect alphabetic characters into a set and check count == 26
`,
    testCases: [
      { id: "ts22-1", input: "The quick brown fox jumps over the lazy dog", expectedOutput: "Pangram", isHidden: false, label: "Sample Test 1" },
      { id: "ts22-2", input: "PyVision teaches Python visually", expectedOutput: "Not Pangram", isHidden: false, label: "Sample Test 2" },
      { id: "ts22-3", input: "Pack my box with five dozen liquor jugs!", expectedOutput: "Pangram", isHidden: true, label: "Hidden Test 3 (With Punctuation)" },
      { id: "ts22-4", input: "abcdefghijklmnopqrstuvwxyz", expectedOutput: "Pangram", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Ignore spaces, digits, and punctuation! Only collect characters where `'a' <= ch <= 'z'` (or `ch.isalpha()`).",
      "Put valid lowercase letters into a set: `letters = {ch for ch in sentence if 'a' <= ch <= 'z'}`.",
      "Check if `len(letters) == 26`.",
      "1) Build `letters` set, 2) `print('Pangram' if len(letters) == 26 else 'Not Pangram')`.",
    ],
    solutionCode: `sentence = input().lower()
letters = {ch for ch in sentence if "a" <= ch <= "z"}
print("Pangram" if len(letters) == 26 else "Not Pangram")`,
    solutionExplanation:
      "A set comprehension filtering `'a' <= ch <= 'z'` ignores spaces and punctuation and checks if all 26 unique letters were seen.",
  },
  {
    slug: "sets-common-words-sentences",
    title: "Common Words in Two Sentences",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Medium",
    shortDescription: "Find words appearing in both sentences (case-insensitive) sorted alphabetically.",
    problemStatement:
      "Read two sentences on separate lines. Ignoring uppercase/lowercase differences, find all words that appear in **both** sentences and print them sorted alphabetically (space-separated), or `None` if none match.",
    inputDescription: "Line 1: sentence 1. Line 2: sentence 2.",
    outputDescription: "Sorted common lowercase words, or `None`.",
    constraints: ["1 <= word count <= 100"],
    starterCode: `s1 = set(input().lower().split())
s2 = set(input().lower().split())

# Print sorted common words or "None"
`,
    testCases: [
      { id: "ts23-1", input: "Python is fun and visual\nVisual learning is powerful", expectedOutput: "is visual", isHidden: false, label: "Sample Test 1" },
      { id: "ts23-2", input: "Red green blue\nYellow black white", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "ts23-3", input: "Code code CODE\ncode", expectedOutput: "code", isHidden: true, label: "Hidden Test 3" },
      { id: "ts23-4", input: "a b c\nc b a", expectedOutput: "a b c", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Lowercase and split each line before passing into `set(...)`.",
      "Use `common = sorted(s1 & s2)`.",
      "Handle empty intersection with `'None'`.",
      "1) `common = sorted(s1 & s2)`, 2) `print(' '.join(common) if common else 'None')`.",
    ],
    solutionCode: `s1 = set(input().lower().split())
s2 = set(input().lower().split())
common = sorted(s1 & s2)
print(" ".join(common) if common else "None")`,
    solutionExplanation:
      "Normalizing case with `.lower()` before intersecting sets finds common words cleanly in `O(n + m)` time.",
  },

  // =========================================================================
  // LEVEL 3: INTERVALS, HASHING, ALGORITHMS (HARD - 9 QUESTIONS)
  // =========================================================================
  {
    slug: "tuples-merge-overlapping-intervals",
    title: "Merge Overlapping Interval Tuples",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Sort `(start, end)` interval tuples and merge any overlapping intervals.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of two integers `start end` representing closed intervals `(start, end)`. Sort the interval tuples, merge all overlapping intervals (e.g. `(1, 4)` and `(3, 6)` -> `(1, 6)`), and print each merged interval as `<start> <end>` on its own line.",
    inputDescription: "Line 1: `n`. Next `n` lines: `start end`.",
    outputDescription: "Merged `(start, end)` intervals one per line.",
    constraints: ["1 <= n <= 100", "start <= end"],
    starterCode: `n = int(input())
intervals = [tuple(int(x) for x in input().split()) for _ in range(n)]

# Sort interval tuples and merge overlapping ranges
`,
    testCases: [
      { id: "ts24-1", input: "4\n1 3\n8 10\n2 6\n15 18", expectedOutput: "1 6\n8 10\n15 18", isHidden: false, label: "Sample Test 1" },
      { id: "ts24-2", input: "2\n1 4\n4 5", expectedOutput: "1 5", isHidden: false, label: "Sample Test 2 (Touching)" },
      { id: "ts24-3", input: "3\n1 10\n2 5\n3 7", expectedOutput: "1 10", isHidden: true, label: "Hidden Test 3 (Nested)" },
      { id: "ts24-4", input: "1\n5 9", expectedOutput: "5 9", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Sort `intervals` first — Python sorts `(start, end)` tuples naturally by `start`, then `end`!",
      "Initialize `merged = [intervals[0]]`.",
      "For each `(s, e)` in `intervals[1:]`: if `s <= merged[-1][1]`, replace `merged[-1]` with `(merged[-1][0], max(merged[-1][1], e))` (since tuples are immutable!).",
      "1) Sort `intervals`, 2) Compare `s <= merged[-1][1]` and build a new merged tuple, 3) Print each `s, e`.",
    ],
    solutionCode: `n = int(input())
intervals = [tuple(int(x) for x in input().split()) for _ in range(n)]
intervals.sort()

merged = [intervals[0]]
for s, e in intervals[1:]:
    prev_s, prev_e = merged[-1]
    if s <= prev_e:
        merged[-1] = (prev_s, max(prev_e, e))
    else:
        merged.append((s, e))

for s, e in merged:
    print(s, e)`,
    solutionExplanation:
      "Because tuples are immutable, merging replaces `merged[-1]` with a newly packed `(prev_s, max(prev_e, e))` tuple after sorting.",
  },
  {
    slug: "tuples-group-anagrams-tuple-key",
    title: "Group Anagrams Using Tuple Keys",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Use `tuple(sorted(word))` as a hashable dictionary key to group anagrams.",
    problemStatement:
      "Read space-separated lowercase words. Group anagrams together using a dictionary whose keys are **tuples** (`tuple(sorted(word))`), sort each group alphabetically, and print groups sorted by their first word (one group per line, space-separated).",
    inputDescription: "Space-separated lowercase words.",
    outputDescription: "Sorted anagram groups, one per line.",
    constraints: ["1 <= word count <= 100"],
    starterCode: `words = input().split()

# Use tuple(sorted(w)) as a hashable key in a dict
`,
    testCases: [
      { id: "ts25-1", input: "eat tea tan ate nat bat", expectedOutput: "ate eat tea\nbat\nnat tan", isHidden: false, label: "Sample Test 1" },
      { id: "ts25-2", input: "cab abc bca", expectedOutput: "abc bca cab", isHidden: false, label: "Sample Test 2" },
      { id: "ts25-3", input: "one two", expectedOutput: "one\ntwo", isHidden: true, label: "Hidden Test 3" },
      { id: "ts25-4", input: "z a z", expectedOutput: "a\nz z", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A `list` like `sorted(w)` cannot be a dictionary key because lists are unhashable, whereas `tuple(sorted(w))` IS hashable!",
      "Insert each word into `groups.setdefault(key, []).append(w)`.",
      "Sort each group's list, then sort the list of groups lexicographically.",
      "1) `key = tuple(sorted(w))`, 2) Group words, 3) Sort each group and then sort all groups.",
    ],
    solutionCode: `words = input().split()
groups = {}
for w in words:
    key = tuple(sorted(w))
    groups.setdefault(key, []).append(w)

sorted_groups = sorted(sorted(g) for g in groups.values())
for g in sorted_groups:
    print(" ".join(g))`,
    solutionExplanation:
      "Converting `sorted(w)` into an immutable `tuple` makes it hashable so it can serve directly as a dictionary key.",
  },
  {
    slug: "tuples-dedupe-coordinate-points",
    title: "Count Unique (x, y) Coordinate Tuples",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Store `(x, y)` point tuples inside a `set` to eliminate duplicate coordinates.",
    problemStatement:
      "Read `n` (Line 1) followed by `n` lines of `x y` coordinates. Store each coordinate as a tuple `(x, y)` inside a `set` (impossible with lists!) and print the unique points sorted by `x`, then `y`, one per line.",
    inputDescription: "Line 1: `n`. Next `n` lines: `x y`.",
    outputDescription: "Unique sorted `x y` coordinates, one per line.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
points = set()

# Read n points as (x, y) tuples into points set, then print sorted
`,
    testCases: [
      { id: "ts26-1", input: "5\n2 3\n1 4\n2 3\n1 2\n1 4", expectedOutput: "1 2\n1 4\n2 3", isHidden: false, label: "Sample Test 1" },
      { id: "ts26-2", input: "2\n0 0\n0 0", expectedOutput: "0 0", isHidden: false, label: "Sample Test 2" },
      { id: "ts26-3", input: "3\n-1 5\n-1 -2\n0 0", expectedOutput: "-1 -2\n-1 5\n0 0", isHidden: true, label: "Hidden Test 3" },
      { id: "ts26-4", input: "1\n7 9", expectedOutput: "7 9", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Tuples of integers are hashable, so `points.add((x, y))` works directly!",
      "`sorted(points)` automatically sorts `(x, y)` tuples by `x` first, then `y`.",
      "Print each `(x, y)` as `print(x, y)`.",
      "1) `points.add((x, y))`, 2) `for x, y in sorted(points): print(x, y)`.",
    ],
    solutionCode: `n = int(input())
points = set()
for _ in range(n):
    x, y = (int(v) for v in input().split())
    points.add((x, y))

for x, y in sorted(points):
    print(x, y)`,
    solutionExplanation:
      "Because integer tuples are immutable and hashable, they can live directly inside a `set` for automatic deduplication.",
  },
  {
    slug: "sets-longest-consecutive-sequence",
    title: "Longest Consecutive Sequence (O(n) Set)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Find the length of the longest consecutive integer sequence using a `set` without sorting.",
    problemStatement:
      "Read space-separated integers `nums`. Find the length of the longest consecutive sequence of integers (for example, `100 4 200 1 3 2` -> `1, 2, 3, 4` has length `4`). Use a `set` so you only start counting from sequence starts (`x - 1 not in num_set`).",
    inputDescription: "Space-separated integers.",
    outputDescription: "Integer length of the longest consecutive sequence.",
    constraints: ["1 <= len(nums) <= 1000"],
    starterCode: `nums = [int(x) for x in input().split()]
num_set = set(nums)

# Only start counting when (x - 1) is not in num_set
`,
    testCases: [
      { id: "ts27-1", input: "100 4 200 1 3 2", expectedOutput: "4", isHidden: false, label: "Sample Test 1" },
      { id: "ts27-2", input: "0 3 7 2 5 8 4 6 0 1", expectedOutput: "9", isHidden: false, label: "Sample Test 2" },
      { id: "ts27-3", input: "10 30 50", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "ts27-4", input: "-2 -1 0 1 5", expectedOutput: "4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Iterate over `num_set` (not `nums`, to avoid re-scanning duplicates!).",
      "An element `x` is the start of a consecutive run ONLY if `x - 1 not in num_set`.",
      "From each start `x`, step `curr = x` while `curr + 1 in num_set` and track the maximum run length.",
      "1) Check `if x - 1 not in num_set:`, 2) Extend `length` while `x + length in num_set`, 3) Update `best = max(best, length)`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
num_set = set(nums)
best = 0
for x in num_set:
    if x - 1 not in num_set:
        length = 1
        while x + length in num_set:
            length += 1
        if length > best:
            best = length
print(best)`,
    solutionExplanation:
      "Checking `x - 1 not in num_set` guarantees each consecutive run is walked only once, achieving `O(n)` average time.",
  },
  {
    slug: "sets-two-sum-set-lookup",
    title: "Two Sum Pair Existence (Set Lookup)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Check if any two distinct positions sum to `target` using a `seen` set in `O(n)`.",
    problemStatement:
      "Read space-separated integers `nums` (Line 1) and an integer `target` (Line 2). Print `True` if two different elements in `nums` sum to `target`, else `False` (handle `target = 2 * x` properly by checking `seen` BEFORE adding `x`!).",
    inputDescription: "Line 1: space-separated integers. Line 2: integer `target`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(nums) <= 1000"],
    starterCode: `nums = [int(x) for x in input().split()]
target = int(input())

# Use seen = set() and check (target - x) in seen before adding x
`,
    testCases: [
      { id: "ts28-1", input: "2 7 11 15\n9", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "ts28-2", input: "3 2 4\n6", expectedOutput: "True", isHidden: false, label: "Sample Test 2" },
      { id: "ts28-3", input: "3 8 1\n6", expectedOutput: "False", isHidden: true, label: "Hidden Test 3 (Single 3 Trap)" },
      { id: "ts28-4", input: "3 3\n6", expectedOutput: "True", isHidden: true, label: "Hidden Test 4 (Two 3s)" },
    ],
    hints: [
      "Pre-filling `set(nums)` fails when `target = 6` and `nums` has only ONE `3` (`6 - 3 == 3` matches itself!).",
      "Instead, maintain `seen = set()` as you iterate through `nums`.",
      "For each `x`, check `if target - x in seen:` FIRST, and ONLY then do `seen.add(x)`.",
      "1) Check `(target - x) in seen`, 2) Add `x` to `seen`, 3) Print `'True'` or `'False'`.",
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
print(found)`,
    solutionExplanation:
      "Checking `seen` before inserting `x` guarantees an element never pairs with itself, while handling true duplicates like `3, 3`.",
  },
  {
    slug: "sets-first-recurring-element",
    title: "First Recurring Element (Set)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Find the first value whose second occurrence appears earliest using a `seen` set.",
    problemStatement:
      "Read space-separated integers `nums`. Find the first number that repeats (i.e., whose **second occurrence** has the smallest index) and print it, or print `None` if all items are unique.",
    inputDescription: "Space-separated integers.",
    outputDescription: "First recurring integer, or `None`.",
    constraints: ["1 <= len(nums) <= 500"],
    starterCode: `nums = [int(x) for x in input().split()]

# Print first element already in seen, else "None"
`,
    testCases: [
      { id: "ts29-1", input: "2 5 1 2 3 5 1", expectedOutput: "2", isHidden: false, label: "Sample Test 1" },
      { id: "ts29-2", input: "2 1 3 3 2", expectedOutput: "3", isHidden: false, label: "Sample Test 2 (3 Repeats Before 2)" },
      { id: "ts29-3", input: "1 2 3 4", expectedOutput: "None", isHidden: true, label: "Hidden Test 3" },
      { id: "ts29-4", input: "7 7", expectedOutput: "7", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Notice in `2 1 3 3 2`, `3` repeats at index 3 BEFORE `2` repeats at index 4!",
      "Walk `nums` left-to-right with `seen = set()`.",
      "The very first `x` that is already in `seen` is the answer.",
      "1) `if x in seen: print(x); break`, 2) Otherwise `seen.add(x)`, 3) Use `else:` on the `for` loop (or a flag) to print `'None'`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
seen = set()
for x in nums:
    if x in seen:
        print(x)
        break
    seen.add(x)
else:
    print("None")`,
    solutionExplanation:
      "Scanning left-to-right with `seen` stops at the earliest second occurrence, cleanly distinguishing `[2, 1, 3, 3, 2]` (`3`) from first-duplicate (`2`).",
  },
  {
    slug: "sets-distinct-pairs-target-diff",
    title: "Count Distinct Pairs with Difference K",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Count unique unordered pairs `{a, b}` in `nums` with `|a - b| == k` (`k > 0`) using a set.",
    problemStatement:
      "Read space-separated integers `nums` (Line 1) and positive integer `k` (Line 2). Using a `set`, count how many **distinct** pairs `(x, x + k)` exist in `nums`.",
    inputDescription: "Line 1: space-separated integers. Line 2: positive integer `k`.",
    outputDescription: "Integer count of distinct pairs with difference `k`.",
    constraints: ["1 <= len(nums) <= 1000", "1 <= k <= 10^5"],
    starterCode: `nums = set(int(x) for x in input().split())
k = int(input())

# Count unique x in nums where (x + k) is also in nums
`,
    testCases: [
      { id: "ts30-1", input: "1 5 3 4 2\n2", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "ts30-2", input: "1 3 1 5 4\n2", expectedOutput: "2", isHidden: false, label: "Sample Test 2 (Duplicates)" },
      { id: "ts30-3", input: "10 20 30\n5", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "ts30-4", input: "-3 -1 1 3\n2", expectedOutput: "3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Converting `nums` to a `set` automatically deduplicates repeated numbers.",
      "For each unique `x` in `nums`, check ONLY upward (`x + k in nums`) so each pair is counted once!",
      "In `[1, 3, 5]` with `k = 2`, `(1, 3)` and `(3, 5)` give count `2`.",
      "1) `count = sum(1 for x in nums if (x + k) in nums)`, 2) `print(count)`.",
    ],
    solutionCode: `nums = set(int(x) for x in input().split())
k = int(input())
count = 0
for x in nums:
    if (x + k) in nums:
        count += 1
print(count)`,
    solutionExplanation:
      "Checking `(x + k) in nums` over a deduplicated `set` runs in `O(n)` average time and counts every valid pair exactly once.",
  },
  {
    slug: "sets-common-across-all-rows",
    title: "Common Elements Across All Rows",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Intersect `n` sets together (`set.intersection`) to find items present in every row.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of space-separated integers. Find all integers that appear in **every single** row and print them sorted ascending (or `None` if empty).",
    inputDescription: "Line 1: `n`. Next `n` lines: space-separated integers.",
    outputDescription: "Sorted integers present in all `n` rows, or `None`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
rows = [set(int(x) for x in input().split()) for _ in range(n)]

# Intersect all sets in rows
`,
    testCases: [
      { id: "ts31-1", input: "3\n1 2 3 4\n2 3 5 6\n0 2 3 9", expectedOutput: "2 3", isHidden: false, label: "Sample Test 1" },
      { id: "ts31-2", input: "3\n1 2\n2 3\n3 4", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "ts31-3", input: "1\n5 1 5 3", expectedOutput: "1 3 5", isHidden: true, label: "Hidden Test 3" },
      { id: "ts31-4", input: "2\n10 20 30\n30 10", expectedOutput: "10 30", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start with `common = rows[0]` (or `set.intersection(*rows)`!).",
      "Loop through `r` in `rows[1:]` and intersect: `common = common & r` (or `common &= r`).",
      "Sort `common` before printing, and print `'None'` if empty.",
      "1) `common = set.intersection(*rows)`, 2) `print(' '.join(str(x) for x in sorted(common)) if common else 'None')`.",
    ],
    solutionCode: `n = int(input())
rows = [set(int(x) for x in input().split()) for _ in range(n)]
common = set.intersection(*rows)
print(" ".join(str(x) for x in sorted(common)) if common else "None")`,
    solutionExplanation:
      "`set.intersection(*rows)` unpacks all `n` sets as arguments and computes their overall intersection in one call.",
  },
  {
    slug: "sets-frozenset-unique-groups",
    title: "Count Unique Unordered Groups (frozenset)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Use `frozenset` to deduplicate groups of items regardless of order or duplicates.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of space-separated team member names. Two teams are considered identical if they contain the exact same set of unique members (regardless of order). Use `frozenset` inside a `set` to count how many **distinct** teams exist.",
    inputDescription: "Line 1: `n`. Next `n` lines: space-separated names.",
    outputDescription: "Integer count of unique teams.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
teams = set()

# Store each line as a frozenset inside teams
`,
    testCases: [
      { id: "ts32-1", input: "4\nalice bob\nbob alice\nalice bob alice\ncarol dave", expectedOutput: "2", isHidden: false, label: "Sample Test 1" },
      { id: "ts32-2", input: "3\na b\nb c\na c", expectedOutput: "3", isHidden: false, label: "Sample Test 2" },
      { id: "ts32-3", input: "2\nsolo\nsolo solo", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "ts32-4", input: "1\nx y z", expectedOutput: "1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A normal `set` is mutable and unhashable, so you CANNOT put a `set` inside another `set`!",
      "`frozenset(names)` is an immutable, hashable set — so it CAN be stored inside a `set`.",
      "Add `frozenset(input().split())` to `teams` on each line.",
      "1) `teams.add(frozenset(input().split()))`, 2) `print(len(teams))`.",
    ],
    solutionCode: `n = int(input())
teams = set()
for _ in range(n):
    teams.add(frozenset(input().split()))
print(len(teams))`,
    solutionExplanation:
      "`frozenset` makes a set immutable and hashable, enabling a `set` of sets without sorting or string-joining hacks.",
  },

  // =========================================================================
  // LEVEL 4: 5 TRICKY PYTHON TUPLES & SETS EDGE-CASE QUESTIONS (HARD - 5)
  // =========================================================================
  {
    slug: "tuples-tricky-single-element-comma",
    title: "Tricky: Single-Element Tuple Trailing Comma",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Understand why `(x)` is NOT a tuple in Python while `(x,)` IS a 1-element tuple.",
    problemStatement:
      "Read two integers `x` (Line 1) and `y` (Line 2). Create a true 1-element tuple `t1` containing `x` (using a trailing comma `(x,)`), concatenate it with a 1-element tuple containing `y`, and print `<type(t1).__name__> <len(t1 + t2)> <sum(t1 + t2)>`.",
    inputDescription: "Line 1: integer `x`. Line 2: integer `y`.",
    outputDescription: "`tuple 2 <x + y>`.",
    constraints: ["-1000 <= x, y <= 1000"],
    starterCode: `x = int(input())
y = int(input())

# Careful: (x) is an int, (x,) is a 1-element tuple!
t1 = (x)
t2 = (y)
combined = t1 + t2
print(type(t1).__name__, len(combined), sum(combined))
`,
    testCases: [
      { id: "ts33-1", input: "10\n25", expectedOutput: "tuple 2 35", isHidden: false, label: "Sample Test 1" },
      { id: "ts33-2", input: "-4\n9", expectedOutput: "tuple 2 5", isHidden: false, label: "Sample Test 2" },
      { id: "ts33-3", input: "0\n0", expectedOutput: "tuple 2 0", isHidden: true, label: "Hidden Test 3" },
      { id: "ts33-4", input: "7\n13", expectedOutput: "tuple 2 20", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python, parentheses alone `(x)` only group an expression — `type((10))` is `int`, NOT `tuple`!",
      "It is the **comma** `,` that creates a tuple, not the parentheses.",
      "Write `t1 = (x,)` and `t2 = (y,)`.",
      "1) Change `(x)` to `(x,)` and `(y)` to `(y,)`, 2) Then `t1 + t2` is `(x, y)`.",
    ],
    solutionCode: `x = int(input())
y = int(input())
t1 = (x,)
t2 = (y,)
combined = t1 + t2
print(type(t1).__name__, len(combined), sum(combined))`,
    solutionExplanation:
      "Without a trailing comma, `(x)` evaluates to `int` and `len(10 + 25)` crashes with `TypeError`; adding `,` makes `(x,)` a genuine 1-element tuple.",
  },
  {
    slug: "tuples-tricky-mutable-inside-tuple",
    title: "Tricky: Mutable List Inside an Immutable Tuple",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Navigate mutating a nested list inside a tuple without reassigning the tuple slot.",
    problemStatement:
      "Read integers `a`, `b`, `c` on three lines. A tuple `t = ([a], b)` holds a list at `t[0]` and an integer at `t[1]`. Even though you cannot reassign `t[0] = ...`, you CAN mutate `t[0]` in-place! Append `c` to `t[0]`, check whether `t` is hashable (`try: hash(t)` -> `Hashable` else `Unhashable`), and print `<t[0]> <t[1]> <Hashable/Unhashable>`.",
    inputDescription: "Line 1: `a`. Line 2: `b`. Line 3: `c`.",
    outputDescription: "`[<a>, <c>] <b> <Hashable|Unhashable>`.",
    constraints: ["-100 <= a, b, c <= 100"],
    starterCode: `a = int(input())
b = int(input())
c = int(input())
t = ([a], b)

# Append c to the inner list inside t, then test hash(t)
`,
    testCases: [
      { id: "ts34-1", input: "1\n99\n2", expectedOutput: "[1, 2] 99 Unhashable", isHidden: false, label: "Sample Test 1" },
      { id: "ts34-2", input: "5\n0\n-3", expectedOutput: "[5, -3] 0 Unhashable", isHidden: false, label: "Sample Test 2" },
      { id: "ts34-3", input: "10\n20\n30", expectedOutput: "[10, 30] 20 Unhashable", isHidden: true, label: "Hidden Test 3" },
      { id: "ts34-4", input: "-1\n-2\n-3", expectedOutput: "[-1, -3] -2 Unhashable", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`t[0]` is a reference to a mutable `list`, so `t[0].append(c)` succeeds without changing the tuple's slot.",
      "A tuple is only hashable if ALL of its elements are also hashable (`list` is unhashable!).",
      "Wrap `hash(t)` in `try ... except TypeError:` to detect hashability safely.",
      "1) `t[0].append(c)`, 2) `try: hash(t); status = 'Hashable' except TypeError: status = 'Unhashable'`, 3) `print(t[0], t[1], status)`.",
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
t = ([a], b)
t[0].append(c)
try:
    hash(t)
    status = "Hashable"
except TypeError:
    status = "Unhashable"
print(t[0], t[1], status)`,
    solutionExplanation:
      "Tuple immutability locks the object references inside the tuple, not the mutability of a nested `list` — which is also why tuples containing lists are unhashable.",
  },
  {
    slug: "sets-tricky-bool-int-hash-collision",
    title: "Tricky: True == 1 and False == 0 in Sets",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Predict and build a clean deduplicated set without `bool`/`int` equality collisions.",
    problemStatement:
      "In Python, `True == 1` and `False == 0` AND `hash(True) == hash(1)`, `hash(False) == hash(0)`. So `{1, True, 0, False}` collapses to size `2`! Read integer `n` (Line 1) and flag `flag` (`true` or `false`, Line 2). Build a set `raw = {n, flag == 'true', 0, False}` AND a type-tagged set `tagged = {(type(v).__name__, v) for v in [n, flag == 'true', 0, False]}` so booleans and ints stay distinct! Print `<len(raw)> <len(tagged)>`.",
    inputDescription: "Line 1: integer `n`. Line 2: `true` or `false`.",
    outputDescription: "`<len(raw)> <len(tagged)>`.",
    constraints: ["-100 <= n <= 100"],
    starterCode: `n = int(input())
flag = input().strip().lower() == "true"

# Compare raw set vs type-tagged (type_name, value) set
`,
    testCases: [
      { id: "ts35-1", input: "1\ntrue", expectedOutput: "2 4", isHidden: false, label: "Sample Test 1 (1 collides with True, 0 with False)" },
      { id: "ts35-2", input: "5\ntrue", expectedOutput: "3 4", isHidden: false, label: "Sample Test 2 (5 is distinct)" },
      { id: "ts35-3", input: "0\nfalse", expectedOutput: "1 2", isHidden: true, label: "Hidden Test 3 (All 0/False)" },
      { id: "ts35-4", input: "1\nfalse", expectedOutput: "2 3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`raw = {n, flag, 0, False}` treats `1` and `True` as equal, and `0` and `False` as equal.",
      "To distinguish `1` (`int`) from `True` (`bool`), store `(type(v).__name__, v)` tuples in `tagged`!",
      "`('int', 1)` and `('bool', True)` are different tuples so both survive in `tagged`.",
      "1) `items = [n, flag, 0, False]`, 2) `raw = set(items)`, 3) `tagged = {(type(v).__name__, v) for v in items}`, 4) `print(len(raw), len(tagged))`.",
    ],
    solutionCode: `n = int(input())
flag = input().strip().lower() == "true"
items = [n, flag, 0, False]
raw = set(items)
tagged = {(type(v).__name__, v) for v in items}
print(len(raw), len(tagged))`,
    solutionExplanation:
      "Because `bool` subclasses `int` in Python, `1 == True` and `0 == False` collide inside sets/dicts unless disambiguated by type.",
  },
  {
    slug: "sets-tricky-empty-literal-and-unhashable",
    title: "Tricky: {} Is a Dict, Not a Set (Plus Unhashable Rows)",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Fix the `{}` empty-dict trap and `TypeError: unhashable type: 'list'` when deduplicating rows.",
    problemStatement:
      "A developer wrote `seen = {}` (thinking it creates an empty set!) and tried `seen.add(row)` on integer lists `row`, causing both an `AttributeError` (`dict` has no `.add()`) AND a `TypeError` (`list` is unhashable). Fix the code to use `set()` and convert each `row` to `tuple(row)`, then print `<type(seen).__name__> <len(seen)>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: space-separated integers.",
    outputDescription: "`set <unique_row_count>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
seen = {}
for _ in range(n):
    row = [int(x) for x in input().split()]
    seen.add(row)

print(type(seen).__name__, len(seen))
`,
    testCases: [
      { id: "ts36-1", input: "4\n1 2\n3 4\n1 2\n5 6", expectedOutput: "set 3", isHidden: false, label: "Sample Test 1" },
      { id: "ts36-2", input: "3\n7 8 9\n7 8 9\n7 8 9", expectedOutput: "set 1", isHidden: false, label: "Sample Test 2" },
      { id: "ts36-3", input: "2\n1 2\n2 1", expectedOutput: "set 2", isHidden: true, label: "Hidden Test 3 (Order Matters)" },
      { id: "ts36-4", input: "1\n42", expectedOutput: "set 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python, `{}` ALWAYS creates an empty `dict` — you must write `set()` for an empty set.",
      "Lists (`row`) are mutable and unhashable, so `seen.add(row)` raises `TypeError`.",
      "Convert `row` to an immutable tuple before adding: `seen.add(tuple(row))`.",
      "1) Change `{}` to `set()`, 2) Change `seen.add(row)` to `seen.add(tuple(row))`.",
    ],
    solutionCode: `n = int(input())
seen = set()
for _ in range(n):
    row = [int(x) for x in input().split()]
    seen.add(tuple(row))

print(type(seen).__name__, len(seen))`,
    solutionExplanation:
      "`set()` creates a true empty set (unlike `{}`), and `tuple(row)` turns each unhashable list into a hashable tuple.",
  },
  {
    slug: "tuples-tricky-augmented-assignment-aliasing",
    title: "Tricky: Tuple += Rebinds vs List += Mutates",
    topic: "Tuples & Sets",
    questionType: "coding",
    moduleId: 9,
    difficulty: "Hard",
    shortDescription: "Observe why `t += (val,)` creates a new tuple (breaking aliasing) while `lst += [val]` mutates in-place.",
    problemStatement:
      "Read integers `a` (Line 1) and `val` (Line 2). Create `t_orig = (a,)`, `t_alias = t_orig`, and run `t_orig += (val,)`. Also create `l_orig = [a]`, `l_alias = l_orig`, and run `l_orig += [val]`. Print `<t_alias is t_orig> <l_alias is l_orig> <t_alias> <l_alias>`.",
    inputDescription: "Line 1: integer `a`. Line 2: integer `val`.",
    outputDescription: "`False True (<a_tuple>,) [<a>, <val>]`.",
    constraints: ["-100 <= a, val <= 100"],
    starterCode: `a = int(input())
val = int(input())

t_orig = (a,)
t_alias = t_orig
t_orig += (val,)

l_orig = [a]
l_alias = l_orig
l_orig += [val]

# Print identity checks and alias values
`,
    testCases: [
      { id: "ts37-1", input: "10\n20", expectedOutput: "False True (10,) [10, 20]", isHidden: false, label: "Sample Test 1" },
      { id: "ts37-2", input: "-5\n7", expectedOutput: "False True (-5,) [-5, 7]", isHidden: false, label: "Sample Test 2" },
      { id: "ts37-3", input: "0\n1", expectedOutput: "False True (0,) [0, 1]", isHidden: true, label: "Hidden Test 3" },
      { id: "ts37-4", input: "99\n100", expectedOutput: "False True (99,) [99, 100]", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Because tuples are immutable, `t_orig += (val,)` cannot modify `t_orig` in-place — it creates a brand-new tuple and rebinds `t_orig`, leaving `t_alias` pointing to the old `(a,)`!",
      "Lists are mutable, so `l_orig += [val]` mutates the shared list in-place, meaning `l_alias is l_orig` stays `True` and `l_alias` sees `[a, val]`.",
      "Just print the four expressions in order.",
      "1) `print(t_alias is t_orig, l_alias is l_orig, t_alias, l_alias)`.",
    ],
    solutionCode: `a = int(input())
val = int(input())

t_orig = (a,)
t_alias = t_orig
t_orig += (val,)

l_orig = [a]
l_alias = l_orig
l_orig += [val]

print(t_alias is t_orig, l_alias is l_orig, t_alias, l_alias)`,
    solutionExplanation:
      "`+=` rebinds immutable tuples to a new object (`t_alias is t_orig == False`), whereas it mutates lists in-place (`l_alias is l_orig == True`).",
  },
];
