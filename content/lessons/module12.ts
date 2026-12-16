import type { LessonContent } from "./types";

export const MODULE_12_LESSONS: LessonContent[] = [
  {
    slug: "local-vs-global-scope",
    moduleId: 12,
    moduleTitle: "Scope & Modular Code",
    lessonNumber: "12.1",
    title: "Local vs Global Scope",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Distinguish between variables created inside a function (local) and outside (global)",
      "Follow Python's LEGB lookup order when reading variables",
      "Avoid accidental global mutations by returning values cleanly",
    ],
    explanation: {
      whatItMeans:
        "Scope defines where a variable name exists and can be accessed. Variables assigned inside a function belong to that function's local scope and disappear when the function returns; variables at the top level belong to the global scope.",
      whyItIsNeeded:
        "Local scope protects your functions from accidentally overwriting variables in other parts of a large program that happen to share common names like total, i, or temp.",
      howItWorks:
        "Python resolves names using the LEGB rule: Local -> Enclosing -> Global -> Built-in. Reading a global variable inside a function works automatically, but assigning to a name inside a function creates a new local variable unless you pass and return values explicitly.",
      realLifeExampleTitle: "Private Notebook vs Classroom Whiteboard",
      realLifeExample:
        "The classroom whiteboard is global — anyone can see what is written on it. Each student's scratchpad is local — writing x = 5 on your pad does not change x on the teacher's board.",
      keyRule:
        "Prefer passing arguments in and returning results out instead of modifying global variables directly.",
    },
    visualizer: {
      type: "function",
      title: "Local Frame vs Global Namespace",
      hinglishHint:
        "Function ke andar banne wala variable sirf andar (local) rehta hai; bahar wala global hota hai.",
    },
    codeExample: {
      filename: "scope_demo.py",
      code: `score = 100

def boost(points):
    score = points + 50
    print("Inside:", score)
    return score

new_score = boost(20)
print("Global:", score)
print("Returned:", new_score)`,
      caption: "Assigning score inside boost() creates a separate local variable without altering global score.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "score = 100",
        "",
        "def boost(points):",
        "    score = points + 50",
        '    print("Inside:", score)',
        "    return score",
        "",
        "new_score = boost(20)",
        'print("Global:", score)',
        'print("Returned:", new_score)',
      ],
      steps: [
        {
          line: 1,
          code: "score = 100",
          variables: {
            score: { type: "int", value: 100 },
          },
          output: "",
          explanation: "Creates global variable score = 100.",
          status: "running",
        },
        {
          line: 3,
          code: "def boost(points):",
          variables: {
            score: { type: "int", value: 100 },
            boost: { type: "function", value: "<function boost(points)>" },
          },
          output: "",
          explanation: "Registers boost(points) in the global namespace.",
          status: "running",
        },
        {
          line: 8,
          code: "new_score = boost(20)",
          variables: {
            score: { type: "int", value: 100 },
            points: { type: "int", value: 20 },
          },
          output: "",
          explanation: "Calls boost(20), creating local parameter points = 20.",
          status: "running",
        },
        {
          line: 4,
          code: "    score = points + 50",
          variables: {
            "global.score": { type: "int", value: 100 },
            "local.score": { type: "int", value: 70 },
          },
          output: "",
          explanation: "Creates a new local variable score = 70; global score remains 100.",
          status: "running",
        },
        {
          line: 5,
          code: '    print("Inside:", score)',
          variables: {
            "global.score": { type: "int", value: 100 },
            "local.score": { type: "int", value: 70 },
          },
          output: "Inside: 70",
          explanation: "Inside the function, local score (70) shadows global score.",
          status: "running",
        },
        {
          line: 6,
          code: "    return score",
          variables: {
            score: { type: "int", value: 100 },
            new_score: { type: "int", value: 70 },
          },
          output: "Inside: 70",
          explanation: "Returns 70 into new_score and discards the local frame.",
          status: "running",
        },
        {
          line: 9,
          code: 'print("Global:", score)',
          variables: {
            score: { type: "int", value: 100 },
            new_score: { type: "int", value: 70 },
          },
          output: "Inside: 70\nGlobal: 100",
          explanation: "Global score is still 100.",
          status: "running",
        },
        {
          line: 10,
          code: 'print("Returned:", new_score)',
          variables: {
            score: { type: "int", value: 100 },
            new_score: { type: "int", value: 70 },
          },
          output: "Inside: 70\nGlobal: 100\nReturned: 70",
          explanation: "Prints the returned value 70.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Define a local variable inside a function and observe that global variables stay untouched.",
      starterCode: `level = 1

def level_up(current):
    level = current + 1
    return level

next_level = level_up(level)
print(level, next_level)`,
    },
    quiz: [
      {
        id: "m12-l1-q1",
        question: "What does LEGB stand for in Python's scope resolution?",
        options: [
          "Loop, Else, Global, Break",
          "Local, Enclosing, Global, Built-in",
          "List, Enum, Generator, Bytes",
          "Local, External, Group, Base",
        ],
        correctIndex: 1,
        explanation: "Python searches Local first, then Enclosing, Global, and finally Built-in names.",
      },
      {
        id: "m12-l1-q2",
        question: "If you define secret = 42 inside a function and try print(secret) outside it, what happens?",
        options: [
          "Prints 42",
          "Prints None",
          "Raises NameError",
          "Prints 0",
        ],
        correctIndex: 2,
        explanation: "Local variables do not exist outside their function, so accessing them raises NameError.",
      },
    ],
    practiceExercises: [
      {
        id: "m12-l1-p1",
        title: "Clean Update via Return",
        difficulty: "Easy",
        prompt: "Write add_bonus(bal, bonus) returning bal + bonus without touching global bal, then reassign bal = add_bonus(bal, 50).",
        starterCode: `bal = 200

def add_bonus(current, bonus):
    return current + bonus

bal = add_bonus(bal, 50)
print(bal)`,
        hint: "Assign the returned value back to bal.",
        expectedOutputExample: "250",
        sampleSolution: `bal = 200

def add_bonus(current, bonus):
    return current + bonus

bal = add_bonus(bal, 50)
print(bal)`,
      },
    ],
    summary: [
      "Local variables exist only while their function call runs.",
      "Python resolves variable names in LEGB order.",
      "Pass arguments and return values instead of mutating globals.",
    ],
  },
  {
    slug: "importing-modules",
    moduleId: 12,
    moduleTitle: "Scope & Modular Code",
    lessonNumber: "12.2",
    title: "Importing Built-in Modules",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Import Python standard library modules using import and from ... import",
      "Use math and statistics helpers without reinventing the wheel",
      "Choose aliases cleanly with import ... as",
    ],
    explanation: {
      whatItMeans:
        "A module is a Python file containing ready-made functions, classes, and constants. Python ships with a rich 'batteries included' standard library like math, random, datetime, and statistics.",
      whyItIsNeeded:
        "You should not write square roots, date math, or JSON parsers from scratch when battle-tested standard modules already exist.",
      howItWorks:
        "import math loads the math module and accesses its tools as math.sqrt(16). Using from math import sqrt, pi brings specific names directly into your current namespace. Always place imports at the top of the file.",
      realLifeExampleTitle: "Toolbox Compartments",
      realLifeExample:
        "Instead of dumping every wrench and screwdriver on your desk, you bring the specific 'math' toolbox when needed and pull out math.ceil() or math.floor().",
      keyRule:
        "Use import module_name or specific from module import name statements — avoid wildcard from module import * because it pollutes your scope.",
    },
    visualizer: {
      type: "none",
      title: "Module Namespace Lookup",
      hinglishHint:
        "import math karne par math ke tools math.sqrt() ki tarah namespace ke andar milte hain.",
    },
    codeExample: {
      filename: "imports.py",
      code: `import math
from math import factorial

root = math.sqrt(49)
fact = factorial(4)
print("sqrt:", int(root))
print("4!:", fact)`,
      caption: "Using both qualified math.sqrt and direct from math import factorial.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "import math",
        "from math import factorial",
        "",
        "root = math.sqrt(49)",
        "fact = factorial(4)",
        'print("sqrt:", int(root))',
        'print("4!:", fact)',
      ],
      steps: [
        {
          line: 1,
          code: "import math",
          variables: {
            math: { type: "module", value: "<module 'math'>" },
          },
          output: "",
          explanation: "Loads the standard math module under the name math.",
          status: "running",
        },
        {
          line: 2,
          code: "from math import factorial",
          variables: {
            math: { type: "module", value: "<module 'math'>" },
            factorial: { type: "function", value: "<built-in function factorial>" },
          },
          output: "",
          explanation: "Binds factorial directly into the current namespace.",
          status: "running",
        },
        {
          line: 4,
          code: "root = math.sqrt(49)",
          variables: {
            root: { type: "float", value: 7.0 },
          },
          output: "",
          explanation: "Calls math.sqrt(49), storing 7.0 in root.",
          status: "running",
        },
        {
          line: 5,
          code: "fact = factorial(4)",
          variables: {
            root: { type: "float", value: 7.0 },
            fact: { type: "int", value: 24 },
          },
          output: "",
          explanation: "Computes 4! = 24 via the imported factorial function.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("sqrt:", int(root))',
          variables: {
            root: { type: "float", value: 7.0 },
            fact: { type: "int", value: 24 },
          },
          output: "sqrt: 7",
          explanation: "Converts 7.0 to int 7 and prints it.",
          status: "running",
        },
        {
          line: 7,
          code: 'print("4!:", fact)',
          variables: {
            root: { type: "float", value: 7.0 },
            fact: { type: "int", value: 24 },
          },
          output: "sqrt: 7\n4!: 24",
          explanation: "Prints the computed factorial.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Use math.ceil and math.floor on 4.3 and print both results.",
      starterCode: `import math

print(math.ceil(4.3))
print(math.floor(4.3))`,
    },
    quiz: [
      {
        id: "m12-l2-q1",
        question: "Why is from math import * generally discouraged?",
        options: [
          "It deletes the math module",
          "It hides where names came from and can silently overwrite your variables",
          "It only works for numbers",
          "It is a syntax error in Python 3",
        ],
        correctIndex: 1,
        explanation: "Wildcard imports flood the local namespace, making bugs and name collisions hard to spot.",
      },
      {
        id: "m12-l2-q2",
        question: "What does import statistics as stats let you write?",
        options: [
          "statistics.mean(...) only",
          "stats.mean(...)",
          "mean(...) directly",
          "as.mean(...)",
        ],
        correctIndex: 1,
        explanation: "The as keyword creates a shorter alias name in your current file.",
      },
    ],
    practiceExercises: [
      {
        id: "m12-l2-p1",
        title: "Mean with statistics Module",
        difficulty: "Easy",
        prompt: "Import statistics and print statistics.mean([10, 20, 30]).",
        starterCode: `import statistics

scores = [10, 20, 30]
print(statistics.mean(scores))`,
        hint: "Call statistics.mean(scores).",
        expectedOutputExample: "20",
        sampleSolution: `import statistics

scores = [10, 20, 30]
print(statistics.mean(scores))`,
      },
    ],
    summary: [
      "import mod keeps functions under mod.name().",
      "from mod import name imports specific items directly.",
      "Avoid wildcard * imports to prevent namespace pollution.",
    ],
  },
  {
    slug: "organizing-code-modules",
    moduleId: 12,
    moduleTitle: "Scope & Modular Code",
    lessonNumber: "12.3",
    title: "Organizing Code into Modules",
    difficulty: "Intermediate",
    durationMinutes: 15,
    objectives: [
      "Group related helper functions into clean, cohesive responsibilities",
      "Understand the role of if __name__ == '__main__':",
      "Separate pure calculation helpers from output/formatting code",
    ],
    explanation: {
      whatItMeans:
        "Modular code divides a program into small, focused functions or files where each piece does one clear job (e.g., pricing helpers vs receipt printing). Inside a module file, if __name__ == '__main__': guards test/run code so importing the file does not trigger side effects.",
      whyItIsNeeded:
        "A 500-line script with everything mixed together is painful to test and reuse. When functions return pure values and modules guard their entry point, you can import and test helpers anywhere.",
      howItWorks:
        "When Python runs a file directly, it sets the special variable __name__ to '__main__'. When another file imports that file, __name__ equals the module's filename instead, so code inside the __main__ guard stays safely skipped during imports.",
      realLifeExampleTitle: "Kitchen Prep vs Dining Service",
      realLifeExample:
        "Prep stations chop ingredients cleanly (helper functions), and the plating pass combines them for guests (__main__ block). Another chef can borrow chopped veggies without re-running the whole dinner service.",
      keyRule:
        "Keep helpers focused and pure, and wrap top-level runner code in if __name__ == '__main__':.",
    },
    visualizer: {
      type: "none",
      title: "Modular Entry Guard Execution",
      hinglishHint:
        "File direct run karne par __name__ == '__main__' True hota hai; import karne par False hota hai.",
    },
    codeExample: {
      filename: "billing_module.py",
      code: `def calc_total(price, qty):
    return price * qty

def format_bill(item, total):
    return f"{item}: Rs.{total}"

if __name__ == "__main__":
    amount = calc_total(120, 3)
    print(format_bill("Notebook", amount))`,
      caption: "Separating calculation, formatting, and the __main__ entry point.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def calc_total(price, qty):",
        "    return price * qty",
        "",
        "def format_bill(item, total):",
        '    return f"{item}: Rs.{total}"',
        "",
        'if __name__ == "__main__":',
        "    amount = calc_total(120, 3)",
        '    print(format_bill("Notebook", amount))',
      ],
      steps: [
        {
          line: 1,
          code: "def calc_total(price, qty):",
          variables: {
            calc_total: { type: "function", value: "<function calc_total>" },
          },
          output: "",
          explanation: "Defines pure helper calc_total(price, qty).",
          status: "running",
        },
        {
          line: 4,
          code: "def format_bill(item, total):",
          variables: {
            calc_total: { type: "function", value: "<function calc_total>" },
            format_bill: { type: "function", value: "<function format_bill>" },
          },
          output: "",
          explanation: "Defines formatting helper format_bill(item, total).",
          status: "running",
        },
        {
          line: 7,
          code: 'if __name__ == "__main__":',
          variables: {
            __name__: { type: "str", value: "__main__" },
          },
          output: "",
          explanation: "Script is executed directly, so __name__ == '__main__' is True.",
          status: "running",
        },
        {
          line: 8,
          code: "    amount = calc_total(120, 3)",
          variables: {
            amount: { type: "int", value: 360 },
          },
          output: "",
          explanation: "Calls calc_total(120, 3), returning 360.",
          status: "running",
        },
        {
          line: 9,
          code: '    print(format_bill("Notebook", amount))',
          variables: {
            amount: { type: "int", value: 360 },
          },
          output: "Notebook: Rs.360",
          explanation: 'Formats and prints "Notebook: Rs.360".',
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Check what __name__ evaluates to when running your snippet directly.",
      starterCode: `def square(n):
    return n * n

if __name__ == "__main__":
    print("Running as:", __name__)
    print(square(9))`,
    },
    quiz: [
      {
        id: "m12-l3-q1",
        question: "What is the value of __name__ inside utils.py when main.py executes import utils?",
        options: ["'__main__'", "'utils'", "'main'", "None"],
        correctIndex: 1,
        explanation: "When imported as a module, __name__ is set to the module's name ('utils').",
      },
      {
        id: "m12-l3-q2",
        question: "Why put script execution inside if __name__ == '__main__':?",
        options: [
          "To make Python run faster",
          "So importing functions from the file does not run demo/script code automatically",
          "Because def only works inside that if block",
          "To turn local variables into globals",
        ],
        correctIndex: 1,
        explanation: "The __main__ guard ensures demo or CLI runner code runs only when executed directly.",
      },
    ],
    practiceExercises: [
      {
        id: "m12-l3-p1",
        title: "Modular Helper + Guard",
        difficulty: "Medium",
        prompt: "Write celsius_to_f(c) returning (c * 9 / 5) + 32, and print celsius_to_f(25) inside a __main__ guard.",
        starterCode: `def celsius_to_f(c):
    return (c * 9 / 5) + 32

if __name__ == "__main__":
    print(celsius_to_f(25))`,
        hint: "Use if __name__ == \"__main__\": before calling print.",
        expectedOutputExample: "77.0",
        sampleSolution: `def celsius_to_f(c):
    return (c * 9 / 5) + 32

if __name__ == "__main__":
    print(celsius_to_f(25))`,
      },
    ],
    summary: [
      "Split programs into small, single-responsibility helper functions.",
      "Separate pure computation from I/O/printing.",
      "Guard executable script code with if __name__ == '__main__':.",
    ],
  },
];
