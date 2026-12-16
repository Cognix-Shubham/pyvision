import type { PracticeQuestion } from "@/lib/evaluator";

export const DICTIONARIES_QUESTIONS: PracticeQuestion[] = [
  // =========================================================================
  // LEVEL 1: BASIC DICTIONARY OPERATIONS (EASY - 12 QUESTIONS)
  // =========================================================================
  {
    slug: "dict-create-and-lookup",
    title: "Create Dictionary & Lookup Key",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Build a dictionary from `n` key-value pairs and look up a query key.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of `<key> <int_value>`, and finally a `query` key. Store the pairs in a dictionary `scores` and print `scores[query]`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `name score`. Last line: `query`.",
    outputDescription: "Integer value for `query`.",
    constraints: ["1 <= n <= 50", "`query` exists in `scores`"],
    starterCode: `n = int(input())
scores = {}

# Read n pairs into scores, then read query and print scores[query]
`,
    testCases: [
      { id: "d1-1", input: "3\nAarav 90\nRiya 85\nKabir 95\nRiya", expectedOutput: "85", isHidden: false, label: "Sample Test 1" },
      { id: "d1-2", input: "2\nPen 15\nBook 120\nBook", expectedOutput: "120", isHidden: false, label: "Sample Test 2" },
      { id: "d1-3", input: "1\nSolo 42\nSolo", expectedOutput: "42", isHidden: true, label: "Hidden Test 3" },
      { id: "d1-4", input: "3\nA 10\nB 20\nC 30\nA", expectedOutput: "10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Split each pair line using `k, v = input().split()`.",
      "Assign `scores[k] = int(v)` inside the loop.",
      "Read `query = input().strip()` after the loop.",
      "1) Populate `scores[k] = int(v)`, 2) `print(scores[input().strip()])`.",
    ],
    solutionCode: `n = int(input())
scores = {}
for _ in range(n):
    k, v = input().split()
    scores[k] = int(v)
query = input().strip()
print(scores[query])`,
    solutionExplanation:
      "Dictionaries map unique keys to values, giving direct `O(1)` average lookup with `scores[query]`.",
  },
  {
    slug: "dict-safe-get-default",
    title: "Safe Lookup with .get(key, default)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Use `.get(query, \"Not Found\")` so missing keys never raise `KeyError`.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of `<item> <price>`, and a `query` item. Print the price if `query` exists, otherwise print `Not Found` using `.get()`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `item price`. Last line: `query`.",
    outputDescription: "Price string/int or `Not Found`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
prices = {}
for _ in range(n):
    item, price = input().split()
    prices[item] = int(price)

query = input().strip()
# Print prices.get(query, "Not Found")
`,
    testCases: [
      { id: "d2-1", input: "2\napple 40\nmilk 60\nmilk", expectedOutput: "60", isHidden: false, label: "Sample Test 1" },
      { id: "d2-2", input: "2\napple 40\nmilk 60\nbread", expectedOutput: "Not Found", isHidden: false, label: "Sample Test 2 (Missing)" },
      { id: "d2-3", input: "1\npen 10\npen", expectedOutput: "10", isHidden: true, label: "Hidden Test 3" },
      { id: "d2-4", input: "3\na 1\nb 2\nc 3\nz", expectedOutput: "Not Found", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Bracket lookup `prices[query]` crashes with `KeyError` when `query` is absent.",
      "`prices.get(query, \"Not Found\")` returns the value if present, else the fallback `\"Not Found\"`.",
      "Wrap it directly in `print(...)`.",
      "1) `print(prices.get(query, \"Not Found\"))`.",
    ],
    solutionCode: `n = int(input())
prices = {}
for _ in range(n):
    item, price = input().split()
    prices[item] = int(price)

query = input().strip()
print(prices.get(query, "Not Found"))`,
    solutionExplanation:
      "`.get(key, default)` is the idiomatic safe dictionary lookup that avoids `KeyError` on missing keys.",
  },
  {
    slug: "dict-add-and-update",
    title: "Insert & Update Dictionary Entries",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Update an existing key's value or insert a new key if absent.",
    problemStatement:
      "Read `n` initial `<key> <val>` lines into `stock`, then read a line `<target> <delta>` to add `delta` to `stock[target]` (starting from `0` if `target` is new). Print `<key>:<val>` sorted alphabetically by key.",
    inputDescription: "Line 1: `n`. Next `n` lines: `key val`. Last line: `target delta`.",
    outputDescription: "Space-separated `<key>:<val>` sorted by key.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
stock = {}
for _ in range(n):
    k, v = input().split()
    stock[k] = int(v)

target, delta = input().split()
delta = int(delta)
# Update stock[target] cleanly
`,
    testCases: [
      { id: "d3-1", input: "2\napples 10\nbananas 5\napples 7", expectedOutput: "apples:17 bananas:5", isHidden: false, label: "Sample Test 1 (Update)" },
      { id: "d3-2", input: "2\napples 10\nbananas 5\nmango 12", expectedOutput: "apples:10 bananas:5 mango:12", isHidden: false, label: "Sample Test 2 (Insert)" },
      { id: "d3-3", input: "1\npen 5\npen -2", expectedOutput: "pen:3", isHidden: true, label: "Hidden Test 3" },
      { id: "d3-4", input: "2\na 1\nb 2\nc 3", expectedOutput: "a:1 b:2 c:3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `stock.get(target, 0)` so new keys start at `0`.",
      "Assign `stock[target] = stock.get(target, 0) + delta`.",
      "Print sorted keys using `for k in sorted(stock):`.",
      "1) `stock[target] = stock.get(target, 0) + delta`, 2) `print(\" \".join(f\"{k}:{stock[k]}\" for k in sorted(stock)))`.",
    ],
    solutionCode: `n = int(input())
stock = {}
for _ in range(n):
    k, v = input().split()
    stock[k] = int(v)

target, delta = input().split()
stock[target] = stock.get(target, 0) + int(delta)
print(" ".join(f"{k}:{stock[k]}" for k in sorted(stock)))`,
    solutionExplanation:
      "`stock.get(target, 0) + int(delta)` handles both updating existing entries and inserting new keys in one line.",
  },
  {
    slug: "dict-delete-with-pop",
    title: "Safely Remove Key with .pop()",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Remove a key using `.pop(key, None)` without crashing if missing.",
    problemStatement:
      "Read `n` `<key> <val>` lines into `data`, then read `remove_key`. Remove `remove_key` safely using `.pop(remove_key, None)`. Print `Removed <val>` if it existed, else `Missing`, followed by remaining count `Remaining <len(data)>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `key val`. Last line: `remove_key`.",
    outputDescription: "Line 1: `Removed <val>` or `Missing`. Line 2: `Remaining <count>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
data = {}
for _ in range(n):
    k, v = input().split()
    data[k] = int(v)

remove_key = input().strip()
# Use data.pop(remove_key, None)
`,
    testCases: [
      { id: "d4-1", input: "3\na 10\nb 20\nc 30\nb", expectedOutput: "Removed 20\nRemaining 2", isHidden: false, label: "Sample Test 1" },
      { id: "d4-2", input: "2\nx 5\ny 9\nz", expectedOutput: "Missing\nRemaining 2", isHidden: false, label: "Sample Test 2" },
      { id: "d4-3", input: "1\nonly 0\nonly", expectedOutput: "Removed 0\nRemaining 0", isHidden: true, label: "Hidden Test 3 (Value is 0)" },
      { id: "d4-4", input: "2\np 1\nq 2\np", expectedOutput: "Removed 1\nRemaining 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Careful: if the removed value is `0`, `if removed:` is `False`! Check `if removed is not None:` instead.",
      "`val = data.pop(remove_key, None)` removes and returns the value, or returns `None` when missing.",
      "Print `f\"Removed {val}\"` when `val is not None`, else `\"Missing\"`.",
      "1) `val = data.pop(remove_key, None)`, 2) Check `val is not None`, 3) Print `Remaining` count.",
    ],
    solutionCode: `n = int(input())
data = {}
for _ in range(n):
    k, v = input().split()
    data[k] = int(v)

remove_key = input().strip()
val = data.pop(remove_key, None)
print(f"Removed {val}" if val is not None else "Missing")
print(f"Remaining {len(data)}")`,
    solutionExplanation:
      "`data.pop(key, None)` avoids `KeyError`, and checking `is not None` properly distinguishes an integer value of `0` from a missing key.",
  },
  {
    slug: "dict-check-key-membership",
    title: "Check Key Existence (in)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Verify whether a user key exists in a dictionary using `key in dict`.",
    problemStatement:
      "Read `n` `<username> <role>` pairs into `roles` (Line 1..n+1), then read `target`. Print `Found: <role>` if `target in roles`, otherwise `User not found`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `username role`. Last line: `target`.",
    outputDescription: "`Found: <role>` or `User not found`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
roles = {}
for _ in range(n):
    u, r = input().split()
    roles[u] = r

target = input().strip()
# Check target in roles
`,
    testCases: [
      { id: "d5-1", input: "2\nalice admin\nbob student\nalice", expectedOutput: "Found: admin", isHidden: false, label: "Sample Test 1" },
      { id: "d5-2", input: "2\nalice admin\nbob student\ncharlie", expectedOutput: "User not found", isHidden: false, label: "Sample Test 2" },
      { id: "d5-3", input: "1\nadmin bob\nbob", expectedOutput: "User not found", isHidden: true, label: "Hidden Test 3 (Value != Key)" },
      { id: "d5-4", input: "2\ndev mentor\nsam student\nsam", expectedOutput: "Found: student", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`in` on a dictionary checks ONLY keys, never values!",
      "Write `if target in roles:`.",
      "Print `f\"Found: {roles[target]}\"` when found.",
      "1) `if target in roles: print(f\"Found: {roles[target]}\")`, 2) `else: print(\"User not found\")`.",
    ],
    solutionCode: `n = int(input())
roles = {}
for _ in range(n):
    u, r = input().split()
    roles[u] = r

target = input().strip()
if target in roles:
    print(f"Found: {roles[target]}")
else:
    print("User not found")`,
    solutionExplanation:
      "`target in roles` performs an `O(1)` hash lookup on the dictionary's keys without scanning values.",
  },
  {
    slug: "dict-count-keys-values",
    title: "Sum All Values in Dictionary",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Iterate over `.values()` to compute the total sum across all dictionary entries.",
    problemStatement:
      "Read `n` `<expense_name> <amount>` pairs into `expenses` (note: duplicate names overwrite previous amounts). Print `Count=<len(expenses)>, Total=<sum(expenses.values())>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `name amount`.",
    outputDescription: "`Count=<count>, Total=<total>`.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
expenses = {}
for _ in range(n):
    name, amt = input().split()
    expenses[name] = int(amt)

# Print Count=... and Total=...
`,
    testCases: [
      { id: "d6-1", input: "3\nfood 200\ntravel 150\nbooks 350", expectedOutput: "Count=3, Total=700", isHidden: false, label: "Sample Test 1" },
      { id: "d6-2", input: "3\nfood 100\nfood 250\ntea 20", expectedOutput: "Count=2, Total=270", isHidden: false, label: "Sample Test 2 (Overwrite)" },
      { id: "d6-3", input: "1\nrent 5000", expectedOutput: "Count=1, Total=5000", isHidden: true, label: "Hidden Test 3" },
      { id: "d6-4", input: "2\na 0\nb 0", expectedOutput: "Count=2, Total=0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`len(expenses)` returns the number of unique keys stored.",
      "`expenses.values()` yields all integer amounts.",
      "`sum(expenses.values())` totals them cleanly.",
      "1) `print(f\"Count={len(expenses)}, Total={sum(expenses.values())}\")`.",
    ],
    solutionCode: `n = int(input())
expenses = {}
for _ in range(n):
    name, amt = input().split()
    expenses[name] = int(amt)

print(f"Count={len(expenses)}, Total={sum(expenses.values())}")`,
    solutionExplanation:
      "Assigning `expenses[name] = int(amt)` overwrites duplicate keys automatically, and `.values()` gives direct access to all stored amounts.",
  },
  {
    slug: "dict-sorted-keys-print",
    title: "Print Dictionary Sorted by Key",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Iterate through `sorted(d.items())` to print entries alphabetically.",
    problemStatement:
      "Read `n` `<subject> <marks>` pairs into a dictionary `marks`. Print each `<subject> -> <marks>` line sorted alphabetically by `subject`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `subject marks`.",
    outputDescription: "`n` lines sorted alphabetically by key.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
marks = {}
for _ in range(n):
    sub, val = input().split()
    marks[sub] = int(val)

# Print sorted by subject
`,
    testCases: [
      { id: "d7-1", input: "3\nPhysics 88\nMath 95\nChemistry 82", expectedOutput: "Chemistry -> 82\nMath -> 95\nPhysics -> 88", isHidden: false, label: "Sample Test 1" },
      { id: "d7-2", input: "2\nZebra 10\nAlpha 20", expectedOutput: "Alpha -> 20\nZebra -> 10", isHidden: false, label: "Sample Test 2" },
      { id: "d7-3", input: "1\nPython 100", expectedOutput: "Python -> 100", isHidden: true, label: "Hidden Test 3" },
      { id: "d7-4", input: "3\nb 2\nc 3\na 1", expectedOutput: "a -> 1\nb -> 2\nc -> 3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`.items()` yields `(key, value)` pairs.",
      "`sorted(marks.items())` sorts pairs alphabetically by their first element (`key`).",
      "Unpack `for sub, val in sorted(marks.items()):`.",
      "1) `for sub, val in sorted(marks.items()): print(f\"{sub} -> {val}\")`.",
    ],
    solutionCode: `n = int(input())
marks = {}
for _ in range(n):
    sub, val = input().split()
    marks[sub] = int(val)

for sub, val in sorted(marks.items()):
    print(f"{sub} -> {val}")`,
    solutionExplanation:
      "Sorting `marks.items()` orders the `(key, value)` tuples by key without mutating the dictionary.",
  },
  {
    slug: "dict-find-max-value-key",
    title: "Find Key with Highest Value",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Find the dictionary key holding the largest integer value.",
    problemStatement:
      "Read `n` `<player> <points>` lines into `scores`. Print `<top_player> <top_points>` for the player with the highest points (assume unique maximum).",
    inputDescription: "Line 1: `n`. Next `n` lines: `player points`.",
    outputDescription: "`<player> <points>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
scores = {}
for _ in range(n):
    p, pts = input().split()
    scores[p] = int(pts)

# Find key with maximum value
`,
    testCases: [
      { id: "d8-1", input: "3\nAarav 45\nPriya 92\nDev 78", expectedOutput: "Priya 92", isHidden: false, label: "Sample Test 1" },
      { id: "d8-2", input: "2\nAlpha -5\nBeta -2", expectedOutput: "Beta -2", isHidden: false, label: "Sample Test 2 (Negatives)" },
      { id: "d8-3", input: "1\nSolo 10", expectedOutput: "Solo 10", isHidden: true, label: "Hidden Test 3" },
      { id: "d8-4", input: "3\nX 100\nY 50\nZ 25", expectedOutput: "X 100", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "You can loop over `scores.items()` tracking `best_key` and `best_val`.",
      "Or use `best_key = max(scores, key=scores.get)`!",
      "Print `best_key, scores[best_key]`.",
      "1) Track `best_k, best_v` across `scores.items()`, 2) `print(best_k, best_v)`.",
    ],
    solutionCode: `n = int(input())
scores = {}
for _ in range(n):
    p, pts = input().split()
    scores[p] = int(pts)

best_player = max(scores, key=lambda k: scores[k])
print(best_player, scores[best_player])`,
    solutionExplanation:
      "`max(scores, key=lambda k: scores[k])` compares dictionary keys by their mapped values cleanly, even when all values are negative.",
  },
  {
    slug: "dict-build-from-pairs",
    title: "Build Country-Capital Dictionary",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Parse `key=value` strings into a dictionary and answer a query.",
    problemStatement:
      "Read space-separated `key=value` pairs (Line 1) and a `query` key (Line 2). Parse each `key=value` into a dictionary `mapping` and print `mapping.get(query, \"Unknown\")`.",
    inputDescription: "Line 1: space-separated `key=value` tokens. Line 2: `query`.",
    outputDescription: "Mapped value or `Unknown`.",
    constraints: ["1 <= pairs <= 50"],
    starterCode: `tokens = input().split()
query = input().strip()

# Split each token on '=' and store in mapping
`,
    testCases: [
      { id: "d9-1", input: "India=Delhi Japan=Tokyo France=Paris\nJapan", expectedOutput: "Tokyo", isHidden: false, label: "Sample Test 1" },
      { id: "d9-2", input: "India=Delhi Japan=Tokyo\nBrazil", expectedOutput: "Unknown", isHidden: false, label: "Sample Test 2" },
      { id: "d9-3", input: "a=1 b=2\na", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "d9-4", input: "k=v\nk", expectedOutput: "v", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Split each token on `'='` with `k, v = token.split(\"=\", 1)`.",
      "Store `mapping[k] = v`.",
      "Lookup with `mapping.get(query, \"Unknown\")`.",
      "1) Build `mapping`, 2) `print(mapping.get(query, \"Unknown\"))`.",
    ],
    solutionCode: `tokens = input().split()
query = input().strip()
mapping = {}
for tok in tokens:
    k, v = tok.split("=", 1)
    mapping[k] = v
print(mapping.get(query, "Unknown"))`,
    solutionExplanation:
      "`tok.split(\"=\", 1)` parses structured `key=value` pairs cleanly into dictionary entries.",
  },
  {
    slug: "dict-zip-lists-to-dict",
    title: "Combine Two Lists with dict(zip(...))",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Create a dictionary from two parallel lists of keys and values using `dict(zip(keys, vals))`.",
    problemStatement:
      "Read space-separated `keys` (Line 1) and equal-length integer `vals` (Line 2). Build a dictionary using `dict(zip(keys, vals))` and print `<key>:<val>` sorted alphabetically by key.",
    inputDescription: "Line 1: keys. Line 2: integer values.",
    outputDescription: "Space-separated `<key>:<val>` sorted by key.",
    constraints: ["1 <= len(keys) <= 50"],
    starterCode: `keys = input().split()
vals = [int(x) for x in input().split()]

# Build d = dict(zip(keys, vals)) and print sorted
`,
    testCases: [
      { id: "d10-1", input: "x y z\n10 20 30", expectedOutput: "x:10 y:20 z:30", isHidden: false, label: "Sample Test 1" },
      { id: "d10-2", input: "mango apple\n50 80", expectedOutput: "apple:80 mango:50", isHidden: false, label: "Sample Test 2" },
      { id: "d10-3", input: "solo\n7", expectedOutput: "solo:7", isHidden: true, label: "Hidden Test 3" },
      { id: "d10-4", input: "b a c\n2 1 3", expectedOutput: "a:1 b:2 c:3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`zip(keys, vals)` pairs corresponding keys and values into tuples.",
      "Passing that into `dict(zip(keys, vals))` creates the dictionary in one expression.",
      "Loop `for k in sorted(d):` to print `<k>:<d[k]>`.",
      "1) `d = dict(zip(keys, vals))`, 2) `print(\" \".join(f\"{k}:{d[k]}\" for k in sorted(d)))`.",
    ],
    solutionCode: `keys = input().split()
vals = [int(x) for x in input().split()]
d = dict(zip(keys, vals))
print(" ".join(f"{k}:{d[k]}" for k in sorted(d)))`,
    solutionExplanation:
      "`dict(zip(keys, vals))` constructs a dictionary directly from two parallel lists without a manual index loop.",
  },
  {
    slug: "dict-merge-two-dicts",
    title: "Merge Two Config Dictionaries (|)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Merge `defaults` and `overrides` where `overrides` wins on duplicate keys.",
    problemStatement:
      "Read `n` `key=val` pairs for `defaults` (Line 1) and `m` `key=val` pairs for `overrides` (Line 2). Merge them so `overrides` overwrites matching keys in `defaults`, and print `<k>=<v>` sorted by key.",
    inputDescription: "Line 1: space-separated `k=v` defaults. Line 2: space-separated `k=v` overrides.",
    outputDescription: "Space-separated `<k>=<v>` sorted by key.",
    constraints: ["1 <= pairs <= 50"],
    starterCode: `defaults = dict(tok.split("=", 1) for tok in input().split())
overrides = dict(tok.split("=", 1) for tok in input().split())

# Merge defaults and overrides (overrides wins)
`,
    testCases: [
      { id: "d11-1", input: "theme=dark lang=en\ntheme=light port=3000", expectedOutput: "lang=en port=3000 theme=light", isHidden: false, label: "Sample Test 1" },
      { id: "d11-2", input: "a=1\nb=2", expectedOutput: "a=1 b=2", isHidden: false, label: "Sample Test 2" },
      { id: "d11-3", input: "k=old\nk=new", expectedOutput: "k=new", isHidden: true, label: "Hidden Test 3" },
      { id: "d11-4", input: "x=1 y=2\nz=3 x=9", expectedOutput: "x=9 y=2 z=3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In Python 3.9+, `merged = defaults | overrides` creates a merged dictionary where the right-hand dict wins on conflicts.",
      "Or copy `defaults.copy()` and call `.update(overrides)`.",
      "Print sorted entries joined with spaces.",
      "1) `merged = defaults | overrides`, 2) `print(\" \".join(f\"{k}={merged[k]}\" for k in sorted(merged)))`.",
    ],
    solutionCode: `defaults = dict(tok.split("=", 1) for tok in input().split())
overrides = dict(tok.split("=", 1) for tok in input().split())
merged = defaults | overrides
print(" ".join(f"{k}={merged[k]}" for k in sorted(merged)))`,
    solutionExplanation:
      "The dictionary merge operator `defaults | overrides` returns a new dict keeping all keys while preferring `overrides` on collisions.",
  },
  {
    slug: "dict-setdefault-init",
    title: "Group Items Using .setdefault()",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Easy",
    shortDescription: "Use `.setdefault(key, [])` to collect values into lists per category.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of `<category> <item>`. Use `groups.setdefault(category, []).append(item)` to group items, then print `<category>: <comma-joined items in insertion order>` sorted alphabetically by category.",
    inputDescription: "Line 1: `n`. Next `n` lines: `category item`.",
    outputDescription: "One line per category sorted alphabetically.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
groups = {}
for _ in range(n):
    cat, item = input().split()
    # Use groups.setdefault(cat, []).append(item)
`,
    testCases: [
      { id: "d12-1", input: "4\nfruit apple\nveg carrot\nfruit mango\nveg pea", expectedOutput: "fruit: apple, mango\nveg: carrot, pea", isHidden: false, label: "Sample Test 1" },
      { id: "d12-2", input: "2\ncode py\ncode js", expectedOutput: "code: py, js", isHidden: false, label: "Sample Test 2" },
      { id: "d12-3", input: "1\na x", expectedOutput: "a: x", isHidden: true, label: "Hidden Test 3" },
      { id: "d12-4", input: "3\nz 1\na 2\nz 3", expectedOutput: "a: 2\nz: 1, 3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`groups.setdefault(cat, [])` inserts `[]` only if `cat` is not yet a key, and always returns the list for `cat`.",
      "Chain `.append(item)` directly onto it.",
      "Print `f\"{cat}: {', '.join(groups[cat])}\"` for `cat in sorted(groups)`.",
      "1) `groups.setdefault(cat, []).append(item)`, 2) Print sorted categories.",
    ],
    solutionCode: `n = int(input())
groups = {}
for _ in range(n):
    cat, item = input().split()
    groups.setdefault(cat, []).append(item)

for cat in sorted(groups):
    print(f"{cat}: {', '.join(groups[cat])}")`,
    solutionExplanation:
      "`.setdefault(cat, [])` avoids checking `if cat not in groups:` before appending to per-key lists.",
  },

  // =========================================================================
  // LEVEL 2: FREQUENCY MAPS, NESTED DICTS & GROUPING (MEDIUM - 13 QUESTIONS)
  // =========================================================================
  {
    slug: "dict-word-frequency",
    title: "Word Frequency Counter",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Count case-insensitive occurrences of every word in a sentence.",
    problemStatement:
      "Read a sentence, split it into lowercased words, count each word's frequency using a dictionary, and print `<word>:<count>` sorted alphabetically by word.",
    inputDescription: "A single line of space-separated words.",
    outputDescription: "Space-separated `<word>:<count>` sorted alphabetically.",
    constraints: ["1 <= words <= 200"],
    starterCode: `words = input().lower().split()
counts = {}

# Count each word and print sorted word:count pairs
`,
    testCases: [
      { id: "d13-1", input: "PyVision makes Python fun and python visual", expectedOutput: "and:1 fun:1 makes:1 python:2 pyvision:1 visual:1", isHidden: false, label: "Sample Test 1" },
      { id: "d13-2", input: "go Go GO", expectedOutput: "go:3", isHidden: false, label: "Sample Test 2" },
      { id: "d13-3", input: "hello", expectedOutput: "hello:1", isHidden: true, label: "Hidden Test 3" },
      { id: "d13-4", input: "b a b a c", expectedOutput: "a:2 b:2 c:1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `for w in words:`.",
      "Increment with `counts[w] = counts.get(w, 0) + 1`.",
      "Sort keys with `sorted(counts)` before formatting.",
      "1) Count words with `.get(w, 0) + 1`, 2) `print(\" \".join(f\"{w}:{counts[w]}\" for w in sorted(counts)))`.",
    ],
    solutionCode: `words = input().lower().split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(" ".join(f"{w}:{counts[w]}" for w in sorted(counts)))`,
    solutionExplanation:
      "`counts.get(w, 0) + 1` is the standard Python pattern for building frequency histograms.",
  },
  {
    slug: "dict-char-frequency",
    title: "Character Frequency Histogram",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Count non-space characters in a string (case-insensitive) into a dictionary.",
    problemStatement:
      "Read a string `s`. Count the frequency of every non-space character (lowercased) and print `<char>:<count>` sorted alphabetically.",
    inputDescription: "A single line containing at least one non-space character.",
    outputDescription: "Space-separated `<char>:<count>` sorted alphabetically.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input().lower()
freq = {}

# Count non-space characters and print sorted pairs
`,
    testCases: [
      { id: "d14-1", input: "Data Science", expectedOutput: "a:2 c:2 d:1 e:2 i:1 n:1 s:1 t:1", isHidden: false, label: "Sample Test 1" },
      { id: "d14-2", input: "Mississippi", expectedOutput: "i:4 m:1 p:2 s:4", isHidden: false, label: "Sample Test 2" },
      { id: "d14-3", input: "x", expectedOutput: "x:1", isHidden: true, label: "Hidden Test 3" },
      { id: "d14-4", input: "a b a", expectedOutput: "a:2 b:1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Skip spaces with `if ch == \" \": continue`.",
      "Update `freq[ch] = freq.get(ch, 0) + 1`.",
      "Format sorted items.",
      "1) Filter spaces, 2) Count into `freq`, 3) Print sorted `k:freq[k]`.",
    ],
    solutionCode: `s = input().lower()
freq = {}
for ch in s:
    if ch == " ":
        continue
    freq[ch] = freq.get(ch, 0) + 1
print(" ".join(f"{k}:{freq[k]}" for k in sorted(freq)))`,
    solutionExplanation:
      "Skipping spaces while counting characters into `freq` builds an exact character histogram.",
  },
  {
    slug: "dict-invert-unique-mapping",
    title: "Invert a Unique Key-Value Dictionary",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Swap keys and values (`{v: k}`) when all values are distinct.",
    problemStatement:
      "Read `n` lines of `<code_key> <name_val>` where all values are unique. Create the inverted dictionary `{val: key}` and print `<val>:<key>` sorted alphabetically by the new keys.",
    inputDescription: "Line 1: `n`. Next `n` lines: `key val`.",
    outputDescription: "Space-separated `<val>:<key>` sorted alphabetically.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
original = {}
for _ in range(n):
    k, v = input().split()
    original[k] = v

# Invert original so values become keys
`,
    testCases: [
      { id: "d15-1", input: "3\nIN India\nJP Japan\nFR France", expectedOutput: "France:FR India:IN Japan:JP", isHidden: false, label: "Sample Test 1" },
      { id: "d15-2", input: "2\n1 one\n2 two", expectedOutput: "one:1 two:2", isHidden: false, label: "Sample Test 2" },
      { id: "d15-3", input: "1\nPY Python", expectedOutput: "Python:PY", isHidden: true, label: "Hidden Test 3" },
      { id: "d15-4", input: "3\na z\nb y\nc x", expectedOutput: "x:c y:b z:a", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use a dictionary comprehension: `inverted = {v: k for k, v in original.items()}`.",
      "Sort keys of `inverted` with `sorted(inverted)`.",
      "Join `<k>:<inverted[k]>` with spaces.",
      "1) `inv = {v: k for k, v in original.items()}`, 2) Print sorted items.",
    ],
    solutionCode: `n = int(input())
original = {}
for _ in range(n):
    k, v = input().split()
    original[k] = v

inverted = {v: k for k, v in original.items()}
print(" ".join(f"{k}:{inverted[k]}" for k in sorted(inverted)))`,
    solutionExplanation:
      "`{v: k for k, v in original.items()}` reverses any 1-to-1 key-value mapping in one readable comprehension.",
  },
  {
    slug: "dict-filter-by-threshold",
    title: "Filter Dictionary Above Threshold",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Use a dictionary comprehension to keep entries with `value >= min_score`.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of `<name> <score>`, and `min_score` (last line). Build a filtered dictionary containing only students with `score >= min_score` and print `<name>:<score>` sorted alphabetically (or `None` if empty).",
    inputDescription: "Line 1: `n`. Next `n` lines: `name score`. Last line: `min_score`.",
    outputDescription: "Sorted `<name>:<score>` pairs or `None`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())
scores = {}
for _ in range(n):
    name, s = input().split()
    scores[name] = int(s)
min_score = int(input())

# Filter scores using dict comprehension
`,
    testCases: [
      { id: "d16-1", input: "4\nRiya 82\nAarav 55\nKabir 90\nDev 70\n70", expectedOutput: "Dev:70 Kabir:90 Riya:82", isHidden: false, label: "Sample Test 1" },
      { id: "d16-2", input: "2\nA 40\nB 50\n80", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "d16-3", input: "2\nX 100\nY 100\n100", expectedOutput: "X:100 Y:100", isHidden: true, label: "Hidden Test 3" },
      { id: "d16-4", input: "3\nc 30\na 10\nb 20\n15", expectedOutput: "b:20 c:30", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Filter using `{k: v for k, v in scores.items() if v >= min_score}`.",
      "If the filtered dict is empty, print `'None'`.",
      "Otherwise format sorted keys.",
      "1) `passed = {k: v for k, v in scores.items() if v >= min_score}`, 2) Print sorted or `'None'`.",
    ],
    solutionCode: `n = int(input())
scores = {}
for _ in range(n):
    name, s = input().split()
    scores[name] = int(s)
min_score = int(input())

passed = {k: v for k, v in scores.items() if v >= min_score}
print(" ".join(f"{k}:{passed[k]}" for k in sorted(passed)) if passed else "None")`,
    solutionExplanation:
      "Conditional dictionary comprehensions cleanly create a new filtered dictionary without mutating the original.",
  },
  {
    slug: "dict-increment-cart-totals",
    title: "Shopping Cart Billing with Price Dict",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Look up item unit prices in a catalog dict to compute total cart cost.",
    problemStatement:
      "Read `n` catalog lines `<item> <unit_price>` into `catalog`, followed by `m` purchase lines `<item> <qty>`. Compute and print the total bill (ignore unknown items safely using `.get(item, 0)`).",
    inputDescription: "Line 1: `n`. Next `n` lines: `item price`. Next line: `m`. Next `m` lines: `item qty`.",
    outputDescription: "Total integer bill.",
    constraints: ["1 <= n, m <= 50"],
    starterCode: `n = int(input())
catalog = {}
for _ in range(n):
    item, price = input().split()
    catalog[item] = int(price)

m = int(input())
# Sum catalog.get(item, 0) * qty for m lines
`,
    testCases: [
      { id: "d17-1", input: "3\npen 15\nbook 100\nbag 400\n3\npen 2\nbook 1\npen 1", expectedOutput: "145", isHidden: false, label: "Sample Test 1" },
      { id: "d17-2", input: "2\na 10\nb 20\n2\nc 5\na 3", expectedOutput: "30", isHidden: false, label: "Sample Test 2 (Unknown Item)" },
      { id: "d17-3", input: "1\ntea 25\n1\ntea 4", expectedOutput: "100", isHidden: true, label: "Hidden Test 3" },
      { id: "d17-4", input: "1\nitem 50\n1\nmissing 10", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Read `m = int(input())` and initialize `bill = 0`.",
      "For each purchase line, read `item, qty = input().split()`.",
      "Add `catalog.get(item, 0) * int(qty)` to `bill`.",
      "1) Loop `m` times adding `catalog.get(item, 0) * int(qty)`, 2) `print(bill)`.",
    ],
    solutionCode: `n = int(input())
catalog = {}
for _ in range(n):
    item, price = input().split()
    catalog[item] = int(price)

m = int(input())
bill = 0
for _ in range(m):
    item, qty = input().split()
    bill += catalog.get(item, 0) * int(qty)
print(bill)`,
    solutionExplanation:
      "Using `catalog.get(item, 0)` keeps billing resilient when a cart references an item missing from the price catalog.",
  },
  {
    slug: "dict-first-non-repeating-char",
    title: "First Non-Repeating Character (Dict)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Use a frequency dictionary to find the first character with count `1`.",
    problemStatement:
      "Read a string `s` (no spaces). Using a frequency dictionary, print the **first** character in `s` that appears only once (preserving case), or `None` if every character repeats.",
    inputDescription: "A non-empty string `s`.",
    outputDescription: "First unique character, or `None`.",
    constraints: ["1 <= len(s) <= 500"],
    starterCode: `s = input().strip()

# Pass 1: count chars into dict; Pass 2: find first ch with count == 1
`,
    testCases: [
      { id: "d18-1", input: "swiss", expectedOutput: "w", isHidden: false, label: "Sample Test 1" },
      { id: "d18-2", input: "aabbcc", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "d18-3", input: "pyvision", expectedOutput: "p", isHidden: true, label: "Hidden Test 3" },
      { id: "d18-4", input: "z", expectedOutput: "z", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "First pass: build `freq` dictionary counting every character in `s`.",
      "Second pass: loop `for ch in s:` and check `if freq[ch] == 1:`.",
      "Break after printing the first match, or print `'None'` if none match.",
      "1) Count `freq`, 2) Loop `s` returning first `freq[ch] == 1`, else `'None'`.",
    ],
    solutionCode: `s = input().strip()
freq = {}
for ch in s:
    freq[ch] = freq.get(ch, 0) + 1

for ch in s:
    if freq[ch] == 1:
        print(ch)
        break
else:
    print("None")`,
    solutionExplanation:
      "Two linear passes (`O(n)`) with a frequency dictionary avoid the `O(n^2)` cost of calling `s.count(ch)` inside a loop.",
  },
  {
    slug: "dict-group-words-by-length",
    title: "Group Words by Length",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Group words into a dictionary keyed by word length (`int`).",
    problemStatement:
      "Read space-separated words. Group them into a dictionary where keys are integer lengths (`len(word)`). Print `<length>: <space-separated sorted words>` in ascending order of length.",
    inputDescription: "Space-separated words.",
    outputDescription: "One line per length sorted ascending.",
    constraints: ["1 <= word count <= 100"],
    starterCode: `words = input().split()
by_len = {}

# Group words by len(w) and print sorted by length
`,
    testCases: [
      { id: "d19-1", input: "hi code py loop cat tree", expectedOutput: "2: hi py\n3: cat\n4: code loop tree", isHidden: false, label: "Sample Test 1" },
      { id: "d19-2", input: "python", expectedOutput: "6: python", isHidden: false, label: "Sample Test 2" },
      { id: "d19-3", input: "a bb ccc a", expectedOutput: "1: a a\n2: bb\n3: ccc", isHidden: true, label: "Hidden Test 3" },
      { id: "d19-4", input: "sun moon star", expectedOutput: "3: sun\n4: moon star", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `by_len.setdefault(len(w), []).append(w)`.",
      "Loop `for length in sorted(by_len):`.",
      "Sort each group's list `sorted(by_len[length])` before printing.",
      "1) Group with `setdefault(len(w), [])`, 2) Print `f\"{k}: {' '.join(sorted(by_len[k]))}\"`.",
    ],
    solutionCode: `words = input().split()
by_len = {}
for w in words:
    by_len.setdefault(len(w), []).append(w)

for length in sorted(by_len):
    print(f"{length}: {' '.join(sorted(by_len[length]))}")`,
    solutionExplanation:
      "Grouping by `len(w)` produces a clean `dict[int, list[str]]` index for fast length-based lookup.",
  },
  {
    slug: "dict-merge-summing-values",
    title: "Merge Two Dictionaries by Summing Values",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Combine two score dicts by adding values when keys match.",
    problemStatement:
      "Read `n` `name=score` tokens for Round 1 (Line 1) and `m` `name=score` tokens for Round 2 (Line 2). Merge them by **summing** scores for matching players, and print `<name>:<total>` sorted alphabetically.",
    inputDescription: "Line 1: Round 1 `name=score` pairs. Line 2: Round 2 `name=score` pairs.",
    outputDescription: "Space-separated `<name>:<total>` sorted alphabetically.",
    constraints: ["1 <= pairs <= 50"],
    starterCode: `r1 = {k: int(v) for k, v in (t.split("=", 1) for t in input().split())}
r2 = {k: int(v) for k, v in (t.split("=", 1) for t in input().split())}

# Merge r1 and r2 by summing matching keys
`,
    testCases: [
      { id: "d20-1", input: "Aarav=10 Riya=20\nRiya=15 Kabir=25", expectedOutput: "Aarav:10 Kabir:25 Riya:35", isHidden: false, label: "Sample Test 1" },
      { id: "d20-2", input: "x=5\nx=5", expectedOutput: "x:10", isHidden: false, label: "Sample Test 2" },
      { id: "d20-3", input: "a=1\nb=2", expectedOutput: "a:1 b:2", isHidden: true, label: "Hidden Test 3" },
      { id: "d20-4", input: "p=10 q=0\nq=5 p=-3", expectedOutput: "p:7 q:5", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Copy `r1` first (`totals = dict(r1)`) so `r1` isn't mutated accidentally.",
      "Loop `for k, v in r2.items():` and set `totals[k] = totals.get(k, 0) + v`.",
      "Print sorted entries joined by spaces.",
      "1) `totals = dict(r1)`, 2) Add `r2` items via `totals.get(k, 0) + v`, 3) Print sorted.",
    ],
    solutionCode: `r1 = {k: int(v) for k, v in (t.split("=", 1) for t in input().split())}
r2 = {k: int(v) for k, v in (t.split("=", 1) for t in input().split())}

totals = dict(r1)
for k, v in r2.items():
    totals[k] = totals.get(k, 0) + v

print(" ".join(f"{k}:{totals[k]}" for k in sorted(totals)))`,
    solutionExplanation:
      "Unlike `r1 | r2` (which overwrites), iterating `r2.items()` with `.get(k, 0) + v` accumulates totals across overlapping keys.",
  },
  {
    slug: "dict-nested-student-lookup",
    title: "Nested Dictionary Student Averages",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Store `<student> -> {<subject>: <marks>}` in a nested dict and compute each student's average.",
    problemStatement:
      "Read `n` (Line 1), followed by `n` lines of `<student> <subject> <marks>`. Store marks in a nested dictionary `records[student][subject] = int(marks)` (latest wins if repeated). Print `<student>: <avg_1_decimal>` sorted alphabetically by student.",
    inputDescription: "Line 1: `n`. Next `n` lines: `student subject marks`.",
    outputDescription: "One line per student sorted alphabetically (`avg` rounded to 1 decimal).",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
records = {}
for _ in range(n):
    student, subject, mark = input().split()
    # Populate nested dictionary records[student][subject]
`,
    testCases: [
      { id: "d21-1", input: "4\nRiya Math 90\nAarav Math 80\nRiya Sci 85\nAarav Sci 90", expectedOutput: "Aarav: 85.0\nRiya: 87.5", isHidden: false, label: "Sample Test 1" },
      { id: "d21-2", input: "2\nDev Python 100\nDev Python 80", expectedOutput: "Dev: 80.0", isHidden: false, label: "Sample Test 2 (Overwrite Subject)" },
      { id: "d21-3", input: "1\nAnanya Math 75", expectedOutput: "Ananya: 75.0", isHidden: true, label: "Hidden Test 3" },
      { id: "d21-4", input: "3\nZ A 10\nZ B 20\nZ C 30", expectedOutput: "Z: 20.0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `records.setdefault(student, {})[subject] = int(mark)`.",
      "For each `student in sorted(records):`, grab `subj_map = records[student]`.",
      "Compute `avg = round(sum(subj_map.values()) / len(subj_map), 1)`.",
      "1) Nested `setdefault`, 2) Compute `avg` per student, 3) `print(f\"{student}: {avg:.1f}\")`.",
    ],
    solutionCode: `n = int(input())
records = {}
for _ in range(n):
    student, subject, mark = input().split()
    records.setdefault(student, {})[subject] = int(mark)

for student in sorted(records):
    vals = records[student].values()
    avg = sum(vals) / len(vals)
    print(f"{student}: {avg:.1f}")`,
    solutionExplanation:
      "Chaining `records.setdefault(student, {})[subject] = int(mark)` safely initializes each inner subject dictionary on first sight.",
  },
  {
    slug: "dict-most-frequent-element",
    title: "Most Frequent Integer (Smallest Tie-Break)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Find the mode (most frequent integer), picking the smallest value on ties.",
    problemStatement:
      "Read space-separated integers `nums`. Using a frequency dictionary, print the integer that occurs most frequently (if multiple tie for highest frequency, print the smallest integer).",
    inputDescription: "Space-separated integers.",
    outputDescription: "Most frequent integer.",
    constraints: ["1 <= len(nums) <= 500"],
    starterCode: `nums = [int(x) for x in input().split()]
freq = {}

# Count frequencies, then pick highest count (smallest key on ties)
`,
    testCases: [
      { id: "d22-1", input: "3 1 3 2 1 3", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "d22-2", input: "5 2 5 2 9", expectedOutput: "2", isHidden: false, label: "Sample Test 2 (Tie -> Smallest)" },
      { id: "d22-3", input: "-4 -4 -1", expectedOutput: "-4", isHidden: true, label: "Hidden Test 3" },
      { id: "d22-4", input: "10", expectedOutput: "10", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Build `freq[x] = freq.get(x, 0) + 1`.",
      "Use `min(freq, key=lambda k: (-freq[k], k))` so larger frequency wins and smaller key breaks ties!",
      "Or sort `freq.items()` by `(-count, key)`.",
      "1) Build `freq`, 2) `best = min(freq, key=lambda k: (-freq[k], k))`, 3) `print(best)`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
freq = {}
for x in nums:
    freq[x] = freq.get(x, 0) + 1

best = min(freq, key=lambda k: (-freq[k], k))
print(best)`,
    solutionExplanation:
      "Using tuple key `(-freq[k], k)` with `min()` picks the highest frequency while breaking ties in favor of the smallest number.",
  },
  {
    slug: "dict-comprehension-squares",
    title: "Even Squares Dictionary Comprehension",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Build `{x: x * x}` only for even integers in `1..n` using a dict comprehension.",
    problemStatement:
      "Read a positive integer `n`. Create a dictionary `{x: x * x}` for all **even** integers `x` from `1` to `n` inclusive, and print `<x>:<x*x>` space-separated (or `None` if empty).",
    inputDescription: "A positive integer `n`.",
    outputDescription: "Space-separated `<x>:<x*x>`, or `None`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

# Build {x: x * x for x in range(1, n + 1) if x % 2 == 0}
`,
    testCases: [
      { id: "d23-1", input: "6", expectedOutput: "2:4 4:16 6:36", isHidden: false, label: "Sample Test 1" },
      { id: "d23-2", input: "1", expectedOutput: "None", isHidden: false, label: "Sample Test 2 (Empty)" },
      { id: "d23-3", input: "5", expectedOutput: "2:4 4:16", isHidden: true, label: "Hidden Test 3" },
      { id: "d23-4", input: "2", expectedOutput: "2:4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Syntax: `{x: x * x for x in range(1, n + 1) if x % 2 == 0}`.",
      "Dictionary comprehensions preserve insertion order (`2, 4, 6, ...`).",
      "Handle `n == 1` cleanly with `'None'`.",
      "1) Build `squares`, 2) Print `' '.join(f\"{k}:{v}\" for k, v in squares.items())` or `'None'`.",
    ],
    solutionCode: `n = int(input())
squares = {x: x * x for x in range(1, n + 1) if x % 2 == 0}
print(" ".join(f"{k}:{v}" for k, v in squares.items()) if squares else "None")`,
    solutionExplanation:
      "A conditional dictionary comprehension filters and transforms `range(1, n + 1)` in one clean expression.",
  },
  {
    slug: "dict-top-k-frequent-words",
    title: "Top K Most Frequent Words",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Rank words by descending frequency (ties broken alphabetically) and return top `k`.",
    problemStatement:
      "Read space-separated lowercase words (Line 1) and an integer `k` (Line 2). Print the top `k` most frequent words space-separated, ordered by **highest frequency first** and **alphabetically** on ties.",
    inputDescription: "Line 1: words. Line 2: integer `k`.",
    outputDescription: "Top `k` words space-separated.",
    constraints: ["1 <= k <= unique words <= 100"],
    starterCode: `words = input().split()
k = int(input())

# Count words, sort by (-count, word), print top k
`,
    testCases: [
      { id: "d24-1", input: "py loop py code loop list py\n2", expectedOutput: "py loop", isHidden: false, label: "Sample Test 1" },
      { id: "d24-2", input: "cat dog bat cat dog ant\n3", expectedOutput: "cat dog ant", isHidden: false, label: "Sample Test 2 (Tie Break)" },
      { id: "d24-3", input: "hello\n1", expectedOutput: "hello", isHidden: true, label: "Hidden Test 3" },
      { id: "d24-4", input: "a b c b c c\n2", expectedOutput: "c b", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Count words into `freq = {}`.",
      "Sort `freq.keys()` using `key=lambda w: (-freq[w], w)`.",
      "Slice the first `k` items: `ranked[:k]`.",
      "1) Count `freq`, 2) `ranked = sorted(freq, key=lambda w: (-freq[w], w))`, 3) `print(' '.join(ranked[:k]))`.",
    ],
    solutionCode: `words = input().split()
k = int(input())
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1

ranked = sorted(freq, key=lambda w: (-freq[w], w))
print(" ".join(ranked[:k]))`,
    solutionExplanation:
      "Sorting dictionary keys by `(-freq[w], w)` ranks highest frequency first and resolves ties alphabetically.",
  },
  {
    slug: "dict-check-anagram-counts",
    title: "Anagram Check via Frequency Dictionaries",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Medium",
    shortDescription: "Compare two strings in `O(n)` using character frequency dictionaries instead of sorting.",
    problemStatement:
      "Read two strings `a` (Line 1) and `b` (Line 2). Ignoring spaces and uppercase/lowercase differences, build a character frequency dictionary for each and print `True` if the two dictionaries are equal (`d1 == d2`), else `False`.",
    inputDescription: "Line 1: string `a`. Line 2: string `b`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(a), len(b) <= 500"],
    starterCode: `def char_counts(text):
    # Return frequency dict of non-space lowercase chars
    pass

s1 = input()
s2 = input()
print(char_counts(s1) == char_counts(s2))
`,
    testCases: [
      { id: "d25-1", input: "Astronomer\nMoon starer", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "d25-2", input: "aab\nabb", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "d25-3", input: "Listen\nSilent", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "d25-4", input: "Python\nTyphon!", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `char_counts(text)`, create `counts = {}`.",
      "Loop `for ch in text.lower():`, skip `' '`.",
      "Increment `counts[ch] = counts.get(ch, 0) + 1` and return `counts`.",
      "Python's `d1 == d2` compares keys and values regardless of insertion order!",
    ],
    solutionCode: `def char_counts(text):
    counts = {}
    for ch in text.lower():
        if ch == " ":
            continue
        counts[ch] = counts.get(ch, 0) + 1
    return counts

s1 = input()
s2 = input()
print(char_counts(s1) == char_counts(s2))`,
    solutionExplanation:
      "Dictionary equality `d1 == d2` checks exact key-value parity in `O(n)` time without sorting.",
  },

  // =========================================================================
  // LEVEL 3: ALGORITHMIC DICTS, NESTED TRANSFORMS & LRU (HARD - 10 QUESTIONS)
  // =========================================================================
  {
    slug: "dict-two-sum-indices",
    title: "Two Sum Indices (O(n) Hash Map)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Use a dictionary mapping `value -> index` to find the pair summing to `target` in `O(n)`.",
    problemStatement:
      "Read space-separated integers `nums` (Line 1) and `target` (Line 2). Using a dictionary `seen` (`value -> 0-based index`), find the pair of indices `(i, j)` with `i < j` and `nums[i] + nums[j] == target` and print `i j` (or `-1` if none exists).",
    inputDescription: "Line 1: space-separated ints. Line 2: `target`.",
    outputDescription: "`i j` (0-based indices) or `-1`.",
    constraints: ["2 <= len(nums) <= 1000"],
    starterCode: `nums = [int(x) for x in input().split()]
target = int(input())

# Map value -> index in seen dict for O(n) lookup
`,
    testCases: [
      { id: "d26-1", input: "2 7 11 15\n9", expectedOutput: "0 1", isHidden: false, label: "Sample Test 1" },
      { id: "d26-2", input: "3 2 4\n6", expectedOutput: "1 2", isHidden: false, label: "Sample Test 2" },
      { id: "d26-3", input: "3 3\n6", expectedOutput: "0 1", isHidden: true, label: "Hidden Test 3 (Duplicate)" },
      { id: "d26-4", input: "1 5 9\n20", expectedOutput: "-1", isHidden: true, label: "Hidden Test 4 (Missing)" },
    ],
    hints: [
      "Loop `for j, val in enumerate(nums):`.",
      "Compute `need = target - val`.",
      "Check `if need in seen:` FIRST (so an element doesn't match itself), then print `seen[need], j`.",
      "Otherwise store `seen[val] = j`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
target = int(input())
seen = {}
for j, val in enumerate(nums):
    need = target - val
    if need in seen:
        print(seen[need], j)
        break
    seen[val] = j
else:
    print(-1)`,
    solutionExplanation:
      "Storing previously seen values mapped to their indices turns the nested `O(n^2)` pair search into a single `O(n)` scan.",
  },
  {
    slug: "dict-group-anagrams-counts",
    title: "Group Anagrams by 26-Count Signature",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Group words using a 26-letter count tuple key in `O(N * K)` time without sorting each word.",
    problemStatement:
      "Read space-separated lowercase `a-z` words. Build a 26-element letter-count tuple as the dictionary key for each word to group anagrams, sort words inside each group, and print groups sorted alphabetically (one per line).",
    inputDescription: "Space-separated lowercase words.",
    outputDescription: "Sorted anagram groups, one per line.",
    constraints: ["1 <= word count <= 100", "Only lowercase letters a-z"],
    starterCode: `words = input().split()

# Build 26-int tuple signature per word as dict key
`,
    testCases: [
      { id: "d27-1", input: "eat tea tan ate nat bat", expectedOutput: "ate eat tea\nbat\nnat tan", isHidden: false, label: "Sample Test 1" },
      { id: "d27-2", input: "listen silent enlist", expectedOutput: "enlist listen silent", isHidden: false, label: "Sample Test 2" },
      { id: "d27-3", input: "a b", expectedOutput: "a\nb", isHidden: true, label: "Hidden Test 3" },
      { id: "d27-4", input: "abb bab bba", expectedOutput: "abb bab bba", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Create `counts = [0] * 26` for each word `w`.",
      "Increment `counts[ord(ch) - ord('a')] += 1` for every letter `ch` in `w`.",
      "Convert `tuple(counts)` to make it a hashable dict key.",
      "1) Group words by `tuple(counts)`, 2) Sort each group and sort all groups.",
    ],
    solutionCode: `words = input().split()
groups = {}
for w in words:
    counts = [0] * 26
    for ch in w:
        counts[ord(ch) - ord("a")] += 1
    groups.setdefault(tuple(counts), []).append(w)

for grp in sorted(sorted(g) for g in groups.values()):
    print(" ".join(grp))`,
    solutionExplanation:
      "A fixed 26-count tuple avoids `O(K log K)` sorting per word while acting as a collision-free hash key.",
  },
  {
    slug: "dict-subarray-sum-equals-k",
    title: "Count Subarrays with Sum K (Prefix Dict)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Use a prefix-sum frequency dictionary to count contiguous subarrays summing to `k` in `O(n)`.",
    problemStatement:
      "Read space-separated integers `nums` (Line 1, may include negatives and zeros) and integer `k` (Line 2). Using a dictionary `prefix_counts = {0: 1}`, count how many contiguous subarrays sum to `k`.",
    inputDescription: "Line 1: space-separated integers. Line 2: integer `k`.",
    outputDescription: "Integer count of subarrays with sum `k`.",
    constraints: ["1 <= len(nums) <= 1000"],
    starterCode: `nums = [int(x) for x in input().split()]
k = int(input())

# Track prefix_counts = {0: 1} and running prefix_sum
`,
    testCases: [
      { id: "d28-1", input: "1 1 1\n2", expectedOutput: "2", isHidden: false, label: "Sample Test 1" },
      { id: "d28-2", input: "1 2 3 -3 1 1 1\n3", expectedOutput: "6", isHidden: false, label: "Sample Test 2 (With Negatives)" },
      { id: "d28-3", input: "0 0 0\n0", expectedOutput: "6", isHidden: true, label: "Hidden Test 3 (Zeros)" },
      { id: "d28-4", input: "5 2 8\n100", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "If `running_sum - k` has appeared `c` times as an earlier prefix sum, there are `c` subarrays ending here with sum `k`.",
      "Initialize `prefix_counts = {0: 1}` BEFORE the loop (representing an empty prefix of sum `0`).",
      "For each `x`: `running += x`, add `prefix_counts.get(running - k, 0)` to `ans`, then `prefix_counts[running] = prefix_counts.get(running, 0) + 1`.",
      "1) Initialize `{0: 1}`, 2) Update `ans` BEFORE incrementing `prefix_counts[running]`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
k = int(input())
prefix_counts = {0: 1}
running = 0
ans = 0
for x in nums:
    running += x
    ans += prefix_counts.get(running - k, 0)
    prefix_counts[running] = prefix_counts.get(running, 0) + 1
print(ans)`,
    solutionExplanation:
      "Prefix-sum hashing handles negative integers and zeros in `O(n)` time, unlike sliding-window approaches.",
  },
  {
    slug: "dict-longest-substring-no-repeat",
    title: "Longest Unique-Char Substring (Dict)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Use a `last_seen` dictionary (`char -> index`) to find the longest substring without repeating characters.",
    problemStatement:
      "Read a string `s` (no spaces). Using a dictionary `last_seen` mapping each character to its latest index, print the length of the longest substring with all distinct characters.",
    inputDescription: "A string `s`.",
    outputDescription: "Integer maximum length.",
    constraints: ["1 <= len(s) <= 1000"],
    starterCode: `s = input().strip()

# Use last_seen = {} to jump left pointer past duplicates
`,
    testCases: [
      { id: "d29-1", input: "abcabcbb", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "d29-2", input: "bbbbb", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "d29-3", input: "pwwkew", expectedOutput: "3", isHidden: true, label: "Hidden Test 3" },
      { id: "d29-4", input: "abba", expectedOutput: "2", isHidden: true, label: "Hidden Test 4 (Left Pointer Guard)" },
    ],
    hints: [
      "Keep `left = 0`, `best = 0`, and `last_seen = {}`.",
      "For `right, ch in enumerate(s):`, if `ch in last_seen and last_seen[ch] >= left:`, jump `left = last_seen[ch] + 1`.",
      "Notice `>= left` is crucial for `'abba'` so `left` never moves backwards!",
      "1) Jump `left` when `last_seen[ch] >= left`, 2) Set `last_seen[ch] = right`, 3) Update `best = max(best, right - left + 1)`.",
    ],
    solutionCode: `s = input().strip()
last_seen = {}
left = 0
best = 0
for right, ch in enumerate(s):
    if ch in last_seen and last_seen[ch] >= left:
        left = last_seen[ch] + 1
    last_seen[ch] = right
    if right - left + 1 > best:
        best = right - left + 1
print(best)`,
    solutionExplanation:
      "`last_seen[ch] >= left` ensures the window start only advances forward while scanning `s` in `O(n)` time.",
  },
  {
    slug: "dict-isomorphic-strings",
    title: "Isomorphic Strings (Bijection Dicts)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Verify a 1-to-1 character mapping between two strings using two dictionaries.",
    problemStatement:
      "Read two equal-length strings `s` (Line 1) and `t` (Line 2). Two strings are isomorphic if characters in `s` can be replaced 1-to-1 to get `t` (no two distinct characters in `s` may map to the same character in `t`). Print `True` or `False`.",
    inputDescription: "Line 1: string `s`. Line 2: string `t`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(s) == len(t) <= 500"],
    starterCode: `s = input().strip()
t = input().strip()

# Maintain both s_to_t and t_to_s dictionaries
`,
    testCases: [
      { id: "d30-1", input: "egg\nadd", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "d30-2", input: "foo\nbar", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "d30-3", input: "ab\naa", expectedOutput: "False", isHidden: true, label: "Hidden Test 3 (Reverse Collision)" },
      { id: "d30-4", input: "paper\ntitle", expectedOutput: "True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Checking only `s -> t` fails on `ab` vs `aa` because both `a` and `b` map to `a`!",
      "Keep TWO dicts: `s_to_t = {}` and `t_to_s = {}`.",
      "For `(c1, c2)` in `zip(s, t)`: if `c1 in s_to_t and s_to_t[c1] != c2` OR `c2 in t_to_s and t_to_s[c2] != c1`, return `False`.",
      "1) Check both directions before assigning `s_to_t[c1] = c2` and `t_to_s[c2] = c1`.",
    ],
    solutionCode: `s = input().strip()
t = input().strip()
s_to_t = {}
t_to_s = {}
ok = True
for c1, c2 in zip(s, t):
    if (c1 in s_to_t and s_to_t[c1] != c2) or (c2 in t_to_s and t_to_s[c2] != c1):
        ok = False
        break
    s_to_t[c1] = c2
    t_to_s[c2] = c1
print(ok)`,
    solutionExplanation:
      "Enforcing both `s -> t` and `t -> s` mappings guarantees a strict bijection between character sets.",
  },
  {
    slug: "dict-invert-with-collisions",
    title: "Invert Non-Unique Dictionary (Value -> Keys)",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Invert a dictionary where multiple keys share the same value, grouping keys into sorted lists.",
    problemStatement:
      "Read `n` lines of `<name> <grade>`. Invert the dictionary so each `grade` maps to a sorted list of student names having that grade. Print `<grade>: <comma-separated sorted names>` sorted by `grade`.",
    inputDescription: "Line 1: `n`. Next `n` lines: `name grade`.",
    outputDescription: "One line per grade sorted ascending.",
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input())
grades = {}
for _ in range(n):
    name, grade = input().split()
    grades[name] = grade

# Invert into {grade: [names...]} without losing collisions
`,
    testCases: [
      { id: "d31-1", input: "4\nRiya A\nAarav B\nKabir A\nDev B", expectedOutput: "A: Kabir, Riya\nB: Aarav, Dev", isHidden: false, label: "Sample Test 1" },
      { id: "d31-2", input: "2\nZoya C\nAmy A", expectedOutput: "A: Amy\nC: Zoya", isHidden: false, label: "Sample Test 2" },
      { id: "d31-3", input: "1\nSolo A", expectedOutput: "A: Solo", isHidden: true, label: "Hidden Test 3" },
      { id: "d31-4", input: "3\nC B\nA B\nB B", expectedOutput: "B: A, B, C", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A naive `{v: k}` comprehension overwrites collisions!",
      "Instead, use `inv.setdefault(v, []).append(k)` while looping over `grades.items()`.",
      "Sort each list `sorted(inv[g])` when printing.",
      "1) `inv.setdefault(v, []).append(k)`, 2) Print `f\"{g}: {', '.join(sorted(inv[g]))}\"` for `g in sorted(inv)`.",
    ],
    solutionCode: `n = int(input())
grades = {}
for _ in range(n):
    name, grade = input().split()
    grades[name] = grade

inv = {}
for name, grade in grades.items():
    inv.setdefault(grade, []).append(name)

for grade in sorted(inv):
    print(f"{grade}: {', '.join(sorted(inv[grade]))}")`,
    solutionExplanation:
      "Grouping into lists under each inverted value key preserves all original keys instead of silently overwriting duplicates.",
  },
  {
    slug: "dict-flatten-nested-paths",
    title: "Flatten Nested Dictionary with Dot Keys",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Recursively flatten nested JSON-like dictionaries into `a.b.c=val` keys.",
    problemStatement:
      "Read a JSON object from one line (using `json.loads(input())`) containing nested dictionaries and primitive values. Recursively flatten it into a single dictionary with dot-joined keys (e.g. `{\"db\": {\"host\": \"localhost\"}}` -> `db.host=localhost`) and print `<key>=<val>` sorted by key.",
    inputDescription: "Single line valid JSON object.",
    outputDescription: "One `<flat_key>=<value>` per line sorted by key.",
    constraints: ["Input is a valid non-empty JSON dict with primitive leaf values"],
    starterCode: `import json

data = json.loads(input())

def flatten(d, prefix=""):
    # Recursively flatten nested dicts into dot-separated keys
    pass

flat = flatten(data)
for k in sorted(flat):
    print(f"{k}={flat[k]}")
`,
    testCases: [
      { id: "d32-1", input: "{\"app\": \"py\", \"db\": {\"host\": \"local\", \"port\": 5432}}", expectedOutput: "app=py\ndb.host=local\ndb.port=5432", isHidden: false, label: "Sample Test 1" },
      { id: "d32-2", input: "{\"a\": {\"b\": {\"c\": 99}}}", expectedOutput: "a.b.c=99", isHidden: false, label: "Sample Test 2 (3 Levels)" },
      { id: "d32-3", input: "{\"x\": 1}", expectedOutput: "x=1", isHidden: true, label: "Hidden Test 3" },
      { id: "d32-4", input: "{\"user\": {\"name\": \"Dev\"}, \"active\": true}", expectedOutput: "active=True\nuser.name=Dev", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Create `out = {}` inside `flatten(d, prefix=\"\")`.",
      "For `k, v in d.items()`: build `full_key = f\"{prefix}.{k}\" if prefix else k`.",
      "If `isinstance(v, dict)`: merge `out.update(flatten(v, full_key))`; else set `out[full_key] = v`.",
      "1) Check `isinstance(v, dict)`, 2) Recurse with `full_key`, 3) Return `out`.",
    ],
    solutionCode: `import json

data = json.loads(input())

def flatten(d, prefix=""):
    out = {}
    for k, v in d.items():
        full_key = f"{prefix}.{k}" if prefix else k
        if isinstance(v, dict):
            out.update(flatten(v, full_key))
        else:
            out[full_key] = v
    return out

flat = flatten(data)
for k in sorted(flat):
    print(f"{k}={flat[k]}")`,
    solutionExplanation:
      "Recursing when `isinstance(v, dict)` carries the dot-separated path prefix cleanly to every leaf key.",
  },
  {
    slug: "dict-deep-merge-configs",
    title: "Deep Merge Nested Config Dictionaries",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Recursively merge two nested dictionaries without wiping nested sibling keys.",
    problemStatement:
      "Read two JSON objects (`base` on Line 1, `override` on Line 2). Shallow `base | override` wipes entire nested sub-dicts! Implement `deep_merge(a, b)` so nested dicts are merged recursively while non-dict values in `b` override `a`. Print `json.dumps(deep_merge(base, override), sort_keys=True)`.",
    inputDescription: "Line 1: JSON object `base`. Line 2: JSON object `override`.",
    outputDescription: "Sorted compact JSON string of the deep-merged dict.",
    constraints: ["Both inputs are valid JSON objects"],
    starterCode: `import json

base = json.loads(input())
override = json.loads(input())

def deep_merge(a, b):
    # Recursively merge dict b into dict a
    pass

print(json.dumps(deep_merge(base, override), sort_keys=True))
`,
    testCases: [
      { id: "d33-1", input: "{\"ui\": {\"theme\": \"dark\", \"font\": 14}, \"v\": 1}\n{\"ui\": {\"theme\": \"light\"}}", expectedOutput: "{\"ui\": {\"font\": 14, \"theme\": \"light\"}, \"v\": 1}", isHidden: false, label: "Sample Test 1" },
      { id: "d33-2", input: "{\"a\": {\"x\": 1}}\n{\"a\": {\"y\": 2}, \"b\": 3}", expectedOutput: "{\"a\": {\"x\": 1, \"y\": 2}, \"b\": 3}", isHidden: false, label: "Sample Test 2" },
      { id: "d33-3", input: "{\"a\": {\"x\": 1}}\n{\"a\": 42}", expectedOutput: "{\"a\": 42}", isHidden: true, label: "Hidden Test 3 (Dict -> Scalar)" },
      { id: "d33-4", input: "{\"k\": 1}\n{\"k\": 2}", expectedOutput: "{\"k\": 2}", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start with `result = dict(a)`.",
      "Loop `for k, v in b.items():`.",
      "If `k in result and isinstance(result[k], dict) and isinstance(v, dict):`, set `result[k] = deep_merge(result[k], v)`.",
      "Otherwise set `result[k] = v` and return `result`.",
    ],
    solutionCode: `import json

base = json.loads(input())
override = json.loads(input())

def deep_merge(a, b):
    result = dict(a)
    for k, v in b.items():
        if k in result and isinstance(result[k], dict) and isinstance(v, dict):
            result[k] = deep_merge(result[k], v)
        else:
            result[k] = v
    return result

print(json.dumps(deep_merge(base, override), sort_keys=True))`,
    solutionExplanation:
      "Checking `isinstance(..., dict)` on both sides recursively preserves nested sibling keys while allowing scalar overrides.",
  },
  {
    slug: "dict-lru-cache-ordered",
    title: "LRU Cache Simulation Using Ordered Dict",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Use Python 3.7+ insertion-ordered `dict` to simulate an LRU cache of fixed capacity.",
    problemStatement:
      "Read `cap` (Line 1) and `n` operations (Line 2), followed by `n` lines of either `PUT <key> <val>` or `GET <key>`. Maintain an LRU cache using a Python `dict` (re-inserting accessed/updated keys moves them to most-recent; evict the oldest key `next(iter(cache))` when full). For each `GET`, print the value or `-1` if missing.",
    inputDescription: "Line 1: `cap`. Line 2: `n`. Next `n` lines: `PUT k v` or `GET k`.",
    outputDescription: "Output of each `GET` on its own line.",
    constraints: ["1 <= cap <= 50", "1 <= n <= 100"],
    starterCode: `cap = int(input())
n = int(input())
cache = {}

# Simulate PUT k v and GET k using insertion-ordered dict
`,
    testCases: [
      { id: "d34-1", input: "2\n6\nPUT a 1\nPUT b 2\nGET a\nPUT c 3\nGET b\nGET c", expectedOutput: "1\n-1\n3", isHidden: false, label: "Sample Test 1" },
      { id: "d34-2", input: "1\n4\nPUT x 10\nPUT y 20\nGET x\nGET y", expectedOutput: "-1\n20", isHidden: false, label: "Sample Test 2 (Cap=1)" },
      { id: "d34-3", input: "2\n5\nPUT a 1\nPUT b 2\nPUT a 9\nPUT c 3\nGET a", expectedOutput: "9", isHidden: true, label: "Hidden Test 3 (Update Refreshes Recency)" },
      { id: "d34-4", input: "2\n1\nGET missing", expectedOutput: "-1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "On `GET k`: if `k in cache`, pop and re-insert `val = cache.pop(k); cache[k] = val` so `k` moves to the end (most recently used)!",
      "On `PUT k v`: if `k in cache`, `cache.pop(k)` first; else if `len(cache) == cap`, evict oldest with `cache.pop(next(iter(cache)))`.",
      "Then insert `cache[k] = v`.",
      "1) Re-insert on hit, 2) Evict `next(iter(cache))` when full on new key.",
    ],
    solutionCode: `cap = int(input())
n = int(input())
cache = {}

for _ in range(n):
    parts = input().split()
    if parts[0] == "GET":
        k = parts[1]
        if k in cache:
            val = cache.pop(k)
            cache[k] = val
            print(val)
        else:
            print(-1)
    else:
        k, v = parts[1], int(parts[2])
        if k in cache:
            cache.pop(k)
        elif len(cache) == cap:
            oldest = next(iter(cache))
            cache.pop(oldest)
        cache[k] = v`,
    solutionExplanation:
      "Python dictionaries preserve insertion order, so popping and re-inserting moves keys to the most-recent end in `O(1)` time.",
  },
  {
    slug: "dict-tricky-hashable-keys-and-bool",
    title: "Tricky: 1 vs True Key Collision & Tuple Keys",
    topic: "Dictionaries",
    questionType: "coding",
    moduleId: 10,
    difficulty: "Hard",
    shortDescription: "Understand why `{1: 'a', True: 'b'}` collapses to 1 key unless disambiguated by `(type, key)` tuples.",
    problemStatement:
      "In Python dicts, `1 == True` and `hash(1) == hash(True)`, so `d = {1: 'int_val', True: 'bool_val'}` keeps key `1` with value `'bool_val'` (size `1`!). Read `v_int` and `v_bool` on two lines. Build BOTH `raw = {1: v_int, True: v_bool}` AND `safe = {('int', 1): v_int, ('bool', True): v_bool}` and print `<len(raw)> <raw[1]> <len(safe)> <safe[('int', 1)]> <safe[('bool', True)]>`.",
    inputDescription: "Line 1: string `v_int`. Line 2: string `v_bool`.",
    outputDescription: "`1 <v_bool> 2 <v_int> <v_bool>`.",
    constraints: ["1 <= len(v_int), len(v_bool) <= 30"],
    starterCode: `v_int = input().strip()
v_bool = input().strip()

# Build raw (with 1 and True collision) and safe (with tuple keys)
`,
    testCases: [
      { id: "d35-1", input: "num\nflag", expectedOutput: "1 flag 2 num flag", isHidden: false, label: "Sample Test 1" },
      { id: "d35-2", input: "alpha\nbeta", expectedOutput: "1 beta 2 alpha beta", isHidden: false, label: "Sample Test 2" },
      { id: "d35-3", input: "one\ntrue_val", expectedOutput: "1 true_val 2 one true_val", isHidden: true, label: "Hidden Test 3" },
      { id: "d35-4", input: "x\ny", expectedOutput: "1 y 2 x y", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In `raw = {1: v_int, True: v_bool}`, Python sees `True == 1`, keeps the first key `1`, and overwrites its value with `v_bool`!",
      "In `safe = {('int', 1): v_int, ('bool', True): v_bool}`, the tuple keys differ in their first element (`'int' != 'bool'`), so both entries stay separate.",
      "Print the 5 values separated by spaces.",
      "1) `raw = {1: v_int, True: v_bool}`, 2) `safe = {('int', 1): v_int, ('bool', True): v_bool}`, 3) Print results.",
    ],
    solutionCode: `v_int = input().strip()
v_bool = input().strip()
raw = {1: v_int, True: v_bool}
safe = {("int", 1): v_int, ("bool", True): v_bool}
print(len(raw), raw[1], len(safe), safe[("int", 1)], safe[("bool", True)])`,
    solutionExplanation:
      "Because `bool` subclasses `int`, `True` and `1` share both equality and hash; tagging with `(type_name, key)` tuples avoids silent key overwrites.",
  },
];
