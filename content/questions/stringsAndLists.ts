import type { PracticeQuestion } from "@/lib/evaluator";

export const STRINGS_AND_LISTS_QUESTIONS: PracticeQuestion[] = [
  // ===========================================================================
  // MODULE 7: Strings & String Methods (5 Coding + 5 Debug = 10 Questions)
  // ===========================================================================
  {
    slug: "strings-first-last-chars",
    title: "First and Last Character",
    topic: "Strings",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription:
      "Read a word and print its first and last character joined with a hyphen.",
    problemStatement:
      "Read a non-empty string `s` (at least 2 characters) and print `<first>-<last>` using positive and negative string indexing.",
    inputDescription: "A non-empty string `s`.",
    outputDescription: "First and last character formatted as `<first>-<last>`.",
    constraints: ["2 <= len(s) <= 100"],
    starterCode: `s = input()

# Print first and last character separated by "-"
`,
    testCases: [
      { id: "st1-1", input: "Python", expectedOutput: "P-n", isHidden: false, label: "Sample Test 1" },
      { id: "st1-2", input: "Code", expectedOutput: "C-e", isHidden: false, label: "Sample Test 2" },
      { id: "st1-3", input: "AI", expectedOutput: "A-I", isHidden: true, label: "Hidden Test 3" },
      { id: "st1-4", input: "Developer", expectedOutput: "D-r", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The first character is at index `0`: `s[0]`.",
      "The last character is at negative index `-1`: `s[-1]`.",
      'Combine them using an f-string: `f"{s[0]}-{s[-1]}"`.',
      '1) `s = input()`, 2) `print(f"{s[0]}-{s[-1]}")`.',
    ],
    solutionCode: `s = input()
print(f"{s[0]}-{s[-1]}")`,
    solutionExplanation:
      "`s[0]` reads from the front and `s[-1]` reads from the end regardless of the string length.",
  },
  {
    slug: "strings-clean-username",
    title: "Clean Username Formatter",
    topic: "Strings",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription:
      "Trim surrounding spaces, convert to lowercase, and replace internal spaces with underscores.",
    problemStatement:
      "Read a raw username string `s`. Remove leading and trailing spaces with `.strip()`, convert all letters to lowercase with `.lower()`, and replace any remaining internal spaces with `_`.",
    inputDescription: "A raw username string `s`.",
    outputDescription: "Cleaned lowercase username with `_` instead of internal spaces.",
    constraints: ["1 <= len(s) <= 100"],
    starterCode: `s = input()

# Strip edges, lowercase, and replace spaces with "_"
`,
    testCases: [
      { id: "st2-1", input: "  Aarav Sharma  ", expectedOutput: "aarav_sharma", isHidden: false, label: "Sample Test 1" },
      { id: "st2-2", input: "  PYVISION ", expectedOutput: "pyvision", isHidden: false, label: "Sample Test 2" },
      { id: "st2-3", input: "  Riya_07  ", expectedOutput: "riya_07", isHidden: true, label: "Hidden Test 3" },
      { id: "st2-4", input: "  Code Lab ", expectedOutput: "code_lab", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Call `.strip()` first so outer spaces do not become underscores.",
      "Chain `.lower()` to normalize uppercase letters.",
      'Finally call `.replace(" ", "_")`.',
      '1) `clean = s.strip().lower().replace(" ", "_")`, 2) `print(clean)`.',
    ],
    solutionCode: `s = input()
clean = s.strip().lower().replace(" ", "_")
print(clean)`,
    solutionExplanation:
      "Chaining `.strip()`, `.lower()`, and `.replace(\" \", \"_\")` cleans edge spaces before replacing internal spaces.",
  },
  {
    slug: "strings-reverse-words",
    title: "Reverse Word Order",
    topic: "Strings",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription:
      "Split a sentence into words, reverse their order, and join them back with a space.",
    problemStatement:
      "Read a sentence `s`. Split it into words, reverse the order of the words (not the letters inside each word), and print the reversed sentence joined by single spaces.",
    inputDescription: "A sentence `s` containing one or more words.",
    outputDescription: "Words in reverse order separated by single spaces.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Split s into words, reverse the word list, and join with " "
`,
    testCases: [
      { id: "st3-1", input: "Python is fun", expectedOutput: "fun is Python", isHidden: false, label: "Sample Test 1" },
      { id: "st3-2", input: "learn step by step", expectedOutput: "step by step learn", isHidden: false, label: "Sample Test 2" },
      { id: "st3-3", input: "hello", expectedOutput: "hello", isHidden: true, label: "Hidden Test 3" },
      { id: "st3-4", input: "a b c", expectedOutput: "c b a", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`s.split()` turns the sentence into a list of words.",
      "`words[::-1]` creates a reversed copy of that word list.",
      '`" ".join(...)` combines the list back into one string.',
      '1) `words = s.split()`, 2) `print(" ".join(words[::-1]))`.',
    ],
    solutionCode: `s = input()
words = s.split()
print(" ".join(words[::-1]))`,
    solutionExplanation:
      "Splitting into a word list, slicing with `[::-1]`, and joining with `\" \"` reverses word order while keeping each word intact.",
  },
  {
    slug: "strings-count-word-case-insensitive",
    title: "Case-Insensitive Word Counter",
    topic: "Strings",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription:
      "Count how many times a target word appears in a sentence regardless of letter case.",
    problemStatement:
      "Line 1 contains a sentence `text`. Line 2 contains a target word `target`. Count how many space-separated words in `text` match `target` ignoring case, and print the count.",
    inputDescription: "Line 1: sentence string `text`. Line 2: target word `target`.",
    outputDescription: "Integer count of matching words.",
    constraints: ["Words are separated by spaces."],
    starterCode: `text = input()
target = input()

# Normalize case, split into words, and count matches
`,
    testCases: [
      { id: "st4-1", input: "Python is easy and python is fun\npython", expectedOutput: "2", isHidden: false, label: "Sample Test 1" },
      { id: "st4-2", input: "Code test code CODE\ncode", expectedOutput: "3", isHidden: false, label: "Sample Test 2" },
      { id: "st4-3", input: "Hello world\njava", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "st4-4", input: "Loop while Loop\nLOOP", expectedOutput: "2", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Convert both `text` and `target` using `.lower()` first.",
      "Split `text.lower()` with `.split()` so partial substrings inside longer words don't falsely match.",
      "Use `.count(target.lower())` on the word list.",
      '1) `words = text.lower().split()`, 2) `print(words.count(target.strip().lower()))`.',
    ],
    solutionCode: `text = input()
target = input()
words = text.lower().split()
print(words.count(target.strip().lower()))`,
    solutionExplanation:
      "Splitting the lowercased sentence into words ensures whole-word case-insensitive matching via `list.count(...)`.",
  },
  {
    slug: "strings-mask-email",
    title: "Mask Email Username",
    topic: "Strings",
    moduleId: 7,
    difficulty: "Hard",
    shortDescription:
      "Hide all characters of an email username after the first letter using asterisks.",
    problemStatement:
      "Read an email address containing one `@` (the username before `@` has at least 2 characters). Keep the first character of the username, replace all remaining username characters with `*`, keep `@` and the domain unchanged, and print the masked email.",
    inputDescription: "A valid email string like `aarav@gmail.com`.",
    outputDescription: "Masked email string like `a****@gmail.com`.",
    constraints: ["Username part has at least 2 characters."],
    starterCode: `email = input()

# Split at "@", mask username after first character, and print result
`,
    testCases: [
      { id: "st5-1", input: "aarav@gmail.com", expectedOutput: "a****@gmail.com", isHidden: false, label: "Sample Test 1" },
      { id: "st5-2", input: "hi@py.in", expectedOutput: "h*@py.in", isHidden: false, label: "Sample Test 2" },
      { id: "st5-3", input: "developer@code.org", expectedOutput: "d********@code.org", isHidden: true, label: "Hidden Test 3" },
      { id: "st5-4", input: "riya99@mail.com", expectedOutput: "r*****@mail.com", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      'Split the email into username and domain: `user, domain = email.split("@")`.',
      "Keep `user[0]`, and compute how many asterisks you need: `len(user) - 1`.",
      'Multiply `"*" * (len(user) - 1)` to build the mask.',
      '1) `user, domain = email.split("@")`, 2) `masked = user[0] + "*" * (len(user) - 1)`, 3) `print(f"{masked}@{domain}")`.',
    ],
    solutionCode: `email = input()
user, domain = email.split("@")
masked = user[0] + "*" * (len(user) - 1)
print(f"{masked}@{domain}")`,
    solutionExplanation:
      "`email.split(\"@\")` separates username and domain so you can reconstruct the masked string cleanly.",
  },
  {
    slug: "debug-m7-immutable-string",
    title: "Debug: Fix String Item Assignment Crash",
    topic: "Strings",
    questionType: "debug",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription:
      "Fix the TypeError caused by trying to modify a string character in-place.",
    problemStatement:
      'A student tried to change the first letter of `word` to `"P"` using `word[0] = "P"`, which raises `TypeError: \'str\' object does not support item assignment`. Fix the code to build and print a new string starting with `"P"`.',
    inputDescription: "A non-empty string `word`.",
    outputDescription: 'String with its first character replaced by `"P"`.',
    constraints: ["1 <= len(word) <= 100"],
    starterCode: `word = input()
word[0] = "P"
print(word)
`,
    testCases: [
      { id: "dm7-1-1", input: "python", expectedOutput: "Python", isHidden: false, label: "Sample Test 1" },
      { id: "dm7-1-2", input: "jyvision", expectedOutput: "Pyvision", isHidden: false, label: "Sample Test 2" },
      { id: "dm7-1-3", input: "kode", expectedOutput: "Pode", isHidden: true, label: "Hidden Test 3" },
      { id: "dm7-1-4", input: "x", expectedOutput: "P", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Strings in Python are immutable — you cannot assign to `word[0]`.",
      "Build a new string from `\"P\"` plus the slice starting at index 1.",
      "Use `word = \"P\" + word[1:]`.",
      '1) `word = input()`, 2) `word = "P" + word[1:]`, 3) `print(word)`.',
    ],
    solutionCode: `word = input()
word = "P" + word[1:]
print(word)`,
    solutionExplanation:
      'Because Python strings are immutable, replacing characters requires concatenating `"P"` with `word[1:]` into a new string.',
  },
  {
    slug: "debug-m7-slice-off-by-one",
    title: "Debug: Fix First-Three-Characters Slice",
    topic: "Strings",
    questionType: "debug",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription:
      "Fix the slice stop index so the first 3 characters are printed instead of 2.",
    problemStatement:
      "This snippet should print the first 3 characters of `s`, but it prints only 2 because the stop index in Python slicing is exclusive. Fix the slice range.",
    inputDescription: "A string `s` with length >= 3.",
    outputDescription: "First 3 characters of `s`.",
    constraints: ["3 <= len(s) <= 100"],
    starterCode: `s = input()
print(s[0:2])
`,
    testCases: [
      { id: "dm7-2-1", input: "Python", expectedOutput: "Pyt", isHidden: false, label: "Sample Test 1" },
      { id: "dm7-2-2", input: "Coding", expectedOutput: "Cod", isHidden: false, label: "Sample Test 2" },
      { id: "dm7-2-3", input: "Loop", expectedOutput: "Loo", isHidden: true, label: "Hidden Test 3" },
      { id: "dm7-2-4", input: "Visual", expectedOutput: "Vis", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In `s[start:stop]`, `stop` is excluded.",
      "`s[0:2]` gives characters at indices `0` and `1` only.",
      "Change `s[0:2]` to `s[0:3]` (or `s[:3]`).",
      '1) `s = input()`, 2) `print(s[:3])`.',
    ],
    solutionCode: `s = input()
print(s[:3])`,
    solutionExplanation:
      "Python slices stop before the end index, so `s[:3]` returns indices 0, 1, and 2 (three characters).",
  },
  {
    slug: "debug-m7-method-return-ignored",
    title: "Debug: Fix Discarded String Method Result",
    topic: "Strings",
    questionType: "debug",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription:
      "Store the returned string from `.strip()` and `.upper()` instead of discarding it.",
    problemStatement:
      "A beginner called `raw.strip()` and `raw.upper()` without storing their return values, so `print(raw)` prints the untouched raw input. Fix the code so the trimmed uppercase string is printed.",
    inputDescription: "A string `raw` with optional surrounding spaces.",
    outputDescription: "Trimmed uppercase string.",
    constraints: ["1 <= len(raw) <= 100"],
    starterCode: `raw = input()
raw.strip()
raw.upper()
print(raw)
`,
    testCases: [
      { id: "dm7-3-1", input: "  hello  ", expectedOutput: "HELLO", isHidden: false, label: "Sample Test 1" },
      { id: "dm7-3-2", input: "  pyvision", expectedOutput: "PYVISION", isHidden: false, label: "Sample Test 2" },
      { id: "dm7-3-3", input: "code  ", expectedOutput: "CODE", isHidden: true, label: "Hidden Test 3" },
      { id: "dm7-3-4", input: "  ok ", expectedOutput: "OK", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "String methods never modify the original string in-place.",
      "`.strip()` and `.upper()` return a new string that must be assigned back to a variable.",
      "Assign `raw = raw.strip().upper()`.",
      '1) `raw = input()`, 2) `raw = raw.strip().upper()`, 3) `print(raw)`.',
    ],
    solutionCode: `raw = input()
raw = raw.strip().upper()
print(raw)`,
    solutionExplanation:
      "Assigning the return value of `raw.strip().upper()` captures the transformed string before printing.",
  },
  {
    slug: "debug-m7-split-join-swap",
    title: "Debug: Fix Comma Split & Pipe Join",
    topic: "Strings",
    questionType: "debug",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription:
      "Fix both the split delimiter and the reversed `.join()` call.",
    problemStatement:
      'Given comma-separated tags (e.g. `python,loops,lists`), print them joined by `" | "` (e.g. `python | loops | lists`). The current code splits on spaces and calls `.join()` on the list instead of the separator string. Fix both bugs.',
    inputDescription: "Comma-separated tags on one line.",
    outputDescription: 'Tags joined by `" | "`.',
    constraints: ["Tags do not contain spaces."],
    starterCode: `line = input()
tags = line.split(" ")
print(tags.join(" | "))
`,
    testCases: [
      { id: "dm7-4-1", input: "python,loops,lists", expectedOutput: "python | loops | lists", isHidden: false, label: "Sample Test 1" },
      { id: "dm7-4-2", input: "red,blue", expectedOutput: "red | blue", isHidden: false, label: "Sample Test 2" },
      { id: "dm7-4-3", input: "a,b,c,d", expectedOutput: "a | b | c | d", isHidden: true, label: "Hidden Test 3" },
      { id: "dm7-4-4", input: "solo", expectedOutput: "solo", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Look at how the input is separated: commas `,`, not spaces.",
      'In Python, `.join()` is called on the separator string: `" | ".join(tags)`, not `tags.join(...)`.',
      'Fix line 2 to `line.split(",")` and line 3 to `" | ".join(tags)`.',
      '1) `tags = line.split(",")`, 2) `print(" | ".join(tags))`.',
    ],
    solutionCode: `line = input()
tags = line.split(",")
print(" | ".join(tags))`,
    solutionExplanation:
      'Split on `","` to get the list of tags, then call `" | ".join(tags)` on the separator string.',
  },
  {
    slug: "debug-m7-find-vs-truthy",
    title: "Debug: Fix `.find()` Truthiness Trap",
    topic: "Strings",
    questionType: "debug",
    moduleId: 7,
    difficulty: "Hard",
    shortDescription:
      "Fix the bug where index 0 is treated as False and -1 is treated as True.",
    problemStatement:
      'Line 1 is `text` and Line 2 is `sub`. The program must print `"Found"` if `sub` exists inside `text`, otherwise `"Not Found"`. Using `if text.find(sub):` fails when `sub` starts at index `0` (0 is falsy!) AND when it is missing (`-1` is truthy!). Fix the condition.',
    inputDescription: "Line 1: `text`. Line 2: `sub`.",
    outputDescription: '`"Found"` or `"Not Found"`.',
    constraints: ["Case-sensitive check."],
    starterCode: `text = input()
sub = input()
if text.find(sub):
    print("Found")
else:
    print("Not Found")
`,
    testCases: [
      { id: "dm7-5-1", input: "Python is fun\nPython", expectedOutput: "Found", isHidden: false, label: "Sample Test 1" },
      { id: "dm7-5-2", input: "Learn Python\nJava", expectedOutput: "Not Found", isHidden: false, label: "Sample Test 2" },
      { id: "dm7-5-3", input: "Debug strings\nstrings", expectedOutput: "Found", isHidden: true, label: "Hidden Test 3" },
      { id: "dm7-5-4", input: "Lists and sets\ntuple", expectedOutput: "Not Found", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`.find()` returns `0` if the match is at the very start, and `-1` if missing.",
      "In Python, `bool(0)` is `False` and `bool(-1)` is `True` — exact opposite of what we want!",
      "Either compare `text.find(sub) != -1` or use `if sub in text:`.",
      '1) Replace `if text.find(sub):` with `if sub in text:`.',
    ],
    solutionCode: `text = input()
sub = input()
if sub in text:
    print("Found")
else:
    print("Not Found")`,
    solutionExplanation:
      "`sub in text` directly returns a boolean (`True`/`False`), avoiding `.find()` returning `0` (falsy) or `-1` (truthy).",
  },

  // ===========================================================================
  // MODULE 8: Lists & Collections Basics (5 Coding + 5 Debug = 10 Questions)
  // ===========================================================================
  {
    slug: "lists-second-largest",
    title: "Second Largest Number",
    topic: "Lists",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription:
      "Sort a list of distinct integers and print the second largest value.",
    problemStatement:
      "Read a line of space-separated distinct integers (at least 2 numbers). Sort the numbers and print the second largest integer.",
    inputDescription: "Space-separated distinct integers (length >= 2).",
    outputDescription: "The second largest integer.",
    constraints: ["2 <= number of integers <= 100", "All numbers are distinct."],
    starterCode: `nums = [int(x) for x in input().split()]

# Sort nums and print the second largest element
`,
    testCases: [
      { id: "ls1-1", input: "10 40 20 30", expectedOutput: "30", isHidden: false, label: "Sample Test 1" },
      { id: "ls1-2", input: "5 9", expectedOutput: "5", isHidden: false, label: "Sample Test 2" },
      { id: "ls1-3", input: "100 25 75 50", expectedOutput: "75", isHidden: true, label: "Hidden Test 3" },
      { id: "ls1-4", input: "-5 -1 -10 0", expectedOutput: "-1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Sort the list in ascending order using `nums.sort()`.",
      "After ascending sort, `nums[-1]` is the largest item.",
      "Index `nums[-2]` is the second largest item.",
      "1) `nums.sort()`, 2) `print(nums[-2])`.",
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
nums.sort()
print(nums[-2])`,
    solutionExplanation:
      "Sorting in ascending order places the largest element at index `-1` and the second largest at `-2`.",
  },
  {
    slug: "lists-filter-even-numbers",
    title: "Filter Even Numbers",
    topic: "Lists",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription:
      "Collect all even integers from a list while preserving their original order.",
    problemStatement:
      'Read space-separated integers into a list. Build a new list containing only the even integers in their original order. Print them separated by single spaces, or `"None"` if there are no even numbers.',
    inputDescription: "Space-separated integers.",
    outputDescription: 'Even integers separated by a space, or `"None"`.',
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
evens = []

# Loop through nums and append even numbers (n % 2 == 0)
`,
    testCases: [
      { id: "ls2-1", input: "1 2 3 4 5 6", expectedOutput: "2 4 6", isHidden: false, label: "Sample Test 1" },
      { id: "ls2-2", input: "1 3 5", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "ls2-3", input: "10 15 20", expectedOutput: "10 20", isHidden: true, label: "Hidden Test 3" },
      { id: "ls2-4", input: "0 -2 7 8", expectedOutput: "0 -2 8", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "A number `n` is even when `n % 2 == 0`.",
      "Convert matching integers to `str(n)` before joining with `\" \"`.",
      'Check `if len(evens) == 0: print("None")` before printing.',
      '1) `evens = [str(n) for n in nums if n % 2 == 0]`, 2) `print(" ".join(evens) if evens else "None")`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
evens = []
for n in nums:
    if n % 2 == 0:
        evens.append(str(n))
if evens:
    print(" ".join(evens))
else:
    print("None")`,
    solutionExplanation:
      "Looping over `nums` and appending items matching `n % 2 == 0` creates a filtered list while preserving order.",
  },
  {
    slug: "lists-sum-and-average",
    title: "List Sum and Average",
    topic: "Lists",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription:
      "Compute the sum and 1-decimal-place average of integers in a list.",
    problemStatement:
      "Read space-separated integers into a list. Print `<total> <average>` where `<total>` is the integer sum and `<average>` is formatted to 1 decimal place (e.g., `60 20.0`).",
    inputDescription: "Space-separated integers (at least 1 number).",
    outputDescription: "`<total> <average>` rounded to 1 decimal place.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]

# Compute total and avg, then print f"{total} {avg:.1f}"
`,
    testCases: [
      { id: "ls3-1", input: "10 20 30", expectedOutput: "60 20.0", isHidden: false, label: "Sample Test 1" },
      { id: "ls3-2", input: "5 10", expectedOutput: "15 7.5", isHidden: false, label: "Sample Test 2" },
      { id: "ls3-3", input: "4 4 4 4", expectedOutput: "16 4.0", isHidden: true, label: "Hidden Test 3" },
      { id: "ls3-4", input: "1 2 4", expectedOutput: "7 2.3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`sum(nums)` or a `for` loop computes the total.",
      "`len(nums)` gives how many numbers are in the list.",
      "`avg = total / len(nums)` and `{avg:.1f}` formats 1 decimal digit.",
      '1) `total = sum(nums)`, 2) `avg = total / len(nums)`, 3) `print(f"{total} {avg:.1f}")`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
total = sum(nums)
avg = total / len(nums)
print(f"{total} {avg:.1f}")`,
    solutionExplanation:
      "`sum(nums)` and `len(nums)` compute the total and average cleanly, formatted with `:.1f`.",
  },
  {
    slug: "lists-remove-duplicates-order",
    title: "Remove Duplicates (Keep Order)",
    topic: "Lists",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription:
      "Remove duplicate items from a list while keeping the first occurrence order.",
    problemStatement:
      "Read space-separated tokens into a list. Remove duplicates so each token appears only once in its original first-seen order, and print them separated by spaces.",
    inputDescription: "Space-separated words or numbers.",
    outputDescription: "Unique tokens in first-seen order separated by spaces.",
    constraints: ["1 <= number of tokens <= 100"],
    starterCode: `items = input().split()
unique = []

# Append each item only if it is not already in unique
`,
    testCases: [
      { id: "ls4-1", input: "apple banana apple orange banana", expectedOutput: "apple banana orange", isHidden: false, label: "Sample Test 1" },
      { id: "ls4-2", input: "1 2 2 3 1 4", expectedOutput: "1 2 3 4", isHidden: false, label: "Sample Test 2" },
      { id: "ls4-3", input: "py py py", expectedOutput: "py", isHidden: true, label: "Hidden Test 3" },
      { id: "ls4-4", input: "a b c", expectedOutput: "a b c", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start with an empty list `unique = []`.",
      "Inside a loop `for item in items:`, check `if item not in unique:`.",
      "If not seen yet, call `unique.append(item)`.",
      '1) Build `unique`, 2) `print(" ".join(unique))`.',
    ],
    solutionCode: `items = input().split()
unique = []
for item in items:
    if item not in unique:
        unique.append(item)
print(" ".join(unique))`,
    solutionExplanation:
      "Checking `item not in unique` before calling `.append()` preserves original first-seen order.",
  },
  {
    slug: "lists-rotate-right-one",
    title: "Rotate List Right by 1",
    topic: "Lists",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription:
      "Move the last element of a list to index 0 and shift the rest right.",
    problemStatement:
      "Read space-separated items into a list. Rotate the list right by 1 position so the last item moves to the front (`index 0`) and all other items shift one step right. Print the rotated items separated by single spaces.",
    inputDescription: "Space-separated items (at least 1 item).",
    outputDescription: "Rotated items separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `items = input().split()

# Move last element to front using slicing or pop/insert
`,
    testCases: [
      { id: "ls5-1", input: "10 20 30 40", expectedOutput: "40 10 20 30", isHidden: false, label: "Sample Test 1" },
      { id: "ls5-2", input: "A B C", expectedOutput: "C A B", isHidden: false, label: "Sample Test 2" },
      { id: "ls5-3", input: "solo", expectedOutput: "solo", isHidden: true, label: "Hidden Test 3" },
      { id: "ls5-4", input: "1 2", expectedOutput: "2 1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "The last item is `[items[-1]]`, and everything except the last item is `items[:-1]`.",
      "Notice this slice even works when the list has only 1 element (`items[:-1]` is `[]`).",
      "Or use `last = items.pop()` followed by `items.insert(0, last)`.",
      '1) `rotated = [items[-1]] + items[:-1]`, 2) `print(" ".join(rotated))`.',
    ],
    solutionCode: `items = input().split()
rotated = [items[-1]] + items[:-1]
print(" ".join(rotated))`,
    solutionExplanation:
      "`[items[-1]] + items[:-1]` places the last element at index 0 followed by all preceding elements.",
  },
  {
    slug: "debug-m8-append-returns-none",
    title: "Debug: Fix `items = items.append(...)` Bug",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription:
      "Stop overwriting the list with None when calling `.append()`.",
    problemStatement:
      "Line 1 contains space-separated items and Line 2 contains an item to add to the end. Because `.append()` modifies the list in-place and returns `None`, `items = items.append(extra)` wipes out the list! Fix the bug so all items print separated by spaces.",
    inputDescription: "Line 1: space-separated items. Line 2: item to append.",
    outputDescription: "Updated items separated by spaces.",
    constraints: ["1 <= initial length <= 50"],
    starterCode: `items = input().split()
extra = input()
items = items.append(extra)
print(" ".join(items))
`,
    testCases: [
      { id: "dm8-1-1", input: "red green\nblue", expectedOutput: "red green blue", isHidden: false, label: "Sample Test 1" },
      { id: "dm8-1-2", input: "1 2\n3", expectedOutput: "1 2 3", isHidden: false, label: "Sample Test 2" },
      { id: "dm8-1-3", input: "a\nb", expectedOutput: "a b", isHidden: true, label: "Hidden Test 3" },
      { id: "dm8-1-4", input: "py vision\ncode", expectedOutput: "py vision code", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`.append()` changes the list directly and returns `None`.",
      "Assigning `items = items.append(extra)` turns `items` into `None`.",
      "Remove `items = ` on line 3 so it simply reads `items.append(extra)`.",
      '1) `items.append(extra)`, 2) `print(" ".join(items))`.',
    ],
    solutionCode: `items = input().split()
extra = input()
items.append(extra)
print(" ".join(items))`,
    solutionExplanation:
      "`list.append()` mutates the list in-place and returns `None`, so it should never be assigned back to the list variable.",
  },
  {
    slug: "debug-m8-alias-vs-copy",
    title: "Debug: Fix Shared List Reference Bug",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription:
      "Create an independent copy of the list so updating the copy does not mutate the original.",
    problemStatement:
      "This code reads integers into `original`, creates `updated`, sets `updated[0] = 99`, and prints both lists. Because `updated = original` only creates an alias pointing to the exact same list, `original` gets mutated too! Fix the copy.",
    inputDescription: "Space-separated integers (at least 1 number).",
    outputDescription: "Line 1: untouched `original` items. Line 2: `updated` items.",
    constraints: ["1 <= length <= 50"],
    starterCode: `original = [int(x) for x in input().split()]
updated = original
updated[0] = 99
print(" ".join(str(x) for x in original))
print(" ".join(str(x) for x in updated))
`,
    testCases: [
      { id: "dm8-2-1", input: "10 20 30", expectedOutput: "10 20 30\n99 20 30", isHidden: false, label: "Sample Test 1" },
      { id: "dm8-2-2", input: "1 2", expectedOutput: "1 2\n99 2", isHidden: false, label: "Sample Test 2" },
      { id: "dm8-2-3", input: "5 6 7 8", expectedOutput: "5 6 7 8\n99 6 7 8", isHidden: true, label: "Hidden Test 3" },
      { id: "dm8-2-4", input: "0", expectedOutput: "0\n99", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`updated = original` does NOT copy the list — both names share one memory list.",
      "Use `.copy()` or slicing `[:]` to make an independent list.",
      "Change line 2 to `updated = original.copy()`.",
      '1) `updated = original.copy()`, 2) `updated[0] = 99`.',
    ],
    solutionCode: `original = [int(x) for x in input().split()]
updated = original.copy()
updated[0] = 99
print(" ".join(str(x) for x in original))
print(" ".join(str(x) for x in updated))`,
    solutionExplanation:
      "`original.copy()` (or `original[:]`) allocates a separate list object so mutating `updated` keeps `original` safe.",
  },
  {
    slug: "debug-m8-sort-returns-none",
    title: "Debug: Fix `nums = nums.sort()` Crash",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Easy",
    shortDescription:
      "Fix the TypeError caused by assigning `.sort()`'s None return value back to the list.",
    problemStatement:
      "Read space-separated integers, sort them from smallest to largest, and print them separated by spaces. Just like `.append()`, `nums.sort()` sorts in-place and returns `None`, crashing the `print` line. Fix it.",
    inputDescription: "Space-separated integers.",
    outputDescription: "Sorted integers separated by spaces.",
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
nums = nums.sort()
print(" ".join(str(x) for x in nums))
`,
    testCases: [
      { id: "dm8-3-1", input: "30 10 20", expectedOutput: "10 20 30", isHidden: false, label: "Sample Test 1" },
      { id: "dm8-3-2", input: "5 1 9 2", expectedOutput: "1 2 5 9", isHidden: false, label: "Sample Test 2" },
      { id: "dm8-3-3", input: "-3 0 -10", expectedOutput: "-10 -3 0", isHidden: true, label: "Hidden Test 3" },
      { id: "dm8-3-4", input: "42", expectedOutput: "42", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`list.sort()` returns `None` while `sorted(nums)` returns a new sorted list.",
      "Either call `nums.sort()` by itself on line 2, or use `nums = sorted(nums)`.",
      "Do not write `nums = nums.sort()`.",
      '1) Call `nums.sort()`, 2) `print(" ".join(str(x) for x in nums))`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
nums.sort()
print(" ".join(str(x) for x in nums))`,
    solutionExplanation:
      "`nums.sort()` sorts `nums` in-place and returns `None`; call it standalone without reassignment.",
  },
  {
    slug: "debug-m8-index-out-of-range",
    title: "Debug: Fix Last-Element IndexError",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Medium",
    shortDescription:
      "Fix the off-by-one IndexError when reading the last element of a list.",
    problemStatement:
      "This program reads space-separated items and wants to print the last item, but crashes with `IndexError: list index out of range` because it accesses index `len(items)`. Fix the index.",
    inputDescription: "Space-separated items (at least 1 item).",
    outputDescription: "The last item.",
    constraints: ["1 <= length <= 100"],
    starterCode: `items = input().split()
last_item = items[len(items)]
print(last_item)
`,
    testCases: [
      { id: "dm8-4-1", input: "apple banana mango", expectedOutput: "mango", isHidden: false, label: "Sample Test 1" },
      { id: "dm8-4-2", input: "10 20", expectedOutput: "20", isHidden: false, label: "Sample Test 2" },
      { id: "dm8-4-3", input: "only", expectedOutput: "only", isHidden: true, label: "Hidden Test 3" },
      { id: "dm8-4-4", input: "a b c d", expectedOutput: "d", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "List indexing starts at `0`, so a list of length 3 has valid indices `0, 1, 2`.",
      "Index `len(items)` is always one past the end.",
      "Use `items[-1]` or `items[len(items) - 1]`.",
      '1) `last_item = items[-1]`, 2) `print(last_item)`.',
    ],
    solutionCode: `items = input().split()
last_item = items[-1]
print(last_item)`,
    solutionExplanation:
      "`items[-1]` (or `items[len(items) - 1]`) cleanly reads the final element without overflowing the list bounds.",
  },
  {
    slug: "debug-m8-modify-while-iterating",
    title: "Debug: Fix Removing Items While Looping",
    topic: "Lists",
    questionType: "debug",
    moduleId: 8,
    difficulty: "Hard",
    shortDescription:
      "Fix the skipped-element bug caused by removing from a list inside a `for` loop.",
    problemStatement:
      'Read space-separated integers and remove all negative numbers (`< 0`). Print the remaining numbers separated by spaces, or `"Empty"` if none remain. Calling `nums.remove(n)` inside `for n in nums:` shifts items left and skips consecutive negatives! Fix it by building a new list.',
    inputDescription: "Space-separated integers.",
    outputDescription: 'Non-negative numbers separated by spaces, or `"Empty"`.',
    constraints: ["1 <= length <= 100"],
    starterCode: `nums = [int(x) for x in input().split()]
for n in nums:
    if n < 0:
        nums.remove(n)

if nums:
    print(" ".join(str(x) for x in nums))
else:
    print("Empty")
`,
    testCases: [
      { id: "dm8-5-1", input: "-1 -2 3", expectedOutput: "3", isHidden: false, label: "Sample Test 1" },
      { id: "dm8-5-2", input: "5 -3 -4 8 -1", expectedOutput: "5 8", isHidden: false, label: "Sample Test 2" },
      { id: "dm8-5-3", input: "-5 -10", expectedOutput: "Empty", isHidden: true, label: "Hidden Test 3" },
      { id: "dm8-5-4", input: "1 2 3", expectedOutput: "1 2 3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "When you remove index 0 (`-1`), index 1 (`-2`) shifts into index 0 — and the loop advances to index 1, skipping `-2`!",
      "Never remove items from the same list you are looping over.",
      "Instead, create `kept = []` and append `n` when `n >= 0`.",
      '1) `kept = [n for n in nums if n >= 0]`, 2) Print `" ".join(str(x) for x in kept)` if `kept` else `"Empty"`.',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
kept = []
for n in nums:
    if n >= 0:
        kept.append(n)

if kept:
    print(" ".join(str(x) for x in kept))
else:
    print("Empty")`,
    solutionExplanation:
      "Building a new filtered list avoids shifting indices mid-iteration so no consecutive negative values are skipped.",
  },
];
