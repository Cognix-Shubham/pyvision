import type { LessonContent } from "./types";

export const MODULE_16_LESSONS: LessonContent[] = [
  {
    slug: "classes-and-objects",
    moduleId: 16,
    moduleTitle: "Object-Oriented Programming (OOP)",
    lessonNumber: "16.1",
    title: "Classes & Objects Explained Visually",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Understand the difference between a class (blueprint) and an object (instance)",
      "Create multiple independent objects from one class definition",
      "Check object identity and type using type() and isinstance()",
    ],
    explanation: {
      whatItMeans:
        "A class is a blueprint describing what data and behavior something has. An object (instance) is a concrete item created from that blueprint in memory.",
      whyItIsNeeded:
        "Instead of juggling separate parallel lists like student_names[], student_marks[], and student_grades[], OOP bundles related data and actions cleanly into Student objects.",
      howItWorks:
        "Define a blueprint with class Student: (CamelCase by convention). Calling Student() creates a brand-new instance object with its own independent attributes.",
      realLifeExampleTitle: "House Blueprint vs Built Houses",
      realLifeExample:
        "An architect draws one blueprint (class House). Builders can construct 10 separate houses (h1 = House(), h2 = House()) from it, each painted a different color.",
      keyRule:
        "One class acts as a single template; each ClassName() call creates a distinct object instance.",
    },
    visualizer: {
      type: "none",
      title: "Class Blueprint vs Object Instances",
      hinglishHint:
        "Class ek blueprint (naksha) hai; Student() call karne par uska ek asli object memory me banta hai.",
    },
    codeExample: {
      filename: "class_object.py",
      code: `class Badge:
    pass

b1 = Badge()
b1.title = "Loop Master"
b2 = Badge()
b2.title = "Trace Pro"

print(b1.title)
print(b2.title)
print(isinstance(b1, Badge))`,
      caption: "b1 and b2 come from the same Badge class yet hold separate attributes.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "class Badge:",
        "    pass",
        "",
        "b1 = Badge()",
        'b1.title = "Loop Master"',
        "b2 = Badge()",
        'b2.title = "Trace Pro"',
        "",
        "print(b1.title)",
        "print(b2.title)",
        "print(isinstance(b1, Badge))",
      ],
      steps: [
        {
          line: 1,
          code: "class Badge:",
          variables: {
            Badge: { type: "class", value: "<class 'Badge'>" },
          },
          output: "",
          explanation: "Defines the Badge blueprint class.",
          status: "running",
        },
        {
          line: 4,
          code: "b1 = Badge()",
          variables: {
            b1: { type: "Badge", value: "<Badge instance>" },
          },
          output: "",
          explanation: "Instantiates first Badge object b1.",
          status: "running",
        },
        {
          line: 5,
          code: 'b1.title = "Loop Master"',
          variables: {
            "b1.title": { type: "str", value: "Loop Master" },
          },
          output: "",
          explanation: "Attaches title attribute to b1.",
          status: "running",
        },
        {
          line: 7,
          code: 'b2.title = "Trace Pro"',
          variables: {
            "b1.title": { type: "str", value: "Loop Master" },
            "b2.title": { type: "str", value: "Trace Pro" },
          },
          output: "",
          explanation: "Creates second object b2 with its own independent title attribute.",
          status: "running",
        },
        {
          line: 9,
          code: "print(b1.title)",
          variables: {
            "b1.title": { type: "str", value: "Loop Master" },
            "b2.title": { type: "str", value: "Trace Pro" },
          },
          output: "Loop Master",
          explanation: "Prints b1.title.",
          status: "running",
        },
        {
          line: 10,
          code: "print(b2.title)",
          variables: {
            "b1.title": { type: "str", value: "Loop Master" },
            "b2.title": { type: "str", value: "Trace Pro" },
          },
          output: "Loop Master\nTrace Pro",
          explanation: "Prints b2.title, proving b1 and b2 do not overwrite each other.",
          status: "running",
        },
        {
          line: 11,
          code: "print(isinstance(b1, Badge))",
          variables: {
            "b1.title": { type: "str", value: "Loop Master" },
            "b2.title": { type: "str", value: "Trace Pro" },
          },
          output: "Loop Master\nTrace Pro\nTrue",
          explanation: "Confirms b1 is an instance of Badge.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Create a Book class, instantiate two books, set their titles, and print them.",
      starterCode: `class Book:
    pass

book1 = Book()
book1.title = "Clean Python"
book2 = Book()
book2.title = "Algorithms"
print(book1.title, "-", book2.title)`,
    },
    quiz: [
      {
        id: "m16-l1-q1",
        question: "What is the relationship between a class and an object?",
        options: [
          "They are the exact same thing",
          "A class is the blueprint; an object is a concrete instance built from it",
          "An object is a loop inside a class",
          "Classes can only create one object",
        ],
        correctIndex: 1,
        explanation: "A class defines the structure/behavior template, while objects are individual instances.",
      },
      {
        id: "m16-l1-q2",
        question: "What naming style does PEP 8 recommend for Python class names?",
        options: ["snake_case", "PascalCase / CapWords", "ALL_CAPS", "kebab-case"],
        correctIndex: 1,
        explanation: "Python classes use CapWords/PascalCase (e.g. BankAccount, StudentProfile).",
      },
    ],
    practiceExercises: [
      {
        id: "m16-l1-p1",
        title: "Create Two Car Instances",
        difficulty: "Easy",
        prompt: "Define class Car, create c1 and c2 with different .brand attributes, and print c1.brand and c2.brand.",
        starterCode: `class Car:
    pass

c1 = Car()
c1.brand = "Tata"
c2 = Car()
c2.brand = "Mahindra"

print(c1.brand)
print(c2.brand)`,
        hint: "Assign c1.brand and c2.brand separately.",
        expectedOutputExample: "Tata\nMahindra",
        sampleSolution: `class Car:
    pass

c1 = Car()
c1.brand = "Tata"
c2 = Car()
c2.brand = "Mahindra"

print(c1.brand)
print(c2.brand)`,
      },
    ],
    summary: [
      "A class is a blueprint; objects are independent instances created from it.",
      "Each instance has its own attribute namespace.",
      "isinstance(obj, ClassName) checks an object's class type.",
    ],
  },
  {
    slug: "init-and-attributes",
    moduleId: 16,
    moduleTitle: "Object-Oriented Programming (OOP)",
    lessonNumber: "16.2",
    title: "__init__ and Attributes",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Initialize object state automatically using __init__(self, ...)",
      "Distinguish per-instance attributes (self.name) from shared class attributes",
      "Ensure every created object starts with required attributes",
    ],
    explanation: {
      whatItMeans:
        "__init__ is Python's initializer method that runs automatically every time a new object is created. Storing values on self (like self.name = name) attaches instance attributes directly to that specific object.",
      whyItIsNeeded:
        "Manually attaching s.name = ... and s.grade = ... after creating an object is error-prone and easy to forget. __init__ guarantees every object starts valid.",
      howItWorks:
        "When you run Student('Meera', 95), Python creates a fresh empty Student object, passes it as the first parameter self to __init__, and runs self.name = 'Meera' and self.score = 95. Class-level attributes (defined directly inside class outside __init__) are shared by all instances unless overridden.",
      realLifeExampleTitle: "College Admission Form",
      realLifeExample:
        "You cannot walk into class without an ID card filled at admission (__init__). At enrollment, every student gets their own name and roll number stamped onto their card (self).",
      keyRule:
        "Put object-specific data on self inside __init__, and put truly shared constants or lists cautiously at the class level.",
    },
    visualizer: {
      type: "none",
      title: "__init__ Instance Initialization",
      hinglishHint:
        "Object bante hi __init__ automatically chalta hai aur self ke zariye us object ke attributes set karta hai.",
    },
    codeExample: {
      filename: "init_attrs.py",
      code: `class Student:
    school = "PyVision Academy"

    def __init__(self, name, score):
        self.name = name
        self.score = score

s1 = Student("Rohan", 91)
s2 = Student("Ananya", 96)
print(s1.name, s1.score, s1.school)
print(s2.name, s2.score, s2.school)`,
      caption: "Each Student receives unique name/score via __init__ while sharing school.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "class Student:",
        '    school = "PyVision Academy"',
        "",
        "    def __init__(self, name, score):",
        "        self.name = name",
        "        self.score = score",
        "",
        's1 = Student("Rohan", 91)',
        's2 = Student("Ananya", 96)',
        "print(s1.name, s1.score, s1.school)",
        "print(s2.name, s2.score, s2.school)",
      ],
      steps: [
        {
          line: 1,
          code: "class Student:",
          variables: {
            "Student.school": { type: "str", value: "PyVision Academy" },
          },
          output: "",
          explanation: "Defines class Student with shared class attribute school and __init__.",
          status: "running",
        },
        {
          line: 8,
          code: 's1 = Student("Rohan", 91)',
          variables: {
            "s1.name": { type: "str", value: "Rohan" },
            "s1.score": { type: "int", value: 91 },
          },
          output: "",
          explanation: 'Creates s1 and calls __init__(s1, "Rohan", 91) (lines 4-6).',
          status: "running",
        },
        {
          line: 9,
          code: 's2 = Student("Ananya", 96)',
          variables: {
            "s1.name": { type: "str", value: "Rohan" },
            "s2.name": { type: "str", value: "Ananya" },
            "s2.score": { type: "int", value: 96 },
          },
          output: "",
          explanation: 'Creates s2 and calls __init__(s2, "Ananya", 96).',
          status: "running",
        },
        {
          line: 10,
          code: "print(s1.name, s1.score, s1.school)",
          variables: {
            "s1.name": { type: "str", value: "Rohan" },
            "s1.score": { type: "int", value: 91 },
          },
          output: "Rohan 91 PyVision Academy",
          explanation: "Prints s1's instance attributes plus class attribute school.",
          status: "running",
        },
        {
          line: 11,
          code: "print(s2.name, s2.score, s2.school)",
          variables: {
            "s2.name": { type: "str", value: "Ananya" },
            "s2.score": { type: "int", value: 96 },
          },
          output: "Rohan 91 PyVision Academy\nAnanya 96 PyVision Academy",
          explanation: "Prints s2's instance attributes plus shared school.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Add an optional default argument grade='A' to __init__ and print it.",
      starterCode: `class Student:
    def __init__(self, name, grade="A"):
        self.name = name
        self.grade = grade

s = Student("Kiran")
print(s.name, s.grade)`,
    },
    quiz: [
      {
        id: "m16-l2-q1",
        question: "What does the first parameter self inside __init__(self, name) refer to?",
        options: [
          "The global module",
          "The newly created instance object being initialized",
          "A random string",
          "The parent file name",
        ],
        correctIndex: 1,
        explanation: "Python passes the new instance object automatically as the first argument self.",
      },
      {
        id: "m16-l2-q2",
        question: "Why should mutable defaults like items = [] NOT be placed as shared class attributes for per-object lists?",
        options: [
          "Classes cannot store lists",
          "All instances would share and mutate the exact same list",
          "Python removes lists inside classes",
          "It causes SyntaxError",
        ],
        correctIndex: 1,
        explanation: "Class attributes live on the class itself, so mutating a shared list affects every object.",
      },
    ],
    practiceExercises: [
      {
        id: "m16-l2-p1",
        title: "Product Class with __init__",
        difficulty: "Easy",
        prompt: "Create Product(name, price) storing self.name and self.price, then print p.name and p.price for Product('Pen', 20).",
        starterCode: `class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

p = Product("Pen", 20)
print(p.name, p.price)`,
        hint: "Assign self.name = name and self.price = price inside __init__.",
        expectedOutputExample: "Pen 20",
        sampleSolution: `class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

p = Product("Pen", 20)
print(p.name, p.price)`,
      },
    ],
    summary: [
      "__init__ initializes attributes automatically on object creation.",
      "Instance attributes (self.x) belong strictly to each individual object.",
      "Class attributes are shared across all instances of that class.",
    ],
  },
  {
    slug: "methods-and-self",
    moduleId: 16,
    moduleTitle: "Object-Oriented Programming (OOP)",
    lessonNumber: "16.3",
    title: "Methods & self",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Define instance methods inside a class that read and update self attributes",
      "Understand how obj.method(x) automatically passes obj as self",
      "Add clean __str__ formatting or helper methods to classes",
    ],
    explanation: {
      whatItMeans:
        "A method is simply a function defined inside a class that operates on an object's data. Its first parameter, self, lets the method read and modify that specific object's attributes.",
      whyItIsNeeded:
        "Objects shouldn't just hold passive data — they should enforce rules! A BankAccount's deposit() and withdraw() methods protect the balance from going negative.",
      howItWorks:
        "When you write acc.deposit(500), Python secretly translates it to BankAccount.deposit(acc, 500). Inside deposit, self IS acc, so self.balance += amount updates acc's balance and nobody else's.",
      realLifeExampleTitle: "TV Remote Bound to One TV",
      realLifeExample:
        "Pressing volume_up() on your living-room remote sends the signal to THAT TV (self), changing its own volume attribute without touching the bedroom TV.",
      keyRule:
        "Always include self as the first parameter in every instance method definition, and omit it when calling obj.method().",
    },
    visualizer: {
      type: "none",
      title: "Method Call & self Binding",
      hinglishHint:
        "acc.deposit(500) likhne par Python khud acc ko deposit ke pehle parameter self me bhejta hai.",
    },
    codeExample: {
      filename: "methods_self.py",
      code: `class Wallet:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def add_money(self, amount):
        self.balance += amount
        return self.balance

w = Wallet("Dev", 100)
print(w.add_money(50))
print(w.owner, w.balance)`,
      caption: "w.add_money(50) binds self = w and updates w.balance from 100 to 150.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "class Wallet:",
        "    def __init__(self, owner, balance=0):",
        "        self.owner = owner",
        "        self.balance = balance",
        "",
        "    def add_money(self, amount):",
        "        self.balance += amount",
        "        return self.balance",
        "",
        'w = Wallet("Dev", 100)',
        "print(w.add_money(50))",
        "print(w.owner, w.balance)",
      ],
      steps: [
        {
          line: 1,
          code: "class Wallet:",
          variables: {
            Wallet: { type: "class", value: "<class 'Wallet'>" },
          },
          output: "",
          explanation: "Defines Wallet class with __init__ and add_money.",
          status: "running",
        },
        {
          line: 10,
          code: 'w = Wallet("Dev", 100)',
          variables: {
            "w.owner": { type: "str", value: "Dev" },
            "w.balance": { type: "int", value: 100 },
          },
          output: "",
          explanation: 'Creates w with owner="Dev" and balance=100 via __init__.',
          status: "running",
        },
        {
          line: 6,
          code: "    def add_money(self, amount):",
          variables: {
            self: { type: "Wallet", value: "w" },
            amount: { type: "int", value: 50 },
          },
          output: "",
          explanation: "w.add_money(50) passes w as self and 50 as amount.",
          status: "running",
        },
        {
          line: 7,
          code: "        self.balance += amount",
          variables: {
            "w.balance": { type: "int", value: 150 },
          },
          output: "",
          explanation: "Mutates w.balance from 100 to 150.",
          status: "running",
        },
        {
          line: 11,
          code: "print(w.add_money(50))",
          variables: {
            "w.balance": { type: "int", value: 150 },
          },
          output: "150",
          explanation: "add_money returns 150 and prints 150.",
          status: "running",
        },
        {
          line: 12,
          code: "print(w.owner, w.balance)",
          variables: {
            "w.owner": { type: "str", value: "Dev" },
            "w.balance": { type: "int", value: 150 },
          },
          output: "150\nDev 150",
          explanation: "Confirms updated balance persists on object w.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Add a spend(self, amount) method that subtracts amount only if self.balance >= amount.",
      starterCode: `class Wallet:
    def __init__(self, balance):
        self.balance = balance

    def spend(self, amount):
        if amount <= self.balance:
            self.balance -= amount
            return True
        return False

w = Wallet(200)
print(w.spend(80), w.balance)
print(w.spend(500), w.balance)`,
    },
    quiz: [
      {
        id: "m16-l3-q1",
        question: "What happens if you define def show(): inside a class without self and call obj.show()?",
        options: [
          "It prints None",
          "Python raises TypeError because obj is automatically passed as 1 argument",
          "It works normally",
          "It skips the method",
        ],
        correctIndex: 1,
        explanation: "Calling obj.show() sends obj as the first argument, causing TypeError if show() takes 0 parameters.",
      },
      {
        id: "m16-l3-q2",
        question: "How is obj.greet('Hi') equivalent to calling the method via the class?",
        options: [
          "Class.greet('Hi')",
          "Class.greet(obj, 'Hi')",
          "greet(obj)",
          "obj('Hi')",
        ],
        correctIndex: 1,
        explanation: "Bound method calls automatically insert the instance as the first argument (self).",
      },
    ],
    practiceExercises: [
      {
        id: "m16-l3-p1",
        title: "Counter Class with Methods",
        difficulty: "Easy",
        prompt: "Build Counter(start=0) with inc() adding 1 and value() returning self.count. Print after two inc() calls.",
        starterCode: `class Counter:
    def __init__(self, start=0):
        self.count = start

    def inc(self):
        self.count += 1

    def value(self):
        return self.count

c = Counter(10)
c.inc()
c.inc()
print(c.value())`,
        hint: "Use self.count += 1 in inc(self).",
        expectedOutputExample: "12",
        sampleSolution: `class Counter:
    def __init__(self, start=0):
        self.count = start

    def inc(self):
        self.count += 1

    def value(self):
        return self.count

c = Counter(10)
c.inc()
c.inc()
print(c.value())`,
      },
    ],
    summary: [
      "Methods are functions inside a class receiving self as their first parameter.",
      "self connects method calls to that specific instance's attributes.",
      "obj.method(x) translates automatically to Class.method(obj, x).",
    ],
  },
  {
    slug: "inheritance-basics",
    moduleId: 16,
    moduleTitle: "Object-Oriented Programming (OOP)",
    lessonNumber: "16.4",
    title: "Inheritance Basics",
    difficulty: "Intermediate",
    durationMinutes: 18,
    objectives: [
      "Reuse shared attributes and methods from a parent class in a child class",
      "Override a parent method cleanly in a subclass",
      "Extend parent initialization using super().__init__(...)",
    ],
    explanation: {
      whatItMeans:
        "Inheritance lets a child class (subclass) inherit attributes and methods from a parent class (base class), adding or customizing only what makes the child specialized.",
      whyItIsNeeded:
        "If Car, Bike, and Truck all share speed, brake(), and honk(), writing that identical logic three times violates DRY. Inheritance puts shared behavior in Vehicle once.",
      howItWorks:
        "Declare class ElectricCar(Vehicle): to inherit from Vehicle. Inside ElectricCar, calling super().__init__(...) runs Vehicle's constructor first, and defining a method with the same name as the parent overrides it for ElectricCar instances.",
      realLifeExampleTitle: "Base Smartphone -> Pro Model",
      realLifeExample:
        "A Pro phone already knows how to make calls and take photos like the Base phone (inherited), while adding a telephoto zoom lens method of its own.",
      keyRule:
        "Use inheritance for genuine 'is-a' relationships and call super().__init__(...) when extending parent constructors.",
    },
    visualizer: {
      type: "none",
      title: "Method Resolution & super() Chain",
      hinglishHint:
        "Child class parent ke sabhi methods inherit karti hai, aur super() se parent ka __init__ reuse karti hai.",
    },
    codeExample: {
      filename: "inheritance.py",
      code: `class User:
    def __init__(self, name):
        self.name = name

    def role(self):
        return "Member"

class Mentor(User):
    def role(self):
        return "Mentor"

m = Mentor("Asha")
print(m.name, "-", m.role())`,
      caption: "Mentor inherits __init__ (setting m.name) from User and overrides role().",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        "class User:",
        "    def __init__(self, name):",
        "        self.name = name",
        "",
        "    def role(self):",
        '        return "Member"',
        "",
        "class Mentor(User):",
        "    def role(self):",
        '        return "Mentor"',
        "",
        'm = Mentor("Asha")',
        'print(m.name, "-", m.role())',
      ],
      steps: [
        {
          line: 1,
          code: "class User:",
          variables: { User: { type: "class", value: "<class 'User'>" } },
          output: "",
          explanation: "Defines base class User with __init__ and role().",
          status: "running",
        },
        {
          line: 8,
          code: "class Mentor(User):",
          variables: { Mentor: { type: "class", value: "<class 'Mentor(User)'>" } },
          output: "",
          explanation: "Defines Mentor inheriting from User and overriding role().",
          status: "running",
        },
        {
          line: 12,
          code: 'm = Mentor("Asha")',
          variables: {
            "m.name": { type: "str", value: "Asha" },
          },
          output: "",
          explanation: "Mentor lacks its own __init__, so Python uses User.__init__(m, 'Asha').",
          status: "running",
        },
        {
          line: 9,
          code: "    def role(self):",
          variables: {
            "m.name": { type: "str", value: "Asha" },
          },
          output: "",
          explanation: "m.role() resolves first on Mentor and returns 'Mentor'.",
          status: "running",
        },
        {
          line: 13,
          code: 'print(m.name, "-", m.role())',
          variables: {
            "m.name": { type: "str", value: "Asha" },
          },
          output: "Asha - Mentor",
          explanation: "Prints inherited name alongside overridden role.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Extend __init__ in Mentor using super().__init__(name) to also store self.topic.",
      starterCode: `class User:
    def __init__(self, name):
        self.name = name

class Mentor(User):
    def __init__(self, name, topic):
        super().__init__(name)
        self.topic = topic

m = Mentor("Asha", "Python")
print(m.name, "teaches", m.topic)`,
    },
    quiz: [
      {
        id: "m16-l4-q1",
        question: "What does super() allow a subclass to do?",
        options: [
          "Delete the parent class",
          "Call methods (such as __init__) defined on its parent class",
          "Turn methods into global functions",
          "Skip attributes",
        ],
        correctIndex: 1,
        explanation: "super() delegates cleanly to the parent class implementation.",
      },
      {
        id: "m16-l4-q2",
        question: "If Mentor inherits from User and m = Mentor('Asha'), what is isinstance(m, User)?",
        options: ["False", "True", "None", "Error"],
        correctIndex: 1,
        explanation: "An instance of a subclass is also an instance of its parent class.",
      },
    ],
    practiceExercises: [
      {
        id: "m16-l4-p1",
        title: "Animal & Dog Method Override",
        difficulty: "Easy",
        prompt: "Define Animal with speak() returning '...' and Dog(Animal) overriding speak() to return 'Woof!'. Print Dog().speak().",
        starterCode: `class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof!"

print(Dog().speak())`,
        hint: "Inherit with class Dog(Animal): and redefine speak(self).",
        expectedOutputExample: "Woof!",
        sampleSolution: `class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof!"

print(Dog().speak())`,
      },
    ],
    summary: [
      "class Child(Parent): inherits attributes and methods from Parent.",
      "Redefining a parent method in Child overrides its behavior.",
      "Use super().__init__(...) to extend parent initialization without duplicating code.",
    ],
  },
];
