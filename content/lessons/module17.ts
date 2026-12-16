import type { LessonContent } from "./types";

export const MODULE_17_LESSONS: LessonContent[] = [
  {
    slug: "breaking-down-problems",
    moduleId: 17,
    moduleTitle: "Problem Solving & Logic Patterns",
    lessonNumber: "17.1",
    title: "Breaking Down Unfamiliar Problems",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Read problem statements carefully for Inputs, Constraints, and Output format",
      "Solve a small example by hand before writing Python syntax",
      "Decompose multi-step problems into small testable helper functions",
    ],
    explanation: {
      whatItMeans:
        "Problem decomposition means splitting an intimidating coding problem into small, obvious sub-tasks — understand inputs and outputs, work one example on paper, write pseudocode, and then code piece by piece.",
      whyItIsNeeded:
        "Jumping straight to typing syntax on an unfamiliar problem leads to tangled loops and edge-case bugs. A 60-second breakdown makes even tricky challenges straightforward.",
      howItWorks:
        "Ask four questions before coding: (1) What are the inputs and edge cases (empty list, 0, negatives)? (2) What exact output is expected? (3) How would I solve a 3-item example manually? (4) Which repeating steps become loops or functions?",
      realLifeExampleTitle: "Building IKEA Furniture",
      realLifeExample:
        "You sort the parts, read the diagram step-by-step, and assemble one shelf at a time rather than screwing random boards together.",
      keyRule:
        "Never start coding until you can trace a tiny sample input by hand and verify the output.",
    },
    visualizer: {
      type: "none",
      title: "Decomposing Second-Largest Logic",
      hinglishHint:
        "Kisi bhi naye problem ko code karne se pehle Input, Output aur ek chhota manual example paper par solve karo.",
    },
    codeExample: {
      filename: "decompose.py",
      code: `def count_vowels(text):
    vowels = set("aeiou")
    count = 0
    for ch in text.lower():
        if ch in vowels:
            count += 1
    return count

print(count_vowels("PyVision"))`,
      caption: "Sub-tasks: normalize case -> check set membership -> increment counter -> return count.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def count_vowels(text):",
        '    vowels = set("aeiou")',
        "    count = 0",
        "    for ch in text.lower():",
        "        if ch in vowels:",
        "            count += 1",
        "    return count",
        "",
        'print(count_vowels("PyVision"))',
      ],
      steps: [
        {
          line: 9,
          code: 'print(count_vowels("PyVision"))',
          variables: { text: { type: "str", value: "PyVision" } },
          output: "",
          explanation: 'Calls count_vowels("PyVision").',
          status: "running",
        },
        {
          line: 2,
          code: '    vowels = set("aeiou")',
          variables: {
            vowels: { type: "set", value: "{'a', 'e', 'i', 'o', 'u'}" },
            count: { type: "int", value: 0 },
          },
          output: "",
          explanation: "Builds fast vowel lookup set and initializes count = 0.",
          status: "running",
        },
        {
          line: 4,
          code: "    for ch in text.lower():",
          variables: {
            ch: { type: "str", value: "i" },
            count: { type: "int", value: 0 },
          },
          output: "",
          explanation: "Lowercases to 'pyvision'; skips p, y, v, then reaches first 'i'.",
          status: "running",
        },
        {
          line: 6,
          code: "            count += 1",
          variables: {
            ch: { type: "str", value: "o" },
            count: { type: "int", value: 3 },
          },
          output: "",
          explanation: "Matches 'i', 'i', and 'o' (3 vowels total).",
          status: "running",
        },
        {
          line: 9,
          code: 'print(count_vowels("PyVision"))',
          variables: {
            count: { type: "int", value: 3 },
          },
          output: "3",
          explanation: "Returns 3 and prints 3.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Break down 'count uppercase letters' into the same clean pattern.",
      starterCode: `def count_upper(text):
    total = 0
    for ch in text:
        if ch.isupper():
            total += 1
    return total

print(count_upper("PyVision Pro"))`,
    },
    quiz: [
      {
        id: "m17-l1-q1",
        question: "What should you do FIRST when given an unfamiliar coding problem?",
        options: [
          "Type nested loops immediately",
          "Clarify inputs, edge cases, expected output, and trace a small sample by hand",
          "Import every module",
          "Optimize for 1 million items before getting 3 items right",
        ],
        correctIndex: 1,
        explanation: "Understanding the contract and hand-tracing a tiny sample prevents false starts.",
      },
      {
        id: "m17-l1-q2",
        question: "Why normalize text with .lower() before checking vowels?",
        options: [
          "Because Python cannot store uppercase letters",
          "So 'A' and 'a' are handled uniformly without duplicating conditions",
          "To make the string shorter",
          "To sort the characters",
        ],
        correctIndex: 1,
        explanation: "Case normalization shrinks the vowel check to 5 lowercase letters.",
      },
    ],
    practiceExercises: [
      {
        id: "m17-l1-p1",
        title: "Sum Only Positive Numbers",
        difficulty: "Easy",
        prompt: "Write sum_positive(nums) returning the sum of elements > 0. Test on [-4, 5, 0, 7, -1].",
        starterCode: `def sum_positive(nums):
    total = 0
    for n in nums:
        if n > 0:
            total += n
    return total

print(sum_positive([-4, 5, 0, 7, -1]))`,
        hint: "Filter with if n > 0: inside the loop.",
        expectedOutputExample: "12",
        sampleSolution: `def sum_positive(nums):
    total = 0
    for n in nums:
        if n > 0:
            total += n
    return total

print(sum_positive([-4, 5, 0, 7, -1]))`,
      },
    ],
    summary: [
      "Identify inputs, constraints, and edge cases before coding.",
      "Solve a small 3-element sample by hand first.",
      "Break large tasks into small, readable helper steps.",
    ],
  },
  {
    slug: "common-logic-patterns",
    moduleId: 17,
    moduleTitle: "Problem Solving & Logic Patterns",
    lessonNumber: "17.2",
    title: "Counters, Accumulators & Flags",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Recognize and combine the big three loop patterns: Counter, Accumulator, and Boolean Flag",
      "Use Frequency Maps (dictionaries) to count occurrences cleanly",
      "Trace pattern printing loops using row and column relationships",
    ],
    explanation: {
      whatItMeans:
        "Most beginner and interview logic challenges boil down to a handful of reusable patterns: Counters (count += 1), Accumulators (total += x), Best-So-Far trackers (best = x), and Flags (found = True).",
      whyItIsNeeded:
        "Once you recognize these building blocks, new problems stop feeling like blank-page puzzles — you simply recognize which pattern fits.",
      howItWorks:
        "Initialize the state BEFORE the loop (count = 0, total = 0, found = False), update it selectively INSIDE the loop, and inspect or return it AFTER the loop (or break early once a flag flips True).",
      realLifeExampleTitle: "Cricket Over Tracker",
      realLifeExample:
        "Runs per over use an accumulator (runs += ball_runs), wickets use a counter (wickets += 1), and checking whether a six was hit uses a boolean flag (hit_six = True).",
      keyRule:
        "Always initialize counters, accumulators, and flags BEFORE the loop starts — never reset them inside the loop by mistake.",
    },
    visualizer: {
      type: "none",
      title: "Counter, Accumulator & Early-Exit Flag",
      hinglishHint:
        "Counter ginti rakhta hai, Accumulator sum/product jorta hai, aur Flag True/False status track karta hai.",
    },
    codeExample: {
      filename: "logic_patterns.py",
      code: `nums = [4, 7, 2, 9, 6]
even_sum = 0
has_nine = False

for n in nums:
    if n % 2 == 0:
        even_sum += n
    if n == 9:
        has_nine = True

print("Even sum:", even_sum)
print("Has 9:", has_nine)`,
      caption: "Combines an accumulator (even_sum) and a boolean flag (has_nine) in one pass.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "nums = [4, 7, 2, 9, 6]",
        "even_sum = 0",
        "has_nine = False",
        "",
        "for n in nums:",
        "    if n % 2 == 0:",
        "        even_sum += n",
        "    if n == 9:",
        "        has_nine = True",
        "",
        'print("Even sum:", even_sum)',
        'print("Has 9:", has_nine)',
      ],
      steps: [
        {
          line: 1,
          code: "nums = [4, 7, 2, 9, 6]",
          variables: {
            nums: { type: "list", value: "[4, 7, 2, 9, 6]" },
            even_sum: { type: "int", value: 0 },
            has_nine: { type: "bool", value: false },
          },
          output: "",
          explanation: "Initializes list, accumulator even_sum = 0, and flag has_nine = False.",
          status: "running",
        },
        {
          line: 7,
          code: "        even_sum += n",
          variables: {
            n: { type: "int", value: 4 },
            even_sum: { type: "int", value: 4 },
          },
          output: "",
          explanation: "n = 4 is even -> even_sum becomes 4.",
          status: "running",
        },
        {
          line: 7,
          code: "        even_sum += n",
          variables: {
            n: { type: "int", value: 2 },
            even_sum: { type: "int", value: 6 },
          },
          output: "",
          explanation: "Skips 7 (odd), then n = 2 adds 2 -> even_sum becomes 6.",
          status: "running",
        },
        {
          line: 9,
          code: "        has_nine = True",
          variables: {
            n: { type: "int", value: 9 },
            has_nine: { type: "bool", value: true },
          },
          output: "",
          explanation: "n = 9 flips boolean flag has_nine to True.",
          status: "running",
        },
        {
          line: 7,
          code: "        even_sum += n",
          variables: {
            n: { type: "int", value: 6 },
            even_sum: { type: "int", value: 12 },
            has_nine: { type: "bool", value: true },
          },
          output: "",
          explanation: "n = 6 is even -> even_sum becomes 12.",
          status: "running",
        },
        {
          line: 11,
          code: 'print("Even sum:", even_sum)',
          variables: {
            even_sum: { type: "int", value: 12 },
            has_nine: { type: "bool", value: true },
          },
          output: "Even sum: 12",
          explanation: "Prints final accumulated sum of even numbers.",
          status: "running",
        },
        {
          line: 12,
          code: 'print("Has 9:", has_nine)',
          variables: {
            even_sum: { type: "int", value: 12 },
            has_nine: { type: "bool", value: true },
          },
          output: "Even sum: 12\nHas 9: True",
          explanation: "Prints boolean flag state.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Print a 4-row right triangle of stars using a nested or string-multiplication loop pattern.",
      starterCode: `for row in range(1, 5):
    print("*" * row)`,
    },
    quiz: [
      {
        id: "m17-l2-q1",
        question: "Why is setting has_nine = False inside the for loop a bug?",
        options: [
          "False is not valid inside loops",
          "It erases True on the next iteration if a later item is not 9",
          "It causes SyntaxError",
          "It doubles the loop count",
        ],
        correctIndex: 1,
        explanation: "Re-initializing a flag inside the loop wipes out discoveries from earlier elements.",
      },
      {
        id: "m17-l2-q2",
        question: "Which initial value should a multiplicative accumulator (product *= n) start at?",
        options: ["0", "1", "-1", "None"],
        correctIndex: 1,
        explanation: "Multiplying by 0 always produces 0; multiplicative accumulators start at 1.",
      },
    ],
    practiceExercises: [
      {
        id: "m17-l2-p1",
        title: "Frequency Counter Dictionary",
        difficulty: "Medium",
        prompt: "Count character frequencies in 'banana' using a dict and print sorted keys with counts.",
        starterCode: `word = "banana"
freq = {}
for ch in word:
    freq[ch] = freq.get(ch, 0) + 1

for k in sorted(freq):
    print(k, freq[k])`,
        hint: "Use freq[ch] = freq.get(ch, 0) + 1.",
        expectedOutputExample: "a 3\nb 1\nn 2",
        sampleSolution: `word = "banana"
freq = {}
for ch in word:
    freq[ch] = freq.get(ch, 0) + 1

for k in sorted(freq):
    print(k, freq[k])`,
      },
    ],
    summary: [
      "Counters (count += 1), accumulators (total += x), and flags (found = True) solve most loop problems.",
      "Always initialize state variables before the loop, not inside it.",
      "Additive accumulators start at 0; multiplicative ones start at 1.",
    ],
  },
  {
    slug: "dry-running-code",
    moduleId: 17,
    moduleTitle: "Problem Solving & Logic Patterns",
    lessonNumber: "17.3",
    title: "Tracing & Dry-Running Code",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Build a hand-drawn trace table tracking step, variables, condition, and output",
      "Predict loop output accurately without running the interpreter",
      "Spot subtle state-update bugs during dry-runs (e.g. swap order or off-by-one)",
    ],
    explanation: {
      whatItMeans:
        "Dry-running means stepping through code manually line by line as if you were Python itself, writing down every variable change in a trace table before pressing Run.",
      whyItIsNeeded:
        "Interviews, exams, and tough debugging sessions demand reading unfamiliar code and knowing what it prints — without trial-and-error guessing.",
      howItWorks:
        "Draw columns for Line, Variables (e.g. i, a, b), Condition result, and Printed Output. Update one column per line executed; never jump ahead or assume what a variable holds from memory.",
      realLifeExampleTitle: "PyVision Visualizer on Paper",
      realLifeExample:
        "Every step card in PyVision's Execution Visualizer IS a clean trace table! Practicing dry-runs trains your brain to run that same visualizer mentally.",
      keyRule:
        "Update variable values one statement at a time — never update two variables simultaneously in your head unless using tuple unpacking (a, b = b, a).",
    },
    visualizer: {
      type: "none",
      title: "Trace Table for Two-Variable Swap / Fibonacci",
      hinglishHint:
        "Dry-run ka matlab hai bina run button dabaye paper par har line ke baad variables ki updated value likhna.",
    },
    codeExample: {
      filename: "dry_run.py",
      code: `a, b = 0, 1
for step in range(4):
    print(a, end=" ")
    a, b = b, a + b`,
      caption: "Tuple assignment updates a and b simultaneously at each iteration of the trace table.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "a, b = 0, 1",
        "for step in range(4):",
        '    print(a, end=" ")',
        "    a, b = b, a + b",
      ],
      steps: [
        {
          line: 1,
          code: "a, b = 0, 1",
          variables: {
            a: { type: "int", value: 0 },
            b: { type: "int", value: 1 },
          },
          output: "",
          explanation: "Initializes a = 0, b = 1.",
          status: "running",
        },
        {
          line: 3,
          code: '    print(a, end=" ")',
          variables: {
            step: { type: "int", value: 0 },
            a: { type: "int", value: 0 },
            b: { type: "int", value: 1 },
          },
          output: "0 ",
          explanation: "step=0: prints 0; next line sets a, b = 1, 1.",
          status: "running",
        },
        {
          line: 4,
          code: "    a, b = b, a + b",
          variables: {
            step: { type: "int", value: 0 },
            a: { type: "int", value: 1 },
            b: { type: "int", value: 1 },
          },
          output: "0 ",
          explanation: "Simultaneous unpack: a becomes 1, b becomes 0 + 1 = 1.",
          status: "running",
        },
        {
          line: 3,
          code: '    print(a, end=" ")',
          variables: {
            step: { type: "int", value: 1 },
            a: { type: "int", value: 1 },
            b: { type: "int", value: 1 },
          },
          output: "0 1 ",
          explanation: "step=1: prints 1; then a, b updates to 1, 2.",
          status: "running",
        },
        {
          line: 3,
          code: '    print(a, end=" ")',
          variables: {
            step: { type: "int", value: 2 },
            a: { type: "int", value: 1 },
            b: { type: "int", value: 2 },
          },
          output: "0 1 1 ",
          explanation: "step=2: prints 1; then a, b updates to 2, 3.",
          status: "running",
        },
        {
          line: 4,
          code: "    a, b = b, a + b",
          variables: {
            step: { type: "int", value: 3 },
            a: { type: "int", value: 3 },
            b: { type: "int", value: 5 },
          },
          output: "0 1 1 2 ",
          explanation: "step=3: prints 2, then updates a=3, b=5 and loop finishes.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Predict the output on paper first, then run this loop to verify your trace.",
      starterCode: `x = 1
for i in range(1, 5):
    if i % 2 == 0:
        x += i
    else:
        x *= i
print("Final x:", x)`,
    },
    quiz: [
      {
        id: "m17-l3-q1",
        question: "If a = 2 and b = 5, what are a and b after two separate lines a = b; b = a + b vs a, b = b, a + b?",
        options: [
          "Both produce a=5, b=7",
          "Separate lines produce a=5, b=10; tuple unpacking produces a=5, b=7",
          "Both produce a=5, b=10",
          "Tuple unpacking raises an error",
        ],
        correctIndex: 1,
        explanation: "Tuple unpacking evaluates the entire right-hand side (b=5, a+b=7) before reassigning.",
      },
      {
        id: "m17-l3-q2",
        question: "In a dry-run table, what does range(2, 6) iterate over?",
        options: ["2, 3, 4, 5, 6", "2, 3, 4, 5", "3, 4, 5", "2, 4, 6"],
        correctIndex: 1,
        explanation: "range(start, stop) includes start and excludes stop.",
      },
    ],
    practiceExercises: [
      {
        id: "m17-l3-p1",
        title: "Verify Your Dry Run",
        difficulty: "Medium",
        prompt: "Dry-run this loop first, then complete print(total) for nums = [3, 1, 4, 2].",
        starterCode: `nums = [3, 1, 4, 2]
total = 0
for idx, val in enumerate(nums):
    if idx % 2 == 0:
        total += val
    else:
        total -= val
print(total)`,
        hint: "+3 (idx 0) - 1 (idx 1) + 4 (idx 2) - 2 (idx 3) = 4.",
        expectedOutputExample: "4",
        sampleSolution: `nums = [3, 1, 4, 2]
total = 0
for idx, val in enumerate(nums):
    if idx % 2 == 0:
        total += val
    else:
        total -= val
print(total)`,
      },
    ],
    summary: [
      "Dry-running builds a line-by-line trace table of variables and output.",
      "Always evaluate the right-hand side completely before updating variables.",
      "Dry-runs catch subtle ordering, range, and edge-case bugs instantly.",
    ],
  },
];
