import type { GuidedProject } from "./types";

export const GUIDED_PROJECTS: GuidedProject[] = [
  {
    slug: "calculator",
    title: "Calculator",
    difficulty: "Beginner",
    estimatedMinutes: 20,
    conceptsUsed: [
      "Variables",
      "float() Conversion",
      "input() & print()",
      "Arithmetic Operators",
      "if / elif / else",
    ],
    description:
      "Build a command-line calculator that reads two numbers and an operator (+, -, *, /), handles division by zero safely, and prints the clean result.",
    objectives: [
      "Convert user text input into floating-point numbers using float().",
      "Choose between four operations using an if / elif / else decision chain.",
      "Prevent a ZeroDivisionError before dividing by checking if the second number is 0.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Read the two numbers",
        instruction:
          "Use input() wrapped in float() to read num1 and num2 so both whole numbers and decimals work.",
        whyItMatters:
          "input() always returns a string (text). Without float(), adding '4' + '2' would give '42' instead of 6.",
        codeSnippet: 'num1 = float(input("First number: "))\nnum2 = float(input("Second number: "))',
      },
      {
        stepNumber: 2,
        title: "Ask for the operation symbol",
        instruction:
          "Read the operator string (+, -, *, /) into a variable called op using .strip() to remove extra spaces.",
        whyItMatters:
          "Comparing clean text avoids surprises when a user accidentally types a space after '+'.",
        codeSnippet: 'op = input("Choose operator (+, -, *, /): ").strip()',
      },
      {
        stepNumber: 3,
        title: "Handle each operator and guard against zero division",
        instruction:
          "Use if / elif / else to perform the right math. Inside the '/' branch, check if num2 == 0 first.",
        whyItMatters:
          "Dividing by zero crashes a Python program immediately. Checking before dividing keeps your app safe.",
        codeSnippet: 'if op == "/":\n    if num2 == 0:\n        print("Error: Cannot divide by zero.")\n    else:\n        print(f"Result: {num1 / num2}")',
      },
    ],
    starterCode: `# Calculator Project
# Step 1: Read two numbers (use float)
num1 = float(input("First number: "))
num2 = float(input("Second number: "))

# Step 2: Read the operator (+, -, *, /)
op = input("Operator (+, -, *, /): ").strip()

# Step 3: Write if / elif / else logic to print the result
# Remember to handle num2 == 0 for division!
`,
    sampleStdin: "12\n3\n/",
    expectedOutput:
      "First number: Second number: Operator (+, -, *, /): 12.0 / 3.0 = 4.0",
    finalSolution: `num1 = float(input("First number: "))
num2 = float(input("Second number: "))
op = input("Operator (+, -, *, /): ").strip()

if op == "+":
    print(f"{num1} + {num2} = {num1 + num2}")
elif op == "-":
    print(f"{num1} - {num2} = {num1 - num2}")
elif op == "*":
    print(f"{num1} * {num2} = {num1 * num2}")
elif op == "/":
    if num2 == 0:
        print("Error: Cannot divide by zero.")
    else:
        print(f"{num1} / {num2} = {num1 / num2}")
else:
    print("Invalid operator. Please choose +, -, *, or /.")`,
    whyEachPart: [
      {
        partTitle: "1. float(input(...))",
        codeSnippet: 'num1 = float(input("First number: "))',
        whyWritten:
          "Reads text from the user and immediately converts it into a decimal-capable number so arithmetic works properly.",
      },
      {
        partTitle: "2. .strip() on the operator",
        codeSnippet: 'op = input("Operator (+, -, *, /): ").strip()',
        whyWritten:
          "Removes leading or trailing whitespace so checks like op == '+' do not fail due to accidental spaces.",
      },
      {
        partTitle: "3. Nested zero check in '/'",
        codeSnippet: "if num2 == 0:\n    print(...)",
        whyWritten:
          "Guards the division step before computing num1 / num2 so the program prints a friendly error instead of crashing.",
      },
      {
        partTitle: "4. Final else fallback",
        codeSnippet: 'else:\n    print("Invalid operator...")',
        whyWritten:
          "Catches unexpected symbols cleanly so the user always gets clear feedback.",
      },
    ],
  },
  {
    slug: "number-guessing-game",
    title: "Number Guessing Game",
    difficulty: "Beginner",
    estimatedMinutes: 25,
    conceptsUsed: [
      "while Loop",
      "Counter Variables",
      "Comparison Operators",
      "break Statement",
      "int() Conversion",
    ],
    description:
      "Create an interactive guessing game where the player tries to find a secret number between 1 and 20, receiving Too Low / Too High hints and an attempt count.",
    objectives: [
      "Repeat user guesses until the secret number is found using a while True loop.",
      "Track how many guesses the player took with an attempts counter.",
      "Give directional hints (Too low vs Too high) and exit with break when correct.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Set the secret number and counter",
        instruction:
          "Store secret = 14 (any whole number 1–20) and initialize attempts = 0 before the loop starts.",
        whyItMatters:
          "Variables that keep state across turns must be created outside the loop; otherwise they reset every turn.",
        codeSnippet: "secret = 14\nattempts = 0",
      },
      {
        stepNumber: 2,
        title: "Build the guessing loop",
        instruction:
          "Use while True: to ask for a guess as an int, then increase attempts by 1 each round.",
        whyItMatters:
          "We do not know ahead of time how many tries a player needs, which makes a while loop ideal.",
        codeSnippet: 'while True:\n    guess = int(input("Guess (1-20): "))\n    attempts += 1',
      },
      {
        stepNumber: 3,
        title: "Compare guess with secret and stop on win",
        instruction:
          "Check guess < secret, guess > secret, and else (exact match) where you print the attempts count and break.",
        whyItMatters:
          "break exits the while True loop immediately once the player wins, preventing an infinite loop.",
        codeSnippet: 'if guess == secret:\n    print(f"Correct! You guessed it in {attempts} tries.")\n    break',
      },
    ],
    starterCode: `# Number Guessing Game
secret = 14
attempts = 0

# Write a while loop that reads int guesses,
# tells the player "Too low!" or "Too high!",
# and stops with break when guess == secret.
`,
    sampleStdin: "10\n18\n14",
    expectedOutput:
      "Guess (1-20): Too low! Try higher.\nGuess (1-20): Too high! Try lower.\nGuess (1-20): Correct! You found 14 in 3 attempts.",
    finalSolution: `secret = 14
attempts = 0

while True:
    guess = int(input("Guess (1-20): "))
    attempts += 1

    if guess < secret:
        print("Too low! Try higher.")
    elif guess > secret:
        print("Too high! Try lower.")
    else:
        print(f"Correct! You found {secret} in {attempts} attempts.")
        break`,
    whyEachPart: [
      {
        partTitle: "1. attempts = 0 outside the loop",
        codeSnippet: "attempts = 0",
        whyWritten:
          "Initializes the counter once before guessing starts so each loop iteration can add 1 safely.",
      },
      {
        partTitle: "2. while True + break",
        codeSnippet: "while True:\n    ...\n    break",
        whyWritten:
          "Allows as many guesses as needed and guarantees an immediate, clean exit as soon as guess equals secret.",
      },
      {
        partTitle: "3. Three-branch comparison",
        codeSnippet: "if guess < secret: ... elif guess > secret: ... else:",
        whyWritten:
          "Any two numbers have only three relationships: less than, greater than, or equal—giving clear feedback on every turn.",
      },
    ],
  },
  {
    slug: "simple-quiz",
    title: "Simple Quiz",
    difficulty: "Easy",
    estimatedMinutes: 25,
    conceptsUsed: [
      "Tuples & Lists",
      "for Loop",
      "String .strip().lower()",
      "Score Accumulator",
      "Conditionals",
    ],
    description:
      "Build a 3-question Python trivia quiz that checks each answer case-insensitively, tracks the user's score, and prints a final result summary.",
    objectives: [
      "Store questions and answers cleanly in structured pairs inside a list.",
      "Loop through each question using a for loop instead of repeating code three times.",
      "Normalize user answers with .strip().lower() so capital letters still count as right.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Define questions and initialize score",
        instruction:
          "Create a list of (question, answer) pairs and set score = 0.",
        whyItMatters:
          "Keeping data in a list makes it effortless to add 10 more questions later without duplicating logic.",
        codeSnippet: 'questions = [\n    ("What keyword defines output in Python? ", "print"),\n]',
      },
      {
        stepNumber: 2,
        title: "Loop over each question",
        instruction:
          "Use for prompt, expected in questions: to read the user's answer and compare.",
        whyItMatters:
          "Unpacking (prompt, expected) directly in the for loop keeps the code readable.",
        codeSnippet: 'user_answer = input(prompt).strip().lower()',
      },
      {
        stepNumber: 3,
        title: "Update score and show final percentage",
        instruction:
          "Add 1 to score on a match, otherwise show the right answer. Print final score at the end.",
        whyItMatters:
          "Immediate per-question feedback plus a final summary makes learning active.",
        codeSnippet: 'print(f"Final Score: {score}/{len(questions)}")',
      },
    ],
    starterCode: `# Simple Quiz Project
questions = [
    ("Q1: Which function prints text to the screen? ", "print"),
    ("Q2: What data type is 42 in Python? ", "int"),
    ("Q3: Which keyword checks an alternative condition? ", "elif"),
]

score = 0

# Loop over questions, check user_answer.strip().lower() == answer,
# print feedback, and display final score at the end.
`,
    sampleStdin: "print\nint\nelse",
    expectedOutput:
      "Q1: Which function prints text to the screen? Correct!\nQ2: What data type is 42 in Python? Correct!\nQ3: Which keyword checks an alternative condition? Not quite. Correct answer: elif\nFinal Score: 2/3",
    finalSolution: `questions = [
    ("Q1: Which function prints text to the screen? ", "print"),
    ("Q2: What data type is 42 in Python? ", "int"),
    ("Q3: Which keyword checks an alternative condition? ", "elif"),
]

score = 0

for prompt, expected in questions:
    answer = input(prompt).strip().lower()
    if answer == expected:
        print("Correct!")
        score += 1
    else:
        print(f"Not quite. Correct answer: {expected}")

print(f"Final Score: {score}/{len(questions)}")`,
    whyEachPart: [
      {
        partTitle: "1. List of (prompt, expected) pairs",
        codeSnippet: "questions = [(..., ...), ...]",
        whyWritten:
          "Separates quiz content from quiz logic so one loop handles any number of questions without code duplication.",
      },
      {
        partTitle: "2. .strip().lower()",
        codeSnippet: "answer = input(prompt).strip().lower()",
        whyWritten:
          "Prevents unfair mismatches when the user types 'PRINT' or ' print ' instead of 'print'.",
      },
      {
        partTitle: "3. len(questions) in final output",
        codeSnippet: 'print(f"Final Score: {score}/{len(questions)}")',
        whyWritten:
          "Computes the total automatically from the list length instead of hardcoding 3.",
      },
    ],
  },
  {
    slug: "to-do-list",
    title: "To-Do List",
    difficulty: "Intermediate",
    estimatedMinutes: 30,
    conceptsUsed: [
      "while Menu Loop",
      "Lists & .append()",
      "for Loop with enumerate()",
      "if / elif / else",
      "State Mutation",
    ],
    description:
      "Build a menu-driven To-Do manager that lets you view tasks, add new tasks, mark a task complete by number, and exit cleanly.",
    objectives: [
      "Drive an interactive CLI menu using a while True loop.",
      "Store and modify tasks dynamically in a Python list.",
      "List items cleanly starting at 1 using enumerate(tasks, start=1).",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Create the tasks list",
        instruction:
          "Start with an empty (or sample) list: tasks = [] and begin a while True menu loop.",
        whyItMatters:
          "Lists keep items in order and let you add or remove tasks as the program runs.",
        codeSnippet: 'tasks = ["Revise Python loops"]',
      },
      {
        stepNumber: 2,
        title: "Handle Add (1), View (2), Complete (3), Exit (4)",
        instruction:
          "Prompt for a menu choice and use if / elif / else branches for each action.",
        whyItMatters:
          "Breaking an application into numbered actions is the foundation of interactive CLI tools.",
        codeSnippet: 'choice = input("Choose (1-4): ").strip()',
      },
      {
        stepNumber: 3,
        title: "Validate index before removing a completed task",
        instruction:
          "Convert the task number to a 0-based index (num - 1) and verify 0 <= idx < len(tasks) before using tasks.pop(idx).",
        whyItMatters:
          "Checking list bounds protects against IndexError when a user enters a task number that doesn't exist.",
        codeSnippet: "idx = int(input(...)) - 1\nif 0 <= idx < len(tasks):\n    done = tasks.pop(idx)",
      },
    ],
    starterCode: `# To-Do List Manager
tasks = []

while True:
    choice = input("Menu [1:Add, 2:View, 3:Done, 4:Exit]: ").strip()

    # Add your if / elif / else logic for choices 1, 2, 3, and 4
    break
`,
    sampleStdin: "1\nFinish Module 6\n1\nSolve 2 loop problems\n2\n3\n1\n2\n4",
    expectedOutput:
      "Menu [1:Add, 2:View, 3:Done, 4:Exit]: Task title: Added: Finish Module 6\nMenu [1:Add, 2:View, 3:Done, 4:Exit]: Task title: Added: Solve 2 loop problems\nMenu [1:Add, 2:View, 3:Done, 4:Exit]: Tasks:\n1. Finish Module 6\n2. Solve 2 loop problems\nMenu [1:Add, 2:View, 3:Done, 4:Exit]: Task number completed: Completed: Finish Module 6\nMenu [1:Add, 2:View, 3:Done, 4:Exit]: Tasks:\n1. Solve 2 loop problems\nMenu [1:Add, 2:View, 3:Done, 4:Exit]: Goodbye!",
    finalSolution: `tasks = []

while True:
    choice = input("Menu [1:Add, 2:View, 3:Done, 4:Exit]: ").strip()

    if choice == "1":
        title = input("Task title: ").strip()
        if title:
            tasks.append(title)
            print(f"Added: {title}")
    elif choice == "2":
        if not tasks:
            print("No tasks yet.")
        else:
            print("Tasks:")
            for i, task in enumerate(tasks, start=1):
                print(f"{i}. {task}")
    elif choice == "3":
        if not tasks:
            print("No tasks to complete.")
        else:
            num = int(input("Task number completed: "))
            idx = num - 1
            if 0 <= idx < len(tasks):
                removed = tasks.pop(idx)
                print(f"Completed: {removed}")
            else:
                print("Invalid task number.")
    elif choice == "4":
        print("Goodbye!")
        break
    else:
        print("Please choose 1, 2, 3, or 4.")`,
    whyEachPart: [
      {
        partTitle: "1. tasks = [] before the loop",
        codeSnippet: "tasks = []",
        whyWritten:
          "Keeps the task list alive across every menu action until the user chooses Exit.",
      },
      {
        partTitle: "2. enumerate(tasks, start=1)",
        codeSnippet: "for i, task in enumerate(tasks, start=1):",
        whyWritten:
          "Humans number tasks starting from 1, not 0; start=1 gives friendly 1, 2, 3 numbering cleanly.",
      },
      {
        partTitle: "3. Bounds check 0 <= idx < len(tasks)",
        codeSnippet: "if 0 <= idx < len(tasks):\n    removed = tasks.pop(idx)",
        whyWritten:
          "Prevents IndexError crashes if the user enters 0 or a number larger than the list size.",
      },
    ],
  },
  {
    slug: "student-grade-calculator",
    title: "Student Grade Calculator",
    difficulty: "Easy",
    estimatedMinutes: 20,
    conceptsUsed: [
      "for Loop with range()",
      "Accumulator Sum",
      "Average Division",
      "if / elif / else Ranges",
      "f-strings",
    ],
    description:
      "Read a student's name and marks for N subjects, calculate the total and average percentage, and assign the matching letter grade (A/B/C/D/F).",
    objectives: [
      "Use a for loop with range(subject_count) to read an arbitrary number of subject scores.",
      "Accumulate a running total and compute average = total / subject_count.",
      "Map numeric averages cleanly to letter grades using ordered elif ranges.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Read student name and subject count",
        instruction:
          "Read student name and integer subject_count (guarding subject_count <= 0).",
        whyItMatters:
          "Allowing dynamic subject_count means the calculator works for 3 subjects or 8 subjects.",
        codeSnippet: 'name = input("Student name: ").strip()\ncount = int(input("Number of subjects: "))',
      },
      {
        stepNumber: 2,
        title: "Loop to collect and sum marks",
        instruction:
          "Initialize total = 0.0, loop i in range(1, count + 1), read each mark, and add it to total.",
        whyItMatters:
          "The accumulator pattern (total += mark) is one of the most common loop patterns in programming.",
        codeSnippet: "total = 0.0\nfor i in range(1, count + 1):\n    total += float(input(f\"Marks {i}: \"))",
      },
      {
        stepNumber: 3,
        title: "Compute average and assign letter grade",
        instruction:
          "Calculate average = total / count and check >= 90 (A), >= 80 (B), >= 70 (C), >= 60 (D), else F.",
        whyItMatters:
          "Ordering conditions from highest threshold to lowest prevents a score of 95 from matching >= 60 first.",
        codeSnippet: 'average = total / count\nif average >= 90:\n    grade = "A"',
      },
    ],
    starterCode: `# Student Grade Calculator
name = input("Student name: ").strip()
count = int(input("Number of subjects: "))

total = 0.0
# Loop count times to add marks into total, compute average, and assign grade A-F
`,
    sampleStdin: "Aarav\n3\n88\n92\n84",
    expectedOutput:
      "Student name: Number of subjects: Subject 1 marks: Subject 2 marks: Subject 3 marks: Student: Aarav | Total: 264.0 | Average: 88.00% | Grade: B",
    finalSolution: `name = input("Student name: ").strip()
count = int(input("Number of subjects: "))

if count <= 0:
    print("Subject count must be greater than 0.")
else:
    total = 0.0
    for i in range(1, count + 1):
        mark = float(input(f"Subject {i} marks: "))
        total += mark

    average = total / count

    if average >= 90:
        grade = "A"
    elif average >= 80:
        grade = "B"
    elif average >= 70:
        grade = "C"
    elif average >= 60:
        grade = "D"
    else:
        grade = "F"

    print(f"Student: {name} | Total: {total:.1f} | Average: {average:.2f}% | Grade: {grade}")`,
    whyEachPart: [
      {
        partTitle: "1. count <= 0 guard before dividing",
        codeSnippet: "if count <= 0:\n    print(...)",
        whyWritten:
          "Prevents division by zero when computing average = total / count.",
      },
      {
        partTitle: "2. Descending threshold chain (90 → 80 → 70 → 60)",
        codeSnippet: "if average >= 90: ... elif average >= 80: ...",
        whyWritten:
          "Because elif stops at the first True condition, checking highest-to-lowest ensures 92 gets 'A' instead of stopping at '>= 60'.",
      },
      {
        partTitle: "3. Format specifiers :.1f and :.2f",
        codeSnippet: "{average:.2f}%",
        whyWritten:
          "Formats repeating decimals like 88.3333333 cleanly to 2 decimal places.",
      },
    ],
  },
  {
    slug: "temperature-unit-converter",
    title: "Temperature Unit Converter",
    difficulty: "Beginner",
    estimatedMinutes: 15,
    conceptsUsed: [
      "Variables",
      "float() Conversion",
      "Arithmetic Formulas",
      "f-strings",
      "Rounding (:.2f)",
    ],
    description:
      "Build a basic unit converter that reads a temperature in Celsius and converts it into both Fahrenheit and Kelvin using standard scientific formulas.",
    objectives: [
      "Store numeric input cleanly using float().",
      "Apply parentheses properly in Celsius-to-Fahrenheit math.",
      "Format decimal results cleanly to 2 decimal places using f-strings.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Read temperature in Celsius",
        instruction:
          "Read a decimal temperature in Celsius into a variable called celsius using float(input(...)).",
        whyItMatters:
          "Temperatures like 36.6°C contain decimals, so float() ensures no precision is lost.",
        codeSnippet: 'celsius = float(input("Celsius: "))',
      },
      {
        stepNumber: 2,
        title: "Calculate Fahrenheit and Kelvin",
        instruction:
          "Compute fahrenheit = (celsius * 9 / 5) + 32 and kelvin = celsius + 273.15.",
        whyItMatters:
          "Using parentheses clearly communicates multiplication/division before + 32.",
        codeSnippet: "fahrenheit = (celsius * 9 / 5) + 32\nkelvin = celsius + 273.15",
      },
      {
        stepNumber: 3,
        title: "Display both converted outputs",
        instruction:
          "Print Celsius, Fahrenheit, and Kelvin cleanly formatted to 2 decimal places.",
        whyItMatters:
          "Formatting floating-point outputs prevents messy results like 97.88000000000001.",
        codeSnippet: 'print(f"{celsius:.2f} C = {fahrenheit:.2f} F = {kelvin:.2f} K")',
      },
    ],
    starterCode: `# Basic Project: Temperature Unit Converter
celsius = float(input("Celsius: "))

# Step 2: Convert celsius to fahrenheit and kelvin
# Step 3: Print formatted result
`,
    sampleStdin: "37",
    expectedOutput: "Celsius: 37.00 C = 98.60 F = 310.15 K",
    finalSolution: `celsius = float(input("Celsius: "))
fahrenheit = (celsius * 9 / 5) + 32
kelvin = celsius + 273.15
print(f"{celsius:.2f} C = {fahrenheit:.2f} F = {kelvin:.2f} K")`,
    whyEachPart: [
      {
        partTitle: "1. float(input(...))",
        codeSnippet: 'celsius = float(input("Celsius: "))',
        whyWritten:
          "Allows both whole numbers like 37 and decimals like 36.6 to be converted safely.",
      },
      {
        partTitle: "2. Standard Conversion Formulas",
        codeSnippet: "fahrenheit = (celsius * 9 / 5) + 32",
        whyWritten:
          "Explicit parentheses keep the conversion formula easy to read and bug-free.",
      },
      {
        partTitle: "3. :.2f Format Specifier",
        codeSnippet: "{fahrenheit:.2f}",
        whyWritten:
          "Locks every printed temperature to 2 decimal places for consistent display.",
      },
    ],
  },
  {
    slug: "tip-bill-splitter",
    title: "Bill & Tip Splitter",
    difficulty: "Beginner",
    estimatedMinutes: 15,
    conceptsUsed: [
      "float() & int()",
      "Percentage Math",
      "Zero Division Guard",
      "if / else",
      "f-strings",
    ],
    description:
      "Create a practical bill splitter that takes the restaurant bill, tip percentage, and number of friends, then calculates total payable and each person's share.",
    objectives: [
      "Compute percentage tip using bill * (tip_percent / 100).",
      "Check people <= 0 before dividing so the program never crashes.",
      "Print a clean itemized summary rounded to 2 decimal places.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Read bill, tip %, and people count",
        instruction:
          "Use float() for bill and tip_pct, and int() for people.",
        whyItMatters:
          "Prices have decimals (float), while friend count is always a whole integer (int).",
        codeSnippet: 'bill = float(input("Bill amount: "))\ntip_pct = float(input("Tip %: "))\npeople = int(input("People: "))',
      },
      {
        stepNumber: 2,
        title: "Guard against 0 or negative people",
        instruction:
          "Use if people <= 0: to print a friendly error message instead of dividing.",
        whyItMatters:
          "Always guard division by user-supplied counts so your app handles bad input gracefully.",
        codeSnippet: 'if people <= 0:\n    print("People must be at least 1.")',
      },
      {
        stepNumber: 3,
        title: "Compute tip, total, and per-person split",
        instruction:
          "Calculate tip = bill * (tip_pct / 100), total = bill + tip, and share = total / people.",
        whyItMatters:
          "Breaking math into named intermediate variables makes every calculation easy to verify.",
        codeSnippet: "tip = bill * (tip_pct / 100)\ntotal = bill + tip\nshare = total / people",
      },
    ],
    starterCode: `# Basic Project: Bill & Tip Splitter
bill = float(input("Bill amount: "))
tip_pct = float(input("Tip %: "))
people = int(input("People: "))

# Validate people > 0, compute tip, total, and per-person share
`,
    sampleStdin: "1200\n10\n4",
    expectedOutput:
      "Bill amount: Tip %: People: Tip: 120.00 | Total: 1320.00 | Per Person: 330.00",
    finalSolution: `bill = float(input("Bill amount: "))
tip_pct = float(input("Tip %: "))
people = int(input("People: "))

if people <= 0:
    print("People must be at least 1.")
else:
    tip = bill * (tip_pct / 100)
    total = bill + tip
    share = total / people
    print(f"Tip: {tip:.2f} | Total: {total:.2f} | Per Person: {share:.2f}")`,
    whyEachPart: [
      {
        partTitle: "1. Mixing float() and int()",
        codeSnippet: "bill = float(...) | people = int(...)",
        whyWritten:
          "Matches each variable to its real-world data type—money can have decimals while people counts are whole numbers.",
      },
      {
        partTitle: "2. Guarding people <= 0",
        codeSnippet: "if people <= 0:",
        whyWritten:
          "Prevents ZeroDivisionError or nonsensical negative split amounts.",
      },
      {
        partTitle: "3. Clear Intermediate Variables",
        codeSnippet: "tip = ...; total = ...; share = ...",
        whyWritten:
          "Named step-by-step variables make formulas readable and easy to inspect in a debugger.",
      },
    ],
  },
  {
    slug: "atm-bank-simulator",
    title: "ATM & Mini Bank Simulator",
    difficulty: "Hard",
    estimatedMinutes: 35,
    conceptsUsed: [
      "while Authentication Loop",
      "Attempt Limit (3 tries)",
      "Nested Menu Loop",
      "Validation Guards",
      "State & Counters",
    ],
    description:
      "Build a multi-stage ATM simulator with a 3-attempt PIN lock screen, followed by a banking menu supporting Balance Check, Deposit, Safe Withdrawal, and Transaction Count.",
    objectives: [
      "Implement a 3-attempt PIN verification loop that locks out invalid users cleanly.",
      "Maintain real account balance and transaction count across menu actions.",
      "Validate both negative amounts and overdraft withdrawals before modifying balance.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Build the 3-attempt PIN verification loop",
        instruction:
          "Set pin = '4321', tries = 0, authenticated = False. Loop while tries < 3: read PIN and break on match.",
        whyItMatters:
          "Security gates verify access BEFORE exposing sensitive operations like withdrawals.",
        codeSnippet: 'correct_pin = "4321"\nattempts = 0\nauthenticated = False\nwhile attempts < 3:\n    ...',
      },
      {
        stepNumber: 2,
        title: "Exit early if PIN attempts are exhausted",
        instruction:
          "After the PIN loop, if not authenticated: print 'Card locked.' and do not enter the banking menu.",
        whyItMatters:
          "Checking authentication status cleanly avoids running the menu loop for locked users.",
        codeSnippet: 'if not authenticated:\n    print("Card locked.")',
      },
      {
        stepNumber: 3,
        title: "Run Banking Menu with Deposit & Withdraw guards",
        instruction:
          "Inside while True, support 1:Balance, 2:Deposit (> 0 check), 3:Withdraw (> 0 and <= balance check), 4:Exit with summary.",
        whyItMatters:
          "Real financial software must reject negative deposits and overdrafts before updating balance.",
        codeSnippet: 'if amount <= 0:\n    print("Invalid amount.")\nelif amount > balance:\n    print("Insufficient balance.")',
      },
    ],
    starterCode: `# Hard Project: ATM & Mini Bank Simulator
correct_pin = "4321"
balance = 1000.0
transactions = 0

# Step 1: Allow up to 3 PIN attempts before locking
# Step 2: If authenticated, run while True menu [1:Balance, 2:Deposit, 3:Withdraw, 4:Exit]
`,
    sampleStdin: "1111\n4321\n2\n500\n3\n2000\n3\n300\n1\n4",
    expectedOutput:
      "Enter PIN: Wrong PIN.\nEnter PIN: PIN verified.\nATM [1:Balance, 2:Deposit, 3:Withdraw, 4:Exit]: Deposit amount: Deposited 500.00. New balance: 1500.00\nATM [1:Balance, 2:Deposit, 3:Withdraw, 4:Exit]: Withdraw amount: Insufficient balance.\nATM [1:Balance, 2:Deposit, 3:Withdraw, 4:Exit]: Withdraw amount: Withdrew 300.00. New balance: 1200.00\nATM [1:Balance, 2:Deposit, 3:Withdraw, 4:Exit]: Current balance: 1200.00\nATM [1:Balance, 2:Deposit, 3:Withdraw, 4:Exit]: Session ended. Balance: 1200.00 | Transactions: 2",
    finalSolution: `correct_pin = "4321"
balance = 1000.0
transactions = 0
attempts = 0
authenticated = False

while attempts < 3:
    entered = input("Enter PIN: ").strip()
    attempts += 1
    if entered == correct_pin:
        authenticated = True
        print("PIN verified.")
        break
    print("Wrong PIN.")

if not authenticated:
    print("Card locked.")
else:
    while True:
        choice = input("ATM [1:Balance, 2:Deposit, 3:Withdraw, 4:Exit]: ").strip()
        if choice == "1":
            print(f"Current balance: {balance:.2f}")
        elif choice == "2":
            amt = float(input("Deposit amount: "))
            if amt <= 0:
                print("Amount must be positive.")
            else:
                balance += amt
                transactions += 1
                print(f"Deposited {amt:.2f}. New balance: {balance:.2f}")
        elif choice == "3":
            amt = float(input("Withdraw amount: "))
            if amt <= 0:
                print("Amount must be positive.")
            elif amt > balance:
                print("Insufficient balance.")
            else:
                balance -= amt
                transactions += 1
                print(f"Withdrew {amt:.2f}. New balance: {balance:.2f}")
        elif choice == "4":
            print(f"Session ended. Balance: {balance:.2f} | Transactions: {transactions}")
            break
        else:
            print("Invalid menu option.")`,
    whyEachPart: [
      {
        partTitle: "1. Two-Stage State (Auth Loop → Menu Loop)",
        codeSnippet: "while attempts < 3: ... if not authenticated: ... else: while True:",
        whyWritten:
          "Separates authentication from account actions so an unauthenticated user can never reach the banking menu.",
      },
      {
        partTitle: "2. Overdraft & Negative Amount Guards",
        codeSnippet: "if amt <= 0: ... elif amt > balance:",
        whyWritten:
          "Prevents negative deposits (which would secretly subtract money) and withdrawals exceeding available funds.",
      },
      {
        partTitle: "3. Transaction Counter Only on Valid Mutations",
        codeSnippet: "transactions += 1",
        whyWritten:
          "Failed attempts (like overdrafts) should not increment the completed transaction counter.",
      },
    ],
  },
  {
    slug: "password-strength-analyzer",
    title: "Password Strength Analyzer",
    difficulty: "Hard",
    estimatedMinutes: 30,
    conceptsUsed: [
      "for Character Loop",
      "Boolean Flags",
      "String Checks (isdigit, isupper)",
      "Score Aggregation",
      "Actionable Feedback",
    ],
    description:
      "Build a rule-based password security analyzer that inspects every character in a password, counts uppercase, lowercase, digits, and symbols, and reports a strength rating plus missing rules.",
    objectives: [
      "Loop character-by-character through a string without using external regex modules.",
      "Track multiple independent boolean/counter flags simultaneously.",
      "Compute total passed rules out of 5 and list exact missing improvements.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Initialize character counters & flags",
        instruction:
          "Set upper_count = 0, lower_count = 0, digit_count = 0, symbol_count = 0.",
        whyItMatters:
          "Counting each category gives exact insight into password composition.",
        codeSnippet: "upper_count = 0\nlower_count = 0\ndigit_count = 0\nsymbol_count = 0",
      },
      {
        stepNumber: 2,
        title: "Inspect every character in a for loop",
        instruction:
          "Loop for ch in password: and classify with ch.isupper(), ch.islower(), ch.isdigit(), else symbol.",
        whyItMatters:
          "Mutually exclusive if/elif/else classification counts every character into one exact bucket.",
        codeSnippet: "for ch in password:\n    if ch.isupper():\n        upper_count += 1\n    elif ch.islower():\n        lower_count += 1",
      },
      {
        stepNumber: 3,
        title: "Score 5 rules and collect missing feedback",
        instruction:
          "Check length >= 8 plus each count > 0, collect missing tips in a list, and rate Weak (<= 2), Medium (3–4), or Strong (5).",
        whyItMatters:
          "Actionable diagnostics tell a user HOW to fix a weak password instead of just rejecting it.",
        codeSnippet: 'if score == 5:\n    rating = "Strong"\nelif score >= 3:\n    rating = "Medium"',
      },
    ],
    starterCode: `# Hard Project: Password Strength Analyzer
password = input("Enter password: ")

# Step 1: Count uppercase, lowercase, digits, and special characters
# Step 2: Check all 5 security rules (length >= 8 + all 4 character types)
# Step 3: Print Rating (Weak / Medium / Strong) and missing checks
`,
    sampleStdin: "PyVision99",
    expectedOutput:
      "Enter password: Length: 10 | Upper: 2 | Lower: 6 | Digits: 2 | Symbols: 0\nScore: 4/5 | Rating: Medium\nMissing: special symbol",
    finalSolution: `password = input("Enter password: ")

upper_count = 0
lower_count = 0
digit_count = 0
symbol_count = 0

for ch in password:
    if ch.isupper():
        upper_count += 1
    elif ch.islower():
        lower_count += 1
    elif ch.isdigit():
        digit_count += 1
    elif not ch.isspace():
        symbol_count += 1

missing = []
if len(password) < 8:
    missing.append("at least 8 characters")
if upper_count == 0:
    missing.append("uppercase letter")
if lower_count == 0:
    missing.append("lowercase letter")
if digit_count == 0:
    missing.append("digit")
if symbol_count == 0:
    missing.append("special symbol")

score = 5 - len(missing)
if score == 5:
    rating = "Strong"
elif score >= 3:
    rating = "Medium"
else:
    rating = "Weak"

print(f"Length: {len(password)} | Upper: {upper_count} | Lower: {lower_count} | Digits: {digit_count} | Symbols: {symbol_count}")
print(f"Score: {score}/5 | Rating: {rating}")
if missing:
    print("Missing: " + ", ".join(missing))
else:
    print("All security rules passed!")`,
    whyEachPart: [
      {
        partTitle: "1. Single Pass Character Classification",
        codeSnippet: "for ch in password:\n    if ch.isupper(): ...",
        whyWritten:
          "Inspects the entire string in one clean O(n) loop using beginner-friendly string methods.",
      },
      {
        partTitle: "2. Missing Rules List Drives Both Score & Feedback",
        codeSnippet: "score = 5 - len(missing)",
        whyWritten:
          "Deriving the score from len(missing) guarantees the numeric score and feedback list can never disagree.",
      },
      {
        partTitle: "3. ', '.join(missing)",
        codeSnippet: '", ".join(missing)',
        whyWritten:
          "Formats any number of missing requirements cleanly on one readable line.",
      },
    ],
  },
];

const PROJECTS_BY_SLUG = new Map<string, GuidedProject>(
  GUIDED_PROJECTS.map((project) => [project.slug, project])
);

export function getGuidedProjectBySlug(slug: string): GuidedProject | null {
  return PROJECTS_BY_SLUG.get(slug) ?? null;
}
