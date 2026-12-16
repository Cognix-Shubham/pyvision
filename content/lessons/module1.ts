import type { LessonContent } from "./types";

export const MODULE_1_LESSONS: LessonContent[] = [
  {
    slug: "what-is-programming",
    moduleId: 1,
    moduleTitle: "Introduction to Python & Programming",
    lessonNumber: "1.1",
    title: "What is Programming?",
    difficulty: "Absolute Beginner",
    durationMinutes: 10,
    objectives: [
      "Understand what programming and a program actually mean",
      "Learn why a computer cannot guess and needs exact instructions",
      "Watch how a simple sequence of steps produces output",
    ],
    explanation: {
      whatItMeans:
        "Programming means giving a computer clear, step-by-step instructions so it can perform a task for you. The language we use to write those instructions is called a programming language (such as Python).",
      whyItIsNeeded:
        "Computers are very fast, but they cannot guess what you want on their own. Once you give exact steps — do this first, then do that — a computer can repeat the job accurately without getting tired.",
      howItWorks:
        "You write instructions inside a file (called code). When you run the code, the computer reads and executes each instruction one by one from the first line to the last.",
      realLifeExampleTitle: "A Recipe for Making Tea",
      realLifeExample:
        "Imagine teaching a friend how to make tea over the phone: 1) Turn on the stove, 2) Pour water into a pan, 3) Add tea leaves and milk, 4) Pour into a cup after boiling. If the steps are out of order, the result goes wrong. Code works just like a clear recipe!",
      keyRule:
        "A computer does exactly what you write — not what you meant in your head. Clear steps lead to accurate results.",
    },
    visualizer: {
      type: "concept",
      title: "Step-by-Step Instruction Flow",
      hinglishHint:
        "Click Next below to see how the computer runs each instruction from line 1 to line 3.",
    },
    codeExample: {
      filename: "morning_steps.py",
      code: `print("Step 1: Wake up")
print("Step 2: Drink water")
print("Step 3: Start learning Python")`,
      caption: "Three simple instructions running one after another from top to bottom.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'print("Step 1: Wake up")',
        'print("Step 2: Drink water")',
        'print("Step 3: Start learning Python")',
      ],
      steps: [
        {
          line: 1,
          code: 'print("Step 1: Wake up")',
          variables: {},
          output: "Step 1: Wake up",
          explanation:
            "The computer read line 1 and printed 'Step 1: Wake up' on the screen.",
          status: "running",
        },
        {
          line: 2,
          code: 'print("Step 2: Drink water")',
          variables: {},
          output: "Step 1: Wake up\nStep 2: Drink water",
          explanation:
            "After finishing line 1, the computer moved to line 2 and printed the next message.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("Step 3: Start learning Python")',
          variables: {},
          output:
            "Step 1: Wake up\nStep 2: Drink water\nStep 3: Start learning Python",
          explanation:
            "The final line executed and the program finished cleanly.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run this code first, then edit the lines to print your own 3-step daily routine.",
      starterCode: `print("Step 1: Open PyVision")
print("Step 2: Understand logic")
print("Step 3: Practice daily")`,
    },
    quiz: [
      {
        id: "q1-prog",
        question: "What is the best definition of programming?",
        options: [
          "Assembling computer hardware parts",
          "Writing step-by-step instructions for a computer to follow",
          "Memorizing difficult math formulas",
          "Downloading software from the internet",
        ],
        correctIndex: 1,
        explanation:
          "Programming means writing clear, ordered instructions so a computer can complete a task.",
      },
      {
        id: "q2-prog",
        question: "In what order does Python normally run your code?",
        options: [
          "From bottom to top",
          "In a random order",
          "From top to bottom, one line after another",
          "Shortest line first",
        ],
        correctIndex: 2,
        explanation:
          "By default, Python executes instructions sequentially from top to bottom.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-1-1-1",
        title: "Introduce Yourself",
        difficulty: "Easy",
        prompt:
          "Write a Python program that prints your name and your city on two separate lines.",
        starterCode: `# Print your name and city\nprint("My name is ...")\n`,
        hint: "Use a separate print(\"...\") statement for each line.",
        expectedOutputExample: "My name is Aarav\nI live in Jaipur",
        sampleSolution: `print("My name is Aarav")
print("I live in Jaipur")`,
      },
      {
        id: "ex-1-1-2",
        title: "Tea Recipe in Code",
        difficulty: "Medium",
        prompt:
          "Print 3 steps for making noodles or tea in the correct order.",
        starterCode: `print("1. ...")\n`,
        hint: "Put the first step in the first print() and the last step in the final print().",
        expectedOutputExample:
          "1. Boil water\n2. Add noodles and masala\n3. Serve hot",
        sampleSolution: `print("1. Boil water")
print("2. Add noodles and masala")
print("3. Serve hot")`,
      },
      {
        id: "ex-1-1-3",
        title: "Mini Progress Banner",
        difficulty: "Challenge",
        prompt:
          "Print a clean 3-line welcome banner with dashes above and below and 'Python Day 1' in the middle.",
        starterCode: `print("---")\n`,
        hint: "Use three print() calls: dashes on lines 1 and 3, and the title on line 2.",
        expectedOutputExample: "-----------------\nPython Day 1\n-----------------",
        sampleSolution: `print("-----------------")
print("Python Day 1")
print("-----------------")`,
      },
    ],
    summary: [
      "Programming means giving a computer clear, step-by-step instructions.",
      "The computer executes instructions from top to bottom in exact order.",
      "Order matters — the wrong sequence produces the wrong result.",
    ],
  },
  {
    slug: "why-python",
    moduleId: 1,
    moduleTitle: "Introduction to Python & Programming",
    lessonNumber: "1.2",
    title: "Why Python?",
    difficulty: "Absolute Beginner",
    durationMinutes: 10,
    objectives: [
      "Understand why Python is considered the friendliest language for beginners",
      "See how Python syntax avoids unnecessary symbols and clutter",
      "Learn where Python is used in real-world software",
    ],
    explanation: {
      whatItMeans:
        "Python is a high-level programming language designed so its code looks clean and readable — almost like simple English.",
      whyItIsNeeded:
        "Many older languages require extra brackets, semicolons, and boilerplate just to print one line. Beginners often get stuck on punctuation instead of logic. Python lets you focus on problem solving first.",
      howItWorks:
        "Python replaces noisy symbols (like ; at every line end or { } around every block) with clean indentation and plain English keywords such as if, for, and print.",
      realLifeExampleTitle: "Automatic vs Manual Car",
      realLifeExample:
        "When learning to drive, an automatic car lets you focus on the road and traffic rules instead of stalling on gears and clutch timing. Python gives beginners that same smooth start — yet it is powerful enough to run web backends, data science, and AI systems.",
      keyRule:
        "Simple syntax does not mean weak — Python is easy to read and also one of the most widely used languages in the tech industry.",
    },
    visualizer: {
      type: "concept",
      title: "Clean & Readable Python",
      hinglishHint:
        "See how Python calculates and prints a total in just 3 readable lines with no extra punctuation.",
    },
    codeExample: {
      filename: "why_python.py",
      code: `price = 50
quantity = 3
print("Total bill:", price * quantity)`,
      caption: "Reads almost like plain English — price, quantity, and Total bill.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "price = 50",
        "quantity = 3",
        'print("Total bill:", price * quantity)',
      ],
      steps: [
        {
          line: 1,
          code: "price = 50",
          variables: { price: { type: "int", value: 50 } },
          output: "",
          explanation: "Stored 50 under the label 'price' — no semicolon or type keyword needed.",
          status: "running",
        },
        {
          line: 2,
          code: "quantity = 3",
          variables: {
            price: { type: "int", value: 50 },
            quantity: { type: "int", value: 3 },
          },
          output: "",
          explanation: "Stored 3 in quantity.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("Total bill:", price * quantity)',
          variables: {
            price: { type: "int", value: 50 },
            quantity: { type: "int", value: 3 },
          },
          output: "Total bill: 150",
          explanation: "Python multiplied 50 * 3 = 150 and printed 'Total bill: 150'.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Change price or quantity and click Run to see how easily Python calculates the bill.",
      starterCode: `price = 50
quantity = 3
print("Total bill:", price * quantity)`,
    },
    quiz: [
      {
        id: "q1-why-py",
        question: "Why is Python a great starting language for beginners?",
        options: [
          "It only works with numbers",
          "Its syntax is clean and readable like plain English",
          "It never produces errors",
          "It only builds mobile apps",
        ],
        correctIndex: 1,
        explanation:
          "Python's clean syntax lets beginners focus on logic without fighting extra symbols.",
      },
      {
        id: "q2-why-py",
        question: "Is Python only used by beginners?",
        options: [
          "Yes, real companies do not use it",
          "No, it is widely used in web backends, automation, data science, and AI",
          "Only in school exams",
          "Only for small games",
        ],
        correctIndex: 1,
        explanation:
          "Python is beginner-friendly to learn and heavily used in real-world engineering, AI, and web development.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-1-2-1",
        title: "Readable Greeting",
        difficulty: "Easy",
        prompt: "Print on screen: 'Python is easy to read!'",
        starterCode: `print("...")`,
        hint: "Write the exact message inside quotes inside print().",
        expectedOutputExample: "Python is easy to read!",
        sampleSolution: `print("Python is easy to read!")`,
      },
      {
        id: "ex-1-2-2",
        title: "Quick Total Price",
        difficulty: "Medium",
        prompt:
          "Set pen_price = 15 and count = 4, then print 'Total:' followed by 60.",
        starterCode: `pen_price = 15\ncount = 4\n`,
        hint: 'Use print("Total:", pen_price * count).',
        expectedOutputExample: "Total: 60",
        sampleSolution: `pen_price = 15
count = 4
print("Total:", pen_price * count)`,
      },
      {
        id: "ex-1-2-3",
        title: "3 Areas of Python",
        difficulty: "Challenge",
        prompt:
          "Print three uses of Python on separate lines: Web Development, Data Science, Automation.",
        starterCode: `# Write 3 print statements\n`,
        hint: "Write one print() statement for each numbered item.",
        expectedOutputExample:
          "1. Web Development\n2. Data Science\n3. Automation",
        sampleSolution: `print("1. Web Development")
print("2. Data Science")
print("3. Automation")`,
      },
    ],
    summary: [
      "Python syntax is clean, short, and similar to plain English.",
      "Beginners can focus on logic and problem solving right away.",
      "Python is widely used in software engineering, automation, data analysis, and AI.",
    ],
  },
  {
    slug: "how-python-runs",
    moduleId: 1,
    moduleTitle: "Introduction to Python & Programming",
    lessonNumber: "1.3",
    title: "How Python Runs Your Code",
    difficulty: "Absolute Beginner",
    durationMinutes: 12,
    objectives: [
      "Understand how the Python interpreter executes code line by line",
      "See the difference between memory updates and screen output",
      "Predict what happens on each line before running a program",
    ],
    explanation: {
      whatItMeans:
        "When you run Python code, a program called the Python Interpreter reads your code line by line and translates it into actions the computer can execute.",
      whyItIsNeeded:
        "Humans write readable Python code, while the CPU only understands binary instructions (0s and 1s). The interpreter acts as the translator in between.",
      howItWorks:
        "The interpreter starts at line 1: it checks syntax, performs the action (such as storing a value in memory or printing to screen), and moves to line 2. If any line has an error, execution stops right there.",
      realLifeExampleTitle: "A Live Translator",
      realLifeExample:
        "Imagine a speaker giving a speech while a live translator translates every sentence immediately for the audience. If the speaker says an unknown word, the translator pauses right there to ask for clarification. The Python interpreter works just like that translator.",
      keyRule:
        "Calculations and variable storage happen silently in memory; only what you pass to print() appears on screen.",
    },
    visualizer: {
      type: "io",
      title: "Interpreter Line-by-Line Walkthrough",
      hinglishHint:
        "Notice that lines 1–3 produce no screen output — output only appears on line 4 (print).",
    },
    codeExample: {
      filename: "interpreter_flow.py",
      code: `a = 10
b = 20
sum_ab = a + b
print("Result is:", sum_ab)`,
      caption: "Lines 1–3 work in memory; line 4 displays the result on screen.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "a = 10",
        "b = 20",
        "sum_ab = a + b",
        'print("Result is:", sum_ab)',
      ],
      steps: [
        {
          line: 1,
          code: "a = 10",
          variables: { a: { type: "int", value: 10 } },
          output: "",
          explanation: "The interpreter ran line 1: stored 'a' = 10 in memory. The screen is still empty.",
          status: "running",
        },
        {
          line: 2,
          code: "b = 20",
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
          },
          output: "",
          explanation: "Line 2 stored 'b' = 20 in memory.",
          status: "running",
        },
        {
          line: 3,
          code: "sum_ab = a + b",
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
            sum_ab: { type: "int", value: 30 },
          },
          output: "",
          explanation: "Line 3 calculated a (10) + b (20) = 30 and stored it in sum_ab.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Result is:", sum_ab)',
          variables: {
            a: { type: "int", value: 10 },
            b: { type: "int", value: 20 },
            sum_ab: { type: "int", value: 30 },
          },
          output: "Result is: 30",
          explanation: "Line 4 called print() and displayed 'Result is: 30' on screen.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Add another print() between the lines and run it to watch the exact execution order.",
      starterCode: `a = 10
b = 20
print("Calculating...")
sum_ab = a + b
print("Result is:", sum_ab)`,
    },
    quiz: [
      {
        id: "q1-runs",
        question: "If line 1 is `a = 10` and there is no `print()`, what appears on screen?",
        options: [
          "10",
          "a = 10",
          "Nothing is printed on screen",
          "An error",
        ],
        correctIndex: 2,
        explanation:
          "Assignment only stores a value in memory. You only see screen output when you call print().",
      },
      {
        id: "q2-runs",
        question: "What does the Python Interpreter do?",
        options: [
          "Deletes your code",
          "Reads and executes code line by line",
          "Checks your internet speed",
          "Locks the keyboard",
        ],
        correctIndex: 1,
        explanation:
          "The interpreter reads your Python code step by step and translates it for the computer to run.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-1-3-1",
        title: "Trace Before Running",
        difficulty: "Easy",
        prompt:
          "Predict the output in your head first, then run this in the editor to verify: x = 4, y = 6, print(x + y).",
        starterCode: `x = 4\ny = 6\nprint(x + y)`,
        hint: "Python adds 4 + 6 and prints the result.",
        expectedOutputExample: "10",
        sampleSolution: `x = 4
y = 6
print(x + y)`,
      },
      {
        id: "ex-1-3-2",
        title: "Order Matters",
        difficulty: "Medium",
        prompt:
          "Write 3 print() lines to print Start, Middle, and End in exact top-to-bottom order.",
        starterCode: `print("Start")\n`,
        hint: "Put Start on line 1, Middle on line 2, and End on line 3.",
        expectedOutputExample: "Start\nMiddle\nEnd",
        sampleSolution: `print("Start")
print("Middle")
print("End")`,
      },
      {
        id: "ex-1-3-3",
        title: "Silent Math vs Printed Math",
        difficulty: "Challenge",
        prompt:
          "Multiply num1 = 7 and num2 = 8, store the result in a variable `ans`, and print only `ans`.",
        starterCode: `num1 = 7\nnum2 = 8\n`,
        hint: "Write ans = num1 * num2 and then print(ans).",
        expectedOutputExample: "56",
        sampleSolution: `num1 = 7
num2 = 8
ans = num1 * num2
print(ans)`,
      },
    ],
    summary: [
      "The Python interpreter executes code line by line from top to bottom.",
      "Assignment (=) updates memory silently without printing to screen.",
      "Use print() whenever you want to display output on screen.",
    ],
  },
  {
    slug: "first-print-program",
    moduleId: 1,
    moduleTitle: "Introduction to Python & Programming",
    lessonNumber: "1.4",
    title: "Your First print() Program",
    difficulty: "Absolute Beginner",
    durationMinutes: 12,
    objectives: [
      "Write valid print() statements cleanly",
      "Understand single quotes (' ') vs double quotes (\" \")",
      "Print multiple items together separated by commas",
    ],
    explanation: {
      whatItMeans:
        "`print()` is a built-in Python function that displays whatever you place inside the parentheses `()` onto the output screen.",
      whyItIsNeeded:
        "To show messages, calculations, or answers to the user, `print()` is the most basic and essential tool in Python.",
      howItWorks:
        "When printing text, wrap it in quotes (`\"Hello\"` or `'Hello'`) so Python knows it is literal text rather than a variable name or command. Numbers do not need quotes.",
      realLifeExampleTitle: "A Notice Board",
      realLifeExample:
        "Imagine a workshop where all work happens behind closed doors. `print()` is the notice board outside — whatever you hand to `print()` is what gets posted publicly on the screen.",
      keyRule:
        "Text must always have matching quotes: if you start with a double quote, close with a double quote.",
    },
    visualizer: {
      type: "io",
      title: "Interactive print() Tester",
      hinglishHint:
        "Edit the message below and watch print() send that exact text to the output panel.",
      editableMessage: "Hello, Python World!",
    },
    codeExample: {
      filename: "first_print.py",
      code: `print("Hello, PyVision!")
print('Single quotes work too.')
print("2 + 3 =", 2 + 3)`,
      caption: "Text inside quotes prints as-is; math outside quotes gets evaluated.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'print("Hello, PyVision!")',
        "print('Single quotes work too.')",
        'print("2 + 3 =", 2 + 3)',
      ],
      steps: [
        {
          line: 1,
          code: 'print("Hello, PyVision!")',
          variables: {},
          output: "Hello, PyVision!",
          explanation: "The text inside double quotes was printed to the screen.",
          status: "running",
        },
        {
          line: 2,
          code: "print('Single quotes work too.')",
          variables: {},
          output:
            "Hello, PyVision!\nSingle quotes work too.",
          explanation: "Single quotes ('...') work the exact same way in Python.",
          status: "running",
        },
        {
          line: 3,
          code: 'print("2 + 3 =", 2 + 3)',
          variables: {},
          output:
            "Hello, PyVision!\nSingle quotes work too.\n2 + 3 = 5",
          explanation:
            'The first item "2 + 3 =" was in quotes so it printed as text; the second item 2 + 3 had no quotes so Python calculated 5.',
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        'Run this to see the difference between `"2 + 3"` (with quotes) and `2 + 3` (without quotes)!',
      starterCode: `print("With quotes:", "2 + 3")
print("Without quotes:", 2 + 3)`,
    },
    quiz: [
      {
        id: "q1-print",
        question: 'What is the output of `print("10 + 5")`?',
        options: ["15", "10 + 5", "Error", "105"],
        correctIndex: 1,
        explanation:
          "Because 10 + 5 is inside quotes, Python treats it as plain text instead of doing addition.",
      },
      {
        id: "q2-print",
        question: "Which print statement is valid Python?",
        options: [
          'print("Hello\')',
          'print(Hello)',
          'print("Hello")',
          'Print("Hello")',
        ],
        correctIndex: 2,
        explanation:
          "print must be lowercase and text must have matching quotes on both sides.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-1-4-1",
        title: "Welcome Line",
        difficulty: "Easy",
        prompt: 'Print "Welcome to Python!" on screen.',
        starterCode: `print("")`,
        hint: "Type the exact message inside the quotes.",
        expectedOutputExample: "Welcome to Python!",
        sampleSolution: `print("Welcome to Python!")`,
      },
      {
        id: "ex-1-4-2",
        title: "Quote Inside a Quote",
        difficulty: "Medium",
        prompt:
          "Print a sentence that contains an apostrophe: It's a great day!",
        starterCode: `print("")`,
        hint: "Wrap the sentence in double quotes (\"...\") so the single quote (') inside does not end the string early.",
        expectedOutputExample: "It's a great day!",
        sampleSolution: `print("It's a great day!")`,
      },
      {
        id: "ex-1-4-3",
        title: "Simple Math Label",
        difficulty: "Challenge",
        prompt:
          "Use one print() call with text and math to print: '5 times 4 is 20'.",
        starterCode: `print("5 times 4 is", )`,
        hint: "Write 5 * 4 after the comma.",
        expectedOutputExample: "5 times 4 is 20",
        sampleSolution: `print("5 times 4 is", 5 * 4)`,
      },
    ],
    summary: [
      "print() displays output on screen.",
      "Text must be wrapped in matching single ('...') or double (\"...\") quotes.",
      "Separate multiple items with a comma (,) inside print() to display them together.",
    ],
  },
  {
    slug: "comments-and-readability",
    moduleId: 1,
    moduleTitle: "Introduction to Python & Programming",
    lessonNumber: "1.5",
    title: "Comments & Code Readability",
    difficulty: "Absolute Beginner",
    durationMinutes: 10,
    objectives: [
      "Understand what a # comment is and how the Python interpreter ignores it",
      "Learn why clean, readable code matters",
      "Know when writing a comment is genuinely helpful",
    ],
    explanation: {
      whatItMeans:
        "A comment is a human-readable note inside code starting with `#` (the hash symbol). The Python interpreter completely ignores everything after `#` on that line.",
      whyItIsNeeded:
        "If you read code you wrote two months ago without notes, it is easy to forget why you wrote a tricky line. Comments help teammates and future-you understand the intent.",
      howItWorks:
        "When the interpreter sees `#`, it skips the rest of that line. Only code outside comments gets executed.",
      realLifeExampleTitle: "Margin Notes in a Textbook",
      realLifeExample:
        "Writing a small pencil note in the margin of your notebook — like 'Check this formula before the test' — does not change the textbook chapter, it just helps the reader. Comments work the exact same way.",
      keyRule:
        "Use comments to explain WHY something is done. Keep them short and useful instead of stating the obvious.",
    },
    visualizer: {
      type: "concept",
      title: "How Python Skips Comments",
      hinglishHint:
        "Watch the step trace: line 1 and the # note on line 3 are ignored while only real code runs.",
    },
    codeExample: {
      filename: "comments_demo.py",
      code: `# Calculate total pocket money for 2 weeks
weekly = 200
total = weekly * 2  # 2 weeks
print("Total:", total)`,
      caption: "Everything after # on a line is ignored by Python.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "# Calculate total pocket money for 2 weeks",
        "weekly = 200",
        "total = weekly * 2  # 2 weeks",
        'print("Total:", total)',
      ],
      steps: [
        {
          line: 1,
          code: "# Calculate total pocket money for 2 weeks",
          variables: {},
          output: "",
          explanation: "Line 1 starts with '#', so Python treats it as a comment and skips it.",
          status: "running",
        },
        {
          line: 2,
          code: "weekly = 200",
          variables: { weekly: { type: "int", value: 200 } },
          output: "",
          explanation: "Stored 200 inside weekly.",
          status: "running",
        },
        {
          line: 3,
          code: "total = weekly * 2  # 2 weeks",
          variables: {
            weekly: { type: "int", value: 200 },
            total: { type: "int", value: 400 },
          },
          output: "",
          explanation: "Python calculated total = weekly * 2 (400) and ignored '# 2 weeks' at the end of the line.",
          status: "running",
        },
        {
          line: 4,
          code: 'print("Total:", total)',
          variables: {
            weekly: { type: "int", value: 200 },
            total: { type: "int", value: 400 },
          },
          output: "Total: 400",
          explanation: "Printed 'Total: 400' on screen.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Add `#` in front of one `print()` line to comment it out, then click Run to see what happens.",
      starterCode: `print("Line A runs")
# print("Line B is commented out")
print("Line C runs")`,
    },
    quiz: [
      {
        id: "q1-comments",
        question: "Which symbol starts a single-line comment in Python?",
        options: ["//", "/*", "#", "--"],
        correctIndex: 2,
        explanation: "Single-line comments in Python start with `#`.",
      },
      {
        id: "q2-comments",
        question: 'What is the output of `print("Hi") # say hello`?',
        options: [
          "Hi # say hello",
          "Hi",
          "SyntaxError",
          "Nothing",
        ],
        correctIndex: 1,
        explanation:
          "Python runs `print(\"Hi\")` and ignores the `# say hello` comment.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-1-5-1",
        title: "Add a Header Comment",
        difficulty: "Easy",
        prompt:
          "Write a one-line comment explaining what the program does, then print a learning motto.",
        starterCode: `# ...\nprint("Practice makes progress!")`,
        hint: "Start the first line with #.",
        expectedOutputExample: "Practice makes progress!",
        sampleSolution: `# Prints my favorite learning motto
print("Practice makes progress!")`,
      },
      {
        id: "ex-1-5-2",
        title: "Disable One Line Temporarily",
        difficulty: "Medium",
        prompt:
          "Comment out the middle line below using # so only 'First' and 'Third' are printed.",
        starterCode: `print("First")\nprint("Second")\nprint("Third")`,
        hint: "Add # at the very start of the second line.",
        expectedOutputExample: "First\nThird",
        sampleSolution: `print("First")
# print("Second")
print("Third")`,
      },
      {
        id: "ex-1-5-3",
        title: "Clean Readable Discount Code",
        difficulty: "Challenge",
        prompt:
          "Set price = 500 and discount = 100, add a helpful comment, and print the final price.",
        starterCode: `price = 500\ndiscount = 100\n`,
        hint: "Compute final_price = price - discount and print it.",
        expectedOutputExample: "Final price: 400",
        sampleSolution: `# Calculate final price after festival discount
price = 500
discount = 100
final_price = price - discount
print("Final price:", final_price)`,
      },
    ],
    summary: [
      "Anything after # on a line is a comment and is never executed.",
      "Comments are also handy for temporarily disabling a line while testing.",
      "Clear variable names plus short helpful comments make code easy to read.",
    ],
  },
  {
    slug: "common-beginner-errors",
    moduleId: 1,
    moduleTitle: "Introduction to Python & Programming",
    lessonNumber: "1.6",
    title: "Common Beginner Errors",
    difficulty: "Absolute Beginner",
    durationMinutes: 15,
    objectives: [
      "Read error messages as helpful clues rather than failures",
      "Understand the difference between SyntaxError and NameError",
      "Use line numbers and error messages to fix bugs yourself",
    ],
    explanation: {
      whatItMeans:
        "An error (or exception) happens when Python cannot understand a line or cannot carry out an instruction. It is Python's way of pointing out exactly where something went wrong.",
      whyItIsNeeded:
        "Every developer — from beginners to senior engineers — sees error messages every day. Learning to read them calmly lets you fix bugs quickly on your own.",
      howItWorks:
        "A Python error message (Traceback) gives you three clues: 1) the line number, 2) the error type (such as SyntaxError or NameError), and 3) a short description of why it failed.",
      realLifeExampleTitle: "Red Spell-Check Underline",
      realLifeExample:
        "When you mistype a word in a message and your phone underlines it in red, it is not scolding you — it is simply pointing to the word you should check. A Python traceback is that same helpful highlight.",
      keyRule:
        "Do not panic when you see an error: read the last line first (Error Type + Reason), then look at the line number above it.",
    },
    visualizer: {
      type: "concept",
      title: "Spotting a NameError Step-by-Step",
      hinglishHint:
        "Notice line 1 succeeds, and line 2 raises a NameError because of a typo ('nmae' instead of 'name').",
    },
    codeExample: {
      filename: "spot_the_error.py",
      code: `name = "Aarav"
print(nmae)`,
      caption: "Line 2 has a spelling mistake ('nmae') — Python reports a NameError.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: ['name = "Aarav"', "print(nmae)"],
      steps: [
        {
          line: 1,
          code: 'name = "Aarav"',
          variables: { name: { type: "str", value: "Aarav" } },
          output: "",
          explanation: "Line 1 is valid: 'name' is stored in memory.",
          status: "running",
        },
        {
          line: 2,
          code: "print(nmae)",
          variables: { name: { type: "str", value: "Aarav" } },
          output: "",
          explanation:
            "NameError: name 'nmae' is not defined — memory has 'name', not 'nmae'!",
          status: "error",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Run this broken snippet to see the real Python error, then fix the spelling bug and run it again!",
      starterCode: `city = "Delhi"
print("Welcome to", cty)`,
    },
    quiz: [
      {
        id: "q1-err",
        question: 'Which error occurs if you write `print("Hello)`?',
        options: [
          "SyntaxError (missing closing quote)",
          "MathError",
          "No error",
          "PrintError",
        ],
        correctIndex: 0,
        explanation:
          "Missing a closing quote breaks Python's grammar rules, so Python raises a SyntaxError.",
      },
      {
        id: "q2-err",
        question: "What is the most common cause of a NameError?",
        options: [
          "A slow computer",
          "Using a variable name that was never created or has a typo",
          "Using a large number",
          "Writing a comment",
        ],
        correctIndex: 1,
        explanation:
          "Python raises a NameError when it cannot find the variable name in memory (usually due to a spelling or capitalization typo).",
      },
    ],
    practiceExercises: [
      {
        id: "ex-1-6-1",
        title: "Fix the Missing Quote",
        difficulty: "Easy",
        prompt: 'Fix this broken line: `print("Python rocks!)`',
        starterCode: `print("Python rocks!)`,
        hint: "Add a closing double quote \" before the closing parenthesis.",
        expectedOutputExample: "Python rocks!",
        sampleSolution: `print("Python rocks!")`,
      },
      {
        id: "ex-1-6-2",
        title: "Fix the Case Sensitivity Bug",
        difficulty: "Medium",
        prompt:
          "Python treats uppercase and lowercase letters as different. Fix the code below so it prints 100.",
        starterCode: `Score = 100\nprint(score)`,
        hint: "Use the exact same spelling and casing in both lines (`score`).",
        expectedOutputExample: "100",
        sampleSolution: `score = 100
print(score)`,
      },
      {
        id: "ex-1-6-3",
        title: "Fix Two Bugs Together",
        difficulty: "Challenge",
        prompt:
          "This snippet has 2 errors (a missing parenthesis and a misspelled variable). Fix both.",
        starterCode: `item = "Book"\nprice = 250\nprint("Item:", itm\nprint("Price:", price)`,
        hint: "Change 'itm' to 'item' and add the closing ')' on line 3.",
        expectedOutputExample: "Item: Book\nPrice: 250",
        sampleSolution: `item = "Book"
price = 250
print("Item:", item)
print("Price:", price)`,
      },
    ],
    summary: [
      "Errors show you the exact line and reason — treat them as clues.",
      "SyntaxError means there is a grammar mistake (like missing quotes or parentheses).",
      "NameError means Python could not find that variable name (check spelling and letter case).",
    ],
  },
  {
    slug: "thinking-step-by-step",
    moduleId: 1,
    moduleTitle: "Introduction to Python & Programming",
    lessonNumber: "1.7",
    title: "Thinking Step-by-Step",
    difficulty: "Absolute Beginner",
    durationMinutes: 15,
    objectives: [
      "Break a problem into small steps (an algorithm) before coding",
      "Structure simple programs using Input -> Process -> Output",
      "Combine Module 1 skills to build a small calculator-style program",
    ],
    explanation: {
      whatItMeans:
        "The real secret to problem solving is not memorizing syntax — it is decomposition: breaking a larger task into small, clear steps (called an algorithm).",
      whyItIsNeeded:
        "Beginners often start typing code immediately and get stuck halfway. Writing out 3–4 plain steps first makes translating into Python much easier.",
      howItWorks:
        "Think of every beginner program in 3 parts: 1) Input (what values do we start with?), 2) Process (what calculation or decision do we need?), 3) Output (what should we show the user?).",
      realLifeExampleTitle: "Booking a Train Ticket",
      realLifeExample:
        "Booking a ticket follows a clear sequence: 1) Ticket price and number of seats (Input), 2) Multiply price by seats (Process), 3) Print the total fare (Output). Almost every app uses this Input-Process-Output pattern!",
      keyRule:
        "Plan your steps first (Input -> Process -> Output), then translate each step into Python.",
    },
    visualizer: {
      type: "concept",
      title: "Input -> Process -> Output in Action",
      hinglishHint:
        "Watch how inputs are stored first, then processed, and finally printed as output.",
    },
    codeExample: {
      filename: "ticket_bill.py",
      code: `# 1. Input data
ticket_price = 120
seats = 3

# 2. Process
total_fare = ticket_price * seats

# 3. Output
print("Seats:", seats)
print("Total Fare:", total_fare)`,
      caption: "Organizing beginner programs into Input -> Process -> Output keeps logic clean.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "# 1. Input data",
        "ticket_price = 120",
        "seats = 3",
        "",
        "# 2. Process",
        "total_fare = ticket_price * seats",
        "",
        "# 3. Output",
        'print("Seats:", seats)',
        'print("Total Fare:", total_fare)',
      ],
      steps: [
        {
          line: 2,
          code: "ticket_price = 120",
          variables: { ticket_price: { type: "int", value: 120 } },
          output: "",
          explanation: "Input 1: stored price of one seat (120).",
          status: "running",
        },
        {
          line: 3,
          code: "seats = 3",
          variables: {
            ticket_price: { type: "int", value: 120 },
            seats: { type: "int", value: 3 },
          },
          output: "",
          explanation: "Input 2: stored number of seats (3).",
          status: "running",
        },
        {
          line: 6,
          code: "total_fare = ticket_price * seats",
          variables: {
            ticket_price: { type: "int", value: 120 },
            seats: { type: "int", value: 3 },
            total_fare: { type: "int", value: 360 },
          },
          output: "",
          explanation: "Process: calculated 120 * 3 = 360 and stored it in total_fare.",
          status: "running",
        },
        {
          line: 9,
          code: 'print("Seats:", seats)',
          variables: {
            ticket_price: { type: "int", value: 120 },
            seats: { type: "int", value: 3 },
            total_fare: { type: "int", value: 360 },
          },
          output: "Seats: 3",
          explanation: "Output line 1 printed: Seats: 3.",
          status: "running",
        },
        {
          line: 10,
          code: 'print("Total Fare:", total_fare)',
          variables: {
            ticket_price: { type: "int", value: 120 },
            seats: { type: "int", value: 3 },
            total_fare: { type: "int", value: 360 },
          },
          output: "Seats: 3\nTotal Fare: 360",
          explanation: "Output line 2 printed: Total Fare: 360.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt:
        "Try a snack bill calculator: burger = 80, fries = 50, calculate the total and print it!",
      starterCode: `burger = 80
fries = 50
total = burger + fries
print("Total bill:", total)`,
    },
    quiz: [
      {
        id: "q1-steps",
        question: "What is the smartest first step before writing code?",
        options: [
          "Type random lines quickly",
          "Break the problem into Input -> Process -> Output steps",
          "Copy code without reading it",
          "Search for advanced keywords first",
        ],
        correctIndex: 1,
        explanation:
          "Planning Input -> Process -> Output clarifies the logic and prevents bugs.",
      },
      {
        id: "q2-steps",
        question: "What does 'Algorithm' mean in programming?",
        options: [
          "Only a calculus theorem",
          "A clear step-by-step plan to solve a problem",
          "A computer virus",
          "A keyboard shortcut",
        ],
        correctIndex: 1,
        explanation:
          "An algorithm is an ordered sequence of steps used to solve a task.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-1-7-1",
        title: "Daily Study Minutes",
        difficulty: "Easy",
        prompt:
          "If you study Python for 45 minutes a day, calculate and print the total minutes for 7 days.",
        starterCode: `daily_minutes = 45\ndays = 7\n`,
        hint: "Compute total_minutes = daily_minutes * days and print it.",
        expectedOutputExample: "Weekly study minutes: 315",
        sampleSolution: `daily_minutes = 45
days = 7
total_minutes = daily_minutes * days
print("Weekly study minutes:", total_minutes)`,
      },
      {
        id: "ex-1-7-2",
        title: "Split the Pizza Bill",
        difficulty: "Medium",
        prompt:
          "A total bill of 600 is shared equally among 3 friends. Calculate and print each person's share.",
        starterCode: `total_bill = 600\nfriends = 3\n`,
        hint: "Use the / operator: total_bill / friends.",
        expectedOutputExample: "Each pays: 200.0",
        sampleSolution: `total_bill = 600
friends = 3
per_person = total_bill / friends
print("Each pays:", per_person)`,
      },
      {
        id: "ex-1-7-3",
        title: "Savings Goal Tracker",
        difficulty: "Challenge",
        prompt:
          "Goal = 1000, saved = 350. Compute the remaining amount and print a clear message.",
        starterCode: `# 1. Input\ngoal = 1000\nsaved = 350\n# 2. Process & 3. Output\n`,
        hint: "Calculate remaining = goal - saved and print it.",
        expectedOutputExample: "Remaining to save: 650",
        sampleSolution: `goal = 1000
saved = 350
remaining = goal - saved
print("Remaining to save:", remaining)`,
      },
    ],
    summary: [
      "Breaking a big problem into small steps (decomposition) is a core coding skill.",
      "Most beginner programs fit cleanly into Input -> Process -> Output.",
      "Module 1 complete! Next in Module 2, we will visualize Variables and Data Types in memory.",
    ],
  },
];
