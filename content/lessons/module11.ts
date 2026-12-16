import type { LessonContent } from "./types";

export const MODULE_11_LESSONS: LessonContent[] = [
  {
    slug: "defining-functions",
    moduleId: 11,
    moduleTitle: "Functions & Reusability",
    lessonNumber: "11.1",
    title: "Defining Functions with def",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Understand why functions eliminate repeated code blocks",
      "Define a function using the def keyword and proper indentation",
      "Call a defined function one or more times in sequence",
    ],
    explanation: {
      whatItMeans:
        "A function is a named, reusable block of code defined with the def keyword. Writing def creates the recipe in memory; calling the function by name with parentheses () actually runs it.",
      whyItIsNeeded:
        "Without functions, you have to copy and paste the same greeting, calculation, or formatting logic everywhere you need it. If a rule changes later, you would have to hunt down and fix every copy.",
      howItWorks:
        "Python starts a function with def function_name(): followed by an indented body. When Python reaches def, it stores the function object without running the body yet. Execution jumps inside the body only when function_name() is called.",
      realLifeExampleTitle: "Chai Recipe Card",
      realLifeExample:
        "Writing a recipe on an index card (def make_chai():) does not brew any tea by itself. Whenever guests arrive, you follow that same card (make_chai()) without rewriting the instructions each time.",
      keyRule:
        "Defining a function only registers it — you must call it with parentheses () to execute its code.",
    },
    visualizer: {
      type: "function",
      title: "Function Definition vs Call Flow",
      hinglishHint:
        "def line pe function sirf memory me save hota hai; body tab chalti hai jab function() call hota hai.",
    },
    codeExample: {
      filename: "define_func.py",
      code: `def greet_student():
    print("Welcome to PyVision!")
    print("Let's trace some code.")

print("Start")
greet_student()
print("End")`,
      caption: "Python skips the body on def and runs it when greet_student() is called.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def greet_student():",
        '    print("Welcome to PyVision!")',
        '    print("Let\'s trace some code.")',
        "",
        'print("Start")',
        "greet_student()",
        'print("End")',
      ],
      steps: [
        {
          line: 1,
          code: "def greet_student():",
          variables: {
            greet_student: { type: "function", value: "<function greet_student>" },
          },
          output: "",
          explanation:
            "Python registers greet_student as a function in memory. The indented body is not executed yet.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Start")',
          variables: {
            greet_student: { type: "function", value: "<function greet_student>" },
          },
          output: "Start",
          explanation: 'Prints "Start" before any function call happens.',
          status: "running",
        },
        {
          line: 6,
          code: "greet_student()",
          variables: {
            greet_student: { type: "function", value: "<function greet_student>" },
          },
          output: "Start",
          explanation: "Calls greet_student(), jumping into line 2.",
          status: "running",
        },
        {
          line: 2,
          code: '    print("Welcome to PyVision!")',
          variables: {
            greet_student: { type: "function", value: "<function greet_student>" },
          },
          output: "Start\nWelcome to PyVision!",
          explanation: "Executes the first line inside greet_student.",
          status: "running",
        },
        {
          line: 3,
          code: '    print("Let\'s trace some code.")',
          variables: {
            greet_student: { type: "function", value: "<function greet_student>" },
          },
          output: "Start\nWelcome to PyVision!\nLet's trace some code.",
          explanation: "Executes the second line inside greet_student and returns to line 6.",
          status: "running",
        },
        {
          line: 7,
          code: 'print("End")',
          variables: {
            greet_student: { type: "function", value: "<function greet_student>" },
          },
          output: "Start\nWelcome to PyVision!\nLet's trace some code.\nEnd",
          explanation: 'Resumes after the call and prints "End".',
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Define a function named show_banner() that prints two lines, and call it twice.",
      starterCode: `def show_banner():
    print("=== PyVision ===")
    print("Practice daily!")

show_banner()
show_banner()`,
    },
    quiz: [
      {
        id: "m11-l1-q1",
        question: "What happens when Python executes a def statement?",
        options: [
          "It runs the function body immediately",
          "It stores the function definition in memory without running its body",
          "It deletes global variables",
          "It prints the function name",
        ],
        correctIndex: 1,
        explanation: "def defines and binds the function name; the body runs only when called with ().",
      },
      {
        id: "m11-l1-q2",
        question: "Which syntax correctly defines a function named calc?",
        options: [
          "function calc():",
          "def calc:",
          "def calc():",
          "create calc():",
        ],
        correctIndex: 2,
        explanation: "Python functions use def, the function name, parentheses (), and a colon :.",
      },
    ],
    practiceExercises: [
      {
        id: "m11-l1-p1",
        title: "Call a Greeting Function Twice",
        difficulty: "Easy",
        prompt: "Write a function say_hi() that prints 'Hi there!' and call it 2 times.",
        starterCode: `def say_hi():
    # print greeting here
    pass

say_hi()
say_hi()`,
        hint: "Replace pass with print(\"Hi there!\").",
        expectedOutputExample: "Hi there!\nHi there!",
        sampleSolution: `def say_hi():
    print("Hi there!")

say_hi()
say_hi()`,
      },
    ],
    summary: [
      "Use def name(): with an indented body to define a function.",
      "Functions encapsulate reusable logic in one place.",
      "Call a function using name() to run its body.",
    ],
  },
  {
    slug: "parameters-and-arguments",
    moduleId: 11,
    moduleTitle: "Functions & Reusability",
    lessonNumber: "11.2",
    title: "Parameters & Arguments",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Distinguish between parameters (in def) and arguments (in the call)",
      "Pass multiple positional arguments to customize function behavior",
      "Use keyword arguments for clarity when calling functions",
    ],
    explanation: {
      whatItMeans:
        "Parameters are the placeholder variable names listed inside the parentheses of a def statement. Arguments are the actual values you pass into those placeholders when calling the function.",
      whyItIsNeeded:
        "A function that always does the exact same thing has limited use. Parameters let one function work flexibly on any input values you give it.",
      howItWorks:
        "When you call add_tax(100, 18), Python binds the first argument 100 to the first parameter and 18 to the second parameter inside a fresh local scope for that call.",
      realLifeExampleTitle: "Coffee Machine Buttons",
      realLifeExample:
        "A vending machine slot expects inputs: (drink_type, sugar_spoons). Pressing ('Latte', 2) supplies the concrete arguments for that order.",
      keyRule:
        "Positional arguments match parameters left-to-right; keyword arguments (name=value) match parameters by name.",
    },
    visualizer: {
      type: "function",
      title: "Parameter Binding Trace",
      hinglishHint:
        "def ke andar jo names hote hain wo parameters hain; call me jo values bhejte ho wo arguments hain.",
    },
    codeExample: {
      filename: "params_args.py",
      code: `def introduce(name, track):
    print(name, "is learning", track)

introduce("Aarav", "Python")
introduce(track="DSA", name="Diya")`,
      caption: "Positional and keyword arguments both bind cleanly to the function parameters.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def introduce(name, track):",
        '    print(name, "is learning", track)',
        "",
        'introduce("Aarav", "Python")',
        'introduce(track="DSA", name="Diya")',
      ],
      steps: [
        {
          line: 1,
          code: "def introduce(name, track):",
          variables: {
            introduce: { type: "function", value: "<function introduce(name, track)>" },
          },
          output: "",
          explanation: "Defines introduce expecting two parameters: name and track.",
          status: "running",
        },
        {
          line: 4,
          code: 'introduce("Aarav", "Python")',
          variables: {
            name: { type: "str", value: "Aarav" },
            track: { type: "str", value: "Python" },
          },
          output: "",
          explanation: 'First call binds positional arguments: name="Aarav", track="Python".',
          status: "running",
        },
        {
          line: 2,
          code: '    print(name, "is learning", track)',
          variables: {
            name: { type: "str", value: "Aarav" },
            track: { type: "str", value: "Python" },
          },
          output: "Aarav is learning Python",
          explanation: "Prints the formatted introduction for Aarav.",
          status: "running",
        },
        {
          line: 5,
          code: 'introduce(track="DSA", name="Diya")',
          variables: {
            name: { type: "str", value: "Diya" },
            track: { type: "str", value: "DSA" },
          },
          output: "Aarav is learning Python",
          explanation: 'Second call uses keyword arguments, binding name="Diya" and track="DSA".',
          status: "running",
        },
        {
          line: 2,
          code: '    print(name, "is learning", track)',
          variables: {
            name: { type: "str", value: "Diya" },
            track: { type: "str", value: "DSA" },
          },
          output: "Aarav is learning Python\nDiya is learning DSA",
          explanation: "Prints the formatted introduction for Diya.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Call introduce with your own name and favorite programming topic.",
      starterCode: `def introduce(name, track):
    print(name, "is learning", track)

introduce("Riya", "Functions")`,
    },
    quiz: [
      {
        id: "m11-l2-q1",
        question: "In def power(base, exp): followed by power(2, 5), what are base and exp called?",
        options: ["Arguments", "Parameters", "Return values", "Modules"],
        correctIndex: 1,
        explanation: "base and exp are parameters in the function definition; 2 and 5 are the arguments.",
      },
      {
        id: "m11-l2-q2",
        question: "What happens if you pass 1 argument to a function expecting 2 required parameters?",
        options: [
          "The second parameter becomes 0",
          "Python ignores the second parameter",
          "Python raises a TypeError",
          "Python prints None",
        ],
        correctIndex: 2,
        explanation: "Missing a required positional argument raises TypeError.",
      },
    ],
    practiceExercises: [
      {
        id: "m11-l2-p1",
        title: "Rectangle Area Printer",
        difficulty: "Easy",
        prompt: "Write a function print_area(width, height) that prints width * height.",
        starterCode: `def print_area(width, height):
    pass

print_area(5, 4)`,
        hint: "Use print(width * height) inside the function.",
        expectedOutputExample: "20",
        sampleSolution: `def print_area(width, height):
    print(width * height)

print_area(5, 4)`,
      },
    ],
    summary: [
      "Parameters are variable names in def; arguments are values passed in calls.",
      "Positional arguments follow order; keyword arguments use param=value.",
      "Passing the wrong number of required arguments raises TypeError.",
    ],
  },
  {
    slug: "return-vs-print",
    moduleId: 11,
    moduleTitle: "Functions & Reusability",
    lessonNumber: "11.3",
    title: "return vs print()",
    difficulty: "Beginner",
    durationMinutes: 18,
    objectives: [
      "Understand why print() only displays text while return sends a value back",
      "Use returned values in expressions and store them in variables",
      "Recognize that a function without return evaluates to None",
    ],
    explanation: {
      whatItMeans:
        "print() sends text to the console screen for humans to read, whereas return hands a computed value back to the caller so Python code can keep using it. return also exits the function immediately.",
      whyItIsNeeded:
        "If a function only prints the total price, the rest of your program cannot add shipping or apply a discount to it — attempting to use the result gives None.",
      howItWorks:
        "When Python hits return expr, it evaluates expr, destroys the function's local frame, and replaces the function call expression with that returned value. Reaching the end of a function without return automatically returns None.",
      realLifeExampleTitle: "Calculator Screen vs Paper Receipt",
      realLifeExample:
        "print() is like shouting a number across the room. return is handing over a slip with the exact number so the next person can multiply it by tax.",
      keyRule:
        "Use return whenever the caller needs the computed result; a function with no return statement returns None.",
    },
    visualizer: {
      type: "function",
      title: "Return Value Handoff",
      hinglishHint:
        "print() sirf screen pe dikhata hai; return caller ko value wapas deta hai jise variable me store kar sakte ho.",
    },
    codeExample: {
      filename: "return_vs_print.py",
      code: `def square(n):
    return n * n

result = square(6)
print("Result:", result)
print("Plus 4:", result + 4)`,
      caption: "square(6) returns 36 so result can be stored and reused in arithmetic.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def square(n):",
        "    return n * n",
        "",
        "result = square(6)",
        'print("Result:", result)',
        'print("Plus 4:", result + 4)',
      ],
      steps: [
        {
          line: 1,
          code: "def square(n):",
          variables: {
            square: { type: "function", value: "<function square(n)>" },
          },
          output: "",
          explanation: "Registers function square(n).",
          status: "running",
        },
        {
          line: 4,
          code: "result = square(6)",
          variables: {
            n: { type: "int", value: 6 },
          },
          output: "",
          explanation: "Calls square(6), binding local n = 6.",
          status: "running",
        },
        {
          line: 2,
          code: "    return n * n",
          variables: {
            n: { type: "int", value: 6 },
            result: { type: "int", value: 36 },
          },
          output: "",
          explanation: "Computes 6 * 6 = 36, returns 36, and assigns result = 36.",
          status: "running",
        },
        {
          line: 5,
          code: 'print("Result:", result)',
          variables: {
            result: { type: "int", value: 36 },
          },
          output: "Result: 36",
          explanation: "Prints the returned value stored in result.",
          status: "running",
        },
        {
          line: 6,
          code: 'print("Plus 4:", result + 4)',
          variables: {
            result: { type: "int", value: 36 },
          },
          output: "Result: 36\nPlus 4: 40",
          explanation: "Reuses result in result + 4 to produce 40.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Write a cube(n) function using return, then print cube(3) + cube(2).",
      starterCode: `def cube(n):
    return n * n * n

print(cube(3) + cube(2))`,
    },
    quiz: [
      {
        id: "m11-l3-q1",
        question: "What does x = greet() store in x if greet() only executes print('Hi') and has no return?",
        options: ["'Hi'", "0", "None", "Error"],
        correctIndex: 2,
        explanation: "Functions without an explicit return statement implicitly return None.",
      },
      {
        id: "m11-l3-q2",
        question: "What happens to lines placed inside a function after a return statement runs?",
        options: [
          "They run twice",
          "They are skipped because return immediately exits the function",
          "They run after the program ends",
          "They raise a SyntaxError",
        ],
        correctIndex: 1,
        explanation: "Executing return immediately ends the current function call.",
      },
    ],
    practiceExercises: [
      {
        id: "m11-l3-p1",
        title: "Add Two Numbers with Return",
        difficulty: "Easy",
        prompt: "Write add(a, b) that returns a + b, then print add(10, 15).",
        starterCode: `def add(a, b):
    # return sum
    pass

print(add(10, 15))`,
        hint: "Use return a + b inside add.",
        expectedOutputExample: "25",
        sampleSolution: `def add(a, b):
    return a + b

print(add(10, 15))`,
      },
    ],
    summary: [
      "print() displays output; return passes a value back to the caller.",
      "return exits the function immediately.",
      "Functions without return return None by default.",
    ],
  },
  {
    slug: "default-arguments",
    moduleId: 11,
    moduleTitle: "Functions & Reusability",
    lessonNumber: "11.4",
    title: "Default Arguments & Clean Design",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Assign sensible default values to optional parameters",
      "Follow Python's parameter ordering rule (required before defaults)",
      "Avoid the mutable default argument pitfall",
    ],
    explanation: {
      whatItMeans:
        "A default argument gives a parameter a fallback value in the def line (like role='Member'). If the caller omits that argument, Python uses the default.",
      whyItIsNeeded:
        "Default arguments keep common function calls short and clean while still letting callers override settings whenever needed.",
      howItWorks:
        "In def tag(user, role='Student'):, user is required and role is optional. Default parameters must always appear after all non-default parameters in def. Also avoid mutable defaults like [] because Python creates default objects once when def runs.",
      realLifeExampleTitle: "Default Chai Sugar Setting",
      realLifeExample:
        "At a tea stall, 'one chai' automatically means normal sugar unless the customer specifies 'less sugar'.",
      keyRule:
        "Put required parameters first and default parameters last; use None instead of [] or {} for optional mutable defaults.",
    },
    visualizer: {
      type: "function",
      title: "Default Parameter Fallback",
      hinglishHint:
        "Agar caller value nahi bhejta to default value use hoti hai; bhejta hai to default override ho jaati hai.",
    },
    codeExample: {
      filename: "defaults.py",
      code: `def apply_discount(price, percent=10):
    return price - (price * percent / 100)

print(apply_discount(200))
print(apply_discount(200, 25))`,
      caption: "First call uses default percent=10; second call overrides it with 25.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "def apply_discount(price, percent=10):",
        "    return price - (price * percent / 100)",
        "",
        "print(apply_discount(200))",
        "print(apply_discount(200, 25))",
      ],
      steps: [
        {
          line: 1,
          code: "def apply_discount(price, percent=10):",
          variables: {
            apply_discount: { type: "function", value: "<function apply_discount(price, percent=10)>" },
          },
          output: "",
          explanation: "Defines apply_discount with default percent=10.",
          status: "running",
        },
        {
          line: 4,
          code: "print(apply_discount(200))",
          variables: {
            price: { type: "int", value: 200 },
            percent: { type: "int", value: 10 },
          },
          output: "",
          explanation: "Calls apply_discount(200); percent falls back to 10.",
          status: "running",
        },
        {
          line: 2,
          code: "    return price - (price * percent / 100)",
          variables: {
            price: { type: "int", value: 200 },
            percent: { type: "int", value: 10 },
          },
          output: "180.0",
          explanation: "Returns 200 - 20.0 = 180.0 and prints it.",
          status: "running",
        },
        {
          line: 5,
          code: "print(apply_discount(200, 25))",
          variables: {
            price: { type: "int", value: 200 },
            percent: { type: "int", value: 25 },
          },
          output: "180.0",
          explanation: "Calls apply_discount(200, 25), overriding percent with 25.",
          status: "running",
        },
        {
          line: 2,
          code: "    return price - (price * percent / 100)",
          variables: {
            price: { type: "int", value: 200 },
            percent: { type: "int", value: 25 },
          },
          output: "180.0\n150.0",
          explanation: "Returns 200 - 50.0 = 150.0 and prints it.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Add a welcome(name, greeting='Hello') function and test it with 1 and 2 arguments.",
      starterCode: `def welcome(name, greeting="Hello"):
    print(greeting, name)

welcome("Kabir")
welcome("Kabir", "Namaste")`,
    },
    quiz: [
      {
        id: "m11-l4-q1",
        question: "Which function header is valid Python syntax?",
        options: [
          "def send(msg='Hi', user):",
          "def send(user, msg='Hi'):",
          "def send(user='Guest', msg):",
          "def send(default msg, user):",
        ],
        correctIndex: 1,
        explanation: "Non-default (required) parameters must come before parameters with default values.",
      },
      {
        id: "m11-l4-q2",
        question: "Why should you prefer items=None instead of items=[] as a default argument?",
        options: [
          "[] is invalid syntax",
          "A default list [] is shared across calls, causing unexpected mutations",
          "None runs faster in loops",
          "[] cannot hold integers",
        ],
        correctIndex: 1,
        explanation: "Default argument objects are evaluated once at def time, so a default list gets mutated across calls.",
      },
    ],
    practiceExercises: [
      {
        id: "m11-l4-p1",
        title: "Power with Default Exponent",
        difficulty: "Easy",
        prompt: "Write power(base, exp=2) that returns base ** exp and print power(5) and power(2, 3).",
        starterCode: `def power(base, exp=2):
    return base ** exp

print(power(5))
print(power(2, 3))`,
        hint: "Use base ** exp with exp=2 in the signature.",
        expectedOutputExample: "25\n8",
        sampleSolution: `def power(base, exp=2):
    return base ** exp

print(power(5))
print(power(2, 3))`,
      },
    ],
    summary: [
      "Default arguments provide fallback values when optional parameters are omitted.",
      "Required parameters must precede parameters with default values.",
      "Use None as a default instead of mutable objects like [] or {}.",
    ],
  },
];
