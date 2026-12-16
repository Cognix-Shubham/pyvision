import type { LessonContent } from "./types";

export const MODULE_6_LESSONS: LessonContent[] = [
  {
    slug: "why-loops-exist",
    moduleId: 6,
    moduleTitle: "Loops (for & while)",
    lessonNumber: "6.1",
    title: "Why Loops Exist",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Understand why copy-pasting repeated code fails at scale",
      "See how loops repeat actions cleanly in 2 lines",
      "Learn what an iteration means (one pass of the loop)",
    ],
    explanation: {
      whatItMeans:
        "A loop is a structure that repeats a block of code multiple times automatically until a job is finished.",
      whyItIsNeeded:
        "If you need to print 'Hello' 5 times, copy-pasting is tedious. If you need to process 1,000 students or sum numbers from 1 to 100, copy-pasting is impossible!",
      howItWorks:
        "You write the action once inside the loop and tell Python how many times (or under what condition) to repeat it. Each pass through the loop is called an **iteration**.",
      realLifeExampleTitle: "Music Playlist Repeat",
      realLifeExample:
        "If you want to hear a song 5 times, you do not buy 5 phones — you hit repeat on one player. Loops do the exact same thing for code.",
      keyRule:
        "Whenever you see yourself repeating the exact same lines, use a loop instead (DRY: Don't Repeat Yourself).",
    },
    visualizer: {
      type: "loop",
      loopPreset: "why-loops",
      title: "Interactive Loop Repetition Visualizer",
      hinglishHint:
        "Change the iteration count and click Previous / Next to follow each pass and output.",
    },
    codeExample: {
      filename: "why_loops.py",
      code: `for i in range(3):
    print("Practice Python!")
print("All done!")`,
      caption: "Just 2 lines repeated the message 3 times without copy-pasting.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "for i in range(3):",
        '    print("Practice Python!")',
        'print("All done!")',
      ],
      steps: [
        {
          line: 1,
          code: "for i in range(3):",
          variables: { i: { type: "int", value: 0 }, iteration: { type: "int", value: 1 } },
          output: "",
          explanation: "Iteration 1: loop started with i = 0.",
          status: "running",
        },
        {
          line: 2,
          code: '    print("Practice Python!")',
          variables: { i: { type: "int", value: 0 }, iteration: { type: "int", value: 1 } },
          output: "Practice Python!",
          explanation: "Printed 'Practice Python!' (1st time).",
          status: "running",
        },
        {
          line: 1,
          code: "for i in range(3):",
          variables: { i: { type: "int", value: 1 }, iteration: { type: "int", value: 2 } },
          output: "Practice Python!",
          explanation: "Iteration 2: i = 1.",
          status: "running",
        },
        {
          line: 2,
          code: '    print("Practice Python!")',
          variables: { i: { type: "int", value: 1 }, iteration: { type: "int", value: 2 } },
          output: "Practice Python!\nPractice Python!",
          explanation: "Printed 'Practice Python!' (2nd time).",
          status: "running",
        },
        {
          line: 1,
          code: "for i in range(3):",
          variables: { i: { type: "int", value: 2 }, iteration: { type: "int", value: 3 } },
          output: "Practice Python!\nPractice Python!",
          explanation: "Iteration 3: i = 2.",
          status: "running",
        },
        {
          line: 2,
          code: '    print("Practice Python!")',
          variables: { i: { type: "int", value: 2 }, iteration: { type: "int", value: 3 } },
          output: "Practice Python!\nPractice Python!\nPractice Python!",
          explanation: "Printed 'Practice Python!' (3rd time) — all 3 iterations complete!",
          status: "running",
        },
        {
          line: 3,
          code: 'print("All done!")',
          variables: { i: { type: "int", value: 2 }, iteration: { type: "int", value: 3 } },
          output:
            "Practice Python!\nPractice Python!\nPractice Python!\nAll done!",
          explanation: "After the loop finished, the unindented line 'All done!' ran once.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Change `range(3)` to `range(6)` and run it to see 6 repetitions from changing a single number.",
      starterCode: `for i in range(6):
    print("Welcome!")`,
    },
    quiz: [
      {
        id: "q1-whyloop",
        question: "What is one single pass of a loop called?",
        options: ["Condition", "Iteration", "Variable", "Traceback"],
        correctIndex: 1,
        explanation: "Each pass through a loop is called an **iteration**.",
      },
      {
        id: "q2-whyloop",
        question: "How many times does the block inside `for i in range(4):` run?",
        options: ["3 times", "4 times", "5 times", "1 time"],
        correctIndex: 1,
        explanation: "`range(4)` produces 4 numbers (`0, 1, 2, 3`), so the body runs 4 times.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-6-1-1",
        title: "Print 4 Times",
        difficulty: "Easy",
        prompt: "Use a `for` loop to print `'Hello PyVision'` 4 times.",
        starterCode: `for i in range(4):\n    `,
        hint: 'Indent print("Hello PyVision") by 4 spaces.',
        expectedOutputExample:
          "Hello PyVision\nHello PyVision\nHello PyVision\nHello PyVision",
        sampleSolution: `for i in range(4):
    print("Hello PyVision")`,
      },
      {
        id: "ex-6-1-2",
        title: "Repeat With Finishing Message",
        difficulty: "Medium",
        prompt: "Print `'Working...'` 3 times inside a loop, then print `'Finished!'` once after the loop.",
        starterCode: `for i in range(3):\n    print("Working...")\n`,
        hint: "Keep `'Finished!'` outside the loop (0 spaces indentation).",
        expectedOutputExample: "Working...\nWorking...\nWorking...\nFinished!",
        sampleSolution: `for i in range(3):
    print("Working...")
print("Finished!")`,
      },
      {
        id: "ex-6-1-3",
        title: "Star Row Generator",
        difficulty: "Challenge",
        prompt: "Use a loop to print `'***'` on 5 separate lines.",
        starterCode: `# Use range(5)\n`,
        hint: 'for i in range(5): print("***")',
        expectedOutputExample: "***\n***\n***\n***\n***",
        sampleSolution: `for i in range(5):
    print("***")`,
      },
    ],
    summary: [
      "Loops automate repeated work cleanly.",
      "Each pass of a loop is called an iteration.",
      "Unindented code after a loop runs once after all iterations finish.",
    ],
  },
  {
    slug: "for-loops-range",
    moduleId: 6,
    moduleTitle: "Loops (for & while)",
    lessonNumber: "6.2",
    title: "for Loops with range()",
    difficulty: "Beginner",
    durationMinutes: 18,
    objectives: [
      "Use `range(stop)`, `range(start, stop)`, and `range(start, stop, step)`",
      "Remember that `stop` is always excluded (e.g. `range(1, 5)` -> 1, 2, 3, 4)",
      "Use the loop variable `i` to build running sums and tables",
    ],
    explanation: {
      whatItMeans:
        "`for i in range(...)` is a counting loop where `i` takes each number generated by `range()` one by one.",
      whyItIsNeeded:
        "Often you need changing numbers on every pass — counting 1 to 10, stepping through even numbers `2, 4, 6, 8`, or summing `1+2+3+4+5`.",
      howItWorks:
        "1) `range(5)`: `0, 1, 2, 3, 4` (starts at 0, stops before 5). 2) `range(1, 5)`: `1, 2, 3, 4` (starts at 1, stops before 5). 3) `range(2, 10, 2)`: `2, 4, 6, 8` (steps by 2).",
      realLifeExampleTitle: "Floor Numbers Starting at 0",
      realLifeExample:
        "Imagine an elevator panel starting at floor 0. Five floors give numbers `0, 1, 2, 3, 4`. If you want floors 1 through 5 instead, you use `range(1, 6)`!",
      keyRule:
        "In `range(start, stop)`, `start` is included and `stop` is ALWAYS excluded (it stops right before `stop`).",
    },
    visualizer: {
      type: "loop",
      loopPreset: "for-range",
      title: "Interactive range() Loop Tracker",
      hinglishHint:
        "Change the iteration count to watch `i` step from 0 up to stop-1.",
    },
    codeExample: {
      filename: "for_range.py",
      code: `total = 0
for i in range(1, 5):
    total += i
    print(f"i={i}, total={total}")
print("Final sum:", total)`,
      caption: "range(1, 5) produces 1, 2, 3, 4 — giving a running sum of 10.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "total = 0",
        "for i in range(1, 5):",
        "    total += i",
        '    print(f"i={i}, total={total}")',
        'print("Final sum:", total)',
      ],
      steps: [
        {
          line: 1,
          code: "total = 0",
          variables: { total: { type: "int", value: 0 } },
          output: "",
          explanation: "Initialized accumulator total = 0.",
          status: "running",
        },
        {
          line: 2,
          code: "for i in range(1, 5):",
          variables: { total: { type: "int", value: 0 }, i: { type: "int", value: 1 } },
          output: "",
          explanation: "Iteration 1: i = 1.",
          status: "running",
        },
        {
          line: 3,
          code: "    total += i",
          variables: { total: { type: "int", value: 1 }, i: { type: "int", value: 1 } },
          output: "",
          explanation: "total = 0 + 1 = 1.",
          status: "running",
        },
        {
          line: 4,
          code: '    print(f"i={i}, total={total}")',
          variables: { total: { type: "int", value: 1 }, i: { type: "int", value: 1 } },
          output: "i=1, total=1",
          explanation: "Printed i=1, total=1.",
          status: "running",
        },
        {
          line: 2,
          code: "for i in range(1, 5):",
          variables: { total: { type: "int", value: 1 }, i: { type: "int", value: 2 } },
          output: "i=1, total=1",
          explanation: "Iteration 2: i = 2.",
          status: "running",
        },
        {
          line: 3,
          code: "    total += i",
          variables: { total: { type: "int", value: 3 }, i: { type: "int", value: 2 } },
          output: "i=1, total=1",
          explanation: "total = 1 + 2 = 3.",
          status: "running",
        },
        {
          line: 4,
          code: '    print(f"i={i}, total={total}")',
          variables: { total: { type: "int", value: 3 }, i: { type: "int", value: 2 } },
          output: "i=1, total=1\ni=2, total=3",
          explanation: "Printed i=2, total=3.",
          status: "running",
        },
        {
          line: 2,
          code: "for i in range(1, 5):",
          variables: { total: { type: "int", value: 3 }, i: { type: "int", value: 3 } },
          output: "i=1, total=1\ni=2, total=3",
          explanation: "Iteration 3: i = 3.",
          status: "running",
        },
        {
          line: 3,
          code: "    total += i",
          variables: { total: { type: "int", value: 6 }, i: { type: "int", value: 3 } },
          output: "i=1, total=1\ni=2, total=3",
          explanation: "total = 3 + 3 = 6.",
          status: "running",
        },
        {
          line: 4,
          code: '    print(f"i={i}, total={total}")',
          variables: { total: { type: "int", value: 6 }, i: { type: "int", value: 3 } },
          output: "i=1, total=1\ni=2, total=3\ni=3, total=6",
          explanation: "Printed i=3, total=6.",
          status: "running",
        },
        {
          line: 2,
          code: "for i in range(1, 5):",
          variables: { total: { type: "int", value: 6 }, i: { type: "int", value: 4 } },
          output: "i=1, total=1\ni=2, total=3\ni=3, total=6",
          explanation: "Iteration 4: i = 4 (5 is excluded).",
          status: "running",
        },
        {
          line: 3,
          code: "    total += i",
          variables: { total: { type: "int", value: 10 }, i: { type: "int", value: 4 } },
          output: "i=1, total=1\ni=2, total=3\ni=3, total=6",
          explanation: "total = 6 + 4 = 10.",
          status: "running",
        },
        {
          line: 4,
          code: '    print(f"i={i}, total={total}")',
          variables: { total: { type: "int", value: 10 }, i: { type: "int", value: 4 } },
          output: "i=1, total=1\ni=2, total=3\ni=3, total=6\ni=4, total=10",
          explanation: "Printed i=4, total=10.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Final sum:", total)',
          variables: { total: { type: "int", value: 10 }, i: { type: "int", value: 4 } },
          output:
            "i=1, total=1\ni=2, total=3\ni=3, total=6\ni=4, total=10\nFinal sum: 10",
          explanation: "Loop complete! Printed Final sum: 10.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run this `range(1, 11)` loop to print the multiplication table of 5!",
      starterCode: `for i in range(1, 11):
    print(f"5 x {i} = {5 * i}")`,
    },
    quiz: [
      {
        id: "q1-range",
        question: "Which numbers does `range(1, 5)` generate?",
        options: ["1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4", "2, 3, 4, 5"],
        correctIndex: 1,
        explanation: "`range(start, stop)` starts at 1 and stops before 5: `1, 2, 3, 4`.",
      },
      {
        id: "q2-range",
        question: "Which numbers does `range(2, 9, 2)` produce?",
        options: ["2, 4, 6, 8", "2, 4, 6, 8, 9", "2, 3, 4", "0, 2, 4, 6, 8"],
        correctIndex: 0,
        explanation: "Starting at 2 and stepping by 2 up to (but below) 9 gives `2, 4, 6, 8`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-6-2-1",
        title: "Print 1 to 5",
        difficulty: "Easy",
        prompt: "Use `range(1, 6)` to print numbers 1 through 5.",
        starterCode: `for i in range(1, 6):\n    `,
        hint: "print(i)",
        expectedOutputExample: "1\n2\n3\n4\n5",
        sampleSolution: `for i in range(1, 6):
    print(i)`,
      },
      {
        id: "ex-6-2-2",
        title: "Even Numbers up to 10",
        difficulty: "Medium",
        prompt: "Use a step value in `range()` to print `2, 4, 6, 8, 10`.",
        starterCode: `for n in range(2, 11, 2):\n    `,
        hint: "print(n)",
        expectedOutputExample: "2\n4\n6\n8\n10",
        sampleSolution: `for n in range(2, 11, 2):
    print(n)`,
      },
      {
        id: "ex-6-2-3",
        title: "Sum of 1 to 10",
        difficulty: "Challenge",
        prompt: "Use a `for` loop to compute and print the sum of numbers 1 to 10 (`55`).",
        starterCode: `total = 0\nfor i in range(1, 11):\n    \nprint(total)`,
        hint: "Add total += i inside the loop.",
        expectedOutputExample: "55",
        sampleSolution: `total = 0
for i in range(1, 11):
    total += i
print(total)`,
      },
    ],
    summary: [
      "`range(n)` generates numbers 0 through n-1.",
      "`range(start, stop, step)` controls the starting number and step size.",
      "The `stop` value is never included.",
    ],
  },
  {
    slug: "looping-over-strings",
    moduleId: 6,
    moduleTitle: "Loops (for & while)",
    lessonNumber: "6.3",
    title: "Looping Through Text",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Visit every character in a string one by one with `for ch in text:`",
      "Combine a loop and `if` to count vowels or specific letters",
      "See that `for` loops work directly on sequences, not just `range()`",
    ],
    explanation: {
      whatItMeans:
        "In Python, you can loop directly over any String using `for ch in word:` — on each pass, `ch` holds the next character.",
      whyItIsNeeded:
        "To count vowels in a word or check if text contains a specific symbol, you need to inspect each character one by one.",
      howItWorks:
        "When `for ch in \"CAT\":` runs: Iteration 1 gives `ch = \"C\"`, Iteration 2 gives `ch = \"A\"`, Iteration 3 gives `ch = \"T\"`, and then the loop ends!",
      realLifeExampleTitle: "Spelling Out a Word",
      realLifeExample:
        "In a spelling bee, a student spells out a word letter by letter: 'P - Y - T - H - O - N'. `for ch in word:` inspects each letter in exact order.",
      keyRule:
        "`for letter in text:` runs once for every character in the string — spaces and punctuation count too!",
    },
    visualizer: {
      type: "loop",
      loopPreset: "loop-string",
      title: "Interactive String Character Loop",
      hinglishHint:
        "Type a short word (e.g. PYTHON) to watch ch receive each character in order.",
    },
    codeExample: {
      filename: "loop_string.py",
      code: `word = "hello"
a_count = 0
for ch in word:
    if ch == "l":
        a_count += 1
print("Count of l:", a_count)`,
      caption: "The letter 'l' appears 2 times inside 'hello'.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'word = "hello"',
        "a_count = 0",
        "for ch in word:",
        '    if ch == "l":',
        "        a_count += 1",
        'print("Count of l:", a_count)',
      ],
      steps: [
        {
          line: 1,
          code: 'word = "hello"',
          variables: { word: { type: "str", value: "hello" } },
          output: "",
          explanation: 'Stored word = "hello".',
          status: "running",
        },
        {
          line: 2,
          code: "a_count = 0",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 0 },
          },
          output: "",
          explanation: "Initialized counter a_count = 0.",
          status: "running",
        },
        {
          line: 3,
          code: "for ch in word:",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 0 },
            ch: { type: "str", value: "h" },
          },
          output: "",
          explanation: "Iteration 1: ch = 'h'.",
          status: "running",
        },
        {
          line: 4,
          code: '    if ch == "l":',
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 0 },
            ch: { type: "str", value: "h" },
          },
          output: "",
          explanation: "'h' == 'l' is False.",
          status: "running",
        },
        {
          line: 3,
          code: "for ch in word:",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 0 },
            ch: { type: "str", value: "e" },
          },
          output: "",
          explanation: "Iteration 2: ch = 'e'.",
          status: "running",
        },
        {
          line: 4,
          code: '    if ch == "l":',
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 0 },
            ch: { type: "str", value: "e" },
          },
          output: "",
          explanation: "'e' == 'l' is False.",
          status: "running",
        },
        {
          line: 3,
          code: "for ch in word:",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 0 },
            ch: { type: "str", value: "l" },
          },
          output: "",
          explanation: "Iteration 3: ch = 'l'.",
          status: "running",
        },
        {
          line: 4,
          code: '    if ch == "l":',
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 0 },
            ch: { type: "str", value: "l" },
          },
          output: "",
          explanation: "'l' == 'l' is True! Incrementing a_count.",
          status: "running",
        },
        {
          line: 5,
          code: "        a_count += 1",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 1 },
            ch: { type: "str", value: "l" },
          },
          output: "",
          explanation: "a_count became 1.",
          status: "running",
        },
        {
          line: 3,
          code: "for ch in word:",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 1 },
            ch: { type: "str", value: "l" },
          },
          output: "",
          explanation: "Iteration 4: ch = 'l'.",
          status: "running",
        },
        {
          line: 4,
          code: '    if ch == "l":',
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 1 },
            ch: { type: "str", value: "l" },
          },
          output: "",
          explanation: "'l' == 'l' is True again!",
          status: "running",
        },
        {
          line: 5,
          code: "        a_count += 1",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 2 },
            ch: { type: "str", value: "l" },
          },
          output: "",
          explanation: "a_count became 2.",
          status: "running",
        },
        {
          line: 3,
          code: "for ch in word:",
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 2 },
            ch: { type: "str", value: "o" },
          },
          output: "",
          explanation: "Iteration 5: ch = 'o'.",
          status: "running",
        },
        {
          line: 4,
          code: '    if ch == "l":',
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 2 },
            ch: { type: "str", value: "o" },
          },
          output: "",
          explanation: "'o' == 'l' is False.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("Count of l:", a_count)',
          variables: {
            word: { type: "str", value: "hello" },
            a_count: { type: "int", value: 2 },
            ch: { type: "str", value: "o" },
          },
          output: "Count of l: 2",
          explanation: "Loop complete! Printed total count 2.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Count how many vowels (`a, e, i, o, u`) appear in a word by running this loop!",
      starterCode: `word = "education"
vowels = 0
for ch in word:
    if ch in "aeiou":
        vowels += 1
print("Vowels:", vowels)`,
    },
    quiz: [
      {
        id: "q1-strloop",
        question: 'How many iterations does `for c in "AI":` run?',
        options: ["1", "2", "3", "Error"],
        correctIndex: 1,
        explanation: '"AI" has 2 characters (\'A\' and \'I\'), so it runs 2 iterations.',
      },
      {
        id: "q2-strloop",
        question: 'In `for c in "hi!":`, what is `c` on the final iteration?',
        options: ['"h"', '"i"', '"!"', '"hi!"'],
        correctIndex: 2,
        explanation: "The last character is `'!'`, so `c` equals `'!'` on the 3rd iteration.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-6-3-1",
        title: "Spell Out Python",
        difficulty: "Easy",
        prompt: "Print every character of `'PYTHON'` on its own line using a `for` loop.",
        starterCode: `for ch in "PYTHON":\n    `,
        hint: "print(ch)",
        expectedOutputExample: "P\nY\nT\nH\nO\nN",
        sampleSolution: `for ch in "PYTHON":
    print(ch)`,
      },
      {
        id: "ex-6-3-2",
        title: "Count Letter 'a'",
        difficulty: "Medium",
        prompt: "Count and print how many times `'a'` appears in `word = \"banana\"`.",
        starterCode: `word = "banana"\ncount = 0\n`,
        hint: "if ch == 'a': count += 1",
        expectedOutputExample: "3",
        sampleSolution: `word = "banana"
count = 0
for ch in word:
    if ch == "a":
        count += 1
print(count)`,
      },
      {
        id: "ex-6-3-3",
        title: "Skip Spaces",
        difficulty: "Challenge",
        prompt: "Count and print only the non-space characters in `text = \"hi there\"`.",
        starterCode: `text = "hi there"\nletters = 0\n`,
        hint: 'if ch != " ": letters += 1',
        expectedOutputExample: "7",
        sampleSolution: `text = "hi there"
letters = 0
for ch in text:
    if ch != " ":
        letters += 1
print(letters)`,
      },
    ],
    summary: [
      "`for ch in text:` loops over each character of a string one at a time.",
      "Combining loops, `if`, and a counter solves counting and filtering tasks.",
      "Spaces and symbols are included as characters when looping over strings.",
    ],
  },
  {
    slug: "while-loops",
    moduleId: 6,
    moduleTitle: "Loops (for & while)",
    lessonNumber: "6.4",
    title: "while Loops & Conditions",
    difficulty: "Beginner",
    durationMinutes: 18,
    objectives: [
      "Understand how a `while condition:` loop works",
      "Remember the 3 parts: start value, condition, and update (`i += 1`)",
      "Know when to pick `for` vs `while`",
    ],
    explanation: {
      whatItMeans:
        "A `while` loop repeats a block of code as long as its condition stays `True`. As soon as the condition becomes `False`, the loop stops.",
      whyItIsNeeded:
        "`for` loops are ideal when you know the count ahead of time. `while` loops shine when you repeat until a condition changes — like 'keep running until fuel hits 0' or 'until the user enters a valid input'.",
      howItWorks:
        "Before each pass, Python checks the `while` condition: True -> run body -> check condition again. That is why something inside the loop body must update state so the condition eventually becomes `False`.",
      realLifeExampleTitle: "Filling a Bucket of Water",
      realLifeExample:
        "'While the bucket is not full (`while not full:`), keep the tap open.' The moment it becomes full (condition turns False), you turn the tap off.",
      keyRule:
        "A counting `while` loop needs 3 parts: 1) Start (`i = 1`), 2) Condition (`while i <= 5:`), 3) Update (`i += 1`).",
    },
    visualizer: {
      type: "loop",
      loopPreset: "while-loop",
      title: "Interactive while Loop Visualizer",
      hinglishHint:
        "Change the max iterations and step through how the condition and `i += 1` update together.",
    },
    codeExample: {
      filename: "while_countdown.py",
      code: `count = 3
while count > 0:
    print("Countdown:", count)
    count -= 1
print("Liftoff!")`,
      caption: "count goes 3 -> 2 -> 1 -> 0, making count > 0 False and printing Liftoff!.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "count = 3",
        "while count > 0:",
        '    print("Countdown:", count)',
        "    count -= 1",
        'print("Liftoff!")',
      ],
      steps: [
        {
          line: 1,
          code: "count = 3",
          variables: { count: { type: "int", value: 3 } },
          output: "",
          explanation: "Started at count = 3.",
          status: "running",
        },
        {
          line: 2,
          code: "while count > 0:",
          variables: { count: { type: "int", value: 3 } },
          output: "",
          explanation: "3 > 0 is True — starting Iteration 1.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Countdown:", count)',
          variables: { count: { type: "int", value: 3 } },
          output: "Countdown: 3",
          explanation: "Printed Countdown: 3.",
          status: "running",
        },
        {
          line: 4,
          code: "    count -= 1",
          variables: { count: { type: "int", value: 2 } },
          output: "Countdown: 3",
          explanation: "count decreased to 2.",
          status: "running",
        },
        {
          line: 2,
          code: "while count > 0:",
          variables: { count: { type: "int", value: 2 } },
          output: "Countdown: 3",
          explanation: "2 > 0 is True — starting Iteration 2.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Countdown:", count)',
          variables: { count: { type: "int", value: 2 } },
          output: "Countdown: 3\nCountdown: 2",
          explanation: "Printed Countdown: 2.",
          status: "running",
        },
        {
          line: 4,
          code: "    count -= 1",
          variables: { count: { type: "int", value: 1 } },
          output: "Countdown: 3\nCountdown: 2",
          explanation: "count decreased to 1.",
          status: "running",
        },
        {
          line: 2,
          code: "while count > 0:",
          variables: { count: { type: "int", value: 1 } },
          output: "Countdown: 3\nCountdown: 2",
          explanation: "1 > 0 is True — starting Iteration 3.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Countdown:", count)',
          variables: { count: { type: "int", value: 1 } },
          output: "Countdown: 3\nCountdown: 2\nCountdown: 1",
          explanation: "Printed Countdown: 1.",
          status: "running",
        },
        {
          line: 4,
          code: "    count -= 1",
          variables: { count: { type: "int", value: 0 } },
          output: "Countdown: 3\nCountdown: 2\nCountdown: 1",
          explanation: "count decreased to 0.",
          status: "running",
        },
        {
          line: 2,
          code: "while count > 0:",
          variables: { count: { type: "int", value: 0 } },
          output: "Countdown: 3\nCountdown: 2\nCountdown: 1",
          explanation: "0 > 0 is False! The while loop stops here.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Liftoff!")',
          variables: { count: { type: "int", value: 0 } },
          output: "Countdown: 3\nCountdown: 2\nCountdown: 1\nLiftoff!",
          explanation: "Printed 'Liftoff!' after the loop ended.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run this `while` loop to print 1 through 5.",
      starterCode: `i = 1
while i <= 5:
    print(i)
    i += 1`,
    },
    quiz: [
      {
        id: "q1-while",
        question: "When does a `while` loop stop?",
        options: [
          "After 10 iterations",
          "When its condition becomes False",
          "Right after print()",
          "Never",
        ],
        correctIndex: 1,
        explanation: "A `while` loop repeats while its condition is `True` and stops once it becomes `False`.",
      },
      {
        id: "q2-while",
        question: "If a loop begins with `while False:`, how many times does its body run?",
        options: ["1 time", "0 times (never)", "Infinite times", "Error"],
        correctIndex: 1,
        explanation: "Python checks the condition before entering; if it starts False, the body runs 0 times.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-6-4-1",
        title: "Count 1 to 4 With while",
        difficulty: "Easy",
        prompt: "Print 1, 2, 3, 4 using a `while` loop.",
        starterCode: `i = 1\nwhile i <= 4:\n    `,
        hint: "Write print(i) and i += 1.",
        expectedOutputExample: "1\n2\n3\n4",
        sampleSolution: `i = 1
while i <= 4:
    print(i)
    i += 1`,
      },
      {
        id: "ex-6-4-2",
        title: "Double Until 50",
        difficulty: "Medium",
        prompt: "Start at `n = 2`, print `n`, and multiply by 2 (`n *= 2`) while `n < 50`.",
        starterCode: `n = 2\nwhile n < 50:\n    `,
        hint: "print(n) then n *= 2.",
        expectedOutputExample: "2\n4\n8\n16\n32",
        sampleSolution: `n = 2
while n < 50:
    print(n)
    n *= 2`,
      },
      {
        id: "ex-6-4-3",
        title: "Sum With while Loop",
        difficulty: "Challenge",
        prompt: "Use a `while` loop to calculate and print the sum of 1 to 6 (`21`).",
        starterCode: `i = 1\ntotal = 0\n`,
        hint: "while i <= 6: total += i; i += 1",
        expectedOutputExample: "21",
        sampleSolution: `i = 1
total = 0
while i <= 6:
    total += i
    i += 1
print(total)`,
      },
    ],
    summary: [
      "A `while` loop keeps running as long as its condition is `True`.",
      "Always update the loop variable inside the loop body.",
      "If the condition starts `False`, the loop body executes 0 times.",
    ],
  },
  {
    slug: "infinite-loop-safety",
    moduleId: 6,
    moduleTitle: "Loops (for & while)",
    lessonNumber: "6.5",
    title: "Avoiding Infinite Loops",
    difficulty: "Beginner",
    durationMinutes: 12,
    objectives: [
      "Understand what an infinite loop is and how it happens",
      "Catch the 3 common causes: missing `i += 1`, wrong direction, or impossible exit condition",
      "Verify every `while` loop's stopping condition before running it",
    ],
    explanation: {
      whatItMeans:
        "An infinite loop is a loop whose condition never becomes `False`, so it runs forever until you manually stop it or hit a timeout.",
      whyItIsNeeded:
        "The most common beginner loop bug is forgetting to update the counter (`i += 1`) or updating it in the wrong direction (`i -= 1` when checking `i < 10`!).",
      howItWorks:
        "For a loop to finish safely, each pass must move closer to making the condition `False`. If `i = 1` and the condition is `i <= 5`, `i` must increase (`i += 1`), not decrease!",
      realLifeExampleTitle: "A Treadmill Without a Finish",
      realLifeExample:
        "If your goal is 'stop after 100 steps', but your step counter stays stuck at 0, you will keep running forever! The counter has to move toward the goal.",
      keyRule:
        "Before running any `while` loop, ask: 'Which line inside this loop will eventually make the condition False?'",
    },
    visualizer: {
      type: "loop",
      loopPreset: "infinite-safety",
      title: "Safe Exit Condition Tracker",
      hinglishHint:
        "Notice how line 4 (`i += 1`) increases `i` on every pass until the condition turns False.",
    },
    codeExample: {
      filename: "safe_loop.py",
      code: `steps = 1
while steps <= 3:
    print("Step", steps)
    steps += 1
print("Safely finished!")`,
      caption: "steps += 1 guarantees the loop exits after 3 steps.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "steps = 1",
        "while steps <= 3:",
        '    print("Step", steps)',
        "    steps += 1",
        'print("Safely finished!")',
      ],
      steps: [
        {
          line: 1,
          code: "steps = 1",
          variables: { steps: { type: "int", value: 1 } },
          output: "",
          explanation: "Set steps = 1.",
          status: "running",
        },
        {
          line: 2,
          code: "while steps <= 3:",
          variables: { steps: { type: "int", value: 1 } },
          output: "",
          explanation: "1 <= 3 is True.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Step", steps)',
          variables: { steps: { type: "int", value: 1 } },
          output: "Step 1",
          explanation: "Printed Step 1.",
          status: "running",
        },
        {
          line: 4,
          code: "    steps += 1",
          variables: { steps: { type: "int", value: 2 } },
          output: "Step 1",
          explanation: "steps increased to 2 — moving toward exit!",
          status: "running",
        },
        {
          line: 2,
          code: "while steps <= 3:",
          variables: { steps: { type: "int", value: 2 } },
          output: "Step 1",
          explanation: "2 <= 3 is True.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Step", steps)',
          variables: { steps: { type: "int", value: 2 } },
          output: "Step 1\nStep 2",
          explanation: "Printed Step 2.",
          status: "running",
        },
        {
          line: 4,
          code: "    steps += 1",
          variables: { steps: { type: "int", value: 3 } },
          output: "Step 1\nStep 2",
          explanation: "steps increased to 3.",
          status: "running",
        },
        {
          line: 2,
          code: "while steps <= 3:",
          variables: { steps: { type: "int", value: 3 } },
          output: "Step 1\nStep 2",
          explanation: "3 <= 3 is True.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Step", steps)',
          variables: { steps: { type: "int", value: 3 } },
          output: "Step 1\nStep 2\nStep 3",
          explanation: "Printed Step 3.",
          status: "running",
        },
        {
          line: 4,
          code: "    steps += 1",
          variables: { steps: { type: "int", value: 4 } },
          output: "Step 1\nStep 2\nStep 3",
          explanation: "steps increased to 4.",
          status: "running",
        },
        {
          line: 2,
          code: "while steps <= 3:",
          variables: { steps: { type: "int", value: 4 } },
          output: "Step 1\nStep 2\nStep 3",
          explanation: "4 <= 3 is False! Loop exited safely.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Safely finished!")',
          variables: { steps: { type: "int", value: 4 } },
          output: "Step 1\nStep 2\nStep 3\nSafely finished!",
          explanation: "Printed Safely finished!.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run this safe loop — and remember, if you ever accidentally create an infinite loop in the playground, click Stop or wait for the 10s safety timeout!",
      starterCode: `x = 1
while x <= 4:
    print("Safe step:", x)
    x += 1`,
    },
    quiz: [
      {
        id: "q1-inf",
        question: "Which snippet creates an INFINITE loop?",
        options: [
          "x = 1\nwhile x <= 3:\n    print(x)\n    x += 1",
          "x = 5\nwhile x > 0:\n    print(x)\n    x += 1",
          "for i in range(5): print(i)",
          "x = 0\nwhile x > 10: print(x)",
        ],
        correctIndex: 1,
        explanation:
          "`x = 5` keeps increasing (`6, 7, 8...`), so `x > 0` will never become False!",
      },
      {
        id: "q2-inf",
        question: "How does PyVision handle an accidental infinite loop in the browser playground?",
        options: [
          "The browser tab crashes",
          "The Stop button or 10-second timeout terminates the worker and restarts cleanly",
          "You must restart your computer",
          "It ignores it",
        ],
        correctIndex: 1,
        explanation:
          "PyVision runs Pyodide in a background Web Worker, so Stop or the timeout terminates the worker without freezing the page.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-6-5-1",
        title: "Keep the Increment Inside",
        difficulty: "Easy",
        prompt: "Ensure `n += 1` stays indented inside the loop to print 1, 2, 3 safely.",
        starterCode: `n = 1\nwhile n <= 3:\n    print(n)\n    n += 1`,
        hint: "Keep n += 1 indented inside the loop body.",
        expectedOutputExample: "1\n2\n3",
        sampleSolution: `n = 1
while n <= 3:
    print(n)
    n += 1`,
      },
      {
        id: "ex-6-5-2",
        title: "Safe Countdown Direction",
        difficulty: "Medium",
        prompt: "Count down from `x = 5` to `1` using `x -= 1`.",
        starterCode: `x = 5\nwhile x >= 1:\n    print(x)\n    x -= 1`,
        hint: "For `x >= 1`, `x` must decrease (`x -= 1`).",
        expectedOutputExample: "5\n4\n3\n2\n1",
        sampleSolution: `x = 5
while x >= 1:
    print(x)
    x -= 1`,
      },
      {
        id: "ex-6-5-3",
        title: "Step by 2 Safely",
        difficulty: "Challenge",
        prompt: "Keep `i += 2` properly indented inside the loop to print `0, 2, 4`.",
        starterCode: `i = 0\nwhile i <= 4:\n    print(i)\n    i += 2`,
        hint: "i += 2 must have 4 spaces of indentation.",
        expectedOutputExample: "0\n2\n4",
        sampleSolution: `i = 0
while i <= 4:
    print(i)
    i += 2`,
      },
    ],
    summary: [
      "An infinite loop occurs when its exit condition never becomes False.",
      "Always verify the counter update direction and indentation inside `while` loops.",
      "Know which line moves your loop toward stopping before clicking Run.",
    ],
  },
  {
    slug: "break-and-continue",
    moduleId: 6,
    moduleTitle: "Loops (for & while)",
    lessonNumber: "6.6",
    title: "break and continue",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Exit a loop early using `break`",
      "Skip the rest of the current iteration using `continue`",
      "Trace the exact difference between `break` and `continue`",
    ],
    explanation: {
      whatItMeans:
        "`break` immediately exits the entire loop. `continue` skips only the remaining lines of the current pass and jumps to the next iteration.",
      whyItIsNeeded:
        "If you are searching 100 items and find your target at item 10, `break` stops wasting work. If you want to skip invalid entries in a loop, `continue` skips just that item.",
      howItWorks:
        "When Python hits `break`, the loop ends right away and execution jumps past the loop. When Python hits `continue`, it skips the rest of the loop body and starts the next iteration.",
      realLifeExampleTitle: "Emergency Exit vs Skip Song",
      realLifeExample:
        "`break` is walking out the Emergency Exit of a movie theater — you leave completely. `continue` is pressing 'Next Song' on a playlist — you skip just this track and keep listening!",
      keyRule:
        "`break` = stop the whole loop. `continue` = skip this pass, continue the loop.",
    },
    visualizer: {
      type: "loop",
      loopPreset: "break-continue",
      title: "Interactive break Statement Visualizer",
      hinglishHint:
        "Change the target number to watch `break` exit the loop immediately when reached.",
    },
    codeExample: {
      filename: "break_continue.py",
      code: `for i in range(1, 6):
    if i == 2:
        continue
    if i == 4:
        break
    print(i)
print("Loop ended")`,
      caption: "2 is skipped (continue) and 4 exits the loop (break) -> prints 1, 3.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "for i in range(1, 6):",
        "    if i == 2:",
        "        continue",
        "    if i == 4:",
        "        break",
        "    print(i)",
        'print("Loop ended")',
      ],
      steps: [
        {
          line: 1,
          code: "for i in range(1, 6):",
          variables: { i: { type: "int", value: 1 } },
          output: "",
          explanation: "Iteration 1: i = 1.",
          status: "running",
        },
        {
          line: 2,
          code: "    if i == 2:",
          variables: { i: { type: "int", value: 1 } },
          output: "",
          explanation: "1 == 2 is False.",
          status: "running",
        },
        {
          line: 4,
          code: "    if i == 4:",
          variables: { i: { type: "int", value: 1 } },
          output: "",
          explanation: "1 == 4 is False.",
          status: "running",
        },
        {
          line: 6,
          code: "    print(i)",
          variables: { i: { type: "int", value: 1 } },
          output: "1",
          explanation: "Printed 1.",
          status: "running",
        },
        {
          line: 1,
          code: "for i in range(1, 6):",
          variables: { i: { type: "int", value: 2 } },
          output: "1",
          explanation: "Iteration 2: i = 2.",
          status: "running",
        },
        {
          line: 2,
          code: "    if i == 2:",
          variables: { i: { type: "int", value: 2 } },
          output: "1",
          explanation: "2 == 2 is True — continue will run!",
          status: "running",
        },
        {
          line: 3,
          code: "        continue",
          variables: { i: { type: "int", value: 2 } },
          output: "1",
          explanation: "continue skipped print(2) and jumped to the next iteration (i=3).",
          status: "running",
        },
        {
          line: 1,
          code: "for i in range(1, 6):",
          variables: { i: { type: "int", value: 3 } },
          output: "1",
          explanation: "Iteration 3: i = 3.",
          status: "running",
        },
        {
          line: 6,
          code: "    print(i)",
          variables: { i: { type: "int", value: 3 } },
          output: "1\n3",
          explanation: "Neither condition matched at i=3, so 3 was printed.",
          status: "running",
        },
        {
          line: 1,
          code: "for i in range(1, 6):",
          variables: { i: { type: "int", value: 4 } },
          output: "1\n3",
          explanation: "Iteration 4: i = 4.",
          status: "running",
        },
        {
          line: 4,
          code: "    if i == 4:",
          variables: { i: { type: "int", value: 4 } },
          output: "1\n3",
          explanation: "4 == 4 is True — break will run!",
          status: "running",
        },
        {
          line: 5,
          code: "        break",
          variables: { i: { type: "int", value: 4 } },
          output: "1\n3",
          explanation: "break exited the loop immediately (i=5 never runs).",
          status: "running",
        },
        {
          line: 7,
          code: 'print("Loop ended")',
          variables: { i: { type: "int", value: 4 } },
          output: "1\n3\nLoop ended",
          explanation: "Printed 'Loop ended' after exiting the loop.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Adjust the `continue` and `break` checks below to watch which numbers print.",
      starterCode: `for i in range(1, 8):
    if i % 2 == 0:
        continue
    if i > 5:
        break
    print(i)`,
    },
    quiz: [
      {
        id: "q1-bc",
        question: "What is the main difference between `break` and `continue`?",
        options: [
          "They are identical",
          "break exits the entire loop; continue skips only the current iteration",
          "continue closes the program",
          "break only works in while loops",
        ],
        correctIndex: 1,
        explanation:
          "`break` stops the loop completely, whereas `continue` jumps to the next pass.",
      },
      {
        id: "q2-bc",
        question: "What does `for i in range(1, 5): if i == 3: continue; print(i)` output?",
        options: ["1 2", "1 2 4", "1 2 3 4", "3"],
        correctIndex: 1,
        explanation: "Only `i == 3` is skipped, so `1`, `2`, and `4` print on separate lines.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-6-6-1",
        title: "Stop at 3",
        difficulty: "Easy",
        prompt: "Inside `for i in range(1, 10):`, `break` when `i == 4` so only 1, 2, 3 print.",
        starterCode: `for i in range(1, 10):\n    `,
        hint: "Put if i == 4: break before print(i).",
        expectedOutputExample: "1\n2\n3",
        sampleSolution: `for i in range(1, 10):
    if i == 4:
        break
    print(i)`,
      },
      {
        id: "ex-6-6-2",
        title: "Skip Number 3",
        difficulty: "Medium",
        prompt: "Print 1 to 5, using `continue` to skip 3.",
        starterCode: `for i in range(1, 6):\n    `,
        hint: "if i == 3: continue",
        expectedOutputExample: "1\n2\n4\n5",
        sampleSolution: `for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,
      },
      {
        id: "ex-6-6-3",
        title: "Find First Multiple of 7",
        difficulty: "Challenge",
        prompt: "Loop from 10 to 30; print the first number divisible by 7 and `break` immediately.",
        starterCode: `for n in range(10, 31):\n    `,
        hint: "if n % 7 == 0: print(n); break",
        expectedOutputExample: "14",
        sampleSolution: `for n in range(10, 31):
    if n % 7 == 0:
        print(n)
        break`,
      },
    ],
    summary: [
      "`break` stops and exits the entire loop right away.",
      "`continue` skips the rest of the current pass and jumps to the next iteration.",
      "In search problems, using `break` once a match is found avoids unnecessary work.",
    ],
  },
  {
    slug: "nested-loops",
    moduleId: 6,
    moduleTitle: "Loops (for & while)",
    lessonNumber: "6.7",
    title: "Nested Loops & Pattern Logic",
    difficulty: "Beginner",
    durationMinutes: 20,
    objectives: [
      "Understand how a loop inside a loop (Nested Loop) executes",
      "Connect the outer loop (rows) and inner loop (columns)",
      "Build simple star patterns and number grids",
    ],
    explanation: {
      whatItMeans:
        "A nested loop is an inner loop placed inside an outer loop.",
      whyItIsNeeded:
        "Whenever you work with 2D structures — grids, tables, star patterns, or checking every student's marks across every subject — nested loops are used.",
      howItWorks:
        "For EACH single iteration of the outer loop, the inner loop runs all the way from start to finish! If the outer loop runs 3 times and the inner loop runs 2 times, the inner body executes `3 x 2 = 6` times total.",
      realLifeExampleTitle: "Hours and Minutes on a Clock",
      realLifeExample:
        "Every time the hour hand (`outer loop`) moves forward 1 hour, the minute hand (`inner loop`) completes a full 60-minute circle. Then for the next hour, it goes around 60 minutes again!",
      keyRule:
        "Outer loop = rows (vertical); Inner loop = columns inside each row (horizontal).",
    },
    visualizer: {
      type: "loop",
      loopPreset: "nested-loop",
      title: "Interactive Nested Loop Grid",
      hinglishHint:
        "Change rows and watch how col 1 and col 2 complete fully for every single row.",
    },
    codeExample: {
      filename: "nested_stars.py",
      code: `for row in range(1, 4):
    line = ""
    for col in range(row):
        line += "*"
    print(line)`,
      caption: "Row 1 -> 1 star, Row 2 -> 2 stars, Row 3 -> 3 stars.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "for row in range(1, 4):",
        '    line = ""',
        "    for col in range(row):",
        '        line += "*"',
        "    print(line)",
      ],
      steps: [
        {
          line: 1,
          code: "for row in range(1, 4):",
          variables: { row: { type: "int", value: 1 } },
          output: "",
          explanation: "Outer loop Round 1: row = 1.",
          status: "running",
        },
        {
          line: 2,
          code: '    line = ""',
          variables: { row: { type: "int", value: 1 }, line: { type: "str", value: "" } },
          output: "",
          explanation: "Reset line = \"\" for Row 1.",
          status: "running",
        },
        {
          line: 3,
          code: "    for col in range(row):",
          variables: {
            row: { type: "int", value: 1 },
            line: { type: "str", value: "" },
            col: { type: "int", value: 0 },
          },
          output: "",
          explanation: "Inner loop range(1): col = 0.",
          status: "running",
        },
        {
          line: 4,
          code: '        line += "*"',
          variables: {
            row: { type: "int", value: 1 },
            line: { type: "str", value: "*" },
            col: { type: "int", value: 0 },
          },
          output: "",
          explanation: 'Appended "*" to line.',
          status: "running",
        },
        {
          line: 5,
          code: "    print(line)",
          variables: {
            row: { type: "int", value: 1 },
            line: { type: "str", value: "*" },
            col: { type: "int", value: 0 },
          },
          output: "*",
          explanation: "Row 1 complete: printed '*'.",
          status: "running",
        },
        {
          line: 1,
          code: "for row in range(1, 4):",
          variables: {
            row: { type: "int", value: 2 },
            line: { type: "str", value: "*" },
            col: { type: "int", value: 0 },
          },
          output: "*",
          explanation: "Outer loop Round 2: row = 2.",
          status: "running",
        },
        {
          line: 2,
          code: '    line = ""',
          variables: {
            row: { type: "int", value: 2 },
            line: { type: "str", value: "" },
            col: { type: "int", value: 0 },
          },
          output: "*",
          explanation: "Reset line = \"\" for Row 2.",
          status: "running",
        },
        {
          line: 4,
          code: '        line += "*"',
          variables: {
            row: { type: "int", value: 2 },
            line: { type: "str", value: "**" },
            col: { type: "int", value: 1 },
          },
          output: "*",
          explanation: "Inner loop range(2) ran twice (col=0, 1) -> line = '**'.",
          status: "running",
        },
        {
          line: 5,
          code: "    print(line)",
          variables: {
            row: { type: "int", value: 2 },
            line: { type: "str", value: "**" },
            col: { type: "int", value: 1 },
          },
          output: "*\n**",
          explanation: "Row 2 complete: printed '**'.",
          status: "running",
        },
        {
          line: 1,
          code: "for row in range(1, 4):",
          variables: {
            row: { type: "int", value: 3 },
            line: { type: "str", value: "**" },
            col: { type: "int", value: 1 },
          },
          output: "*\n**",
          explanation: "Outer loop Round 3: row = 3.",
          status: "running",
        },
        {
          line: 2,
          code: '    line = ""',
          variables: {
            row: { type: "int", value: 3 },
            line: { type: "str", value: "" },
            col: { type: "int", value: 1 },
          },
          output: "*\n**",
          explanation: "Reset line for Row 3.",
          status: "running",
        },
        {
          line: 4,
          code: '        line += "*"',
          variables: {
            row: { type: "int", value: 3 },
            line: { type: "str", value: "***" },
            col: { type: "int", value: 2 },
          },
          output: "*\n**",
          explanation: "Inner loop range(3) ran 3 times -> line = '***'.",
          status: "running",
        },
        {
          line: 5,
          code: "    print(line)",
          variables: {
            row: { type: "int", value: 3 },
            line: { type: "str", value: "***" },
            col: { type: "int", value: 2 },
          },
          output: "*\n**\n***",
          explanation: "Row 3 complete: printed '***' — triangle pattern finished!",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run this 5-row number triangle pattern!",
      starterCode: `for row in range(1, 6):
    line = ""
    for col in range(1, row + 1):
        line += str(col)
    print(line)`,
    },
    quiz: [
      {
        id: "q1-nestedloop",
        question: "If an outer loop runs 3 times and an inner loop runs 4 times, how many times does the inner body run?",
        options: ["7 times", "12 times", "3 times", "4 times"],
        correctIndex: 1,
        explanation: "For each of the 3 outer passes, the inner loop runs 4 times: `3 * 4 = 12`.",
      },
      {
        id: "q2-nestedloop",
        question: "In pattern printing, what do the outer and inner loops normally represent?",
        options: [
          "Outer = columns, Inner = rows",
          "Outer = rows, Inner = columns inside each row",
          "Both are rows",
          "Neither",
        ],
        correctIndex: 1,
        explanation: "The outer loop steps through each row, and the inner loop builds/prints the columns of that row.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-6-7-1",
        title: "2x3 Coordinate Grid",
        difficulty: "Easy",
        prompt: "Loop `r` in `range(1, 3)` and `c` in `range(1, 4)` to print each `r c` pair.",
        starterCode: `for r in range(1, 3):\n    for c in range(1, 4):\n        `,
        hint: "print(r, c)",
        expectedOutputExample: "1 1\n1 2\n1 3\n2 1\n2 2\n2 3",
        sampleSolution: `for r in range(1, 3):
    for c in range(1, 4):
        print(r, c)`,
      },
      {
        id: "ex-6-7-2",
        title: "3x3 Square of Stars",
        difficulty: "Medium",
        prompt: "Use nested loops to print 3 rows of 3 stars (`***`).",
        starterCode: `for r in range(3):\n    row_text = ""\n`,
        hint: 'Inside inner loop range(3): row_text += "*", then print(row_text) in outer loop.',
        expectedOutputExample: "***\n***\n***",
        sampleSolution: `for r in range(3):
    row_text = ""
    for c in range(3):
        row_text += "*"
    print(row_text)`,
      },
      {
        id: "ex-6-7-3",
        title: "Number Triangle",
        difficulty: "Challenge",
        prompt: "Print `1` on row 1, `12` on row 2, `123` on row 3, and `1234` on row 4.",
        starterCode: `for r in range(1, 5):\n    line = ""\n`,
        hint: "Inner loop for c in range(1, r + 1): line += str(c)",
        expectedOutputExample: "1\n12\n123\n1234",
        sampleSolution: `for r in range(1, 5):
    line = ""
    for c in range(1, r + 1):
        line += str(c)
    print(line)`,
      },
    ],
    summary: [
      "In a nested loop, the inner loop runs completely for every single iteration of the outer loop.",
      "Total inner executions = outer count * inner count.",
      "Modules 1–6 complete! You now understand variables, I/O, operators, conditionals, and loops visually — next up: Strings & Lists in Modules 7–8.",
    ],
  },
];
