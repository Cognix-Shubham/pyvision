import type { LessonContent } from "./types";

export const MODULE_8_LESSONS: LessonContent[] = [
  {
    slug: "creating-and-indexing-lists",
    moduleId: 8,
    moduleTitle: "Lists & Collections Basics",
    lessonNumber: "8.1",
    title: "Creating & Indexing Lists",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Store multiple ordered values inside square brackets `[...]`",
      "Read items by positive (`nums[0]`) and negative (`nums[-1]`) index",
      "Measure list size using `len(nums)` and update an item in place",
    ],
    explanation: {
      whatItMeans:
        "A list is an ordered, changeable container that holds multiple values inside one variable, written with square brackets like `[10, 20, 30]`.",
      whyItIsNeeded:
        "Creating 50 variables `score1`, `score2`, ... `score50` is painful. With a list `scores = [...]`, one variable holds all 50 values cleanly in order.",
      howItWorks:
        "Each slot in a list has an index starting from `0` (and `-1` from the end). Unlike strings, lists are mutable—you can replace slot `0` directly with `nums[0] = 99`.",
      realLifeExampleTitle: "Numbered Locker Row",
      realLifeExample:
        "Think of a school locker row: Locker `[0]` holds Shoes, Locker `[1]` holds Books, Locker `[2]` holds Lunch. Each locker keeps its order and you can swap what is inside any locker anytime.",
      keyRule:
        "Lists use `0`-based indexing (`nums[0]` is first, `nums[-1]` is last), and `len(nums)` tells you the total number of items.",
    },
    visualizer: {
      type: "list",
      listPreset: "create-index",
      title: "Interactive List Memory Slot Visualizer",
      hinglishHint:
        "Edit the comma-separated numbers and step through positive and negative indexing.",
    },
    codeExample: {
      filename: "lists_intro.py",
      code: `nums = [30, 10, 40, 20]
first = nums[0]
last = nums[-1]
print(first, last, len(nums))`,
      caption: "Accessing the first item, last item, and length of a list.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "nums = [30, 10, 40, 20]",
        "first = nums[0]",
        "last = nums[-1]",
        "print(first, last, len(nums))",
      ],
      steps: [
        {
          line: 1,
          code: "nums = [30, 10, 40, 20]",
          variables: { nums: { type: "list", value: "[30, 10, 40, 20]" } },
          output: "",
          explanation: "Created list nums with 4 ordered numbers.",
          status: "running",
        },
        {
          line: 2,
          code: "first = nums[0]",
          variables: {
            nums: { type: "list", value: "[30, 10, 40, 20]" },
            first: { type: "int", value: 30 },
          },
          output: "",
          explanation: "nums[0] read the first slot: 30.",
          status: "running",
        },
        {
          line: 3,
          code: "last = nums[-1]",
          variables: {
            nums: { type: "list", value: "[30, 10, 40, 20]" },
            first: { type: "int", value: 30 },
            last: { type: "int", value: 20 },
          },
          output: "",
          explanation: "nums[-1] read the last slot: 20.",
          status: "running",
        },
        {
          line: 4,
          code: "print(first, last, len(nums))",
          variables: {
            first: { type: "int", value: 30 },
            last: { type: "int", value: 20 },
          },
          output: "30 20 4",
          explanation: "Printed first (30), last (20), and length (4).",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        'Replace the second item (`fruits[1] = "mango"`) and print the updated list.',
      starterCode: `fruits = ["apple", "banana", "cherry"]
fruits[1] = "mango"
print(fruits)`,
    },
    quiz: [
      {
        id: "q1-list-idx",
        question: "If `items = ['a', 'b', 'c', 'd']`, what is `items[-2]`?",
        options: ["'b'", "'c'", "'d'", "Error"],
        correctIndex: 1,
        explanation: "`-1` is the last item `'d'`, so `-2` is the second-to-last item `'c'`.",
      },
      {
        id: "q2-list-mut",
        question: "Which statement correctly changes the first element of `nums = [5, 6]` to `9`?",
        options: ["nums(0) = 9", "nums[1] = 9", "nums[0] = 9", "nums.first = 9"],
        correctIndex: 2,
        explanation: "Index `0` selects the first element, and `=` updates it in place.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-8-1-1",
        title: "First & Middle Item",
        difficulty: "Easy",
        prompt: "Create `nums = [10, 20, 30]` and print the sum of the first and last element.",
        starterCode: "nums = [10, 20, 30]\n# print nums[0] + nums[-1]\n",
        hint: "Use `nums[0] + nums[-1]`.",
        expectedOutputExample: "40",
        sampleSolution: "nums = [10, 20, 30]\nprint(nums[0] + nums[-1])",
      },
      {
        id: "ex-8-1-2",
        title: "Update Element In Place",
        difficulty: "Medium",
        prompt: "Change the last item of `[5, 10, 15]` to `99` and print the list.",
        starterCode: "vals = [5, 10, 15]\n# update vals[-1]\n",
        hint: "Assign `vals[-1] = 99`.",
        expectedOutputExample: "[5, 10, 99]",
        sampleSolution: "vals = [5, 10, 15]\nvals[-1] = 99\nprint(vals)",
      },
      {
        id: "ex-8-1-3",
        title: "Empty vs Non-Empty Check",
        difficulty: "Challenge",
        prompt: 'Print `"Has items"` if `len(tasks) > 0` else `"Empty"` for `tasks = ["Study"]`.',
        starterCode: 'tasks = ["Study"]\n# check length\n',
        hint: "Use `if len(tasks) > 0:` (or simply `if tasks:`).",
        expectedOutputExample: "Has items",
        sampleSolution:
          'tasks = ["Study"]\nprint("Has items" if len(tasks) > 0 else "Empty")',
      },
    ],
    summary: [
      "Lists store ordered items inside `[...]` and can hold mixed types.",
      "Lists are mutable—elements can be updated via `nums[index] = new_value`.",
      "Use `len(nums)` to count items safely before indexing.",
    ],
  },
  {
    slug: "modifying-lists",
    moduleId: 8,
    moduleTitle: "Lists & Collections Basics",
    lessonNumber: "8.2",
    title: "Adding & Removing Items",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Add items to the end using `.append(value)` or at an index with `.insert(idx, value)`",
      "Remove by value with `.remove(value)` or remove by index with `.pop(idx)`",
      "Understand that list methods mutate the list directly and return `None` (except `.pop()`)",
    ],
    explanation: {
      whatItMeans:
        "Lists can grow and shrink while your program runs using built-in methods: `.append()` adds to the end, `.insert()` squeezes into a slot, `.remove()` deletes a matching value, and `.pop()` removes an index and returns the removed value.",
      whyItIsNeeded:
        "Shopping carts, to-do lists, and chat logs are constantly adding new items and removing completed ones.",
      howItWorks:
        "Unlike strings, list methods like `nums.append(99)` modify the existing list in memory right away and return `None`—so writing `nums = nums.append(99)` would accidentally wipe out `nums`!",
      realLifeExampleTitle: "Stack of Plates / Queue",
      realLifeExample:
        "Adding a plate on top is `.append()`. Taking the top plate off and holding it in your hand is `.pop()`—it disappears from the stack AND gives you that plate.",
      keyRule:
        "Never write `my_list = my_list.append(x)`! Call `my_list.append(x)` directly as its own statement.",
    },
    visualizer: {
      type: "list",
      listPreset: "modify-list",
      title: "Interactive List Append & Pop Visualizer",
      hinglishHint:
        "Change the value for .append() and step through to watch nums grow and .pop() return the item.",
    },
    codeExample: {
      filename: "modify_lists.py",
      code: `nums = [10, 20]
nums.append(30)
removed = nums.pop()
print(nums, removed)`,
      caption: ".append() adds to the end; .pop() removes and returns the last item.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "nums = [10, 20]",
        "nums.append(30)",
        "removed = nums.pop()",
        "print(nums, removed)",
      ],
      steps: [
        {
          line: 1,
          code: "nums = [10, 20]",
          variables: { nums: { type: "list", value: "[10, 20]" } },
          output: "",
          explanation: "Initialized list nums = [10, 20].",
          status: "running",
        },
        {
          line: 2,
          code: "nums.append(30)",
          variables: { nums: { type: "list", value: "[10, 20, 30]" } },
          output: "",
          explanation: ".append(30) added 30 at the end of nums.",
          status: "running",
        },
        {
          line: 3,
          code: "removed = nums.pop()",
          variables: {
            nums: { type: "list", value: "[10, 20]" },
            removed: { type: "int", value: 30 },
          },
          output: "",
          explanation: ".pop() removed 30 from nums and stored it in removed.",
          status: "running",
        },
        {
          line: 4,
          code: "print(nums, removed)",
          variables: {
            nums: { type: "list", value: "[10, 20]" },
            removed: { type: "int", value: 30 },
          },
          output: "[10, 20] 30",
          explanation: "Printed [10, 20] 30.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        'Try inserting `"tea"` at index 0 with `drinks.insert(0, "tea")` and removing `"soda"` with `.remove()`.',
      starterCode: `drinks = ["coffee", "soda"]
drinks.insert(0, "tea")
drinks.remove("soda")
print(drinks)`,
    },
    quiz: [
      {
        id: "q1-append-none",
        question: "What happens if you write `x = [1, 2]; x = x.append(3); print(x)`?",
        options: ["[1, 2, 3]", "[1, 2]", "None", "3"],
        correctIndex: 2,
        explanation: "`.append()` mutates the list in place and returns `None`, overwriting `x`!",
      },
      {
        id: "q2-pop-vs-remove",
        question: "Which method removes an item by its value (e.g. `'apple'`) rather than by index?",
        options: [".pop()", ".remove()", ".insert()", ".append()"],
        correctIndex: 1,
        explanation: "`.remove(val)` searches for the value `val`, whereas `.pop(index)` uses position.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-8-2-1",
        title: "Build Shopping Cart",
        difficulty: "Easy",
        prompt: 'Start with `cart = []`, append `"Milk"` and `"Bread"`, then print `cart`.',
        starterCode: "cart = []\n# append items\n",
        hint: "Call `cart.append(...)` twice.",
        expectedOutputExample: "['Milk', 'Bread']",
        sampleSolution: 'cart = []\ncart.append("Milk")\ncart.append("Bread")\nprint(cart)',
      },
      {
        id: "ex-8-2-2",
        title: "Pop First Queue Item",
        difficulty: "Medium",
        prompt: 'Remove the first element from `["A", "B", "C"]` using `.pop(0)` and print both the popped item and list.',
        starterCode: 'queue = ["A", "B", "C"]\n# pop index 0\n',
        hint: "Pass `0` inside `.pop(0)`.",
        expectedOutputExample: "A ['B', 'C']",
        sampleSolution: 'queue = ["A", "B", "C"]\nfirst = queue.pop(0)\nprint(first, queue)',
      },
      {
        id: "ex-8-2-3",
        title: "Insert at Index 1",
        difficulty: "Challenge",
        prompt: "Insert `99` at index 1 in `[10, 30]` so the list becomes `[10, 99, 30]`.",
        starterCode: "nums = [10, 30]\n# insert 99\n",
        hint: "Call `nums.insert(1, 99)`.",
        expectedOutputExample: "[10, 99, 30]",
        sampleSolution: "nums = [10, 30]\nnums.insert(1, 99)\nprint(nums)",
      },
    ],
    summary: [
      "`.append(x)` adds to the end; `.insert(i, x)` places `x` at index `i`.",
      "`.pop(i)` removes by index (default last) and returns the removed value.",
      "`.remove(x)` deletes the first matching value `x`.",
    ],
  },
  {
    slug: "list-slicing-and-sorting",
    moduleId: 8,
    moduleTitle: "Lists & Collections Basics",
    lessonNumber: "8.3",
    title: "List Slicing & Sorting",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Extract sub-lists with `nums[start:stop]` without mutating the original",
      "Understand the difference between `nums.sort()` (in-place) and `sorted(nums)` (new list)",
      "Sort in descending order using `reverse=True`",
    ],
    explanation: {
      whatItMeans:
        "Slicing copies a slice of a list (`items[1:3]`). Sorting puts list items in ascending or descending order using either `.sort()` or `sorted()`.",
      whyItIsNeeded:
        "Leaderboards need top-3 scores (`sorted(scores, reverse=True)[:3]`), and reports need sorted names without scrambling the original input list.",
      howItWorks:
        "`items.sort()` rearranges `items` directly in memory and returns `None`. `sorted(items)` keeps `items` untouched and returns a brand-new sorted copy.",
      realLifeExampleTitle: "Ranking Exam Papers",
      realLifeExample:
        "Sorting the original stack on your desk (`papers.sort()`) changes the stack itself. Printing a fresh sorted sheet while keeping the desk stack in roll-number order is `sorted(papers)`.",
      keyRule:
        "Use `sorted(items)` when you want a NEW sorted list; use `items.sort()` (on its own line) when mutating the existing list is fine.",
    },
    visualizer: {
      type: "list",
      listPreset: "slice-sort",
      title: "Interactive List Slicing & Sorting Visualizer",
      hinglishHint:
        "Edit the list numbers above and trace how slicing [1:3] and sorted() build new lists.",
    },
    codeExample: {
      filename: "slice_sort.py",
      code: `scores = [30, 10, 40, 20]
part = scores[1:3]
ordered = sorted(scores)
print(part, ordered)`,
      caption: "scores stays untouched while part and ordered are new lists.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "scores = [30, 10, 40, 20]",
        "part = scores[1:3]",
        "ordered = sorted(scores)",
        "print(part, ordered)",
      ],
      steps: [
        {
          line: 1,
          code: "scores = [30, 10, 40, 20]",
          variables: { scores: { type: "list", value: "[30, 10, 40, 20]" } },
          output: "",
          explanation: "Created list scores = [30, 10, 40, 20].",
          status: "running",
        },
        {
          line: 2,
          code: "part = scores[1:3]",
          variables: {
            scores: { type: "list", value: "[30, 10, 40, 20]" },
            part: { type: "list", value: "[10, 40]" },
          },
          output: "",
          explanation: "scores[1:3] sliced indices 1 and 2 → [10, 40].",
          status: "running",
        },
        {
          line: 3,
          code: "ordered = sorted(scores)",
          variables: {
            scores: { type: "list", value: "[30, 10, 40, 20]" },
            part: { type: "list", value: "[10, 40]" },
            ordered: { type: "list", value: "[10, 20, 30, 40]" },
          },
          output: "",
          explanation: "sorted(scores) returned a new sorted list [10, 20, 30, 40].",
          status: "running",
        },
        {
          line: 4,
          code: "print(part, ordered)",
          variables: {
            part: { type: "list", value: "[10, 40]" },
            ordered: { type: "list", value: "[10, 20, 30, 40]" },
          },
          output: "[10, 40] [10, 20, 30, 40]",
          explanation: "Printed sliced list and sorted list.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Use `sorted(marks, reverse=True)[:3]` to print the top 3 highest marks!",
      starterCode: `marks = [65, 92, 78, 99, 84]
top_three = sorted(marks, reverse=True)[:3]
print(top_three)`,
    },
    quiz: [
      {
        id: "q1-sorted-vs-sort",
        question: "Which option returns a NEW sorted list while keeping the original `nums` unchanged?",
        options: ["nums.sort()", "sorted(nums)", "nums.reverse()", "nums.pop()"],
        correctIndex: 1,
        explanation: "`sorted(nums)` leaves `nums` untouched and returns a brand-new sorted list.",
      },
      {
        id: "q2-top-slice",
        question: "What does `[10, 20, 30, 40][:2]` return?",
        options: ["[10, 20, 30]", "[10, 20]", "[20, 30]", "[30, 40]"],
        correctIndex: 1,
        explanation: "Slice `[:2]` takes indices 0 and 1, stopping before 2.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-8-3-1",
        title: "Slice First 3 Items",
        difficulty: "Easy",
        prompt: "Print the first 3 elements of `[4, 8, 12, 16, 20]` using slicing.",
        starterCode: "nums = [4, 8, 12, 16, 20]\n# print first 3\n",
        hint: "Use `nums[:3]`.",
        expectedOutputExample: "[4, 8, 12]",
        sampleSolution: "nums = [4, 8, 12, 16, 20]\nprint(nums[:3])",
      },
      {
        id: "ex-8-3-2",
        title: "Sort Descending",
        difficulty: "Medium",
        prompt: "Sort `[5, 1, 9, 3]` from largest to smallest using `sorted(..., reverse=True)`.",
        starterCode: "nums = [5, 1, 9, 3]\n# sort descending\n",
        hint: "Pass `reverse=True` to `sorted()`.",
        expectedOutputExample: "[9, 5, 3, 1]",
        sampleSolution: "nums = [5, 1, 9, 3]\nprint(sorted(nums, reverse=True))",
      },
      {
        id: "ex-8-3-3",
        title: "Find Second Largest",
        difficulty: "Challenge",
        prompt: "Print the second largest score in `[45, 88, 72, 95]` using `sorted()` and indexing.",
        starterCode: "scores = [45, 88, 72, 95]\n# second largest\n",
        hint: "Sort ascending and take `[-2]`.",
        expectedOutputExample: "88",
        sampleSolution: "scores = [45, 88, 72, 95]\nprint(sorted(scores)[-2])",
      },
    ],
    summary: [
      "Slicing `items[start:stop]` returns a new sub-list safely.",
      "`items.sort()` modifies `items` in place; `sorted(items)` returns a new list.",
      "Use `reverse=True` to sort highest-to-lowest.",
    ],
  },
  {
    slug: "looping-over-lists",
    moduleId: 8,
    moduleTitle: "Lists & Collections Basics",
    lessonNumber: "8.4",
    title: "Looping Over Lists",
    difficulty: "Beginner",
    durationMinutes: 18,
    objectives: [
      "Iterate cleanly over every element using `for item in items:`",
      "Accumulate totals, counts, or maximums across list items",
      "Filter items conditionally inside a loop to build a matching sub-list",
    ],
    explanation: {
      whatItMeans:
        "Looping over a list lets you run the exact same check or calculation on every single item inside the list automatically—whether the list has 3 items or 3,000.",
      whyItIsNeeded:
        "Computing class average marks, finding the highest price, or picking only passing students all require visiting every item in a list.",
      howItWorks:
        "`for n in nums:` takes the 0th item into `n` on pass 1, the 1st item on pass 2, and so on until every item has been visited.",
      realLifeExampleTitle: "Checking Every Exam Sheet",
      realLifeExample:
        "A teacher picks up one exam sheet at a time from a pile (`for score in scores:`), adds it to the running total, or puts A-grade sheets in a separate pile.",
      keyRule:
        "Do NOT modify (add/remove from) the exact same list you are looping over—build a new result list instead.",
    },
    visualizer: {
      type: "list",
      listPreset: "loop-list",
      title: "Interactive List Loop & Accumulator Visualizer",
      hinglishHint:
        "Edit the list numbers above and step through each iteration as total updates.",
    },
    codeExample: {
      filename: "loop_lists.py",
      code: `nums = [10, 20, 30]
total = 0
for n in nums:
    total += n
print(total)`,
      caption: "Accumulating the sum of all numbers in a list using for-in.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "nums = [10, 20, 30]",
        "total = 0",
        "for n in nums:",
        "    total += n",
        "print(total)",
      ],
      steps: [
        {
          line: 1,
          code: "nums = [10, 20, 30]",
          variables: { nums: { type: "list", value: "[10, 20, 30]" } },
          output: "",
          explanation: "Created list nums = [10, 20, 30].",
          status: "running",
        },
        {
          line: 2,
          code: "total = 0",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            total: { type: "int", value: 0 },
          },
          output: "",
          explanation: "Initialized running accumulator total = 0.",
          status: "running",
        },
        {
          line: 3,
          code: "for n in nums:",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            n: { type: "int", value: 10 },
            total: { type: "int", value: 0 },
          },
          output: "",
          explanation: "Pass 1: n = 10 (index 0).",
          status: "running",
        },
        {
          line: 4,
          code: "    total += n",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            n: { type: "int", value: 10 },
            total: { type: "int", value: 10 },
          },
          output: "",
          explanation: "Added 10 → total became 10.",
          status: "running",
        },
        {
          line: 3,
          code: "for n in nums:",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            n: { type: "int", value: 20 },
            total: { type: "int", value: 10 },
          },
          output: "",
          explanation: "Pass 2: n = 20 (index 1).",
          status: "running",
        },
        {
          line: 4,
          code: "    total += n",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            n: { type: "int", value: 20 },
            total: { type: "int", value: 30 },
          },
          output: "",
          explanation: "Added 20 → total became 30.",
          status: "running",
        },
        {
          line: 3,
          code: "for n in nums:",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            n: { type: "int", value: 30 },
            total: { type: "int", value: 30 },
          },
          output: "",
          explanation: "Pass 3: n = 30 (index 2).",
          status: "running",
        },
        {
          line: 4,
          code: "    total += n",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            n: { type: "int", value: 30 },
            total: { type: "int", value: 60 },
          },
          output: "",
          explanation: "Added 30 → total became 60.",
          status: "running",
        },
        {
          line: 5,
          code: "print(total)",
          variables: {
            nums: { type: "list", value: "[10, 20, 30]" },
            total: { type: "int", value: 60 },
          },
          output: "60",
          explanation: "All items processed! Printed final total 60.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Filter only scores >= 50 into a new `passed` list and print `passed`.",
      starterCode: `scores = [35, 72, 48, 90, 55]
passed = []
for s in scores:
    if s >= 50:
        passed.append(s)
print(passed)`,
    },
    quiz: [
      {
        id: "q1-for-list",
        question: "In `for x in [4, 8, 12]:`, what values does `x` take?",
        options: [
          "0, 1, 2",
          "4, 8, 12",
          "Only 12",
          "[4, 8, 12] three times",
        ],
        correctIndex: 1,
        explanation: "`for x in list` assigns each actual element directly (`4`, then `8`, then `12`).",
      },
      {
        id: "q2-enum",
        question: "Which built-in gives BOTH index and element while looping over a list?",
        options: ["range()", "len()", "enumerate()", "sorted()"],
        correctIndex: 2,
        explanation: "`for idx, item in enumerate(items):` provides both position and value cleanly.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-8-4-1",
        title: "Count Even Numbers",
        difficulty: "Easy",
        prompt: "Count how many numbers in `[3, 4, 7, 10, 12]` are even.",
        starterCode: "nums = [3, 4, 7, 10, 12]\ncount = 0\n# loop and check n % 2 == 0\n",
        hint: "Inside `for n in nums:`, increment `count += 1` when `n % 2 == 0`.",
        expectedOutputExample: "3",
        sampleSolution:
          "nums = [3, 4, 7, 10, 12]\ncount = 0\nfor n in nums:\n    if n % 2 == 0:\n        count += 1\nprint(count)",
      },
      {
        id: "ex-8-4-2",
        title: "Find Maximum Without max()",
        difficulty: "Medium",
        prompt: "Find the largest number in `[12, 45, 7, 29]` using a `for` loop.",
        starterCode: "nums = [12, 45, 7, 29]\nbest = nums[0]\n# loop and update best\n",
        hint: "If `n > best:`, set `best = n`.",
        expectedOutputExample: "45",
        sampleSolution:
          "nums = [12, 45, 7, 29]\nbest = nums[0]\nfor n in nums:\n    if n > best:\n        best = n\nprint(best)",
      },
      {
        id: "ex-8-4-3",
        title: "Square Every Item",
        difficulty: "Challenge",
        prompt: "Create a new list containing the square of each item in `[2, 3, 4]`.",
        starterCode: "nums = [2, 3, 4]\nsquares = []\n# loop and append n ** 2\n",
        hint: "Append `n ** 2` inside the loop.",
        expectedOutputExample: "[4, 9, 16]",
        sampleSolution:
          "nums = [2, 3, 4]\nsquares = []\nfor n in nums:\n    squares.append(n ** 2)\nprint(squares)",
      },
    ],
    summary: [
      "`for item in my_list:` visits every item cleanly from index 0 to the end.",
      "Combine loops with counters/accumulators (`total += x`) to compute sums, counts, and max values.",
      "Always build a new list when filtering instead of mutating the list being looped over.",
    ],
  },
];
