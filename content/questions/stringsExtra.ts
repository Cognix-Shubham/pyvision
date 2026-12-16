import type { PracticeQuestion } from "@/lib/evaluator";

export const STRINGS_EXTRA_QUESTIONS: PracticeQuestion[] = [
  {
    slug: "strings-palindrome-word",
    title: "Case-Insensitive String Palindrome",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Check if a word reads the same forwards and backwards ignoring case.",
    problemStatement:
      "Read a word `s`. Ignore uppercase/lowercase differences and print `Palindrome` if `s` reads the same backwards as forwards, otherwise print `Not Palindrome`.",
    inputDescription: "A single word `s`.",
    outputDescription: "`Palindrome` or `Not Palindrome`.",
    constraints: ["1 <= len(s) <= 100"],
    starterCode: `s = input()

# Normalize case and compare with reversed slice
`,
    testCases: [
      { id: "sx1-1", input: "Madam", expectedOutput: "Palindrome", isHidden: false, label: "Sample Test 1" },
      { id: "sx1-2", input: "Python", expectedOutput: "Not Palindrome", isHidden: false, label: "Sample Test 2" },
      { id: "sx1-3", input: "RaceCar", expectedOutput: "Palindrome", isHidden: true, label: "Hidden Test 3" },
      { id: "sx1-4", input: "a", expectedOutput: "Palindrome", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Convert `s` to lowercase using `clean = s.lower()`.",
      "Reverse a string using slice `clean[::-1]`.",
      'Compare `clean == clean[::-1]`.',
      '1) `clean = s.lower()`, 2) `print("Palindrome" if clean == clean[::-1] else "Not Palindrome")`.',
    ],
    solutionCode: `s = input()
clean = s.lower()
if clean == clean[::-1]:
    print("Palindrome")
else:
    print("Not Palindrome")`,
    solutionExplanation:
      "Lowercasing before comparing `clean == clean[::-1]` handles mixed-case palindromes like `Madam`.",
  },
  {
    slug: "strings-capitalize-each-word",
    title: "Title-Case Every Word",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Capitalize the first letter of each word in a sentence.",
    problemStatement:
      "Read a sentence `s` of space-separated words. Convert each word so its first letter is uppercase and remaining letters are lowercase, and print the result joined by single spaces.",
    inputDescription: "A sentence `s`.",
    outputDescription: "Sentence with every word capitalized.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Split words, capitalize each, and join with " "
`,
    testCases: [
      { id: "sx2-1", input: "hello python world", expectedOutput: "Hello Python World", isHidden: false, label: "Sample Test 1" },
      { id: "sx2-2", input: "lEARN cODE daily", expectedOutput: "Learn Code Daily", isHidden: false, label: "Sample Test 2" },
      { id: "sx2-3", input: "pyvision", expectedOutput: "Pyvision", isHidden: true, label: "Hidden Test 3" },
      { id: "sx2-4", input: "one two three", expectedOutput: "One Two Three", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Use `words = s.split()` to separate words cleanly.",
      "`word.capitalize()` uppercases index 0 and lowercases the rest.",
      'Join the list back with `" ".join(...)`.',
      '1) `words = [w.capitalize() for w in s.split()]`, 2) `print(" ".join(words))`.',
    ],
    solutionCode: `s = input()
words = [w.capitalize() for w in s.split()]
print(" ".join(words))`,
    solutionExplanation:
      "Applying `.capitalize()` to each split word avoids edge-case bugs that `.title()` has with punctuation.",
  },
  {
    slug: "strings-swap-letter-case",
    title: "Toggle Letter Cases",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Flip uppercase letters to lowercase and lowercase letters to uppercase.",
    problemStatement:
      "Read a string `s` and print it with all uppercase letters converted to lowercase and all lowercase letters converted to uppercase (non-letters unchanged).",
    inputDescription: "A string `s`.",
    outputDescription: "Case-toggled string.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Toggle uppercase and lowercase letters
`,
    testCases: [
      { id: "sx3-1", input: "PyVision 2026", expectedOutput: "pYvISION 2026", isHidden: false, label: "Sample Test 1" },
      { id: "sx3-2", input: "HelloWorld", expectedOutput: "hELLOwORLD", isHidden: false, label: "Sample Test 2" },
      { id: "sx3-3", input: "abcXYZ", expectedOutput: "ABCxyz", isHidden: true, label: "Hidden Test 3" },
      { id: "sx3-4", input: "123!", expectedOutput: "123!", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Python strings have a built-in method `.swapcase()`!",
      "Or loop over characters using `.isupper()`, `.lower()`, `.upper()`.",
      "Write `print(s.swapcase())`.",
      "1) `s = input()`, 2) `print(s.swapcase())`.",
    ],
    solutionCode: `s = input()
print(s.swapcase())`,
    solutionExplanation:
      "`str.swapcase()` returns a copy with uppercase and lowercase characters flipped while keeping digits and symbols intact.",
  },
  {
    slug: "strings-count-letters-and-digits",
    title: "Count Letters and Digits",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription: "Count how many letters and how many digits appear in a string.",
    problemStatement:
      "Read a string `s`. Count how many characters are alphabet letters (`.isalpha()`) and how many are digits (`.isdigit()`). Print `<letters> <digits>`.",
    inputDescription: "A string `s`.",
    outputDescription: "`<letters> <digits>`",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()
letters = 0
digits = 0

# Loop over characters in s
`,
    testCases: [
      { id: "sx4-1", input: "Python3.12!", expectedOutput: "6 3", isHidden: false, label: "Sample Test 1" },
      { id: "sx4-2", input: "Room 404", expectedOutput: "4 3", isHidden: false, label: "Sample Test 2" },
      { id: "sx4-3", input: "999", expectedOutput: "0 3", isHidden: true, label: "Hidden Test 3" },
      { id: "sx4-4", input: "Code", expectedOutput: "4 0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Iterate `for ch in s:`.",
      "Check `if ch.isalpha(): letters += 1` and `elif ch.isdigit(): digits += 1`.",
      "Symbols and spaces are ignored automatically.",
      "1) Count `letters` and `digits`, 2) `print(letters, digits)`.",
    ],
    solutionCode: `s = input()
letters = 0
digits = 0
for ch in s:
    if ch.isalpha():
        letters += 1
    elif ch.isdigit():
        digits += 1
print(letters, digits)`,
    solutionExplanation:
      "`.isalpha()` and `.isdigit()` classify each character cleanly without manual ASCII checks.",
  },
  {
    slug: "strings-mask-vowels",
    title: "Replace Vowels With Asterisks",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription: "Replace every vowel (`a, e, i, o, u`, any case) in a string with `*`.",
    problemStatement:
      "Read a string `s` and print a new string where every vowel (`a, e, i, o, u, A, E, I, O, U`) is replaced with `*`, keeping all other characters unchanged.",
    inputDescription: "A string `s`.",
    outputDescription: "String with vowels replaced by `*`.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()
result = ""

# Replace vowels with '*'
`,
    testCases: [
      { id: "sx5-1", input: "PyVision", expectedOutput: "PyV*s**n", isHidden: false, label: "Sample Test 1" },
      { id: "sx5-2", input: "AEIOU", expectedOutput: "*****", isHidden: false, label: "Sample Test 2" },
      { id: "sx5-3", input: "rhythm", expectedOutput: "rhythm", isHidden: true, label: "Hidden Test 3" },
      { id: "sx5-4", input: "Hello World", expectedOutput: "H*ll* W*rld", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `for ch in s:` and build `result`.",
      "Check `if ch in \"aeiouAEIOU\":` -> append `*`, else append `ch`.",
      "Alternatively, join a list comprehension.",
      '1) `for ch in s: result += "*" if ch in "aeiouAEIOU" else ch`, 2) `print(result)`.',
    ],
    solutionCode: `s = input()
result = ""
for ch in s:
    if ch in "aeiouAEIOU":
        result += "*"
    else:
        result += ch
print(result)`,
    solutionExplanation:
      "Building a new string character by character transforms all lowercase and uppercase vowels in one pass.",
  },
  {
    slug: "strings-snake-to-camel",
    title: "Snake Case to Camel Case",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Hard",
    shortDescription: "Convert `snake_case` text into `camelCase`.",
    problemStatement:
      "Read a lowercase `snake_case` identifier `s` (words separated by `_`, e.g. `user_first_name`). Convert it to `camelCase` (keep the first word lowercase, capitalize the first letter of each subsequent word, and remove `_`).",
    inputDescription: "A non-empty `snake_case` string.",
    outputDescription: "`camelCase` string.",
    constraints: ["Words are lowercase letters separated by single `_`."],
    starterCode: `s = input()

# Split by "_", keep first word lowercase, capitalize the rest
`,
    testCases: [
      { id: "sx6-1", input: "user_first_name", expectedOutput: "userFirstName", isHidden: false, label: "Sample Test 1" },
      { id: "sx6-2", input: "total_score", expectedOutput: "totalScore", isHidden: false, label: "Sample Test 2" },
      { id: "sx6-3", input: "count", expectedOutput: "count", isHidden: true, label: "Hidden Test 3 (Single word)" },
      { id: "sx6-4", input: "a_b_c_d", expectedOutput: "aBCD", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      'Split on underscore: `parts = s.split("_")`.',
      "Keep `parts[0]` unchanged.",
      "Capitalize `parts[1:]` using `.capitalize()`, then join with `\"\"`.",
      '1) `parts = s.split("_")`, 2) `out = parts[0] + "".join(p.capitalize() for p in parts[1:])`, 3) `print(out)`.',
    ],
    solutionCode: `s = input()
parts = s.split("_")
out = parts[0] + "".join(p.capitalize() for p in parts[1:])
print(out)`,
    solutionExplanation:
      "Splitting at `_` lets you keep the leading word lowercase and capitalize all remaining parts before joining.",
  },
  {
    slug: "strings-longest-word",
    title: "Find Longest Word in Sentence",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription: "Split a sentence and print the longest word (first on ties).",
    problemStatement:
      "Read a sentence `s` containing one or more space-separated words. Find and print the longest word. If two words tie for longest, print the one that appears first.",
    inputDescription: "A non-empty sentence `s`.",
    outputDescription: "Longest word.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()
words = s.split()

# Track the longest word (strictly > for ties)
`,
    testCases: [
      { id: "sx7-1", input: "Python is super fun", expectedOutput: "Python", isHidden: false, label: "Sample Test 1" },
      { id: "sx7-2", input: "cat dog bird fish", expectedOutput: "bird", isHidden: false, label: "Sample Test 2 (Tie)" },
      { id: "sx7-3", input: "code", expectedOutput: "code", isHidden: true, label: "Hidden Test 3" },
      { id: "sx7-4", input: "learn visual programming daily", expectedOutput: "programming", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Start `best = words[0]`.",
      "Loop `for w in words:` and update ONLY when `len(w) > len(best)` (strict `>` keeps the first on ties!).",
      "Or use `max(words, key=len)` which also keeps the first on ties.",
      "1) `best = words[0]`, 2) `for w in words: if len(w) > len(best): best = w`, 3) `print(best)`.",
    ],
    solutionCode: `s = input()
words = s.split()
best = words[0]
for w in words:
    if len(w) > len(best):
        best = w
print(best)`,
    solutionExplanation:
      "Comparing with strict `len(w) > len(best)` preserves the earliest word whenever lengths tie.",
  },
  {
    slug: "strings-anagram-checker",
    title: "Anagram Word Checker",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription: "Check if two strings are anagrams ignoring spaces and letter case.",
    problemStatement:
      "Read two strings `a` (Line 1) and `b` (Line 2). Ignore spaces and letter case. Print `Anagram` if both contain the exact same characters with the same frequencies, otherwise `Not Anagram`.",
    inputDescription: "Line 1: string `a`. Line 2: string `b`.",
    outputDescription: "`Anagram` or `Not Anagram`.",
    constraints: ["1 <= len(a), len(b) <= 200"],
    starterCode: `a = input()
b = input()

# Normalize (remove spaces, lowercase) and compare sorted characters
`,
    testCases: [
      { id: "sx8-1", input: "Listen\nSilent", expectedOutput: "Anagram", isHidden: false, label: "Sample Test 1" },
      { id: "sx8-2", input: "Dormitory\nDirty room", expectedOutput: "Anagram", isHidden: false, label: "Sample Test 2 (Spaces)" },
      { id: "sx8-3", input: "Hello\nWorld", expectedOutput: "Not Anagram", isHidden: true, label: "Hidden Test 3" },
      { id: "sx8-4", input: "aab\nabb", expectedOutput: "Not Anagram", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      'Normalize each string: `s.replace(" ", "").lower()`.',
      "`sorted(clean_a) == sorted(clean_b)` checks identical letters and exact frequencies!",
      'Print `"Anagram"` if equal, else `"Not Anagram"`.',
      '1) `ca = sorted(a.replace(" ", "").lower())`, `cb = sorted(b.replace(" ", "").lower())`, 2) Print result.',
    ],
    solutionCode: `a = input()
b = input()
ca = sorted(a.replace(" ", "").lower())
cb = sorted(b.replace(" ", "").lower())
print("Anagram" if ca == cb else "Not Anagram")`,
    solutionExplanation:
      "Removing spaces, lowercasing, and sorting characters puts anagrams into identical canonical lists.",
  },
  {
    slug: "strings-middle-characters",
    title: "Middle Character(s) Extractor",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Print 1 middle character for odd-length strings, or 2 for even-length strings.",
    problemStatement:
      "Read a non-empty string `s`. If `len(s)` is odd, print the single middle character. If `len(s)` is even, print the two middle characters.",
    inputDescription: "A non-empty string `s`.",
    outputDescription: "1 or 2 middle characters.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()
n = len(s)

# Print 1 middle char if n is odd, else 2 middle chars
`,
    testCases: [
      { id: "sx9-1", input: "Python", expectedOutput: "th", isHidden: false, label: "Sample Test 1 (Even)" },
      { id: "sx9-2", input: "CodeX", expectedOutput: "d", isHidden: false, label: "Sample Test 2 (Odd)" },
      { id: "sx9-3", input: "A", expectedOutput: "A", isHidden: true, label: "Hidden Test 3" },
      { id: "sx9-4", input: "AB", expectedOutput: "AB", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Let `mid = n // 2`.",
      "When `n` is odd, `s[mid]` is the exact center character.",
      "When `n` is even, the two middle characters are at `mid - 1` and `mid`: `s[mid - 1 : mid + 1]`.",
      "1) `mid = n // 2`, 2) `if n % 2 == 1: print(s[mid])`, 3) `else: print(s[mid - 1 : mid + 1])`.",
    ],
    solutionCode: `s = input()
n = len(s)
mid = n // 2
if n % 2 == 1:
    print(s[mid])
else:
    print(s[mid - 1 : mid + 1])`,
    solutionExplanation:
      "Integer midpoint `n // 2` locates the center index for odd strings and the right-center index for even strings.",
  },
  {
    slug: "strings-strip-all-spaces",
    title: "Remove All Whitespace",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Remove all spaces from a sentence and print the compacted text.",
    problemStatement:
      "Read a string `s` and print it with ALL space characters removed.",
    inputDescription: "A string `s`.",
    outputDescription: "String without spaces.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Remove all spaces from s
`,
    testCases: [
      { id: "sx10-1", input: "Py Vision 2026", expectedOutput: "PyVision2026", isHidden: false, label: "Sample Test 1" },
      { id: "sx10-2", input: "  a   b  c ", expectedOutput: "abc", isHidden: false, label: "Sample Test 2" },
      { id: "sx10-3", input: "Python", expectedOutput: "Python", isHidden: true, label: "Hidden Test 3" },
      { id: "sx10-4", input: "1 2 3 4", expectedOutput: "1234", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`.strip()` only removes outer spaces, NOT inner spaces!",
      'Use `s.replace(" ", "")` or `"".join(s.split())`.',
      'Write `print(s.replace(" ", ""))`.',
      '1) `s = input()`, 2) `print(s.replace(" ", ""))`.',
    ],
    solutionCode: `s = input()
print(s.replace(" ", ""))`,
    solutionExplanation:
      '`s.replace(" ", "")` replaces every space anywhere in the string with an empty string.',
  },
  {
    slug: "strings-acronym-generator",
    title: "Uppercase Acronym Builder",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription: "Build an uppercase acronym from the first letter of each word.",
    problemStatement:
      "Read a multi-word phrase `s` and print its uppercase acronym formed by taking the first letter of every word (e.g. `Application Programming Interface` -> `API`).",
    inputDescription: "A phrase of one or more words.",
    outputDescription: "Uppercase acronym string.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Take first character of each word and uppercase
`,
    testCases: [
      { id: "sx11-1", input: "Application Programming Interface", expectedOutput: "API", isHidden: false, label: "Sample Test 1" },
      { id: "sx11-2", input: "central processing unit", expectedOutput: "CPU", isHidden: false, label: "Sample Test 2" },
      { id: "sx11-3", input: "Python", expectedOutput: "P", isHidden: true, label: "Hidden Test 3" },
      { id: "sx11-4", input: "random access memory", expectedOutput: "RAM", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Split into words: `words = s.split()`.",
      "Take `w[0].upper()` for each word `w`.",
      'Join all letters using `"".join(...)`.',
      '1) `acronym = "".join(w[0].upper() for w in s.split())`, 2) `print(acronym)`.',
    ],
    solutionCode: `s = input()
acronym = "".join(w[0].upper() for w in s.split())
print(acronym)`,
    solutionExplanation:
      "`s.split()` extracts words cleanly even with extra spaces, and `w[0].upper()` collects uppercase initials.",
  },
  {
    slug: "strings-case-insensitive-prefix",
    title: "Case-Insensitive Prefix Check",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Check if a string starts with a given prefix ignoring case.",
    problemStatement:
      "Read `text` (Line 1) and `prefix` (Line 2). Print `True` if `text` starts with `prefix` ignoring uppercase/lowercase differences, otherwise `False`.",
    inputDescription: "Line 1: `text`. Line 2: `prefix`.",
    outputDescription: "`True` or `False`.",
    constraints: ["1 <= len(prefix), len(text) <= 200"],
    starterCode: `text = input()
prefix = input()

# Check startswith ignoring case
`,
    testCases: [
      { id: "sx12-1", input: "PyVision\npy", expectedOutput: "True", isHidden: false, label: "Sample Test 1" },
      { id: "sx12-2", input: "Python\njava", expectedOutput: "False", isHidden: false, label: "Sample Test 2" },
      { id: "sx12-3", input: "HELLO world\nhello", expectedOutput: "True", isHidden: true, label: "Hidden Test 3" },
      { id: "sx12-4", input: "Hi\nHello", expectedOutput: "False", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Lowercase both `text` and `prefix` first.",
      "Use `.startswith(...)` instead of slicing so short `text` won't fail.",
      "Write `print(text.lower().startswith(prefix.lower()))`.",
      "1) `print(text.lower().startswith(prefix.lower()))`.",
    ],
    solutionCode: `text = input()
prefix = input()
print(text.lower().startswith(prefix.lower()))`,
    solutionExplanation:
      "`str.startswith()` safely handles prefixes longer than `text` and returns a boolean directly.",
  },
  {
    slug: "strings-first-unique-char",
    title: "First Non-Repeating Character",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Hard",
    shortDescription: "Find the first character in a string that appears only once.",
    problemStatement:
      "Read a string `s`. Find and print the first character (from left to right) that appears exactly once in `s` (case-sensitive). If every character repeats, print `None`.",
    inputDescription: "A non-empty string `s`.",
    outputDescription: "First unique character or `None`.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Find first character with s.count(ch) == 1
`,
    testCases: [
      { id: "sx13-1", input: "swiss", expectedOutput: "w", isHidden: false, label: "Sample Test 1" },
      { id: "sx13-2", input: "aabbcc", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "sx13-3", input: "programming", expectedOutput: "p", isHidden: true, label: "Hidden Test 3" },
      { id: "sx13-4", input: "abacabad", expectedOutput: "c", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Loop `for ch in s:` in left-to-right order.",
      "Check `if s.count(ch) == 1:`.",
      "Print `ch` and `break` immediately when found; otherwise print `None` after the loop.",
      '1) Loop `for ch in s:`, 2) `if s.count(ch) == 1: ans = ch; break`, 3) `print(ans)`.',
    ],
    solutionCode: `s = input()
ans = "None"
for ch in s:
    if s.count(ch) == 1:
        ans = ch
        break
print(ans)`,
    solutionExplanation:
      "Scanning left-to-right with `s.count(ch) == 1` finds the earliest unique character and breaks early.",
  },
  {
    slug: "strings-run-length-compress",
    title: "Run-Length String Compression",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Hard",
    shortDescription: "Compress consecutive repeated characters into `<char><count>` runs.",
    problemStatement:
      "Read a non-empty string `s` of letters. Compress consecutive identical characters into `<char><count>` (for example, `aaabbc` -> `a3b2c1`, `aba` -> `a1b1a1`).",
    inputDescription: "A non-empty string `s` of letters.",
    outputDescription: "Run-length encoded string.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Count consecutive matching characters and build compressed string
`,
    testCases: [
      { id: "sx14-1", input: "aaabbc", expectedOutput: "a3b2c1", isHidden: false, label: "Sample Test 1" },
      { id: "sx14-2", input: "aba", expectedOutput: "a1b1a1", isHidden: false, label: "Sample Test 2" },
      { id: "sx14-3", input: "zzzz", expectedOutput: "z4", isHidden: true, label: "Hidden Test 3" },
      { id: "sx14-4", input: "x", expectedOutput: "x1", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Notice `aba` becomes `a1b1a1` — only CONSECUTIVE characters group together!",
      "Track `current = s[0]` and `count = 1`, then loop from index `1` to `len(s) - 1`.",
      "Whenever `s[i] == current`, increment `count`; else append `f\"{current}{count}\"`, reset `current = s[i]`, `count = 1`.",
      "Don't forget to append the final run after the loop finishes!",
    ],
    solutionCode: `s = input()
out = []
current = s[0]
count = 1
for ch in s[1:]:
    if ch == current:
        count += 1
    else:
        out.append(f"{current}{count}")
        current = ch
        count = 1
out.append(f"{current}{count}")
print("".join(out))`,
    solutionExplanation:
      "Tracking the active character run and flushing it on transitions (plus once at the end) encodes runs in a single pass.",
  },
  {
    slug: "strings-extract-digits",
    title: "Extract Only Digits From Text",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription: "Filter out all non-digit characters and print the remaining digits or `None`.",
    problemStatement:
      "Read a string `s`. Keep only digit characters (`'0'`–`'9'`) in their original order and print them as one string. If `s` contains no digits, print `None`.",
    inputDescription: "A string `s`.",
    outputDescription: "Extracted digit string or `None`.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Collect characters where ch.isdigit()
`,
    testCases: [
      { id: "sx15-1", input: "Order #409-B2", expectedOutput: "4092", isHidden: false, label: "Sample Test 1" },
      { id: "sx15-2", input: "PyVision", expectedOutput: "None", isHidden: false, label: "Sample Test 2" },
      { id: "sx15-3", input: "007", expectedOutput: "007", isHidden: true, label: "Hidden Test 3" },
      { id: "sx15-4", input: "a1b2c3", expectedOutput: "123", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep the result as a string so leading zeros like `\"007\"` are preserved!",
      "Use `digits = \"\".join(ch for ch in s if ch.isdigit())`.",
      'If `digits == ""`, print `"None"`, else print `digits`.',
      '1) `digits = "".join(ch for ch in s if ch.isdigit())`, 2) `print(digits if digits else "None")`.',
    ],
    solutionCode: `s = input()
digits = "".join(ch for ch in s if ch.isdigit())
print(digits if digits else "None")`,
    solutionExplanation:
      "Filtering with `.isdigit()` keeps exact digit order and preserves leading zeros.",
  },
  {
    slug: "strings-even-index-slice",
    title: "Every Second Character (Step Slice)",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Extract characters at even indices (0, 2, 4, ...) using step slicing.",
    problemStatement:
      "Read a non-empty string `s` and print every character at an even index (`0, 2, 4, ...`) using step slicing.",
    inputDescription: "A non-empty string `s`.",
    outputDescription: "Characters at even indices.",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()

# Print characters at indices 0, 2, 4, ...
`,
    testCases: [
      { id: "sx16-1", input: "Python", expectedOutput: "Pto", isHidden: false, label: "Sample Test 1" },
      { id: "sx16-2", input: "abcdefg", expectedOutput: "aceg", isHidden: false, label: "Sample Test 2" },
      { id: "sx16-3", input: "X", expectedOutput: "X", isHidden: true, label: "Hidden Test 3" },
      { id: "sx16-4", input: "012345", expectedOutput: "024", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Python slice syntax is `s[start:stop:step]`.",
      "Leaving `start` and `stop` empty with `step = 2` gives `s[::2]`.",
      "Write `print(s[::2])`.",
      "1) `s = input()`, 2) `print(s[::2])`.",
    ],
    solutionCode: `s = input()
print(s[::2])`,
    solutionExplanation:
      "`s[::2]` steps through the string by 2, selecting indices `0, 2, 4, ...`.",
  },
  {
    slug: "strings-isogram-check",
    title: "Isogram (No Repeated Letters)",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Medium",
    shortDescription: "Check whether all letters in a word are distinct (ignoring case).",
    problemStatement:
      "Read a word `s` (letters only). Print `Isogram` if no letter appears more than once (case-insensitive), otherwise print `Not Isogram`.",
    inputDescription: "A non-empty alphabetic word `s`.",
    outputDescription: "`Isogram` or `Not Isogram`.",
    constraints: ["1 <= len(s) <= 100", "`s` contains only letters."],
    starterCode: `s = input().lower()

# Check if all characters in s are unique
`,
    testCases: [
      { id: "sx17-1", input: "Python", expectedOutput: "Isogram", isHidden: false, label: "Sample Test 1" },
      { id: "sx17-2", input: "Programming", expectedOutput: "Not Isogram", isHidden: false, label: "Sample Test 2" },
      { id: "sx17-3", input: "Abba", expectedOutput: "Not Isogram", isHidden: true, label: "Hidden Test 3 (Case)" },
      { id: "sx17-4", input: "Lamp", expectedOutput: "Isogram", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Lowercase `s` first so `'A'` and `'a'` count as the same letter.",
      "Either check `len(set(s)) == len(s)` or check `s.count(ch) > 1` in a loop.",
      'Print `"Isogram"` when all letters are unique, else `"Not Isogram"`.',
      '1) `s = input().lower()`, 2) `print("Isogram" if len(set(s)) == len(s) else "Not Isogram")`.',
    ],
    solutionCode: `s = input().lower()
if len(set(s)) == len(s):
    print("Isogram")
else:
    print("Not Isogram")`,
    solutionExplanation:
      "`set(s)` keeps only distinct characters, so equal lengths guarantee no letter was repeated.",
  },
  {
    slug: "strings-caesar-shift-one",
    title: "Shift Each Letter Forward by 1",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Hard",
    shortDescription: "Shift every lowercase letter `'a'..'z'` forward by 1 (`'z'` wraps to `'a'`).",
    problemStatement:
      "Read a lowercase string `s`. Shift each lowercase letter (`'a'`–`'z'`) forward by 1 in the alphabet (`'a'->'b'`, ..., `'z'->'a'`). Keep spaces or non-letter characters unchanged and print the encoded string.",
    inputDescription: "A lowercase string `s`.",
    outputDescription: "Caesar-shifted string (+1).",
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input()
out = ""

# Shift 'a'..'z' forward by 1, wrap 'z' -> 'a'
`,
    testCases: [
      { id: "sx18-1", input: "abc", expectedOutput: "bcd", isHidden: false, label: "Sample Test 1" },
      { id: "sx18-2", input: "zoo!", expectedOutput: "app!", isHidden: false, label: "Sample Test 2 (Wrap z->a)" },
      { id: "sx18-3", input: "py 99", expectedOutput: "qz 99", isHidden: true, label: "Hidden Test 3" },
      { id: "sx18-4", input: "xyz", expectedOutput: "yza", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Check `if 'a' <= ch <= 'z':` before shifting.",
      "Wrap `'z'` explicitly to `'a'`, or use `chr((ord(ch) - ord('a') + 1) % 26 + ord('a'))`.",
      "Keep spaces, digits, and punctuation unchanged.",
      "1) Loop `for ch in s:`, 2) Shift `'a'..'z'` with wrap-around, 3) `print(out)`.",
    ],
    solutionCode: `s = input()
out = []
for ch in s:
    if "a" <= ch <= "z":
        shifted = chr((ord(ch) - ord("a") + 1) % 26 + ord("a"))
        out.append(shifted)
    else:
        out.append(ch)
print("".join(out))`,
    solutionExplanation:
      "Modulo 26 arithmetic on `ord(ch) - ord('a')` wraps `'z'` back around to `'a'` cleanly.",
  },
  {
    slug: "strings-word-count",
    title: "Count Words in a Sentence",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Count whitespace-separated words even with leading or extra spaces.",
    problemStatement:
      "Read a line `s` and count how many words it contains (ignoring leading, trailing, and multiple spaces between words).",
    inputDescription: "A line of text `s`.",
    outputDescription: "Integer word count.",
    constraints: ["0 <= len(s) <= 300"],
    starterCode: `s = input()

# Count words using split()
`,
    testCases: [
      { id: "sx19-1", input: "Python makes logic clear", expectedOutput: "4", isHidden: false, label: "Sample Test 1" },
      { id: "sx19-2", input: "   hello   world  ", expectedOutput: "2", isHidden: false, label: "Sample Test 2 (Extra spaces)" },
      { id: "sx19-3", input: "single", expectedOutput: "1", isHidden: true, label: "Hidden Test 3" },
      { id: "sx19-4", input: "   ", expectedOutput: "0", isHidden: true, label: "Hidden Test 4 (Blank)" },
    ],
    hints: [
      "Calling `.split(\" \")` counts empty strings on consecutive spaces!",
      "Calling `.split()` with NO arguments automatically collapses all whitespace runs.",
      "Write `print(len(s.split()))`.",
      "1) `s = input()`, 2) `print(len(s.split()))`.",
    ],
    solutionCode: `s = input()
print(len(s.split()))`,
    solutionExplanation:
      "`s.split()` without arguments strips outer whitespace and treats consecutive spaces as a single separator.",
  },
  {
    slug: "strings-ensure-ending-period",
    title: "Ensure Sentence Ends With Period",
    topic: "Strings",
    questionType: "coding",
    moduleId: 7,
    difficulty: "Easy",
    shortDescription: "Trim outer spaces and append `.` only if the sentence doesn't end with one.",
    problemStatement:
      "Read a sentence `s`. Strip surrounding whitespace. If it does not already end with `.`, append `.` to the end. Print the cleaned sentence.",
    inputDescription: "A non-empty sentence `s`.",
    outputDescription: "Trimmed sentence ending in `.`.",
    constraints: ["1 <= len(s.strip()) <= 200"],
    starterCode: `s = input().strip()

# Append "." if s does not end with "."
`,
    testCases: [
      { id: "sx20-1", input: "  Keep learning Python ", expectedOutput: "Keep learning Python.", isHidden: false, label: "Sample Test 1" },
      { id: "sx20-2", input: "Done.", expectedOutput: "Done.", isHidden: false, label: "Sample Test 2 (Already has period)" },
      { id: "sx20-3", input: "Hello world", expectedOutput: "Hello world.", isHidden: true, label: "Hidden Test 3" },
      { id: "sx20-4", input: "  Test.  ", expectedOutput: "Test.", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "First trim spaces with `s = input().strip()`.",
      'Check `if not s.endswith("."):`.',
      'Inside the `if`, append `s += "."`.',
      '1) `s = input().strip()`, 2) `if not s.endswith("."): s += "."`, 3) `print(s)`.',
    ],
    solutionCode: `s = input().strip()
if not s.endswith("."):
    s += "."
print(s)`,
    solutionExplanation:
      "Checking `.endswith(\".\")` after `.strip()` avoids adding duplicate periods.",
  },
];
