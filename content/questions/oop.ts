import type { PracticeQuestion } from "@/lib/evaluator";

export const OOP_QUESTIONS: PracticeQuestion[] = [
  // =========================================================================
  // LEVEL 1: BASIC CLASSES, __init__, METHODS & self (EASY - 9 QUESTIONS)
  // =========================================================================
  {
    slug: "oop-student-class-init",
    title: "Student Class with __init__ & Greet Method",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Define a `Student` class with `name`, `marks`, and a `.summary()` method.",
    problemStatement:
      "Read `name` (Line 1) and integer `marks` (Line 2). Define a class `Student` whose `__init__(self, name, marks)` stores `self.name` and `self.marks`, and whose `.summary()` method returns `\"<name>: <marks> marks\"`. Create the instance and print `student.summary()`.",
    inputDescription: "Line 1: `name`. Line 2: integer `marks`.",
    outputDescription: "Formatted summary string.",
    constraints: ["1 <= len(name) <= 50", "0 <= marks <= 100"],
    starterCode: `name = input().strip()
marks = int(input())

class Student:
    # Define __init__ and summary()
    pass

s = Student(name, marks)
print(s.summary())
`,
    testCases: [
      { id: "oop1-1", input: "Aarav\n92", expectedOutput: "Aarav: 92 marks", isHidden: false, label: "Sample Test 1" },
      { id: "oop1-2", input: "Diya\n78", expectedOutput: "Diya: 78 marks", isHidden: false, label: "Sample Test 2" },
      { id: "oop1-3", input: "Kabir\n100", expectedOutput: "Kabir: 100 marks", isHidden: true, label: "Hidden Test 3" },
      { id: "oop1-4", input: "Meera\n0", expectedOutput: "Meera: 0 marks", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `def __init__(self, name, marks):`, assign `self.name = name` and `self.marks = marks`.",
      "Always pass `self` as the first parameter of `summary(self)`.",
      "Return an f-string `f\"{self.name}: {self.marks} marks\"`.",
      "Create `s = Student(name, marks)` and print `s.summary()`.",
    ],
    solutionCode: `name = input().strip()
marks = int(input())

class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def summary(self):
        return f"{self.name}: {self.marks} marks"

s = Student(name, marks)
print(s.summary())`,
    solutionExplanation:
      "`__init__` binds instance attributes via `self`, and methods read them back cleanly using `self.attr`.",
  },
  {
    slug: "oop-rectangle-area-perimeter",
    title: "Rectangle Area & Perimeter Methods",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Build a `Rectangle(width, height)` class with `.area()` and `.perimeter()` methods.",
    problemStatement:
      "Read two integers `width` and `height`. Implement `Rectangle(width, height)` with `.area()` returning `width * height` and `.perimeter()` returning `2 * (width + height)`. Print `area perimeter` separated by a space.",
    inputDescription: "Two space-separated positive integers `width height`.",
    outputDescription: "`<area> <perimeter>`.",
    constraints: ["1 <= width, height <= 10000"],
    starterCode: `w, h = map(int, input().split())

class Rectangle:
    pass

rect = Rectangle(w, h)
print(rect.area(), rect.perimeter())
`,
    testCases: [
      { id: "oop2-1", input: "5 3", expectedOutput: "15 16", isHidden: false, label: "Sample Test 1" },
      { id: "oop2-2", input: "10 10", expectedOutput: "100 40", isHidden: false, label: "Sample Test 2" },
      { id: "oop2-3", input: "1 7", expectedOutput: "7 16", isHidden: true, label: "Hidden Test 3" },
      { id: "oop2-4", input: "12 4", expectedOutput: "48 32", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Store `self.width = width` and `self.height = height` in `__init__`.",
      "`area(self)` returns `self.width * self.height`.",
      "`perimeter(self)` returns `2 * (self.width + self.height)`.",
      "Call `rect.area()` and `rect.perimeter()` inside `print(...)`.",
    ],
    solutionCode: `w, h = map(int, input().split())

class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

rect = Rectangle(w, h)
print(rect.area(), rect.perimeter())`,
    solutionExplanation:
      "Bundling dimensions with geometry methods keeps calculations consistent across every `Rectangle` instance.",
  },
  {
    slug: "oop-circle-metrics",
    title: "Circle Class with Pi Class Attribute",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Use class attribute `PI = 3.14` in `Circle(radius)` to compute area and circumference.",
    problemStatement:
      "Read a float `radius`. Define a `Circle` class with class attribute `PI = 3.14`, `__init__(self, radius)`, `.area()`, and `.circumference()`. Print both formatted to 2 decimal places as `<area> <circumference>`.",
    inputDescription: "A positive float `radius`.",
    outputDescription: "Two floats rounded to 2 decimal places (`:.2f`).",
    constraints: ["0 < radius <= 1000"],
    starterCode: `r = float(input())

class Circle:
    PI = 3.14
    pass

c = Circle(r)
print(f"{c.area():.2f} {c.circumference():.2f}")
`,
    testCases: [
      { id: "oop3-1", input: "5", expectedOutput: "78.50 31.40", isHidden: false, label: "Sample Test 1" },
      { id: "oop3-2", input: "1", expectedOutput: "3.14 6.28", isHidden: false, label: "Sample Test 2" },
      { id: "oop3-3", input: "2.5", expectedOutput: "19.62 15.70", isHidden: true, label: "Hidden Test 3" },
      { id: "oop3-4", input: "10", expectedOutput: "314.00 62.80", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Access the class constant inside methods with `Circle.PI` or `self.PI`.",
      "`area(self)` returns `self.PI * self.radius * self.radius`.",
      "`circumference(self)` returns `2 * self.PI * self.radius`.",
      "Use `:.2f` formatting as already set in the `print` statement.",
    ],
    solutionCode: `r = float(input())

class Circle:
    PI = 3.14

    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return self.PI * (self.radius ** 2)

    def circumference(self):
        return 2 * self.PI * self.radius

c = Circle(r)
print(f"{c.area():.2f} {c.circumference():.2f}")`,
    solutionExplanation:
      "Immutable constants like `PI` make great class attributes shared cleanly across all instances.",
  },
  {
    slug: "oop-counter-class",
    title: "Stateful Counter Object",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Build a `Counter` class supporting `INC`, `DEC`, `RESET`, and `VAL` commands.",
    problemStatement:
      "Read initial integer `start` (Line 1) and number of commands `n` (Line 2), followed by `n` command lines (`INC`, `DEC`, `RESET`, or `VAL`). Implement `Counter(start)` with `.inc()`, `.dec()`, `.reset()` (to `0`), and `.value()`. Print the value whenever `VAL` runs.",
    inputDescription: "Line 1: `start`. Line 2: `n`. Next `n` lines: command.",
    outputDescription: "One integer per `VAL` command.",
    constraints: ["1 <= n <= 50"],
    starterCode: `start = int(input())
n = int(input())

class Counter:
    pass

c = Counter(start)
for _ in range(n):
    cmd = input().strip()
    # Dispatch commands on c
`,
    testCases: [
      { id: "oop4-1", input: "10\n5\nINC\nINC\nVAL\nDEC\nVAL", expectedOutput: "12\n11", isHidden: false, label: "Sample Test 1" },
      { id: "oop4-2", input: "5\n4\nDEC\nRESET\nINC\nVAL", expectedOutput: "1", isHidden: false, label: "Sample Test 2" },
      { id: "oop4-3", input: "0\n3\nVAL\nDEC\nVAL", expectedOutput: "0\n-1", isHidden: true, label: "Hidden Test 3" },
      { id: "oop4-4", input: "3\n2\nRESET\nVAL", expectedOutput: "0", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Store `self.count = start` in `__init__(self, start=0)`.",
      "`inc` does `self.count += 1`; `dec` does `self.count -= 1`; `reset` sets `self.count = 0`.",
      "`value(self)` returns `self.count`.",
      "Dispatch each `cmd` via `if/elif` in the loop.",
    ],
    solutionCode: `start = int(input())
n = int(input())

class Counter:
    def __init__(self, start=0):
        self.count = start

    def inc(self):
        self.count += 1

    def dec(self):
        self.count -= 1

    def reset(self):
        self.count = 0

    def value(self):
        return self.count

c = Counter(start)
for _ in range(n):
    cmd = input().strip()
    if cmd == "INC":
        c.inc()
    elif cmd == "DEC":
        c.dec()
    elif cmd == "RESET":
        c.reset()
    elif cmd == "VAL":
        print(c.value())`,
    solutionExplanation:
      "Objects encapsulate internal state (`self.count`) and expose controlled operations to mutate it.",
  },
  {
    slug: "oop-bank-account-basic",
    title: "BankAccount Deposit & Guarded Withdraw",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Prevent overdrafts in `BankAccount.withdraw()` while tracking balance.",
    problemStatement:
      "Read `owner`, initial integer `balance`, and command count `n`. Then execute `n` commands: `DEP <amt>` deposits `amt` (if `amt > 0`), `WDR <amt>` withdraws `amt` if `amt <= balance` else prints `Insufficient funds`, and `BAL` prints `\"<owner>: <balance>\"`.",
    inputDescription: "Line 1: `owner`. Line 2: `balance`. Line 3: `n`. Next `n` lines: commands.",
    outputDescription: "Messages from `Insufficient funds` and `BAL`.",
    constraints: ["0 <= balance <= 10**6", "1 <= n <= 50"],
    starterCode: `owner = input().strip()
balance = int(input())
n = int(input())

class BankAccount:
    pass

acc = BankAccount(owner, balance)
`,
    testCases: [
      { id: "oop5-1", input: "Riya\n500\n4\nDEP 200\nWDR 300\nWDR 500\nBAL", expectedOutput: "Insufficient funds\nRiya: 400", isHidden: false, label: "Sample Test 1" },
      { id: "oop5-2", input: "Dev\n100\n3\nWDR 100\nBAL\nDEP 50\n", expectedOutput: "Dev: 0", isHidden: false, label: "Sample Test 2" },
      { id: "oop5-3", input: "Ananya\n0\n2\nWDR 10\nBAL", expectedOutput: "Insufficient funds\nAnanya: 0", isHidden: true, label: "Hidden Test 3" },
      { id: "oop5-4", input: "Kabir\n1000\n3\nDEP 500\nWDR 250\nBAL", expectedOutput: "Kabir: 1250", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "In `withdraw(self, amount)`, check `if amount > self.balance: print(\"Insufficient funds\")`.",
      "Otherwise subtract `self.balance -= amount`.",
      "In `deposit(self, amount)`, add `if amount > 0: self.balance += amount`.",
      "Parse commands with `parts = input().split()`.",
    ],
    solutionCode: `owner = input().strip()
balance = int(input())
n = int(input())

class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient funds")
        elif amount > 0:
            self.balance -= amount

    def summary(self):
        return f"{self.owner}: {self.balance}"

acc = BankAccount(owner, balance)
for _ in range(n):
    parts = input().split()
    if parts[0] == "DEP":
        acc.deposit(int(parts[1]))
    elif parts[0] == "WDR":
        acc.withdraw(int(parts[1]))
    elif parts[0] == "BAL":
        print(acc.summary())`,
    solutionExplanation:
      "Validating invariants inside methods stops callers from forcing the balance into an illegal negative state.",
  },
  {
    slug: "oop-book-str-repr",
    title: "Custom String Formatting with __str__",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Override `__str__` in a `Book` class so `print(book)` formats cleanly.",
    problemStatement:
      "Read `title` (Line 1), `author` (Line 2), and integer `pages` (Line 3). Implement `Book(title, author, pages)` with `__str__(self)` returning `\"<title> by <author> (<pages>p)\"`. Then execute `print(book)` directly.",
    inputDescription: "3 lines: `title`, `author`, `pages`.",
    outputDescription: "Output of `print(book)`.",
    constraints: ["1 <= pages <= 5000"],
    starterCode: `title = input().strip()
author = input().strip()
pages = int(input())

class Book:
    pass

b = Book(title, author, pages)
print(b)
`,
    testCases: [
      { id: "oop6-1", input: "Clean Code\nRobert Martin\n464", expectedOutput: "Clean Code by Robert Martin (464p)", isHidden: false, label: "Sample Test 1" },
      { id: "oop6-2", input: "Python 101\nPyVision\n120", expectedOutput: "Python 101 by PyVision (120p)", isHidden: false, label: "Sample Test 2" },
      { id: "oop6-3", input: "Dune\nFrank Herbert\n688", expectedOutput: "Dune by Frank Herbert (688p)", isHidden: true, label: "Hidden Test 3" },
      { id: "oop6-4", input: "Notes\nAnon\n1", expectedOutput: "Notes by Anon (1p)", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Without `__str__`, `print(b)` displays `<__main__.Book object at 0x...>`.",
      "Define `def __str__(self):` inside `class Book`.",
      "Return `f\"{self.title} by {self.author} ({self.pages}p)\"`.",
      "`print(b)` automatically calls `b.__str__()`.",
    ],
    solutionCode: `title = input().strip()
author = input().strip()
pages = int(input())

class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages

    def __str__(self):
        return f"{self.title} by {self.author} ({self.pages}p)"

b = Book(title, author, pages)
print(b)`,
    solutionExplanation:
      "`__str__` is a dunder (magic) method Python calls automatically for `str(obj)` and `print(obj)`.",
  },
  {
    slug: "oop-default-init-args",
    title: "Optional __init__ Parameters in Laptop Class",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Use default parameter values in `__init__` (`ram=8, ssd=256`).",
    problemStatement:
      "Read space-separated tokens describing a `Laptop`: `<brand>`, optionally followed by `<ram>`, optionally followed by `<ssd>`. Define `class Laptop` with `def __init__(self, brand, ram=8, ssd=256):`. Construct the `Laptop` passing `1`, `2`, or `3` arguments accordingly and print `\"<brand> | <ram>GB RAM | <ssd>GB SSD\"`.",
    inputDescription: "1 to 3 space-separated tokens: `brand [ram [ssd]]`.",
    outputDescription: "Formatted specification line.",
    constraints: ["1 <= len(tokens) <= 3"],
    starterCode: `parts = input().split()

class Laptop:
    # __init__(self, brand, ram=8, ssd=256)
    pass

# Instantiate based on len(parts) and print specs
`,
    testCases: [
      { id: "oop7-1", input: "Dell", expectedOutput: "Dell | 8GB RAM | 256GB SSD", isHidden: false, label: "Sample Test 1 (All Defaults)" },
      { id: "oop7-2", input: "Lenovo 16", expectedOutput: "Lenovo | 16GB RAM | 256GB SSD", isHidden: false, label: "Sample Test 2 (Override RAM)" },
      { id: "oop7-3", input: "Apple 32 1024", expectedOutput: "Apple | 32GB RAM | 1024GB SSD", isHidden: true, label: "Hidden Test 3 (Override All)" },
      { id: "oop7-4", input: "HP 16 512", expectedOutput: "HP | 16GB RAM | 512GB SSD", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Give `ram=8` and `ssd=256` default values in `__init__`.",
      "Convert `parts[1]` and `parts[2]` to `int` when provided.",
      "You can also unpack `[parts[0], *map(int, parts[1:])]` into `Laptop(...)`!",
      "Implement `__str__` returning `f\"{self.brand} | {self.ram}GB RAM | {self.ssd}GB SSD\"`.",
    ],
    solutionCode: `parts = input().split()

class Laptop:
    def __init__(self, brand, ram=8, ssd=256):
        self.brand = brand
        self.ram = ram
        self.ssd = ssd

    def __str__(self):
        return f"{self.brand} | {self.ram}GB RAM | {self.ssd}GB SSD"

if len(parts) == 1:
    l = Laptop(parts[0])
elif len(parts) == 2:
    l = Laptop(parts[0], int(parts[1]))
else:
    l = Laptop(parts[0], int(parts[1]), int(parts[2]))

print(l)`,
    solutionExplanation:
      "Default `__init__` arguments let callers omit common configurations while allowing overrides.",
  },
  {
    slug: "oop-temperature-converter",
    title: "Temperature Converter Class",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Convert Celsius state to Fahrenheit and Kelvin using instance methods.",
    problemStatement:
      "Read a float `celsius`. Create `class Temperature` storing `self.celsius`, with `.to_fahrenheit()` (`c * 9 / 5 + 32`) and `.to_kelvin()` (`c + 273.15`). Print `F=<f> K=<k>` both formatted to 2 decimal places.",
    inputDescription: "Float `celsius`.",
    outputDescription: "`F=<value> K=<value>` rounded to 2 decimals.",
    constraints: ["-273.15 <= celsius <= 10000"],
    starterCode: `c = float(input())

class Temperature:
    pass

t = Temperature(c)
print(f"F={t.to_fahrenheit():.2f} K={t.to_kelvin():.2f}")
`,
    testCases: [
      { id: "oop8-1", input: "0", expectedOutput: "F=32.00 K=273.15", isHidden: false, label: "Sample Test 1" },
      { id: "oop8-2", input: "100", expectedOutput: "F=212.00 K=373.15", isHidden: false, label: "Sample Test 2" },
      { id: "oop8-3", input: "-40", expectedOutput: "F=-40.00 K=233.15", isHidden: true, label: "Hidden Test 3" },
      { id: "oop8-4", input: "25", expectedOutput: "F=77.00 K=298.15", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Store `self.celsius = celsius` in `__init__`.",
      "`to_fahrenheit(self)` returns `(self.celsius * 9 / 5) + 32`.",
      "`to_kelvin(self)` returns `self.celsius + 273.15`.",
      "Keep formulas returning floats cleanly.",
    ],
    solutionCode: `c = float(input())

class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    def to_fahrenheit(self):
        return (self.celsius * 9 / 5) + 32

    def to_kelvin(self):
        return self.celsius + 273.15

t = Temperature(c)
print(f"F={t.to_fahrenheit():.2f} K={t.to_kelvin():.2f}")`,
    solutionExplanation:
      "Storing a single source-of-truth attribute (`self.celsius`) and computing views via methods prevents out-of-sync conversions.",
  },
  {
    slug: "oop-instance-counter-class-attr",
    title: "Count Created Instances Using Class Attribute",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Easy",
    shortDescription: "Use a shared class attribute `User.total_users` to auto-assign sequential IDs.",
    problemStatement:
      "Read `n`, then `n` usernames. Define `class User` with class attribute `total_users = 0`. Each time `User(name)` is created, increment `User.total_users` by `1` and assign `self.uid = User.total_users`. Print `<uid>:<name>` for each created user, then print `Total=<User.total_users>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: usernames.",
    outputDescription: "`n` lines of `<uid>:<name>`, then `Total=<n>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

class User:
    total_users = 0
    # Increment User.total_users in __init__ and assign self.uid
    pass
`,
    testCases: [
      { id: "oop9-1", input: "3\nAsha\nRohan\nDiya", expectedOutput: "1:Asha\n2:Rohan\n3:Diya\nTotal=3", isHidden: false, label: "Sample Test 1" },
      { id: "oop9-2", input: "1\nAdmin", expectedOutput: "1:Admin\nTotal=1", isHidden: false, label: "Sample Test 2" },
      { id: "oop9-3", input: "2\nX\nY", expectedOutput: "1:X\n2:Y\nTotal=2", isHidden: true, label: "Hidden Test 3" },
      { id: "oop9-4", input: "4\nu1\nu2\nu3\nu4", expectedOutput: "1:u1\n2:u2\n3:u3\n4:u4\nTotal=4", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `__init__`, increment `User.total_users += 1` (not `self.total_users += 1`!).",
      "Using `User.total_users += 1` modifies the class-level counter shared by every instance.",
      "Set `self.uid = User.total_users` and `self.name = name`.",
      "After printing each user, print `f\"Total={User.total_users}\"`.",
    ],
    solutionCode: `n = int(input())

class User:
    total_users = 0

    def __init__(self, name):
        User.total_users += 1
        self.uid = User.total_users
        self.name = name

users = [User(input().strip()) for _ in range(n)]
for u in users:
    print(f"{u.uid}:{u.name}")
print(f"Total={User.total_users}")`,
    solutionExplanation:
      "Mutating `User.total_users` via the class name updates the single shared counter rather than shadowing it on `self`.",
  },

  // =========================================================================
  // LEVEL 2: COMPOSITION, ENCAPSULATION, DUNDERS & CLASSMETHODS (MEDIUM - 9)
  // =========================================================================
  {
    slug: "oop-shopping-cart-methods",
    title: "ShoppingCart Object with Add, Remove & Total",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Manage cart items in an instance dictionary inside `ShoppingCart`.",
    problemStatement:
      "Read `n` commands: `ADD <item> <int_price> <int_qty>` (adds `qty` units), `DEL <item>` (removes item if present), and `TOTAL` (prints total cart cost). Implement `class ShoppingCart` keeping its own `self.items` dict inside `__init__`.",
    inputDescription: "Line 1: `n`. Next `n` lines: commands.",
    outputDescription: "Integer total for each `TOTAL` command.",
    constraints: ["1 <= n <= 50", "Same item added again accumulates qty & updates unit price"],
    starterCode: `n = int(input())

class ShoppingCart:
    def __init__(self):
        self.items = {}
    pass
`,
    testCases: [
      { id: "oop10-1", input: "4\nADD pen 10 3\nADD book 100 1\nDEL pen\nTOTAL", expectedOutput: "100", isHidden: false, label: "Sample Test 1" },
      { id: "oop10-2", input: "4\nADD pen 10 2\nADD pen 10 3\nTOTAL\nDEL missing", expectedOutput: "50", isHidden: false, label: "Sample Test 2" },
      { id: "oop10-3", input: "3\nADD cup 40 2\nDEL cup\nTOTAL", expectedOutput: "0", isHidden: true, label: "Hidden Test 3" },
      { id: "oop10-4", input: "5\nADD a 5 4\nADD b 12 2\nTOTAL\nDEL a\nTOTAL", expectedOutput: "44\n24", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Store `self.items[name] = (price, prev_qty + qty)` where `prev_qty = self.items[name][1]` if present else `0`.",
      "In `remove(name)`, use `self.items.pop(name, None)` so missing items don't crash.",
      "In `total()`, sum `price * qty` across `self.items.values()`.",
      "Creating `self.items = {}` inside `__init__` ensures separate carts never collide.",
    ],
    solutionCode: `n = int(input())

class ShoppingCart:
    def __init__(self):
        self.items = {}

    def add(self, item, price, qty):
        prev_qty = self.items[item][1] if item in self.items else 0
        self.items[item] = (price, prev_qty + qty)

    def remove(self, item):
        self.items.pop(item, None)

    def total(self):
        return sum(price * qty for price, qty in self.items.values())

cart = ShoppingCart()
for _ in range(n):
    parts = input().split()
    if parts[0] == "ADD":
        cart.add(parts[1], int(parts[2]), int(parts[3]))
    elif parts[0] == "DEL":
        cart.remove(parts[1])
    elif parts[0] == "TOTAL":
        print(cart.total())`,
    solutionExplanation:
      "Initializing `self.items = {}` per instance keeps cart state encapsulated inside `ShoppingCart`.",
  },
  {
    slug: "oop-playlist-composition",
    title: "Playlist & Song Composition",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Use object composition (`Playlist` containing `Song` objects) to filter and total durations.",
    problemStatement:
      "Create two classes: `Song(title, seconds)` and `Playlist(name)`. `Playlist` holds a list of `Song` objects with `.add_song(song)`, `.total_duration()`, and `.songs_at_least(min_sec)`. Read `n`, then `n` lines of `<title> <seconds>`, then `min_sec`. Print `Total=<sec>` followed by matching song titles in insertion order (or `None` if no song qualifies).",
    inputDescription: "Line 1: `n`. Next `n` lines: `title seconds`. Last line: `min_sec`.",
    outputDescription: "`Total=<sum>`, then matching titles or `None`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

class Song:
    pass

class Playlist:
    pass
`,
    testCases: [
      { id: "oop11-1", input: "3\nIntro 90\nChorus 210\nOutro 150\n150", expectedOutput: "Total=450\nChorus\nOutro", isHidden: false, label: "Sample Test 1" },
      { id: "oop11-2", input: "2\nA 60\nB 80\n200", expectedOutput: "Total=140\nNone", isHidden: false, label: "Sample Test 2 (No Match)" },
      { id: "oop11-3", input: "1\nTrack 180\n180", expectedOutput: "Total=180\nTrack", isHidden: true, label: "Hidden Test 3" },
      { id: "oop11-4", input: "3\nS1 100\nS2 200\nS3 300\n120", expectedOutput: "Total=600\nS2\nS3", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`Song` stores `self.title` and `self.seconds`.",
      "`Playlist` initializes `self.songs = []` and appends `Song` objects in `add_song`.",
      "`total_duration()` returns `sum(s.seconds for s in self.songs)`.",
      "`songs_at_least(min_sec)` returns `[s.title for s in self.songs if s.seconds >= min_sec]`.",
    ],
    solutionCode: `n = int(input())

class Song:
    def __init__(self, title, seconds):
        self.title = title
        self.seconds = seconds

class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []

    def add_song(self, song):
        self.songs.append(song)

    def total_duration(self):
        return sum(s.seconds for s in self.songs)

    def songs_at_least(self, min_sec):
        return [s.title for s in self.songs if s.seconds >= min_sec]

pl = Playlist("Favorites")
for _ in range(n):
    title, sec = input().split()
    pl.add_song(Song(title, int(sec)))

min_sec = int(input())
print(f"Total={pl.total_duration()}")
matches = pl.songs_at_least(min_sec)
if matches:
    for t in matches:
        print(t)
else:
    print("None")`,
    solutionExplanation:
      "Composition ('has-a' relationship) models `Playlist` owning `Song` instances cleanly.",
  },
  {
    slug: "oop-library-checkout",
    title: "Library Book State Machine",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Manage `borrowed` state transitions on a `LibraryBook` object.",
    problemStatement:
      "Read `book_title` (Line 1), `n` (Line 2), and `n` operations (`BORROW` or `RETURN`). Build `LibraryBook(title)` starting available (`is_borrowed = False`).\n- `BORROW`: if available, mark borrowed and print `Checked out`; else print `Already borrowed`\n- `RETURN`: if borrowed, mark available and print `Returned`; else print `Not borrowed`.",
    inputDescription: "Line 1: `title`. Line 2: `n`. Next `n` lines: `BORROW` or `RETURN`.",
    outputDescription: "Status line per operation.",
    constraints: ["1 <= n <= 50"],
    starterCode: `title = input().strip()
n = int(input())

class LibraryBook:
    pass
`,
    testCases: [
      {
        id: "oop12-1",
        input: "Python\n4\nBORROW\nBORROW\nRETURN\nRETURN",
        expectedOutput: "Checked out\nAlready borrowed\nReturned\nNot borrowed",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "oop12-2",
        input: "DSA\n3\nRETURN\nBORROW\nRETURN",
        expectedOutput: "Not borrowed\nChecked out\nReturned",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop12-3", input: "OOP\n2\nBORROW\nRETURN", expectedOutput: "Checked out\nReturned", isHidden: true, label: "Hidden Test 3" },
      { id: "oop12-4", input: "AI\n2\nBORROW\nBORROW", expectedOutput: "Checked out\nAlready borrowed", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Track boolean state `self.is_borrowed = False` in `__init__`.",
      "Flip `self.is_borrowed` inside `.borrow()` and `.return_book()`.",
      "Return the status string from each method and print it.",
      "Guard invalid transitions before toggling the flag.",
    ],
    solutionCode: `title = input().strip()
n = int(input())

class LibraryBook:
    def __init__(self, title):
        self.title = title
        self.is_borrowed = False

    def borrow(self):
        if self.is_borrowed:
            return "Already borrowed"
        self.is_borrowed = True
        return "Checked out"

    def return_book(self):
        if not self.is_borrowed:
            return "Not borrowed"
        self.is_borrowed = False
        return "Returned"

book = LibraryBook(title)
for _ in range(n):
    op = input().strip()
    if op == "BORROW":
        print(book.borrow())
    elif op == "RETURN":
        print(book.return_book())`,
    solutionExplanation:
      "Methods validate current object state (`self.is_borrowed`) before performing state transitions.",
  },
  {
    slug: "oop-inventory-stock-manager",
    title: "Inventory Stock & Low-Stock Reporter",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Build `Inventory` with `restock`, `sell`, and sorted `low_stock(threshold)`.",
    problemStatement:
      "Read `n` commands: `RESTOCK <item> <qty>`, `SELL <item> <qty>` (sell up to available; if insufficient or missing print `Out of stock: <item>` and do not change stock), and `LOW <threshold>` (print sorted item names whose stock `< threshold`, space-separated, or `NONE`).",
    inputDescription: "Line 1: `n`. Next `n` lines: commands.",
    outputDescription: "Warnings on failed sells and results of `LOW` queries.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

class Inventory:
    pass
`,
    testCases: [
      {
        id: "oop13-1",
        input: "5\nRESTOCK mouse 10\nRESTOCK cable 3\nSELL mouse 7\nSELL cable 5\nLOW 5",
        expectedOutput: "Out of stock: cable\ncable mouse",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "oop13-2",
        input: "3\nRESTOCK usb 10\nLOW 5\nSELL pen 1",
        expectedOutput: "NONE\nOut of stock: pen",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop13-3", input: "3\nRESTOCK a 5\nSELL a 5\nLOW 1", expectedOutput: "a", isHidden: true, label: "Hidden Test 3" },
      { id: "oop13-4", input: "4\nRESTOCK z 2\nRESTOCK b 1\nRESTOCK a 10\nLOW 5", expectedOutput: "b z", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep `self.stock = {}` inside `Inventory.__init__`.",
      "`restock`: `self.stock[item] = self.stock.get(item, 0) + qty`.",
      "`sell`: check `self.stock.get(item, 0) >= qty`; only subtract if enough.",
      "`low_stock(threshold)`: `sorted(k for k, v in self.stock.items() if v < threshold)`.",
    ],
    solutionCode: `n = int(input())

class Inventory:
    def __init__(self):
        self.stock = {}

    def restock(self, item, qty):
        self.stock[item] = self.stock.get(item, 0) + qty

    def sell(self, item, qty):
        if self.stock.get(item, 0) < qty:
            print(f"Out of stock: {item}")
            return
        self.stock[item] -= qty

    def low_stock(self, threshold):
        return sorted(item for item, qty in self.stock.items() if qty < threshold)

inv = Inventory()
for _ in range(n):
    parts = input().split()
    if parts[0] == "RESTOCK":
        inv.restock(parts[1], int(parts[2]))
    elif parts[0] == "SELL":
        inv.sell(parts[1], int(parts[2]))
    elif parts[0] == "LOW":
        items = inv.low_stock(int(parts[1]))
        print(" ".join(items) if items else "NONE")`,
    solutionExplanation:
      "Keeping inventory dictionary mutations inside `Inventory` methods makes queries and guards consistent.",
  },
  {
    slug: "oop-student-gradebook-topper",
    title: "Sort & Rank Objects with Custom Key",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Create `Student` objects, sort by average score descending then name ascending.",
    problemStatement:
      "Read `n`, then `n` lines formatted `<name> <m1> <m2> <m3>`. Store each as a `Student(name, scores)` object with `.average()` returning `sum(self.scores) / len(self.scores)`. Sort students by highest average first, breaking ties alphabetically by `name`, and print `<name> <avg:.2f>` for each.",
    inputDescription: "Line 1: `n`. Next `n` lines: `name m1 m2 m3`.",
    outputDescription: "`n` sorted lines `<name> <avg:.2f>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

class Student:
    pass
`,
    testCases: [
      {
        id: "oop14-1",
        input: "3\nZara 80 90 100\nAarav 90 90 90\nKabir 70 80 90",
        expectedOutput: "Aarav 90.00\nZara 90.00\nKabir 80.00",
        isHidden: false,
        label: "Sample Test 1 (Tie Break)",
      },
      {
        id: "oop14-2",
        input: "2\nDiya 60 70 80\nRohan 95 95 95",
        expectedOutput: "Rohan 95.00\nDiya 70.00",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop14-3", input: "1\nSolo 88 89 90", expectedOutput: "Solo 89.00", isHidden: true, label: "Hidden Test 3" },
      { id: "oop14-4", input: "3\nB 50 50 50\nA 50 50 50\nC 60 60 60", expectedOutput: "C 60.00\nA 50.00\nB 50.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Give `Student` `self.name` and `self.scores = [m1, m2, m3]`.",
      "Sort using `key=lambda s: (-s.average(), s.name)`.",
      "Negating `-s.average()` sorts averages descending while `s.name` sorts ties ascending!",
      "Format with `f\"{s.name} {s.average():.2f}\"`.",
    ],
    solutionCode: `n = int(input())

class Student:
    def __init__(self, name, scores):
        self.name = name
        self.scores = scores

    def average(self):
        return sum(self.scores) / len(self.scores)

students = []
for _ in range(n):
    parts = input().split()
    students.append(Student(parts[0], list(map(int, parts[1:]))))

students.sort(key=lambda s: (-s.average(), s.name))
for s in students:
    print(f"{s.name} {s.average():.2f}")`,
    solutionExplanation:
      "Tuple keys `(-s.average(), s.name)` let `list.sort()` rank custom Python objects cleanly.",
  },
  {
    slug: "oop-point-distance-eq",
    title: "2D Point Distance & Equality (__eq__)",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Implement `Point(x, y)` with `.distance_to(other)` and `__eq__`.",
    problemStatement:
      "Read two points `x1 y1` (Line 1) and `x2 y2` (Line 2). Define `Point(x, y)` with `.distance_to(other)` returning Euclidean distance `math.hypot(self.x - other.x, self.y - other.y)` and `__eq__(self, other)` checking coordinate equality (with `isinstance(other, Point)`). Print `<distance:.2f> <p1 == p2>`.",
    inputDescription: "Line 1: `x1 y1`. Line 2: `x2 y2`.",
    outputDescription: "`<distance:.2f> <True|False>`.",
    constraints: ["-1000 <= x, y <= 1000"],
    starterCode: `import math
x1, y1 = map(int, input().split())
x2, y2 = map(int, input().split())

class Point:
    pass

p1 = Point(x1, y1)
p2 = Point(x2, y2)
print(f"{p1.distance_to(p2):.2f} {p1 == p2}")
`,
    testCases: [
      { id: "oop15-1", input: "0 0\n3 4", expectedOutput: "5.00 False", isHidden: false, label: "Sample Test 1" },
      { id: "oop15-2", input: "7 -2\n7 -2", expectedOutput: "0.00 True", isHidden: false, label: "Sample Test 2 (Equal)" },
      { id: "oop15-3", input: "-1 -1\n2 3", expectedOutput: "5.00 False", isHidden: true, label: "Hidden Test 3" },
      { id: "oop15-4", input: "10 10\n10 10", expectedOutput: "0.00 True", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Without `__eq__`, `p1 == p2` checks memory identity (`is`) instead of equal `(x, y)` values!",
      "In `def __eq__(self, other):`, return `NotImplemented` if `not isinstance(other, Point)`.",
      "Otherwise return `self.x == other.x and self.y == other.y`.",
      "`distance_to(self, other)` computes `math.hypot(self.x - other.x, self.y - other.y)`.",
    ],
    solutionCode: `import math
x1, y1 = map(int, input().split())
x2, y2 = map(int, input().split())

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance_to(self, other):
        return math.hypot(self.x - other.x, self.y - other.y)

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return self.x == other.x and self.y == other.y

p1 = Point(x1, y1)
p2 = Point(x2, y2)
print(f"{p1.distance_to(p2):.2f} {p1 == p2}")`,
    solutionExplanation:
      "Overriding `__eq__` gives objects value-based equality (`==`) instead of default object-reference identity.",
  },
  {
    slug: "oop-classmethod-from-string",
    title: "Alternative Constructor with @classmethod",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Use `@classmethod` (`from_csv`) to parse serialized strings into `Employee` objects.",
    problemStatement:
      "Read an integer `n`, then `n` CSV lines shaped `<name>,<role>,<int_salary>`. Define `Employee(name, role, salary)` with a `@classmethod` `from_csv(cls, row)` returning `cls(...)`, plus a `.give_raise(percent)` method updating `self.salary` to `int(self.salary * (1 + percent / 100))`. Finally read `pct`, raise every employee by `pct`, and print `<name> (<role>): <salary>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: CSV strings. Last line: integer `pct`.",
    outputDescription: "Updated employee lines.",
    constraints: ["1 <= n <= 50", "0 <= pct <= 100"],
    starterCode: `n = int(input())

class Employee:
    # Define __init__, @classmethod from_csv(cls, row), and give_raise(self, pct)
    pass
`,
    testCases: [
      {
        id: "oop16-1",
        input: "2\nAsha,Engineer,50000\nDev,Designer,40000\n10",
        expectedOutput: "Asha (Engineer): 55000\nDev (Designer): 44000",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "oop16-2",
        input: "1\nRiya,Lead,80000\n25",
        expectedOutput: "Riya (Lead): 100000",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop16-3", input: "1\nSam,Intern,20000\n0", expectedOutput: "Sam (Intern): 20000", isHidden: true, label: "Hidden Test 3" },
      { id: "oop16-4", input: "2\nA,QA,30000\nB,PM,60000\n50", expectedOutput: "A (QA): 45000\nB (PM): 90000", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`@classmethod` receives `cls` as its first parameter instead of `self`.",
      "Split `row` by `\",\"`, strip whitespace, and return `cls(name, role, int(sal))`.",
      "Avoid floating-point inaccuracy with `(self.salary * (100 + pct)) // 100` or `round` / `int` — wait: check `50000 * 110 // 100 = 55000`!",
      "Construct with `Employee.from_csv(line)`.",
    ],
    solutionCode: `n = int(input())

class Employee:
    def __init__(self, name, role, salary):
        self.name = name
        self.role = role
        self.salary = salary

    @classmethod
    def from_csv(cls, row):
        name, role, sal = [x.strip() for x in row.split(",")]
        return cls(name, role, int(sal))

    def give_raise(self, pct):
        self.salary = (self.salary * (100 + pct)) // 100

    def __str__(self):
        return f"{self.name} ({self.role}): {self.salary}"

staff = [Employee.from_csv(input()) for _ in range(n)]
pct = int(input())
for emp in staff:
    emp.give_raise(pct)
    print(emp)`,
    solutionExplanation:
      "`@classmethod` acts as a factory constructor (`cls(...)`) that stays compatible with future subclasses.",
  },
  {
    slug: "oop-encapsulated-pin-wallet",
    title: "Encapsulated Wallet with PIN Guard & Property",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Use private attributes (`__pin`, `_balance`) and a read-only `@property` balance.",
    problemStatement:
      "Read initial `pin` (string), initial integer `balance`, and command count `n`. Define `SecureWallet(balance, pin)` storing private `self.__pin` and `self._balance`, with `@property def balance(self): return self._balance`. Commands:\n- `ADD <amt>`: adds `amt` if `amt > 0`\n- `PAY <pin> <amt>`: deducts `amt` if `pin == __pin` and `amt <= _balance` (prints `Paid`); if wrong PIN prints `Invalid PIN`; if PIN right but funds low prints `Low balance`\n- `BAL`: prints `wallet.balance`.",
    inputDescription: "Line 1: `pin`. Line 2: `balance`. Line 3: `n`. Next `n` lines: commands.",
    outputDescription: "Output of `PAY` and `BAL` commands.",
    constraints: ["1 <= n <= 50"],
    starterCode: `pin = input().strip()
bal = int(input())
n = int(input())

class SecureWallet:
    pass
`,
    testCases: [
      {
        id: "oop17-1",
        input: "1234\n500\n5\nPAY 0000 100\nPAY 1234 600\nPAY 1234 200\nADD 50\nBAL",
        expectedOutput: "Invalid PIN\nLow balance\nPaid\n350",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "oop17-2",
        input: "9999\n100\n3\nADD 100\nPAY 9999 200\nBAL",
        expectedOutput: "Paid\n0",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop17-3", input: "4321\n0\n2\nPAY 4321 10\nBAL", expectedOutput: "Low balance\n0", isHidden: true, label: "Hidden Test 3" },
      { id: "oop17-4", input: "1111\n300\n2\nPAY 2222 10\nBAL", expectedOutput: "Invalid PIN\n300", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Set `self.__pin = pin` and `self._balance = balance` in `__init__`.",
      "Define `@property def balance(self): return self._balance` so `wallet.balance` reads `_balance` cleanly without exposing direct mutation.",
      "Check PIN FIRST (`if pin != self.__pin: return \"Invalid PIN\"`), then check funds.",
      "Only mutate `self._balance` inside `add()` and `pay()`.",
    ],
    solutionCode: `pin = input().strip()
bal = int(input())
n = int(input())

class SecureWallet:
    def __init__(self, balance, pin):
        self._balance = balance
        self.__pin = pin

    @property
    def balance(self):
        return self._balance

    def add(self, amt):
        if amt > 0:
            self._balance += amt

    def pay(self, pin, amt):
        if pin != self.__pin:
            return "Invalid PIN"
        if amt > self._balance:
            return "Low balance"
        self._balance -= amt
        return "Paid"

w = SecureWallet(bal, pin)
for _ in range(n):
    parts = input().split()
    if parts[0] == "ADD":
        w.add(int(parts[1]))
    elif parts[0] == "PAY":
        print(w.pay(parts[1], int(parts[2])))
    elif parts[0] == "BAL":
        print(w.balance)`,
    solutionExplanation:
      "`@property` exposes controlled read access while `__pin` triggers name-mangling protection against accidental tampering.",
  },
  {
    slug: "oop-fraction-simplifier",
    title: "Normalized Fraction Class with __add__ & __str__",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Medium",
    shortDescription: "Reduce fractions with `math.gcd` on init and support `f1 + f2`.",
    problemStatement:
      "Read two fractions `a b` (Line 1 -> `a/b`) and `c d` (Line 2 -> `c/d`), with `b != 0, d != 0`. Define `Fraction(num, den)` that automatically moves any negative sign to `num` and simplifies via `math.gcd` inside `__init__`, implements `__add__`, and formats `__str__` as `\"<num>/<den>\"` (or `\"<num>\"` if `den == 1`). Print `f1 + f2`.",
    inputDescription: "Line 1: `a b`. Line 2: `c d`.",
    outputDescription: "Simplified sum fraction string.",
    constraints: ["b != 0", "d != 0"],
    starterCode: `import math
a, b = map(int, input().split())
c, d = map(int, input().split())

class Fraction:
    pass

print(Fraction(a, b) + Fraction(c, d))
`,
    testCases: [
      { id: "oop18-1", input: "1 2\n1 3", expectedOutput: "5/6", isHidden: false, label: "Sample Test 1" },
      { id: "oop18-2", input: "1 4\n3 4", expectedOutput: "1", isHidden: false, label: "Sample Test 2 (Whole Int)" },
      { id: "oop18-3", input: "2 -4\n1 2", expectedOutput: "0", isHidden: true, label: "Hidden Test 3 (Zero)" },
      { id: "oop18-4", input: "-3 4\n1 4", expectedOutput: "-1/2", isHidden: true, label: "Hidden Test 4 (Negative)" },
    ],
    hints: [
      "If `den < 0`, negate both `num = -num` and `den = -den` first.",
      "Compute `g = math.gcd(abs(num), den)` and divide both `num //= g` and `den //= g`.",
      "`__add__(self, other)` returns `Fraction(self.num * other.den + other.num * self.den, self.den * other.den)`.",
      "In `__str__`, return `str(self.num)` if `self.den == 1` else `f\"{self.num}/{self.den}\"`.",
    ],
    solutionCode: `import math
a, b = map(int, input().split())
c, d = map(int, input().split())

class Fraction:
    def __init__(self, num, den):
        if den < 0:
            num, den = -num, -den
        g = math.gcd(abs(num), den)
        self.num = num // g
        self.den = den // g

    def __add__(self, other):
        return Fraction(
            self.num * other.den + other.num * self.den,
            self.den * other.den,
        )

    def __str__(self):
        return str(self.num) if self.den == 1 else f"{self.num}/{self.den}"

print(Fraction(a, b) + Fraction(c, d))`,
    solutionExplanation:
      "Maintaining reduced invariants inside `__init__` ensures every newly returned `Fraction` from `__add__` is automatically simplified.",
  },

  // =========================================================================
  // LEVEL 3: INHERITANCE, POLYMORPHISM, DUNDERS & OOP DESIGN (HARD - 7)
  // =========================================================================
  {
    slug: "oop-inheritance-vehicle-super",
    title: "Inheritance & super().__init__ Extension",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Hard",
    shortDescription: "Extend `Vehicle` with `ElectricCar` using `super().__init__` and method overriding.",
    problemStatement:
      "Define `class Vehicle(brand, speed)` with `.describe()` returning `\"<brand> @ <speed> km/h\"`. Define `class ElectricCar(Vehicle)` whose `__init__(self, brand, speed, battery_kwh)` calls `super().__init__(brand, speed)`, stores `self.battery_kwh`, and overrides `.describe()` to return `\"<super.describe()> | <battery_kwh>kWh\"`. Read `<type>` (`V` or `EV`) and attributes, instantiate the right class, and print `.describe()`.",
    inputDescription: "Either `V <brand> <speed>` or `EV <brand> <speed> <battery_kwh>`.",
    outputDescription: "Output of `.describe()`.",
    constraints: ["1 <= speed <= 500"],
    starterCode: `parts = input().split()

class Vehicle:
    pass

class ElectricCar(Vehicle):
    pass
`,
    testCases: [
      { id: "oop19-1", input: "EV Tata 140 40", expectedOutput: "Tata @ 140 km/h | 40kWh", isHidden: false, label: "Sample Test 1" },
      { id: "oop19-2", input: "V Honda 120", expectedOutput: "Honda @ 120 km/h", isHidden: false, label: "Sample Test 2" },
      { id: "oop19-3", input: "EV Tesla 210 75", expectedOutput: "Tesla @ 210 km/h | 75kWh", isHidden: true, label: "Hidden Test 3" },
      { id: "oop19-4", input: "V Suzuki 100", expectedOutput: "Suzuki @ 100 km/h", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Inside `ElectricCar.__init__`, run `super().__init__(brand, speed)` before setting `self.battery_kwh`.",
      "Inside `ElectricCar.describe(self)`, reuse `super().describe()` instead of duplicating the f-string!",
      "Return `f\"{super().describe()} | {self.battery_kwh}kWh\"`.",
      "Dispatch based on `parts[0] == \"EV\"` vs `\"V\"`.",
    ],
    solutionCode: `parts = input().split()

class Vehicle:
    def __init__(self, brand, speed):
        self.brand = brand
        self.speed = speed

    def describe(self):
        return f"{self.brand} @ {self.speed} km/h"

class ElectricCar(Vehicle):
    def __init__(self, brand, speed, battery_kwh):
        super().__init__(brand, speed)
        self.battery_kwh = battery_kwh

    def describe(self):
        return f"{super().describe()} | {self.battery_kwh}kWh"

if parts[0] == "EV":
    obj = ElectricCar(parts[1], int(parts[2]), int(parts[3]))
else:
    obj = Vehicle(parts[1], int(parts[2]))

print(obj.describe())`,
    solutionExplanation:
      "`super()` reuses both parent constructor setup and parent method output cleanly without duplication.",
  },
  {
    slug: "oop-polymorphism-shapes",
    title: "Polymorphic Shape Hierarchy & Total Area",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Hard",
    shortDescription: "Use polymorphism across `Rectangle`, `Circle`, and `RightTriangle` subclasses.",
    problemStatement:
      "Build a base class `Shape` (raising `NotImplementedError` in `.area()`), and three subclasses:\n- `Rect(w, h)` -> `w * h`\n- `Circ(r)` -> `3.14 * r * r`\n- `Tri(b, h)` -> `0.5 * b * h`\nRead `n`, then `n` lines (`RECT w h`, `CIRC r`, or `TRI b h`). Collect all objects into one list, sum `.area()` polymorphically, and print `Total=<sum:.2f>`.",
    inputDescription: "Line 1: `n`. Next `n` lines: shape specs.",
    outputDescription: "`Total=<area_sum:.2f>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

class Shape:
    def area(self):
        raise NotImplementedError

# Implement Rect, Circ, Tri subclasses
`,
    testCases: [
      { id: "oop20-1", input: "3\nRECT 4 5\nTRI 6 4\nCIRC 2", expectedOutput: "Total=44.56", isHidden: false, label: "Sample Test 1" },
      { id: "oop20-2", input: "1\nCIRC 10", expectedOutput: "Total=314.00", isHidden: false, label: "Sample Test 2" },
      { id: "oop20-3", input: "2\nRECT 3 3\nTRI 2 5", expectedOutput: "Total=14.00", isHidden: true, label: "Hidden Test 3" },
      { id: "oop20-4", input: "2\nTRI 10 10\nRECT 5 10", expectedOutput: "Total=100.00", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "All three subclasses share the exact same `.area()` method contract.",
      "The caller loop `sum(s.area() for s in shapes)` never needs `isinstance` checks — that is polymorphism!",
      "Use `3.14` for pi in `Circ`.",
      "Convert numeric arguments with `float(...)`.",
    ],
    solutionCode: `n = int(input())

class Shape:
    def area(self):
        raise NotImplementedError

class Rect(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

class Circ(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return 3.14 * self.r * self.r

class Tri(Shape):
    def __init__(self, b, h):
        self.b = b
        self.h = h

    def area(self):
        return 0.5 * self.b * self.h

shapes = []
for _ in range(n):
    parts = input().split()
    kind = parts[0]
    if kind == "RECT":
        shapes.append(Rect(float(parts[1]), float(parts[2])))
    elif kind == "CIRC":
        shapes.append(Circ(float(parts[1])))
    elif kind == "TRI":
        shapes.append(Tri(float(parts[1]), float(parts[2])))

total = sum(s.area() for s in shapes)
print(f"Total={total:.2f}")`,
    solutionExplanation:
      "Polymorphism lets a single loop invoke `.area()` uniformly across distinct `Shape` subclasses.",
  },
  {
    slug: "oop-operator-overloading-vector",
    title: "2D Vector Operator Overloading (+, -, *, len)",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Hard",
    shortDescription: "Overload `+`, `-`, scalar/dot `*`, and `__str__` on a `Vector2D` class.",
    problemStatement:
      "Read two integer vectors `x1 y1` (Line 1), `x2 y2` (Line 2), and scalar `k` (Line 3). Implement `Vector2D(x, y)` supporting:\n- `v1 + v2` -> `Vector2D(x1+x2, y1+y2)`\n- `v1 - v2` -> `Vector2D(x1-x2, y1-y2)`\n- `v1 * k` -> `Vector2D(x1*k, y1*k)` when `k` is an `int`, or dot product `x1*x2 + y1*y2` when multiplied by another `Vector2D`\n- `__str__` -> `\"Vector(x, y)\"`.\nPrint `v1 + v2`, `v1 - v2`, `v1 * k`, and `v1 * v2` on separate lines.",
    inputDescription: "Line 1: `x1 y1`. Line 2: `x2 y2`. Line 3: `k`.",
    outputDescription: "4 lines: sum, diff, scaled vector, dot product.",
    constraints: ["-1000 <= x1, y1, x2, y2, k <= 1000"],
    starterCode: `x1, y1 = map(int, input().split())
x2, y2 = map(int, input().split())
k = int(input())

class Vector2D:
    pass

v1 = Vector2D(x1, y1)
v2 = Vector2D(x2, y2)
print(v1 + v2)
print(v1 - v2)
print(v1 * k)
print(v1 * v2)
`,
    testCases: [
      { id: "oop21-1", input: "3 4\n1 2\n3", expectedOutput: "Vector(4, 6)\nVector(2, 2)\nVector(9, 12)\n11", isHidden: false, label: "Sample Test 1" },
      { id: "oop21-2", input: "-2 5\n2 -5\n0", expectedOutput: "Vector(0, 0)\nVector(-4, 10)\nVector(0, 0)\n-29", isHidden: false, label: "Sample Test 2" },
      { id: "oop21-3", input: "1 0\n0 1\n5", expectedOutput: "Vector(1, 1)\nVector(1, -1)\nVector(5, 0)\n0", isHidden: true, label: "Hidden Test 3 (Orthogonal)" },
      { id: "oop21-4", input: "2 3\n4 5\n-1", expectedOutput: "Vector(6, 8)\nVector(-2, -2)\nVector(-2, -3)\n23", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Define `__add__`, `__sub__`, `__mul__`, and `__str__` on `Vector2D`.",
      "Inside `__mul__(self, other)`, branch on `isinstance(other, Vector2D)` (return integer dot product) vs `isinstance(other, int)` (return scaled `Vector2D`).",
      "Return `NotImplemented` for unsupported operand types.",
      "`__str__` returns `f\"Vector({self.x}, {self.y})\"`.",
    ],
    solutionCode: `x1, y1 = map(int, input().split())
x2, y2 = map(int, input().split())
k = int(input())

class Vector2D:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector2D(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        return Vector2D(self.x - other.x, self.y - other.y)

    def __mul__(self, other):
        if isinstance(other, Vector2D):
            return self.x * other.x + self.y * other.y
        if isinstance(other, int):
            return Vector2D(self.x * other, self.y * other)
        return NotImplemented

    def __str__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector2D(x1, y1)
v2 = Vector2D(x2, y2)
print(v1 + v2)
print(v1 - v2)
print(v1 * k)
print(v1 * v2)`,
    solutionExplanation:
      "Dunder methods `__add__`, `__sub__`, and `__mul__` let custom classes integrate seamlessly with Python's operators.",
  },
  {
    slug: "oop-custom-stack-with-min",
    title: "O(1) MinStack Class Design",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Hard",
    shortDescription: "Design `MinStack` supporting `PUSH`, `POP`, `TOP`, and `MIN` in constant time.",
    problemStatement:
      "Implement `class MinStack` supporting:\n- `PUSH x`: pushes integer `x`\n- `POP`: removes top element (if empty prints `EMPTY`)\n- `TOP`: prints top element (or `EMPTY`)\n- `MIN`: prints current minimum in `O(1)` time (or `EMPTY`).\nRead `n` and process `n` operations.",
    inputDescription: "Line 1: `n`. Next `n` lines: operations.",
    outputDescription: "Output for `TOP`, `MIN`, and failed `POP`.",
    constraints: ["1 <= n <= 200"],
    starterCode: `n = int(input())

class MinStack:
    pass
`,
    testCases: [
      {
        id: "oop22-1",
        input: "7\nPUSH 5\nPUSH 2\nPUSH 7\nMIN\nPOP\nPOP\nMIN",
        expectedOutput: "2\n5",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "oop22-2",
        input: "5\nPOP\nPUSH -3\nPUSH -10\nMIN\nTOP",
        expectedOutput: "EMPTY\n-10\n-10",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop22-3", input: "6\nPUSH 4\nPUSH 4\nMIN\nPOP\nMIN\nTOP", expectedOutput: "4\n4\n4", isHidden: true, label: "Hidden Test 3 (Duplicates)" },
      { id: "oop22-4", input: "3\nPUSH 1\nPOP\nMIN", expectedOutput: "EMPTY", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Keep TWO lists inside `MinStack`: `self._stack` for values and `self._mins` tracking the running minimum at every stack height.",
      "On `push(x)`: `self._stack.append(x)` and append `x if not self._mins else min(x, self._mins[-1])` to `self._mins`.",
      "On `pop()`: pop from both `_stack` and `_mins` simultaneously.",
      "`get_min()` simply returns `self._mins[-1]` in `O(1)` time.",
    ],
    solutionCode: `n = int(input())

class MinStack:
    def __init__(self):
        self._stack = []
        self._mins = []

    def push(self, x):
        self._stack.append(x)
        cur_min = x if not self._mins else min(x, self._mins[-1])
        self._mins.append(cur_min)

    def pop(self):
        if not self._stack:
            print("EMPTY")
            return
        self._stack.pop()
        self._mins.pop()

    def top(self):
        return self._stack[-1] if self._stack else "EMPTY"

    def get_min(self):
        return self._mins[-1] if self._mins else "EMPTY"

st = MinStack()
for _ in range(n):
    parts = input().split()
    if parts[0] == "PUSH":
        st.push(int(parts[1]))
    elif parts[0] == "POP":
        st.pop()
    elif parts[0] == "TOP":
        print(st.top())
    elif parts[0] == "MIN":
        print(st.get_min())`,
    solutionExplanation:
      "Maintaining a parallel running-minimum stack inside the class delivers constant-time `get_min()` without scanning.",
  },
  {
    slug: "oop-browser-history-design",
    title: "BrowserHistory Class (Back & Forward Navigation)",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Hard",
    shortDescription: "Design `BrowserHistory(homepage)` supporting `VISIT`, `BACK`, and `FORWARD`.",
    problemStatement:
      "Read `homepage` (Line 1) and `n` (Line 2). Implement `BrowserHistory(homepage)`:\n- `VISIT <url>`: clears forward history, moves to `<url>`, prints `<url>`\n- `BACK <steps>`: moves back up to `steps` pages, prints current URL\n- `FORWARD <steps>`: moves forward up to `steps` pages, prints current URL.",
    inputDescription: "Line 1: `homepage`. Line 2: `n`. Next `n` lines: commands.",
    outputDescription: "Current URL after each command.",
    constraints: ["1 <= n <= 50", "steps >= 1"],
    starterCode: `homepage = input().strip()
n = int(input())

class BrowserHistory:
    pass
`,
    testCases: [
      {
        id: "oop23-1",
        input: "home.com\n6\nVISIT a.com\nVISIT b.com\nBACK 1\nVISIT c.com\nFORWARD 1\nBACK 2",
        expectedOutput: "a.com\nb.com\na.com\nc.com\nc.com\nhome.com",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "oop23-2",
        input: "py.org\n4\nBACK 5\nVISIT docs.py\nBACK 1\nFORWARD 3",
        expectedOutput: "py.org\ndocs.py\npy.org\ndocs.py",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop23-3", input: "x.com\n3\nVISIT y.com\nBACK 1\nFORWARD 1", expectedOutput: "y.com\nx.com\ny.com", isHidden: true, label: "Hidden Test 3" },
      { id: "oop23-4", input: "a\n3\nVISIT b\nVISIT c\nBACK 1", expectedOutput: "b\nc\nb", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "Store `self.pages = [homepage]` and `self.idx = 0` (current position).",
      "`visit(url)`: slice off forward pages `self.pages = self.pages[:self.idx + 1]`, append `url`, and set `self.idx += 1`.",
      "`back(steps)`: `self.idx = max(0, self.idx - steps)`.",
      "`forward(steps)`: `self.idx = min(len(self.pages) - 1, self.idx + steps)`.",
    ],
    solutionCode: `homepage = input().strip()
n = int(input())

class BrowserHistory:
    def __init__(self, homepage):
        self.pages = [homepage]
        self.idx = 0

    def visit(self, url):
        self.pages = self.pages[: self.idx + 1]
        self.pages.append(url)
        self.idx += 1
        return self.pages[self.idx]

    def back(self, steps):
        self.idx = max(0, self.idx - steps)
        return self.pages[self.idx]

    def forward(self, steps):
        self.idx = min(len(self.pages) - 1, self.idx + steps)
        return self.pages[self.idx]

bh = BrowserHistory(homepage)
for _ in range(n):
    parts = input().split()
    if parts[0] == "VISIT":
        print(bh.visit(parts[1]))
    elif parts[0] == "BACK":
        print(bh.back(int(parts[1])))
    elif parts[0] == "FORWARD":
        print(bh.forward(int(parts[1])))`,
    solutionExplanation:
      "Tracking a cursor `self.idx` into `self.pages` models browser forward-history truncation cleanly.",
  },
  {
    slug: "oop-bank-transfer-system",
    title: "Multi-Account Bank with Atomic Transfers",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Hard",
    shortDescription: "Coordinate multiple `Account` objects inside a `Bank` manager with safe transfers.",
    problemStatement:
      "Build `Account(name, balance)` and `Bank()` managing `accounts`:\n- `OPEN <name> <bal>`: creates account\n- `TRANSFER <src> <dst> <amt>`: if both exist and `src` has `>= amt` (with `amt > 0`), transfer `amt` and print `OK`; else print `FAIL`\n- `REPORT`: prints sorted `<name>:<balance>` one per line.\nRead `n` and run `n` commands.",
    inputDescription: "Line 1: `n`. Next `n` lines: commands.",
    outputDescription: "`OK`/`FAIL` per transfer and lines for `REPORT`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

class Account:
    pass

class Bank:
    pass
`,
    testCases: [
      {
        id: "oop24-1",
        input: "5\nOPEN Asha 500\nOPEN Kabir 200\nTRANSFER Asha Kabir 150\nTRANSFER Kabir Asha 900\nREPORT",
        expectedOutput: "OK\nFAIL\nAsha:350\nKabir:350",
        isHidden: false,
        label: "Sample Test 1",
      },
      {
        id: "oop24-2",
        input: "4\nOPEN Dev 100\nTRANSFER Dev Ghost 50\nTRANSFER Dev Dev 10\nREPORT",
        expectedOutput: "FAIL\nOK\nDev:100",
        isHidden: false,
        label: "Sample Test 2 (Missing / Self)",
      },
      { id: "oop24-3", input: "4\nOPEN B 100\nOPEN A 300\nTRANSFER A B 300\nREPORT", expectedOutput: "OK\nA:0\nB:400", isHidden: true, label: "Hidden Test 3" },
      { id: "oop24-4", input: "3\nOPEN X 50\nTRANSFER Missing X 10\nREPORT", expectedOutput: "FAIL\nX:50", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "`Bank` keeps `self.accounts = {}` mapping account names to `Account` instances.",
      "Before withdrawing from `src`, check BOTH `src in self.accounts` and `dst in self.accounts` AND `self.accounts[src].balance >= amt`.",
      "For `src == dst`, deducting and adding preserves balance as `OK` when balance >= amt.",
      "Sort keys in `REPORT` using `sorted(self.accounts)`.",
    ],
    solutionCode: `n = int(input())

class Account:
    def __init__(self, name, balance):
        self.name = name
        self.balance = balance

class Bank:
    def __init__(self):
        self.accounts = {}

    def open_account(self, name, balance):
        self.accounts[name] = Account(name, balance)

    def transfer(self, src, dst, amt):
        if src not in self.accounts or dst not in self.accounts:
            return "FAIL"
        if amt <= 0 or self.accounts[src].balance < amt:
            return "FAIL"
        self.accounts[src].balance -= amt
        self.accounts[dst].balance += amt
        return "OK"

    def report(self):
        return [f"{k}:{self.accounts[k].balance}" for k in sorted(self.accounts)]

bank = Bank()
for _ in range(n):
    parts = input().split()
    if parts[0] == "OPEN":
        bank.open_account(parts[1], int(parts[2]))
    elif parts[0] == "TRANSFER":
        print(bank.transfer(parts[1], parts[2], int(parts[3])))
    elif parts[0] == "REPORT":
        for line in bank.report():
            print(line)`,
    solutionExplanation:
      "Validating both source and destination before mutating either guarantees atomic transfers without half-completed states.",
  },
  {
    slug: "oop-tricky-class-vs-instance-state",
    title: "Tricky: Isolated Instance Lists + @staticmethod Tagging",
    topic: "OOP",
    questionType: "coding",
    moduleId: 16,
    difficulty: "Hard",
    shortDescription: "Avoid the shared class-list trap while combining `@staticmethod` tag normalization.",
    problemStatement:
      "Build `class Workspace(name)` where each workspace maintains its OWN isolated list `self.tasks` (never shared across workspaces!) and normalizes task labels via `@staticmethod def normalize(tag)` (strip whitespace and lowercase). Read `m` workspaces (`NEW <ws>`) and commands (`ADD <ws> <tag>`, `SHOW <ws>` printing comma-separated tasks or `EMPTY`).",
    inputDescription: "Line 1: `n`. Next `n` lines: `NEW <ws>`, `ADD <ws> <tag>`, or `SHOW <ws>`.",
    outputDescription: "Output for each `SHOW <ws>`.",
    constraints: ["1 <= n <= 50"],
    starterCode: `n = int(input())

class Workspace:
    # Ensure self.tasks is created per instance inside __init__, NOT at class level!
    @staticmethod
    def normalize(tag):
        pass
`,
    testCases: [
      {
        id: "oop25-1",
        input: "6\nNEW py\nNEW js\nADD py  OOP \nADD py Loops\nSHOW py\nSHOW js",
        expectedOutput: "oop, loops\nEMPTY",
        isHidden: false,
        label: "Sample Test 1 (Isolated Instances)",
      },
      {
        id: "oop25-2",
        input: "4\nNEW a\nSHOW a\nADD a  TESTS \nSHOW a",
        expectedOutput: "EMPTY\ntests",
        isHidden: false,
        label: "Sample Test 2",
      },
      { id: "oop25-3", input: "5\nNEW w1\nNEW w2\nADD w2 API\nSHOW w1\nSHOW w2", expectedOutput: "EMPTY\napi", isHidden: true, label: "Hidden Test 3" },
      { id: "oop25-4", input: "5\nNEW lab\nADD lab  Alpha \nADD lab BETA\nSHOW lab\nSHOW lab", expectedOutput: "alpha, beta\nalpha, beta", isHidden: true, label: "Hidden Test 4" },
    ],
    hints: [
      "NEVER put `tasks = []` directly inside `class Workspace:` — every instance would mutate the same list!",
      "Always create `self.tasks = []` inside `__init__(self, name)`.",
      "`@staticmethod` takes NO `self` or `cls` argument: `def normalize(tag): return tag.strip().lower()`.",
      "Print `\", \".join(ws.tasks) if ws.tasks else \"EMPTY\"` on `SHOW`.",
    ],
    solutionCode: `n = int(input())

class Workspace:
    def __init__(self, name):
        self.name = name
        self.tasks = []

    @staticmethod
    def normalize(tag):
        return tag.strip().lower()

    def add_task(self, tag):
        self.tasks.append(self.normalize(tag))

    def show(self):
        return ", ".join(self.tasks) if self.tasks else "EMPTY"

workspaces = {}
for _ in range(n):
    line = input()
    parts = line.split(maxsplit=2)
    cmd = parts[0]
    if cmd == "NEW":
        workspaces[parts[1]] = Workspace(parts[1])
    elif cmd == "ADD":
        workspaces[parts[1]].add_task(parts[2])
    elif cmd == "SHOW":
        print(workspaces[parts[1]].show())`,
    solutionExplanation:
      "Initializing mutable lists inside `__init__` prevents cross-instance state leaks, while `@staticmethod` encapsulates pure helper logic on the class.",
  },
];
