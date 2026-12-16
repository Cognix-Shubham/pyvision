export type ModuleStatus = "available" | "coming-soon";

export type DifficultyLevel = "Absolute Beginner" | "Beginner" | "Intermediate";

export interface CurriculumLesson {
  slug: string;
  title: string;
  hinglishSummary: string;
  durationMinutes: number;
  visualizerType:
    | "concept"
    | "variable"
    | "data-type"
    | "io"
    | "operator"
    | "conditional"
    | "loop"
    | "string"
    | "list"
    | "function"
    | "recursion"
    | "none";
}

export interface CurriculumModule {
  id: number;
  slug: string;
  title: string;
  hinglishTagline: string;
  description: string;
  status: ModuleStatus;
  difficulty: DifficultyLevel;
  estimatedHours: string;
  lessons: CurriculumLesson[];
}

export interface CourseOverview {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  language: string;
  level: string;
  status: ModuleStatus;
  href: string;
}

export const PYTHON_CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 1,
    slug: "introduction-to-python",
    title: "Introduction to Python & Programming",
    hinglishTagline: "Start from zero: learn what code is and how Python runs.",
    description:
      "Understand what programming actually means, why Python is ideal for beginners, and how your instructions run line by line.",
    status: "available",
    difficulty: "Absolute Beginner",
    estimatedHours: "1.5 hrs",
    lessons: [
      {
        slug: "what-is-programming",
        title: "What is Programming?",
        hinglishSummary: "Giving a computer step-by-step instructions using simple examples.",
        durationMinutes: 10,
        visualizerType: "concept",
      },
      {
        slug: "why-python",
        title: "Why Python?",
        hinglishSummary: "Why Python syntax looks clean and easy to read like plain English.",
        durationMinutes: 10,
        visualizerType: "concept",
      },
      {
        slug: "how-python-runs",
        title: "How Python Runs Your Code",
        hinglishSummary: "See top-to-bottom execution and how the interpreter works visually.",
        durationMinutes: 12,
        visualizerType: "io",
      },
      {
        slug: "first-print-program",
        title: "Your First print() Program",
        hinglishSummary: "Show output on screen and learn how quotes work.",
        durationMinutes: 12,
        visualizerType: "io",
      },
      {
        slug: "comments-and-readability",
        title: "Comments & Code Readability",
        hinglishSummary: "Using # comments to make code clear for humans.",
        durationMinutes: 10,
        visualizerType: "concept",
      },
      {
        slug: "common-beginner-errors",
        title: "Common Beginner Errors",
        hinglishSummary: "Reading and fixing SyntaxError and NameError without panic.",
        durationMinutes: 15,
        visualizerType: "concept",
      },
      {
        slug: "thinking-step-by-step",
        title: "Thinking Step-by-Step",
        hinglishSummary: "Breaking logic into small steps before writing code.",
        durationMinutes: 15,
        visualizerType: "concept",
      },
    ],
  },
  {
    id: 2,
    slug: "variables-and-data-types",
    title: "Variables & Data Types",
    hinglishTagline: "Store data in memory boxes and understand data types.",
    description:
      "See how Python stores numbers, text, and true/false values inside labeled memory boxes and converts between them safely.",
    status: "available",
    difficulty: "Absolute Beginner",
    estimatedHours: "2 hrs",
    lessons: [
      {
        slug: "what-is-a-variable",
        title: "What is a Variable?",
        hinglishSummary: "A variable works like a labeled box that stores data.",
        durationMinutes: 12,
        visualizerType: "variable",
      },
      {
        slug: "variable-naming-rules",
        title: "Variable Naming Rules",
        hinglishSummary: "Rules for writing valid and clean variable names.",
        durationMinutes: 10,
        visualizerType: "variable",
      },
      {
        slug: "reassigning-variables",
        title: "Reassigning Variables",
        hinglishSummary: "How a box replaces an old value with a new one.",
        durationMinutes: 12,
        visualizerType: "variable",
      },
      {
        slug: "int-and-float",
        title: "Numbers: int and float",
        hinglishSummary: "Understand the difference between whole numbers and decimals.",
        durationMinutes: 12,
        visualizerType: "data-type",
      },
      {
        slug: "strings-intro",
        title: "Text: Strings (str)",
        hinglishSummary: "Writing text inside quotes and joining strings together.",
        durationMinutes: 15,
        visualizerType: "data-type",
      },
      {
        slug: "booleans-intro",
        title: "Booleans: True and False",
        hinglishSummary: "Using True and False values for yes/no logic.",
        durationMinutes: 10,
        visualizerType: "data-type",
      },
      {
        slug: "checking-types",
        title: "Checking Types with type()",
        hinglishSummary: "Inspecting the data type stored inside any variable.",
        durationMinutes: 10,
        visualizerType: "data-type",
      },
      {
        slug: "type-conversion",
        title: "Type Conversion (int, float, str)",
        hinglishSummary: "Safely converting text to numbers and numbers to text.",
        durationMinutes: 15,
        visualizerType: "data-type",
      },
    ],
  },
  {
    id: 3,
    slug: "input-and-output",
    title: "Input & Output",
    hinglishTagline: "Interact with users: read input and display formatted output.",
    description:
      "Build interactive programs that ask the user questions with input(), convert responses, and display clean formatted output.",
    status: "available",
    difficulty: "Absolute Beginner",
    estimatedHours: "1.5 hrs",
    lessons: [
      {
        slug: "printing-variables",
        title: "Printing Text & Variables",
        hinglishSummary: "Display text and variables together using print().",
        durationMinutes: 12,
        visualizerType: "io",
      },
      {
        slug: "f-strings",
        title: "Formatting Output with f-strings",
        hinglishSummary: "Use f-strings for clean and readable output formatting.",
        durationMinutes: 15,
        visualizerType: "io",
      },
      {
        slug: "taking-user-input",
        title: "Taking User Input with input()",
        hinglishSummary: "How a program reads values provided by the user.",
        durationMinutes: 15,
        visualizerType: "io",
      },
      {
        slug: "converting-user-input",
        title: "Converting Input to Numbers",
        hinglishSummary: "input() always returns a string — convert it for math.",
        durationMinutes: 15,
        visualizerType: "io",
      },
      {
        slug: "print-sep-and-end",
        title: "Customizing print() with sep & end",
        hinglishSummary: "Control separators between items and line endings.",
        durationMinutes: 12,
        visualizerType: "io",
      },
    ],
  },
  {
    id: 4,
    slug: "operators-and-expressions",
    title: "Operators & Expressions",
    hinglishTagline: "Perform math, comparisons, and logical decisions.",
    description:
      "Visualize how Python evaluates math, comparisons, and boolean logic step by step following operator precedence.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "1.75 hrs",
    lessons: [
      {
        slug: "arithmetic-operators",
        title: "Arithmetic Operators (+, -, *, /)",
        hinglishSummary: "Understand basic math operations and division results.",
        durationMinutes: 12,
        visualizerType: "operator",
      },
      {
        slug: "modulo-and-floor-division",
        title: "Floor Division, Modulo & Power (//, %, **)",
        hinglishSummary: "Use remainder (%) and integer division (//) in real examples.",
        durationMinutes: 15,
        visualizerType: "operator",
      },
      {
        slug: "assignment-operators",
        title: "Assignment Operators (+=, -=, *=)",
        hinglishSummary: "Update a variable's value using short assignment syntax.",
        durationMinutes: 12,
        visualizerType: "operator",
      },
      {
        slug: "comparison-operators",
        title: "Comparison Operators (==, !=, <, >)",
        hinglishSummary: "Compare two values to produce True or False.",
        durationMinutes: 15,
        visualizerType: "operator",
      },
      {
        slug: "logical-operators",
        title: "Logical Operators (and, or, not)",
        hinglishSummary: "Combine multiple conditions to make decisions.",
        durationMinutes: 15,
        visualizerType: "operator",
      },
      {
        slug: "operator-precedence",
        title: "Operator Precedence",
        hinglishSummary: "Learn which operation runs first in an expression.",
        durationMinutes: 12,
        visualizerType: "operator",
      },
    ],
  },
  {
    id: 5,
    slug: "conditionals",
    title: "Conditionals (if, elif, else)",
    hinglishTagline: "Check conditions so your program can take different paths.",
    description:
      "Trace every condition to see why Python enters one branch and skips the others using indentation and boolean checks.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "2 hrs",
    lessons: [
      {
        slug: "if-statements",
        title: "Making Decisions with if",
        hinglishSummary: "Run a code block only when a condition is True.",
        durationMinutes: 15,
        visualizerType: "conditional",
      },
      {
        slug: "if-else-statements",
        title: "Two Paths with if-else",
        hinglishSummary: "Do one action when True, and another when False.",
        durationMinutes: 15,
        visualizerType: "conditional",
      },
      {
        slug: "elif-chains",
        title: "Multiple Choices with elif",
        hinglishSummary: "Build multi-option decisions like grading or menus.",
        durationMinutes: 18,
        visualizerType: "conditional",
      },
      {
        slug: "indentation-blocks",
        title: "Indentation & Code Blocks",
        hinglishSummary: "What spaces mean in Python and avoiding IndentationError.",
        durationMinutes: 12,
        visualizerType: "conditional",
      },
      {
        slug: "nested-conditionals",
        title: "Nested Conditionals",
        hinglishSummary: "When and how to place one condition inside another.",
        durationMinutes: 15,
        visualizerType: "conditional",
      },
      {
        slug: "decision-logic-practice",
        title: "Real-World Decision Logic",
        hinglishSummary: "Practical examples like age checks, discounts, and login rules.",
        durationMinutes: 20,
        visualizerType: "conditional",
      },
    ],
  },
  {
    id: 6,
    slug: "loops",
    title: "Loops (for & while)",
    hinglishTagline: "Watch repeated tasks run iteration by iteration.",
    description:
      "Watch loop counters change on every iteration, understand range(), control flow with break/continue, and avoid infinite loops.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "2.5 hrs",
    lessons: [
      {
        slug: "why-loops-exist",
        title: "Why Loops Exist",
        hinglishSummary: "Avoid copy-pasting the same lines again and again.",
        durationMinutes: 12,
        visualizerType: "loop",
      },
      {
        slug: "for-loops-range",
        title: "for Loops with range()",
        hinglishSummary: "Repeat a fixed number of times and track i.",
        durationMinutes: 18,
        visualizerType: "loop",
      },
      {
        slug: "looping-over-strings",
        title: "Looping Through Text",
        hinglishSummary: "Visit each character in a string one by one.",
        durationMinutes: 15,
        visualizerType: "loop",
      },
      {
        slug: "while-loops",
        title: "while Loops & Conditions",
        hinglishSummary: "Keep repeating as long as a condition stays True.",
        durationMinutes: 18,
        visualizerType: "loop",
      },
      {
        slug: "infinite-loop-safety",
        title: "Avoiding Infinite Loops",
        hinglishSummary: "Always verify how and when a while loop will stop.",
        durationMinutes: 12,
        visualizerType: "loop",
      },
      {
        slug: "break-and-continue",
        title: "break and continue",
        hinglishSummary: "Stop a loop early or skip the current step.",
        durationMinutes: 15,
        visualizerType: "loop",
      },
      {
        slug: "nested-loops",
        title: "Nested Loops & Pattern Logic",
        hinglishSummary: "How a loop inside a loop works for rows and columns.",
        durationMinutes: 20,
        visualizerType: "loop",
      },
    ],
  },
  {
    id: 7,
    slug: "strings-and-methods",
    title: "Strings & String Methods",
    hinglishTagline: "Slice, clean, search, and transform text.",
    description:
      "Master string indexing, slicing, and built-in string methods for real text processing tasks.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "1.5 hrs",
    lessons: [
      {
        slug: "string-indexing-slicing",
        title: "Indexing & Slicing Strings",
        hinglishSummary: "Extract characters and substrings using zero-based indexing.",
        durationMinutes: 15,
        visualizerType: "string",
      },
      {
        slug: "common-string-methods",
        title: "Common String Methods",
        hinglishSummary: "Using upper(), lower(), strip(), and replace().",
        durationMinutes: 15,
        visualizerType: "string",
      },
      {
        slug: "splitting-and-joining",
        title: "Splitting & Joining Text",
        hinglishSummary: "Split a sentence into words and join them back.",
        durationMinutes: 15,
        visualizerType: "string",
      },
      {
        slug: "searching-in-strings",
        title: "Checking & Searching Substrings",
        hinglishSummary: "Check text with the in keyword, find(), and count().",
        durationMinutes: 12,
        visualizerType: "string",
      },
    ],
  },
  {
    id: 8,
    slug: "lists-and-collections",
    title: "Lists & Collections Basics",
    hinglishTagline: "Store and manage multiple items in an ordered list.",
    description:
      "Visualize how lists grow, shrink, slice, and loop across elements in memory.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "2 hrs",
    lessons: [
      {
        slug: "creating-and-indexing-lists",
        title: "Creating & Indexing Lists",
        hinglishSummary: "Keep multiple ordered values inside one variable.",
        durationMinutes: 15,
        visualizerType: "list",
      },
      {
        slug: "modifying-lists",
        title: "Adding & Removing Items",
        hinglishSummary: "See append(), insert(), remove(), and pop() visually.",
        durationMinutes: 15,
        visualizerType: "list",
      },
      {
        slug: "list-slicing-and-sorting",
        title: "List Slicing & Sorting",
        hinglishSummary: "Extract a slice of a list and sort items.",
        durationMinutes: 15,
        visualizerType: "list",
      },
      {
        slug: "looping-over-lists",
        title: "Looping Over Lists",
        hinglishSummary: "Run calculations and filtering across list items.",
        durationMinutes: 18,
        visualizerType: "list",
      },
    ],
  },
  {
    id: 9,
    slug: "tuples-and-sets",
    title: "Tuples & Sets",
    hinglishTagline: "Fixed collections (tuples) and unique collections (sets).",
    description:
      "Learn when to choose immutable tuples or deduplicated sets over regular lists.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "1.25 hrs",
    lessons: [
      {
        slug: "immutable-tuples",
        title: "Immutable Tuples",
        hinglishSummary: "A sequence that cannot be modified accidentally.",
        durationMinutes: 12,
        visualizerType: "none",
      },
      {
        slug: "tuple-unpacking",
        title: "Tuple Unpacking",
        hinglishSummary: "Assign multiple variables cleanly in one line.",
        durationMinutes: 12,
        visualizerType: "none",
      },
      {
        slug: "sets-unique-items",
        title: "Unique Collections with Sets",
        hinglishSummary: "Use sets to remove duplicate values automatically.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "set-operations",
        title: "Set Operations (Union & Intersection)",
        hinglishSummary: "Find common or combined items across two groups.",
        durationMinutes: 15,
        visualizerType: "none",
      },
    ],
  },
  {
    id: 10,
    slug: "dictionaries",
    title: "Dictionaries (Key-Value Data)",
    hinglishTagline: "Look up data quickly by key name.",
    description:
      "Model real-world objects like student profiles and settings using Python dictionaries.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "1.75 hrs",
    lessons: [
      {
        slug: "what-is-a-dictionary",
        title: "What is a Dictionary?",
        hinglishSummary: "Key-value pairs explained using a phonebook example.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "accessing-updating-keys",
        title: "Accessing & Updating Keys",
        hinglishSummary: "Safe lookups with .get() and adding new entries.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "looping-dictionaries",
        title: "Looping Through Keys & Values",
        hinglishSummary: "Using .keys(), .values(), and .items().",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "nested-dictionaries",
        title: "Nested Dictionaries & Lists",
        hinglishSummary: "Represent structured records and JSON-like data.",
        durationMinutes: 18,
        visualizerType: "none",
      },
    ],
  },
  {
    id: 11,
    slug: "functions",
    title: "Functions & Reusability",
    hinglishTagline: "Create reusable blocks of logic and return values.",
    description:
      "Break programs into clean functions with parameters, return values, and reusable behavior.",
    status: "available",
    difficulty: "Beginner",
    estimatedHours: "2 hrs",
    lessons: [
      {
        slug: "defining-functions",
        title: "Defining Functions with def",
        hinglishSummary: "Give a task a name so you can call it anytime.",
        durationMinutes: 15,
        visualizerType: "function",
      },
      {
        slug: "parameters-and-arguments",
        title: "Parameters & Arguments",
        hinglishSummary: "Pass inputs into a function.",
        durationMinutes: 15,
        visualizerType: "function",
      },
      {
        slug: "return-vs-print",
        title: "return vs print()",
        hinglishSummary: "Showing output on screen vs returning a value for reuse.",
        durationMinutes: 18,
        visualizerType: "function",
      },
      {
        slug: "default-arguments",
        title: "Default Arguments & Clean Design",
        hinglishSummary: "Optional parameters and small single-purpose functions.",
        durationMinutes: 15,
        visualizerType: "function",
      },
    ],
  },
  {
    id: 12,
    slug: "scope-and-modules",
    title: "Scope & Modular Code",
    hinglishTagline: "Where variables are visible and how to organize files.",
    description:
      "Understand local vs global scope and use Python's standard modules like math and random.",
    status: "available",
    difficulty: "Intermediate",
    estimatedHours: "1.5 hrs",
    lessons: [
      {
        slug: "local-vs-global-scope",
        title: "Local vs Global Scope",
        hinglishSummary: "Lifetime of variables inside and outside functions.",
        durationMinutes: 15,
        visualizerType: "function",
      },
      {
        slug: "importing-modules",
        title: "Importing Built-in Modules",
        hinglishSummary: "Import built-in tools like math and random.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "organizing-code-modules",
        title: "Organizing Code into Modules",
        hinglishSummary: "Split larger programs into clean, reusable files.",
        durationMinutes: 15,
        visualizerType: "none",
      },
    ],
  },
  {
    id: 13,
    slug: "recursion-and-call-stack",
    title: "Recursion & Call Stack",
    hinglishTagline: "See how a function calls itself on the call stack.",
    description:
      "Visualize stack frames pushing and popping so recursion finally makes intuitive sense.",
    status: "available",
    difficulty: "Intermediate",
    estimatedHours: "1.75 hrs",
    lessons: [
      {
        slug: "how-call-stack-works",
        title: "How the Call Stack Works",
        hinglishSummary: "How function calls stack up and finish in order.",
        durationMinutes: 15,
        visualizerType: "recursion",
      },
      {
        slug: "base-case-recursive-case",
        title: "Base Case & Recursive Case",
        hinglishSummary: "The stopping condition that prevents infinite recursion.",
        durationMinutes: 18,
        visualizerType: "recursion",
      },
      {
        slug: "tracing-recursion",
        title: "Tracing Recursive Calls Visually",
        hinglishSummary: "Step-by-step trace of factorial and countdown examples.",
        durationMinutes: 20,
        visualizerType: "recursion",
      },
    ],
  },
  {
    id: 14,
    slug: "error-handling-and-debugging",
    title: "Error Handling & Debugging",
    hinglishTagline: "Read tracebacks calmly and handle exceptions gracefully.",
    description:
      "Read Python tracebacks calmly, catch invalid inputs with try/except, and debug step by step.",
    status: "available",
    difficulty: "Intermediate",
    estimatedHours: "1.5 hrs",
    lessons: [
      {
        slug: "reading-tracebacks",
        title: "Reading Python Tracebacks",
        hinglishSummary: "Quickly locate line numbers and error types.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "try-except-basics",
        title: "try and except Basics",
        hinglishSummary: "Prevent crashes when user input is invalid.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "debugging-habits",
        title: "Systematic Debugging Habits",
        hinglishSummary: "Find bugs through dry-runs and targeted checks.",
        durationMinutes: 15,
        visualizerType: "none",
      },
    ],
  },
  {
    id: 15,
    slug: "file-handling",
    title: "File Handling (Read & Write)",
    hinglishTagline: "Read data from files and save results safely.",
    description:
      "Work safely with text files using with open(), read lines, append logs, and save simple data.",
    status: "available",
    difficulty: "Intermediate",
    estimatedHours: "1.5 hrs",
    lessons: [
      {
        slug: "reading-text-files",
        title: "Opening & Reading Files",
        hinglishSummary: "Load text file contents into a Python program.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "writing-appending-files",
        title: "Writing & Appending Files",
        hinglishSummary: "Create a new file or append new lines to an existing one.",
        durationMinutes: 15,
        visualizerType: "none",
      },
      {
        slug: "with-context-manager",
        title: "Safe File Handling with 'with'",
        hinglishSummary: "Close files automatically using context managers.",
        durationMinutes: 12,
        visualizerType: "none",
      },
    ],
  },
  {
    id: 16,
    slug: "object-oriented-programming",
    title: "Object-Oriented Programming (OOP)",
    hinglishTagline: "Model real-world entities with classes and objects.",
    description:
      "Understand blueprints (classes), instances (objects), __init__, methods, and basic inheritance.",
    status: "available",
    difficulty: "Intermediate",
    estimatedHours: "2.25 hrs",
    lessons: [
      {
        slug: "classes-and-objects",
        title: "Classes & Objects Explained Visually",
        hinglishSummary: "Blueprints (classes) and real instances (objects).",
        durationMinutes: 18,
        visualizerType: "none",
      },
      {
        slug: "init-and-attributes",
        title: "__init__ and Attributes",
        hinglishSummary: "Give each object its own starting data.",
        durationMinutes: 18,
        visualizerType: "none",
      },
      {
        slug: "methods-and-self",
        title: "Methods & self",
        hinglishSummary: "Actions on an object and what self really means.",
        durationMinutes: 18,
        visualizerType: "none",
      },
      {
        slug: "inheritance-basics",
        title: "Inheritance Basics",
        hinglishSummary: "Reuse shared behavior when creating specialized classes.",
        durationMinutes: 18,
        visualizerType: "none",
      },
    ],
  },
  {
    id: 17,
    slug: "problem-solving-and-logic-patterns",
    title: "Problem Solving & Logic Patterns",
    hinglishTagline: "Approach unfamiliar coding problems with confidence.",
    description:
      "Combine variables, conditions, loops, and functions to solve unfamiliar problems without memorizing code.",
    status: "available",
    difficulty: "Intermediate",
    estimatedHours: "2 hrs",
    lessons: [
      {
        slug: "breaking-down-problems",
        title: "Breaking Down Unfamiliar Problems",
        hinglishSummary: "Split any problem into inputs, rules, and outputs.",
        durationMinutes: 18,
        visualizerType: "none",
      },
      {
        slug: "common-logic-patterns",
        title: "Counters, Accumulators & Flags",
        hinglishSummary: "Core patterns used across beginner coding challenges.",
        durationMinutes: 18,
        visualizerType: "none",
      },
      {
        slug: "dry-running-code",
        title: "Tracing & Dry-Running Code",
        hinglishSummary: "Verify your logic step by step before running it.",
        durationMinutes: 18,
        visualizerType: "none",
      },
    ],
  },
];

export const COURSES_CATALOG: CourseOverview[] = [
  {
    slug: "python",
    title: "Python Visual Course (Zero to Confident)",
    subtitle: "17 structured modules · Simple English · Interactive visualizations",
    description:
      "Start with zero programming knowledge. Learn through clear, simple English explanations, step-by-step variable and execution visualizers, browser-based Python practice, and beginner projects.",
    language: "Simple English",
    level: "Zero to Intermediate",
    status: "available",
    href: "/courses/python",
  },
];

export function getPythonCurriculumSummary() {
  const totalModules = PYTHON_CURRICULUM_MODULES.length;
  const availableModules = PYTHON_CURRICULUM_MODULES.filter(
    (mod) => mod.status === "available"
  );
  const comingSoonModules = PYTHON_CURRICULUM_MODULES.filter(
    (mod) => mod.status === "coming-soon"
  );
  const totalLessons = PYTHON_CURRICULUM_MODULES.reduce(
    (sum, mod) => sum + mod.lessons.length,
    0
  );
  const availableLessons = availableModules.reduce(
    (sum, mod) => sum + mod.lessons.length,
    0
  );

  return {
    totalModules,
    availableModulesCount: availableModules.length,
    comingSoonModulesCount: comingSoonModules.length,
    totalLessons,
    availableLessons,
  };
}
