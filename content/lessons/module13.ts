import type { LessonContent } from "./types";

export const MODULE_13_LESSONS: LessonContent[] = [
  {
    slug: "how-call-stack-works",
    moduleId: 13,
    moduleTitle: "Recursion & Call Stack",
    lessonNumber: "13.1",
    title: "How the Call Stack Works",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Understand the call stack as a Last-In, First-Out (LIFO) stack of frames",
      "Trace nested function calls (function A calling function B)",
      "See how each stack frame keeps its own local variables separate",
    ],
    explanation: {
      whatItMeans:
        "Whenever a function is called, Python pushes a new 'stack frame' onto the call stack to hold its local variables and remember where to resume. When that function finishes, its frame is popped off the top.",
      whyItIsNeeded:
        "Understanding the call stack removes all mystery from nested calls and recursion — it explains how Python remembers multiple half-finished function calls at once.",
      howItWorks:
        "The call stack works like a stack of plates (LIFO: Last In, First Out). If step_one() calls step_two(), step_two's frame sits on top of step_one's frame. step_one pauses until step_two finishes and pops.",
      realLifeExampleTitle: "Nested Phone Calls",
      realLifeExample:
        "You call a friend, put them on hold to answer a courier at the door, finish with the courier first, and then resume talking to your friend.",
      keyRule:
        "The most recently called function always finishes and pops first (LIFO).",
    },
    visualizer: {
      type: "recursion",
      title: "Call Stack Push & Pop Trace",
      hinglishHint:
        "Har function call pe ek frame stack pe push hota hai; return hone par upar wala frame pehle pop hota hai.",
    },
    codeExample: {
      filename: "call_stack.py",
      code: `def double(x):
    return x * 2

def add_then_double(a, b):
    total = a + b
    return double(total)

print(add_then_double(3, 4))`,
      caption: "add_then_double pauses on line 6 while double(7) runs on top of the stack.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def double(x):",
        "    return x * 2",
        "",
        "def add_then_double(a, b):",
        "    total = a + b",
        "    return double(total)",
        "",
        "print(add_then_double(3, 4))",
      ],
      steps: [
        {
          line: 1,
          code: "def double(x):",
          variables: {
            double: { type: "function", value: "<function double(x)>" },
          },
          output: "",
          explanation: "Defines helper double(x).",
          status: "running",
        },
        {
          line: 4,
          code: "def add_then_double(a, b):",
          variables: {
            add_then_double: { type: "function", value: "<function add_then_double(a, b)>" },
          },
          output: "",
          explanation: "Defines add_then_double(a, b).",
          status: "running",
        },
        {
          line: 8,
          code: "print(add_then_double(3, 4))",
          variables: {
            stack: { type: "str", value: "[add_then_double(3, 4)]" },
          },
          output: "",
          explanation: "Pushes frame add_then_double(3, 4) onto the call stack.",
          status: "running",
        },
        {
          line: 5,
          code: "    total = a + b",
          variables: {
            total: { type: "int", value: 7 },
            stack: { type: "str", value: "[add_then_double]" },
          },
          output: "",
          explanation: "Computes local total = 7 inside add_then_double.",
          status: "running",
        },
        {
          line: 6,
          code: "    return double(total)",
          variables: {
            x: { type: "int", value: 7 },
            stack: { type: "str", value: "[add_then_double, double(7)]" },
          },
          output: "",
          explanation: "Pushes double(7) on top of the call stack while add_then_double waits.",
          status: "running",
        },
        {
          line: 2,
          code: "    return x * 2",
          variables: {
            result: { type: "int", value: 14 },
            stack: { type: "str", value: "[]" },
          },
          output: "14",
          explanation: "double(7) returns 14 and pops; add_then_double returns 14 and pops; print outputs 14.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Call one function from inside another and print messages before and after the inner call.",
      starterCode: `def inner():
    print("Inside inner")

def outer():
    print("Enter outer")
    inner()
    print("Exit outer")

outer()`,
    },
    quiz: [
      {
        id: "m13-l1-q1",
        question: "What data structure rule does the call stack follow?",
        options: [
          "FIFO (First In, First Out)",
          "LIFO (Last In, First Out)",
          "Random access",
          "Alphabetical order",
        ],
        correctIndex: 1,
        explanation: "The most recently pushed call frame always finishes and pops first (LIFO).",
      },
      {
        id: "m13-l1-q2",
        question: "What happens when a function calls another function?",
        options: [
          "The outer frame is deleted immediately",
          "The outer frame pauses while the inner frame is pushed on top",
          "Both functions share the exact same local variables",
          "Python raises RecursionError",
        ],
        correctIndex: 1,
        explanation: "The outer call frame remains paused underneath until the inner call returns.",
      },
    ],
    practiceExercises: [
      {
        id: "m13-l1-p1",
        title: "Trace Nested Frame Execution",
        difficulty: "Easy",
        prompt: "Write step_b() printing 'B' and step_a() printing 'A1', calling step_b(), then printing 'A2'.",
        starterCode: `def step_b():
    print("B")

def step_a():
    print("A1")
    step_b()
    print("A2")

step_a()`,
        hint: "step_a resumes right after step_b() returns.",
        expectedOutputExample: "A1\nB\nA2",
        sampleSolution: `def step_b():
    print("B")

def step_a():
    print("A1")
    step_b()
    print("A2")

step_a()`,
      },
    ],
    summary: [
      "Every function call pushes a frame onto the LIFO call stack.",
      "Caller frames pause safely until the called function returns.",
      "Returning pops the top frame and frees its local variables.",
    ],
  },
  {
    slug: "base-case-recursive-case",
    moduleId: 13,
    moduleTitle: "Recursion & Call Stack",
    lessonNumber: "13.2",
    title: "Base Case & Recursive Case",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Identify the two essential parts of recursion: base case and recursive case",
      "Write simple recursive functions that shrink input toward the base case",
      "Understand why missing a base case causes RecursionError",
    ],
    explanation: {
      whatItMeans:
        "Recursion is when a function solves a big problem by calling itself on a smaller version of the same problem, stopping when it hits a simple condition called the base case.",
      whyItIsNeeded:
        "Problems built out of self-similar subproblems — like countdowns, factorials, trees, and nested folders — often express themselves clearly and cleanly with recursion.",
      howItWorks:
        "Every valid recursive function has two branches: (1) Base Case — returns directly without calling itself; (2) Recursive Case — moves the argument strictly closer to the base case and calls itself. If the input never reaches the base case, the stack fills up and Python raises RecursionError.",
      realLifeExampleTitle: "Russian Nesting Dolls",
      realLifeExample:
        "To find the tiny prize inside nested dolls: open one doll (recursive step on a smaller doll) until you reach the smallest solid doll that cannot open (base case).",
      keyRule:
        "Always check the base case first, and ensure every recursive call moves closer to it.",
    },
    visualizer: {
      type: "recursion",
      title: "Countdown Base Case Stop",
      hinglishHint:
        "Base case wo condition hai jahan recursion rukta hai; recursive case problem ko chota karta hai.",
    },
    codeExample: {
      filename: "countdown.py",
      code: `def countdown(n):
    if n == 0:
        print("Lift off!")
        return
    print(n)
    countdown(n - 1)

countdown(3)`,
      caption: "countdown shrinks n from 3 down to 0 where the base case stops recursion.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def countdown(n):",
        "    if n == 0:",
        '        print("Lift off!")',
        "        return",
        "    print(n)",
        "    countdown(n - 1)",
        "",
        "countdown(3)",
      ],
      steps: [
        {
          line: 8,
          code: "countdown(3)",
          variables: { n: { type: "int", value: 3 } },
          output: "",
          explanation: "Initial call pushes frame countdown(3).",
          status: "running",
        },
        {
          line: 5,
          code: "    print(n)",
          variables: { n: { type: "int", value: 3 } },
          output: "3",
          explanation: "n is 3 (not 0), so it prints 3 and calls countdown(2).",
          status: "running",
        },
        {
          line: 5,
          code: "    print(n)",
          variables: { n: { type: "int", value: 2 } },
          output: "3\n2",
          explanation: "Frame countdown(2): prints 2 and calls countdown(1).",
          status: "running",
        },
        {
          line: 5,
          code: "    print(n)",
          variables: { n: { type: "int", value: 1 } },
          output: "3\n2\n1",
          explanation: "Frame countdown(1): prints 1 and calls countdown(0).",
          status: "running",
        },
        {
          line: 2,
          code: "    if n == 0:",
          variables: { n: { type: "int", value: 0 } },
          output: "3\n2\n1",
          explanation: "Frame countdown(0): reaches the base case n == 0.",
          status: "running",
        },
        {
          line: 3,
          code: '        print("Lift off!")',
          variables: { n: { type: "int", value: 0 } },
          output: "3\n2\n1\nLift off!",
          explanation: 'Prints "Lift off!" and returns, unwinding frames back to the top.',
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Write a recursive sum_to(n) function that returns 1 + 2 + ... + n.",
      starterCode: `def sum_to(n):
    if n <= 1:
        return n
    return n + sum_to(n - 1)

print(sum_to(5))`,
    },
    quiz: [
      {
        id: "m13-l2-q1",
        question: "What happens if a recursive function has no base case?",
        options: [
          "It returns 0 immediately",
          "It keeps calling itself until Python raises RecursionError",
          "Python turns it into a for loop",
          "It returns None after 1 call",
        ],
        correctIndex: 1,
        explanation: "Without a reachable base case, calls stack up past Python's recursion limit and raise RecursionError.",
      },
      {
        id: "m13-l2-q2",
        question: "In countdown(n), why must we call countdown(n - 1) instead of countdown(n)?",
        options: [
          "To make the argument move toward the base case n == 0",
          "Because n cannot be passed to functions",
          "To double the output",
          "Because Python requires subtraction in recursion",
        ],
        correctIndex: 0,
        explanation: "Each recursive step must simplify the input toward the stopping condition.",
      },
    ],
    practiceExercises: [
      {
        id: "m13-l2-p1",
        title: "Recursive Sum 1 to N",
        difficulty: "Medium",
        prompt: "Implement recursive sum_n(n) where sum_n(0) returns 0 and otherwise returns n + sum_n(n - 1). Print sum_n(4).",
        starterCode: `def sum_n(n):
    if n == 0:
        return 0
    return n + sum_n(n - 1)

print(sum_n(4))`,
        hint: "4 + 3 + 2 + 1 + 0 = 10.",
        expectedOutputExample: "10",
        sampleSolution: `def sum_n(n):
    if n == 0:
        return 0
    return n + sum_n(n - 1)

print(sum_n(4))`,
      },
    ],
    summary: [
      "Recursion needs a base case (stop) and a recursive case (shrink).",
      "Always place the base case check before the recursive call.",
      "Missing or unreachable base cases trigger RecursionError.",
    ],
  },
  {
    slug: "tracing-recursion",
    moduleId: 13,
    moduleTitle: "Recursion & Call Stack",
    lessonNumber: "13.3",
    title: "Tracing Recursive Calls Visually",
    difficulty: "Intermediate",
    durationMinutes: 20,
    objectives: [
      "Trace recursive functions in two phases: winding down and unwinding up",
      "Track how return values combine during stack unwinding (e.g. factorial)",
      "Avoid guessing recursion outputs by drawing each call frame",
    ],
    explanation: {
      whatItMeans:
        "Tracing a value-returning recursive function has two halves: first, frames pile up as arguments shrink toward the base case (winding down); second, once the base case returns, each paused frame multiplies or combines that returned value on its way back up (unwinding).",
      whyItIsNeeded:
        "Beginners often understand countdowns but get confused when a function both calls itself AND uses the return value (like n * fact(n - 1)). Tracing the unwind phase makes return-value recursion completely clear.",
      howItWorks:
        "For fact(3): fact(3) waits on 3 * fact(2) -> fact(2) waits on 2 * fact(1) -> fact(1) hits base case and returns 1 -> fact(2) finishes 2 * 1 = 2 -> fact(3) finishes 3 * 2 = 6.",
      realLifeExampleTitle: "Relay Race Baton Pass",
      realLifeExample:
        "Runners go out one by one to the turnaround flag (base case), then pass the calculated score baton backward from the last runner back to the start.",
      keyRule:
        "Write out pending operations like 3 * fact(2) until the base case returns a concrete value, then unwind step-by-step.",
    },
    visualizer: {
      type: "recursion",
      title: "Factorial Winding & Unwinding",
      hinglishHint:
        "Pehle calls neeche base case tak jaati hain, phir return values upar multiply hote hue wapas aate hain.",
    },
    codeExample: {
      filename: "factorial_trace.py",
      code: `def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(4))`,
      caption: "Each call waits for fact(n - 1) and multiplies during the unwind phase.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def fact(n):",
        "    if n <= 1:",
        "        return 1",
        "    return n * fact(n - 1)",
        "",
        "print(fact(4))",
      ],
      steps: [
        {
          line: 6,
          code: "print(fact(4))",
          variables: {
            n: { type: "int", value: 4 },
            pending: { type: "str", value: "4 * fact(3)" },
          },
          output: "",
          explanation: "Calls fact(4), which pauses waiting for fact(3).",
          status: "running",
        },
        {
          line: 4,
          code: "    return n * fact(n - 1)",
          variables: {
            n: { type: "int", value: 3 },
            pending: { type: "str", value: "4 * (3 * fact(2))" },
          },
          output: "",
          explanation: "fact(3) pauses waiting for fact(2).",
          status: "running",
        },
        {
          line: 4,
          code: "    return n * fact(n - 1)",
          variables: {
            n: { type: "int", value: 2 },
            pending: { type: "str", value: "4 * (3 * (2 * fact(1)))" },
          },
          output: "",
          explanation: "fact(2) pauses waiting for fact(1).",
          status: "running",
        },
        {
          line: 3,
          code: "        return 1",
          variables: {
            n: { type: "int", value: 1 },
            returned: { type: "int", value: 1 },
          },
          output: "",
          explanation: "fact(1) hits base case n <= 1 and returns 1.",
          status: "running",
        },
        {
          line: 4,
          code: "    return n * fact(n - 1)",
          variables: {
            "fact(2)": { type: "int", value: 2 },
            "fact(3)": { type: "int", value: 6 },
          },
          output: "",
          explanation: "Unwinding: fact(2) returns 2 * 1 = 2; fact(3) returns 3 * 2 = 6.",
          status: "running",
        },
        {
          line: 6,
          code: "print(fact(4))",
          variables: {
            "fact(4)": { type: "int", value: 24 },
          },
          output: "24",
          explanation: "fact(4) finishes 4 * 6 = 24 and print outputs 24.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Trace a recursive reverse_str(s) or fibonacci(n) and print each step.",
      starterCode: `def fact(n):
    print("enter:", n)
    if n <= 1:
        return 1
    ans = n * fact(n - 1)
    print("exit:", n, "->", ans)
    return ans

print("Final:", fact(4))`,
    },
    quiz: [
      {
        id: "m13-l3-q1",
        question: "In fact(4), which frame finishes and returns a number FIRST?",
        options: ["fact(4)", "fact(3)", "fact(2)", "fact(1)"],
        correctIndex: 3,
        explanation: "fact(1) hits the base case and returns 1 first, allowing all waiting frames to unwind.",
      },
      {
        id: "m13-l3-q2",
        question: "What does mystery(3) return if mystery(0)=0 and mystery(n) = 2 + mystery(n-1)?",
        options: ["2", "4", "6", "8"],
        correctIndex: 2,
        explanation: "mystery(3) = 2 + mystery(2) = 2 + 2 + mystery(1) = 2 + 2 + 2 + 0 = 6.",
      },
    ],
    practiceExercises: [
      {
        id: "m13-l3-p1",
        title: "Recursive Power Function",
        difficulty: "Medium",
        prompt: "Write rec_power(base, exp) where exp == 0 returns 1 and otherwise returns base * rec_power(base, exp - 1). Print rec_power(2, 5).",
        starterCode: `def rec_power(base, exp):
    if exp == 0:
        return 1
    return base * rec_power(base, exp - 1)

print(rec_power(2, 5))`,
        hint: "2 ** 5 = 32.",
        expectedOutputExample: "32",
        sampleSolution: `def rec_power(base, exp):
    if exp == 0:
        return 1
    return base * rec_power(base, exp - 1)

print(rec_power(2, 5))`,
      },
    ],
    summary: [
      "Recursion executes in two phases: winding down to the base case and unwinding back up.",
      "Every suspended frame remembers its pending calculation until the inner call returns.",
      "Printing entry/exit values helps verify tricky recursive traces.",
    ],
  },
];
