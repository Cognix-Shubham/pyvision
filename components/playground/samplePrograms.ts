export interface SampleProgram {
  id: string;
  label: string;
  description: string;
  code: string;
  stdin?: string;
}

export const DEFAULT_PLAYGROUND_CODE = 'print("Welcome to PyVision!")';

export const SAMPLE_PROGRAMS: SampleProgram[] = [
  {
    id: "hello-world",
    label: "Hello World",
    description: "Default starter program using print().",
    code: DEFAULT_PLAYGROUND_CODE,
  },
  {
    id: "variables",
    label: "Variables & Math",
    description: "Create variables, calculate values, and print results.",
    code: `x = 5
y = x + 2
total = x * y

print("x =", x)
print("y =", y)
print("total =", total)`,
  },
  {
    id: "if-else",
    label: "If / Else Condition",
    description: "Check a condition and run different code branches.",
    code: `marks = 72

if marks >= 40:
    print("Pass! Great job.")
else:
    print("Keep practicing and try again.")`,
  },
  {
    id: "loop",
    label: "For Loop",
    description: "Repeat steps with range() and accumulate a sum.",
    code: `total = 0

for i in range(1, 6):
    total += i
    print(f"Step {i}: total = {total}")

print("Final sum:", total)`,
  },
  {
    id: "function",
    label: "Function",
    description: "Define a reusable function with parameters and return.",
    code: `def greet_learner(name, topic):
    return f"Hello {name}! Let's learn {topic} visually."

message = greet_learner("Aarav", "Python")
print(message)`,
  },
  {
    id: "input-demo",
    label: "User Input (input())",
    description: "Reads lines from the Program Input box below the editor.",
    code: `name = input("Enter your name: ")
age = int(input("Enter your age: "))

print()
print(f"Hello {name}, next year you will be {age + 1}!")`,
    stdin: "Aarav\n18",
  },
];
