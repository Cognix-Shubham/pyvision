import type { LessonContent } from "./types";

export const MODULE_9_LESSONS: LessonContent[] = [
  {
    slug: "immutable-tuples",
    moduleId: 9,
    moduleTitle: "Tuples & Sets",
    lessonNumber: "9.1",
    title: "Immutable Tuples",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Create fixed sequences using parentheses `(a, b, c)` and trailing commas `(x,)`",
      "Understand why tuples cannot be modified in place after creation",
      "Read tuple items using indexing, slicing, and `len()`",
    ],
    explanation: {
      whatItMeans:
        "A tuple is an ordered collection just like a list, except once created it cannot be changed (it is immutable). Tuples are written with parentheses, such as `point = (10, 20)`.",
      whyItIsNeeded:
        "Some data should stay fixed—like `(latitude, longitude)`, RGB color codes `(255, 128, 0)`, or days of the week. Tuples prevent accidental edits.",
      howItWorks:
        "You can read elements with `t[0]`, slice `t[1:3]`, and check `len(t)`, just like lists. If you try `t[0] = 99`, Python raises a `TypeError` to protect the data.",
      realLifeExampleTitle: "Laminated ID Card",
      realLifeExample:
        "A list is like a whiteboard you can erase and rewrite. A tuple is like a laminated ID card—you can read all its details anytime, but nobody can casually change them.",
      keyRule:
        "A 1-element tuple MUST include a trailing comma: `(5,)` is a tuple, whereas `(5)` is just the integer `5`.",
    },
    visualizer: {
      type: "concept",
      title: "Immutable Tuple Execution Trace",
      hinglishHint: "Step through how Python creates a tuple and reads elements without modifying it.",
    },
    codeExample: {
      filename: "immutable_tuples.py",
      code: `coords = (12, 24, 36)
first = coords[0]
last = coords[-1]
print(first, last, len(coords))`,
      caption: "Creating a tuple and reading its endpoints and length.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "coords = (12, 24, 36)",
        "first = coords[0]",
        "last = coords[-1]",
        "print(first, last, len(coords))",
      ],
      steps: [
        {
          line: 1,
          code: "coords = (12, 24, 36)",
          variables: { coords: { type: "tuple", value: "(12, 24, 36)" } },
          output: "",
          explanation: "Created an immutable tuple coords with 3 integers.",
          status: "running",
        },
        {
          line: 2,
          code: "first = coords[0]",
          variables: { coords: { type: "tuple", value: "(12, 24, 36)" }, first: { type: "int", value: 12 } },
          output: "",
          explanation: "Read index 0 -> 12.",
          status: "running",
        },
        {
          line: 3,
          code: "last = coords[-1]",
          variables: { first: { type: "int", value: 12 }, last: { type: "int", value: 36 } },
          output: "",
          explanation: "Read index -1 -> 36.",
          status: "running",
        },
        {
          line: 4,
          code: "print(first, last, len(coords))",
          variables: { first: { type: "int", value: 12 }, last: { type: "int", value: 36 } },
          output: "12 36 3",
          explanation: "Printed first, last, and tuple length.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Create a 1-element tuple `(42,)` and check its type and length.",
      starterCode: `single = (42,)
print(type(single).__name__, len(single), single[0])`,
    },
    quiz: [
      {
        id: "q1-9-1",
        question: "Which of these creates a 1-element tuple in Python?",
        options: ["(7)", "[7]", "(7,)", "{7}"],
        correctIndex: 2,
        explanation: "A trailing comma `(7,)` is required to make a single-element tuple.",
      },
      {
        id: "q2-9-1",
        question: "What happens if you run `t = (1, 2); t[0] = 9`?",
        options: ["t becomes (9, 2)", "TypeError is raised", "t becomes [9, 2]", "Nothing happens"],
        correctIndex: 1,
        explanation: "Tuples are immutable, so item assignment raises a `TypeError`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-9-1-1",
        title: "RGB Color Tuple",
        difficulty: "Easy",
        prompt: "Create a tuple `rgb = (255, 128, 0)` and print the middle value.",
        starterCode: "rgb = (255, 128, 0)\n# print middle value\n",
        hint: "Use `print(rgb[1])`.",
        expectedOutputExample: "128",
        sampleSolution: "rgb = (255, 128, 0)\nprint(rgb[1])",
      },
      {
        id: "ex-9-1-2",
        title: "Single-Item Tuple",
        difficulty: "Medium",
        prompt: "Create a single-element tuple holding `'Python'` and print `len(t)`.",
        starterCode: "t = ('Python',)\n",
        hint: "Print `len(t)` after creating `('Python',)`.",
        expectedOutputExample: "1",
        sampleSolution: "t = ('Python',)\nprint(len(t))",
      },
      {
        id: "ex-9-1-3",
        title: "Tuple Slicing",
        difficulty: "Challenge",
        prompt: "Slice `nums = (10, 20, 30, 40, 50)` to print `(20, 30, 40)`.",
        starterCode: "nums = (10, 20, 30, 40, 50)\n",
        hint: "Use `nums[1:4]`.",
        expectedOutputExample: "(20, 30, 40)",
        sampleSolution: "nums = (10, 20, 30, 40, 50)\nprint(nums[1:4])",
      },
    ],
    summary: [
      "Tuples are ordered, immutable sequences created with commas and parentheses.",
      "Single-element tuples require a trailing comma like `(5,)`.",
      "Use tuples for fixed records like coordinates or RGB colors.",
    ],
  },
  {
    slug: "tuple-unpacking",
    moduleId: 9,
    moduleTitle: "Tuples & Sets",
    lessonNumber: "9.2",
    title: "Tuple Unpacking",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Unpack tuple values into named variables in one clean assignment",
      "Swap two variables cleanly using `a, b = b, a`",
      "Capture remaining items using starred unpacking (`first, *rest`)",
    ],
    explanation: {
      whatItMeans:
        "Tuple unpacking lets you extract multiple values from a tuple directly into separate variables on the left side of `=`, like `x, y = (10, 20)`.",
      whyItIsNeeded:
        "Instead of writing `x = point[0]` and `y = point[1]`, unpacking gives every position a clear, readable variable name in a single line.",
      howItWorks:
        "Python matches variables left-to-right against the tuple elements. Adding `*` before one variable (like `first, *rest`) collects any extra elements into a list.",
      realLifeExampleTitle: "Unpacking a Lunch Box",
      realLifeExample:
        "A packed lunch box `(sandwich, juice, apple)` can be unpacked in one go onto your desk: `main, drink, fruit = lunch_box`.",
      keyRule:
        "The number of target variables must match the tuple length unless one variable has a `*` prefix.",
    },
    visualizer: {
      type: "concept",
      title: "Tuple Packing & Unpacking Trace",
      hinglishHint: "Watch how variables receive values from a tuple and swap in one step.",
    },
    codeExample: {
      filename: "tuple_unpack.py",
      code: `point = (15, 30)
x, y = point
x, y = y, x
print(x, y)`,
      caption: "Unpacking a point tuple and swapping x and y without a temp variable.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: ["point = (15, 30)", "x, y = point", "x, y = y, x", "print(x, y)"],
      steps: [
        {
          line: 1,
          code: "point = (15, 30)",
          variables: { point: { type: "tuple", value: "(15, 30)" } },
          output: "",
          explanation: "Packed (15, 30) into point.",
          status: "running",
        },
        {
          line: 2,
          code: "x, y = point",
          variables: { x: { type: "int", value: 15 }, y: { type: "int", value: 30 } },
          output: "",
          explanation: "Unpacked 15 into x and 30 into y.",
          status: "running",
        },
        {
          line: 3,
          code: "x, y = y, x",
          variables: { x: { type: "int", value: 30 }, y: { type: "int", value: 15 } },
          output: "",
          explanation: "Swapped x and y cleanly using tuple packing/unpacking.",
          status: "running",
        },
        {
          line: 4,
          code: "print(x, y)",
          variables: { x: { type: "int", value: 30 }, y: { type: "int", value: 15 } },
          output: "30 15",
          explanation: "Printed swapped values 30 and 15.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Unpack the first element and the rest using `*others`.",
      starterCode: `scores = (95, 88, 76, 82)
top, *others = scores
print("Top:", top, "Others:", others)`,
    },
    quiz: [
      {
        id: "q1-9-2",
        question: "After `a, b = 3, 8` and `a, b = b, a`, what are `a` and `b`?",
        options: ["3 and 8", "8 and 3", "8 and 8", "Error"],
        correctIndex: 1,
        explanation: "`a, b = b, a` swaps both values simultaneously.",
      },
      {
        id: "q2-9-2",
        question: "In `head, *tail = (10, 20, 30, 40)`, what is `tail`?",
        options: ["(20, 30, 40)", "[20, 30, 40]", "40", "20"],
        correctIndex: 1,
        explanation: "Starred unpacking always collects remaining elements into a `list`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-9-2-1",
        title: "Unpack Date Tuple",
        difficulty: "Easy",
        prompt: "Unpack `date = (16, 'Dec', 2026)` into `day, month, year` and print `year`.",
        starterCode: "date = (16, 'Dec', 2026)\n",
        hint: "Write `day, month, year = date`.",
        expectedOutputExample: "2026",
        sampleSolution: "date = (16, 'Dec', 2026)\nday, month, year = date\nprint(year)",
      },
      {
        id: "ex-9-2-2",
        title: "One-Line Swap",
        difficulty: "Medium",
        prompt: "Swap `p = 'Left'` and `q = 'Right'` using tuple unpacking and print `p, q`.",
        starterCode: "p = 'Left'\nq = 'Right'\n",
        hint: "Use `p, q = q, p`.",
        expectedOutputExample: "Right Left",
        sampleSolution: "p = 'Left'\nq = 'Right'\np, q = q, p\nprint(p, q)",
      },
      {
        id: "ex-9-2-3",
        title: "Middle Star Unpacking",
        difficulty: "Challenge",
        prompt: "Unpack `(1, 2, 3, 4, 5)` into `first, *mid, last` and print `sum(mid)`.",
        starterCode: "nums = (1, 2, 3, 4, 5)\n",
        hint: "`first, *mid, last = nums`, then `print(sum(mid))`.",
        expectedOutputExample: "9",
        sampleSolution: "nums = (1, 2, 3, 4, 5)\nfirst, *mid, last = nums\nprint(sum(mid))",
      },
    ],
    summary: [
      "Unpacking assigns tuple elements directly to readable variable names.",
      "`a, b = b, a` swaps variables without a temporary variable.",
      "`*rest` gathers remaining unpacked items into a list.",
    ],
  },
  {
    slug: "sets-unique-items",
    moduleId: 9,
    moduleTitle: "Tuples & Sets",
    lessonNumber: "9.3",
    title: "Unique Collections with Sets",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Create sets with `{...}` or `set()` to eliminate duplicates automatically",
      "Add items with `.add()` and safely remove items with `.discard()`",
      "Check membership quickly using `in`",
    ],
    explanation: {
      whatItMeans:
        "A set is an unordered collection of **unique** items written with curly braces, like `{10, 20, 30}`. Any duplicate value is automatically dropped.",
      whyItIsNeeded:
        "When tracking unique visitors, tags, or roll numbers, sets remove duplicates automatically and check `x in my_set` much faster than lists.",
      howItWorks:
        "Sets use hashing under the hood, so they have no index positions (`s[0]` fails) and do not preserve insertion order. Use `set()`—never `{}`—to create an empty set.",
      realLifeExampleTitle: "Guest Attendance Stamp",
      realLifeExample:
        "Even if the same guest walks past a scanner 5 times, a unique attendance list only counts that guest once.",
      keyRule:
        "`{}` creates an empty dictionary, NOT a set! Always write `set()` for an empty set, and use `.discard()` when an item might be missing.",
    },
    visualizer: {
      type: "concept",
      title: "Set Deduplication Trace",
      hinglishHint: "See how duplicate elements collapse automatically when placed into a set.",
    },
    codeExample: {
      filename: "sets_unique.py",
      code: `tags = {"python", "loops", "python"}
tags.add("sets")
tags.discard("missing")
print(len(tags), "sets" in tags)`,
      caption: "Deduplicating items, adding a new tag, and safely discarding a missing one.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'tags = {"python", "loops", "python"}',
        'tags.add("sets")',
        'tags.discard("missing")',
        'print(len(tags), "sets" in tags)',
      ],
      steps: [
        {
          line: 1,
          code: 'tags = {"python", "loops", "python"}',
          variables: { tags: { type: "set", value: "{'python', 'loops'}" } },
          output: "",
          explanation: "Duplicate 'python' was automatically removed.",
          status: "running",
        },
        {
          line: 2,
          code: 'tags.add("sets")',
          variables: { tags: { type: "set", value: "{'python', 'loops', 'sets'}" } },
          output: "",
          explanation: "Added 'sets' to the set.",
          status: "running",
        },
        {
          line: 3,
          code: 'tags.discard("missing")',
          variables: { tags: { type: "set", value: "{'python', 'loops', 'sets'}" } },
          output: "",
          explanation: "discard() safely did nothing because 'missing' was absent.",
          status: "running",
        },
        {
          line: 4,
          code: 'print(len(tags), "sets" in tags)',
          variables: { tags: { type: "set", value: "{'python', 'loops', 'sets'}" } },
          output: "3 True",
          explanation: "Printed set size 3 and membership True.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Convert a list with duplicates into a set and print the sorted unique values.",
      starterCode: `nums = [4, 2, 4, 1, 2, 5]
unique = set(nums)
print(sorted(unique))`,
    },
    quiz: [
      {
        id: "q1-9-3",
        question: "How do you create an empty set in Python?",
        options: ["{}", "set()", "[]", "()"],
        correctIndex: 1,
        explanation: "`{}` creates an empty dictionary; `set()` creates an empty set.",
      },
      {
        id: "q2-9-3",
        question: "Which method removes an item without raising `KeyError` if it is absent?",
        options: ["remove()", "discard()", "pop()", "delete()"],
        correctIndex: 1,
        explanation: "`discard(x)` safely does nothing if `x` is not in the set.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-9-3-1",
        title: "Count Unique Colors",
        difficulty: "Easy",
        prompt: "Convert `['red', 'blue', 'red', 'green']` to a set and print `len(...)`.",
        starterCode: "colors = ['red', 'blue', 'red', 'green']\n",
        hint: "Use `print(len(set(colors)))`.",
        expectedOutputExample: "3",
        sampleSolution: "colors = ['red', 'blue', 'red', 'green']\nprint(len(set(colors)))",
      },
      {
        id: "ex-9-3-2",
        title: "Safe Discard",
        difficulty: "Medium",
        prompt: "Start with `s = {10, 20}`, safely discard `99`, add `30`, and print `sorted(s)`.",
        starterCode: "s = {10, 20}\n",
        hint: "Call `s.discard(99)` and `s.add(30)`.",
        expectedOutputExample: "[10, 20, 30]",
        sampleSolution: "s = {10, 20}\ns.discard(99)\ns.add(30)\nprint(sorted(s))",
      },
      {
        id: "ex-9-3-3",
        title: "Check Empty Set Type",
        difficulty: "Challenge",
        prompt: "Create an empty set `empty` and print `type(empty).__name__`.",
        starterCode: "empty = set()\n",
        hint: "Print `type(empty).__name__`.",
        expectedOutputExample: "set",
        sampleSolution: "empty = set()\nprint(type(empty).__name__)",
      },
    ],
    summary: [
      "Sets store unique, unordered, hashable elements.",
      "Use `set()`—not `{}`—for an empty set.",
      "Prefer `.discard()` over `.remove()` when an item might not exist.",
    ],
  },
  {
    slug: "set-operations",
    moduleId: 9,
    moduleTitle: "Tuples & Sets",
    lessonNumber: "9.4",
    title: "Set Operations (Union & Intersection)",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Combine sets with union (`a | b`)",
      "Find overlapping elements with intersection (`a & b`)",
      "Find exclusive items with difference (`a - b`) and symmetric difference (`a ^ b`)",
    ],
    explanation: {
      whatItMeans:
        "Set operations compare two groups cleanly: union (`|`) combines all items, intersection (`&`) keeps items in both, difference (`-`) keeps items only in the first, and `^` keeps items in one or the other (not both).",
      whyItIsNeeded:
        "Finding mutual friends, missing skills, or overlapping schedules takes nested loops with lists, but a single operator with sets.",
      howItWorks:
        "Both operators (`|`, `&`, `-`, `^`) and named methods (`.union()`, `.intersection()`, `.difference()`) return a new set without modifying the originals.",
      realLifeExampleTitle: "Two Class Rosters",
      realLifeExample:
        "If Python Club has `{Aarav, Riya}` and AI Club has `{Riya, Kabir}`, intersection `&` finds `{Riya}` (in both clubs) while `|` lists all 3 students.",
      keyRule:
        "Remember: `|` = OR (either), `&` = AND (both), `-` = ONLY IN FIRST, `^` = EXACTLY ONE.",
    },
    visualizer: {
      type: "concept",
      title: "Set Operations Trace",
      hinglishHint: "Watch how union, intersection, and difference combine two sets.",
    },
    codeExample: {
      filename: "set_ops.py",
      code: `a = {1, 2, 3}
b = {3, 4, 5}
both = sorted(a & b)
only_a = sorted(a - b)
print(both, only_a)`,
      caption: "Computing sorted intersection and difference of two sets.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "a = {1, 2, 3}",
        "b = {3, 4, 5}",
        "both = sorted(a & b)",
        "only_a = sorted(a - b)",
        "print(both, only_a)",
      ],
      steps: [
        {
          line: 1,
          code: "a = {1, 2, 3}",
          variables: { a: { type: "set", value: "{1, 2, 3}" } },
          output: "",
          explanation: "Created set a.",
          status: "running",
        },
        {
          line: 2,
          code: "b = {3, 4, 5}",
          variables: { b: { type: "set", value: "{3, 4, 5}" } },
          output: "",
          explanation: "Created set b.",
          status: "running",
        },
        {
          line: 3,
          code: "both = sorted(a & b)",
          variables: { both: { type: "list", value: "[3]" } },
          output: "",
          explanation: "Intersection a & b found common element 3.",
          status: "running",
        },
        {
          line: 4,
          code: "only_a = sorted(a - b)",
          variables: { only_a: { type: "list", value: "[1, 2]" } },
          output: "",
          explanation: "Difference a - b kept elements exclusive to a.",
          status: "running",
        },
        {
          line: 5,
          code: "print(both, only_a)",
          variables: { both: { type: "list", value: "[3]" }, only_a: { type: "list", value: "[1, 2]" } },
          output: "[3] [1, 2]",
          explanation: "Printed both lists.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Find the symmetric difference `a ^ b` of two sets and print it sorted.",
      starterCode: `a = {10, 20, 30}
b = {20, 40}
print(sorted(a ^ b))`,
    },
    quiz: [
      {
        id: "q1-9-4",
        question: "What does `{1, 2, 3} & {2, 3, 4}` evaluate to?",
        options: ["{1, 4}", "{2, 3}", "{1, 2, 3, 4}", "{1}"],
        correctIndex: 1,
        explanation: "`&` computes the intersection (elements present in both sets).",
      },
      {
        id: "q2-9-4",
        question: "Which expression gives elements in `x` that are NOT in `y`?",
        options: ["x | y", "x & y", "x - y", "x ^ y"],
        correctIndex: 2,
        explanation: "`x - y` is the set difference.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-9-4-1",
        title: "Club Union",
        difficulty: "Easy",
        prompt: "Print `sorted(c1 | c2)` for `c1 = {1, 2}` and `c2 = {2, 3}`.",
        starterCode: "c1 = {1, 2}\nc2 = {2, 3}\n",
        hint: "Use `print(sorted(c1 | c2))`.",
        expectedOutputExample: "[1, 2, 3]",
        sampleSolution: "c1 = {1, 2}\nc2 = {2, 3}\nprint(sorted(c1 | c2))",
      },
      {
        id: "ex-9-4-2",
        title: "Mutual Skills",
        difficulty: "Medium",
        prompt: "Print sorted common items between `{'py', 'sql'}` and `{'js', 'py'}`.",
        starterCode: "s1 = {'py', 'sql'}\ns2 = {'js', 'py'}\n",
        hint: "Use `sorted(s1 & s2)`.",
        expectedOutputExample: "['py']",
        sampleSolution: "s1 = {'py', 'sql'}\ns2 = {'js', 'py'}\nprint(sorted(s1 & s2))",
      },
      {
        id: "ex-9-4-3",
        title: "Exclusive Elements",
        difficulty: "Challenge",
        prompt: "Print `sorted(a ^ b)` for `a = {5, 6, 7}` and `b = {6, 7, 8}`.",
        starterCode: "a = {5, 6, 7}\nb = {6, 7, 8}\n",
        hint: "`a ^ b` keeps `{5, 8}`.",
        expectedOutputExample: "[5, 8]",
        sampleSolution: "a = {5, 6, 7}\nb = {6, 7, 8}\nprint(sorted(a ^ b))",
      },
    ],
    summary: [
      "`a | b` merges both sets; `a & b` finds shared elements.",
      "`a - b` keeps items only in `a`; `a ^ b` keeps items in exactly one set.",
      "Wrap set output in `sorted(...)` when deterministic ordering is needed.",
    ],
  },
];
