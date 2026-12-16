import type { LessonContent } from "./types";

export const MODULE_10_LESSONS: LessonContent[] = [
  {
    slug: "what-is-a-dictionary",
    moduleId: 10,
    moduleTitle: "Dictionaries (Key-Value Data)",
    lessonNumber: "10.1",
    title: "What is a Dictionary?",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Understand key-value pairs (`{key: value}`)",
      "Create dictionaries and read values by meaningful key names",
      "Understand why dictionary keys must be unique and hashable",
    ],
    explanation: {
      whatItMeans:
        "A dictionary (`dict`) stores data in `key: value` pairs inside curly braces, such as `student = {'name': 'Riya', 'age': 19}`.",
      whyItIsNeeded:
        "Lists force you to remember numeric positions like `student[0]` and `student[1]`. Dictionaries let you look up values by meaningful names like `student['name']`.",
      howItWorks:
        "Python hashes each key to jump straight to its value in `O(1)` average time. Every key in a dict is unique; setting the same key again replaces its value.",
      realLifeExampleTitle: "Contacts Phonebook",
      realLifeExample:
        "In a phonebook, you search by a person's name (the key) to immediately get their phone number (the value), rather than counting page numbers.",
      keyRule:
        "Keys must be unique and immutable (like `str`, `int`, or `tuple`), while values can be any Python object.",
    },
    visualizer: {
      type: "concept",
      title: "Dictionary Key-Value Lookup Trace",
      hinglishHint: "See how keys map directly to values in memory.",
    },
    codeExample: {
      filename: "dict_intro.py",
      code: `user = {"name": "Aarav", "xp": 120}
user_name = user["name"]
print(user_name, user["xp"])`,
      caption: "Creating a dictionary and accessing values by key.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'user = {"name": "Aarav", "xp": 120}',
        'user_name = user["name"]',
        'print(user_name, user["xp"])',
      ],
      steps: [
        {
          line: 1,
          code: 'user = {"name": "Aarav", "xp": 120}',
          variables: { user: { type: "dict", value: "{'name': 'Aarav', 'xp': 120}" } },
          output: "",
          explanation: "Created dictionary user with keys 'name' and 'xp'.",
          status: "running",
        },
        {
          line: 2,
          code: 'user_name = user["name"]',
          variables: { user_name: { type: "str", value: "Aarav" } },
          output: "",
          explanation: "Looked up key 'name' -> 'Aarav'.",
          status: "running",
        },
        {
          line: 3,
          code: 'print(user_name, user["xp"])',
          variables: { user_name: { type: "str", value: "Aarav" } },
          output: "Aarav 120",
          explanation: "Printed name and xp.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Create a `book` dictionary with `'title'` and `'pages'` keys and print both.",
      starterCode: `book = {"title": "Python Basics", "pages": 180}
print(book["title"], book["pages"])`,
    },
    quiz: [
      {
        id: "q1-10-1",
        question: "How do you access the value for key `'city'` in `profile`?",
        options: ["profile.city", "profile['city']", "profile(city)", "profile->city"],
        correctIndex: 1,
        explanation: "Square brackets `profile['city']` look up a dictionary key.",
      },
      {
        id: "q2-10-1",
        question: "Which type CANNOT be used as a dictionary key?",
        options: ["str", "int", "tuple of ints", "list"],
        correctIndex: 3,
        explanation: "Lists are mutable and unhashable, so they cannot be dictionary keys.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-10-1-1",
        title: "Pet Dictionary",
        difficulty: "Easy",
        prompt: "Create `pet = {'type': 'cat', 'age': 3}` and print `pet['type']`.",
        starterCode: "pet = {'type': 'cat', 'age': 3}\n",
        hint: "Use `print(pet['type'])`.",
        expectedOutputExample: "cat",
        sampleSolution: "pet = {'type': 'cat', 'age': 3}\nprint(pet['type'])",
      },
      {
        id: "ex-10-1-2",
        title: "Count Dictionary Keys",
        difficulty: "Medium",
        prompt: "Print the number of entries in `{'a': 1, 'b': 2, 'c': 3}`.",
        starterCode: "d = {'a': 1, 'b': 2, 'c': 3}\n",
        hint: "Use `len(d)`.",
        expectedOutputExample: "3",
        sampleSolution: "d = {'a': 1, 'b': 2, 'c': 3}\nprint(len(d))",
      },
      {
        id: "ex-10-1-3",
        title: "Membership Check on Keys",
        difficulty: "Challenge",
        prompt: "Check whether `'xp'` is a key in `{'name': 'Dev', 'xp': 50}` and print the boolean.",
        starterCode: "player = {'name': 'Dev', 'xp': 50}\n",
        hint: "Use `print('xp' in player)`.",
        expectedOutputExample: "True",
        sampleSolution: "player = {'name': 'Dev', 'xp': 50}\nprint('xp' in player)",
      },
    ],
    summary: [
      "Dictionaries store `key: value` pairs for fast lookup by key name.",
      "Keys must be unique and immutable.",
      "`len(d)` counts keys and `key in d` checks if a key exists.",
    ],
  },
  {
    slug: "accessing-updating-keys",
    moduleId: 10,
    moduleTitle: "Dictionaries (Key-Value Data)",
    lessonNumber: "10.2",
    title: "Accessing & Updating Keys",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Prevent `KeyError` crashes with `.get(key, default)`",
      "Add new entries and update existing ones with `d[key] = value`",
      "Remove entries safely using `.pop(key, None)`",
    ],
    explanation: {
      whatItMeans:
        "Dictionaries are mutable: you can add new keys, overwrite existing values, read safely with `.get()`, and delete keys with `.pop()`.",
      whyItIsNeeded:
        "Real user data often has optional or missing fields. Calling `d['phone']` when `'phone'` is missing crashes your program with `KeyError`, whereas `d.get('phone', 'N/A')` handles it gracefully.",
      howItWorks:
        "Assigning `d[k] = v` creates `k` if missing or updates its value if present. `.pop(k, default)` removes `k` and returns its value (or `default` if absent).",
      realLifeExampleTitle: "Updating a Scoreboard",
      realLifeExample:
        "When a new player scores 10 points, `scores['Maya'] = 10` adds them; when Maya scores again, `scores['Maya'] += 5` updates her existing entry.",
      keyRule:
        "Always use `.get(key, default)` or `if key in d:` when a key might not exist.",
    },
    visualizer: {
      type: "concept",
      title: "Safe Lookup & Mutation Trace",
      hinglishHint: "Watch `.get()` handle missing keys while `d[key] = val` updates entries.",
    },
    codeExample: {
      filename: "dict_update.py",
      code: `stock = {"pen": 10}
stock["pen"] += 5
stock["book"] = 3
missing = stock.get("bag", 0)
print(stock["pen"], stock["book"], missing)`,
      caption: "Updating an existing key, inserting a new key, and safe .get() fallback.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'stock = {"pen": 10}',
        'stock["pen"] += 5',
        'stock["book"] = 3',
        'missing = stock.get("bag", 0)',
        'print(stock["pen"], stock["book"], missing)',
      ],
      steps: [
        {
          line: 1,
          code: 'stock = {"pen": 10}',
          variables: { stock: { type: "dict", value: "{'pen': 10}" } },
          output: "",
          explanation: "Initialized stock with 'pen': 10.",
          status: "running",
        },
        {
          line: 2,
          code: 'stock["pen"] += 5',
          variables: { stock: { type: "dict", value: "{'pen': 15}" } },
          output: "",
          explanation: "Incremented 'pen' from 10 to 15.",
          status: "running",
        },
        {
          line: 3,
          code: 'stock["book"] = 3',
          variables: { stock: { type: "dict", value: "{'pen': 15, 'book': 3}" } },
          output: "",
          explanation: "Inserted new key 'book': 3.",
          status: "running",
        },
        {
          line: 4,
          code: 'missing = stock.get("bag", 0)',
          variables: { missing: { type: "int", value: 0 } },
          output: "",
          explanation: "'bag' was not in stock, so .get() returned 0.",
          status: "running",
        },
        {
          line: 5,
          code: 'print(stock["pen"], stock["book"], missing)',
          variables: { missing: { type: "int", value: 0 } },
          output: "15 3 0",
          explanation: "Printed updated values and default fallback.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Remove `'temp'` safely using `.pop('temp', None)` and print the remaining dict.",
      starterCode: `cfg = {"theme": "dark", "temp": 1}
cfg.pop("temp", None)
print(cfg)`,
    },
    quiz: [
      {
        id: "q1-10-2",
        question: "What does `{'a': 1}.get('b', 99)` return?",
        options: ["None", "KeyError", "99", "1"],
        correctIndex: 2,
        explanation: "Because `'b'` is absent, `.get()` returns the fallback value `99`.",
      },
      {
        id: "q2-10-2",
        question: "What does `d['x'] = 5` do if `'x'` is already in `d`?",
        options: ["Raises KeyError", "Overwrites `'x'` with `5`", "Ignores it", "Creates a duplicate key"],
        correctIndex: 1,
        explanation: "Dictionary keys are unique, so assigning to an existing key updates its value.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-10-2-1",
        title: "Safe Default Lookup",
        difficulty: "Easy",
        prompt: "Read `'email'` safely from `{'name': 'Riya'}` with default `'None'` and print it.",
        starterCode: "u = {'name': 'Riya'}\n",
        hint: "Use `print(u.get('email', 'None'))`.",
        expectedOutputExample: "None",
        sampleSolution: "u = {'name': 'Riya'}\nprint(u.get('email', 'None'))",
      },
      {
        id: "ex-10-2-2",
        title: "Increment Counter Safely",
        difficulty: "Medium",
        prompt: "Add 1 to `'clicks'` in `stats = {}` using `.get('clicks', 0)` and print `stats['clicks']`.",
        starterCode: "stats = {}\n",
        hint: "`stats['clicks'] = stats.get('clicks', 0) + 1`.",
        expectedOutputExample: "1",
        sampleSolution: "stats = {}\nstats['clicks'] = stats.get('clicks', 0) + 1\nprint(stats['clicks'])",
      },
      {
        id: "ex-10-2-3",
        title: "Safe Pop",
        difficulty: "Challenge",
        prompt: "Pop `'old'` from `{'new': 1, 'old': 2}` and print the popped value.",
        starterCode: "d = {'new': 1, 'old': 2}\n",
        hint: "Use `print(d.pop('old', None))`.",
        expectedOutputExample: "2",
        sampleSolution: "d = {'new': 1, 'old': 2}\nprint(d.pop('old', None))",
      },
    ],
    summary: [
      "`d.get(k, fallback)` prevents `KeyError` on missing keys.",
      "`d[k] = v` inserts or updates a key-value entry.",
      "`d.pop(k, None)` safely deletes and returns a key's value.",
    ],
  },
  {
    slug: "looping-dictionaries",
    moduleId: 10,
    moduleTitle: "Dictionaries (Key-Value Data)",
    lessonNumber: "10.3",
    title: "Looping Through Keys & Values",
    difficulty: "Beginner",
    durationMinutes: 15,
    objectives: [
      "Iterate over keys with `for k in d:` or `d.keys()`",
      "Iterate over values with `d.values()`",
      "Unpack both key and value cleanly with `for k, v in d.items():`",
    ],
    explanation: {
      whatItMeans:
        "Dictionaries provide three view methods for looping: `.keys()` for keys, `.values()` for values, and `.items()` for `(key, value)` pairs.",
      whyItIsNeeded:
        "To total a bill, find the highest score, or print a formatted report, you need to visit every entry in a dictionary.",
      howItWorks:
        "Writing `for k, v in d.items():` unpacks each `(key, value)` tuple automatically. Wrapping keys in `sorted(d)` iterates in alphabetical/ascending key order.",
      realLifeExampleTitle: "Checking a Restaurant Menu",
      realLifeExample:
        "Reading only dish names is `.keys()`, reading only prices to find the average is `.values()`, and printing `'Dosa -> 80'` pairs is `.items()`.",
      keyRule:
        "Never add or delete keys from a dictionary while looping over it directly—build a new dictionary instead.",
    },
    visualizer: {
      type: "concept",
      title: "Looping Over .items() Trace",
      hinglishHint: "Watch `k` and `v` unpack each dictionary entry in order.",
    },
    codeExample: {
      filename: "dict_loop.py",
      code: `prices = {"tea": 15, "coffee": 30}
total = 0
for item, cost in prices.items():
    total += cost
print(total)`,
      caption: "Iterating over .items() to sum dictionary values.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'prices = {"tea": 15, "coffee": 30}',
        "total = 0",
        "for item, cost in prices.items():",
        "    total += cost",
        "print(total)",
      ],
      steps: [
        {
          line: 1,
          code: 'prices = {"tea": 15, "coffee": 30}',
          variables: { prices: { type: "dict", value: "{'tea': 15, 'coffee': 30}" } },
          output: "",
          explanation: "Created prices dict.",
          status: "running",
        },
        {
          line: 2,
          code: "total = 0",
          variables: { total: { type: "int", value: 0 } },
          output: "",
          explanation: "Initialized total = 0.",
          status: "running",
        },
        {
          line: 3,
          code: "for item, cost in prices.items():",
          variables: { item: { type: "str", value: "tea" }, cost: { type: "int", value: 15 }, total: { type: "int", value: 0 } },
          output: "",
          explanation: "First pair: item='tea', cost=15.",
          status: "running",
        },
        {
          line: 4,
          code: "    total += cost",
          variables: { total: { type: "int", value: 15 } },
          output: "",
          explanation: "Added 15 to total.",
          status: "running",
        },
        {
          line: 3,
          code: "for item, cost in prices.items():",
          variables: { item: { type: "str", value: "coffee" }, cost: { type: "int", value: 30 }, total: { type: "int", value: 15 } },
          output: "",
          explanation: "Second pair: item='coffee', cost=30.",
          status: "running",
        },
        {
          line: 4,
          code: "    total += cost",
          variables: { total: { type: "int", value: 45 } },
          output: "",
          explanation: "Added 30 to total -> 45.",
          status: "running",
        },
        {
          line: 5,
          code: "print(total)",
          variables: { total: { type: "int", value: 45 } },
          output: "45",
          explanation: "Printed total 45.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Loop over `sorted(marks.items())` and print `<subject>:<score>`.",
      starterCode: `marks = {"Sci": 88, "Math": 95}
for sub, score in sorted(marks.items()):
    print(f"{sub}:{score}")`,
    },
    quiz: [
      {
        id: "q1-10-3",
        question: "Which method lets you unpack both key and value in a `for` loop?",
        options: [".keys()", ".values()", ".items()", ".pairs()"],
        correctIndex: 2,
        explanation: "`d.items()` yields `(key, value)` pairs.",
      },
      {
        id: "q2-10-3",
        question: "What does `sum(d.values())` compute on `d = {'a': 10, 'b': 20}`?",
        options: ["'ab'", "30", "2", "Error"],
        correctIndex: 1,
        explanation: "`d.values()` contains `10` and `20`, whose sum is `30`.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-10-3-1",
        title: "Sum Values",
        difficulty: "Easy",
        prompt: "Print the sum of all values in `{'x': 5, 'y': 15, 'z': 10}`.",
        starterCode: "d = {'x': 5, 'y': 15, 'z': 10}\n",
        hint: "Use `print(sum(d.values()))`.",
        expectedOutputExample: "30",
        sampleSolution: "d = {'x': 5, 'y': 15, 'z': 10}\nprint(sum(d.values()))",
      },
      {
        id: "ex-10-3-2",
        title: "Sorted Keys List",
        difficulty: "Medium",
        prompt: "Print `sorted(d.keys())` for `d = {'b': 2, 'a': 1}`.",
        starterCode: "d = {'b': 2, 'a': 1}\n",
        hint: "Use `print(sorted(d.keys()))`.",
        expectedOutputExample: "['a', 'b']",
        sampleSolution: "d = {'b': 2, 'a': 1}\nprint(sorted(d.keys()))",
      },
      {
        id: "ex-10-3-3",
        title: "Word Frequency Counter",
        difficulty: "Challenge",
        prompt: "Count frequencies of `['py', 'js', 'py']` into `freq` and print `freq['py']`.",
        starterCode: "words = ['py', 'js', 'py']\nfreq = {}\n",
        hint: "Loop and use `freq[w] = freq.get(w, 0) + 1`.",
        expectedOutputExample: "2",
        sampleSolution: "words = ['py', 'js', 'py']\nfreq = {}\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1\nprint(freq['py'])",
      },
    ],
    summary: [
      "Use `.items()` to loop over `(key, value)` pairs cleanly.",
      "Use `.values()` for totals/averages and `sorted(d)` for alphabetical keys.",
      "Build frequency histograms cleanly using `freq[k] = freq.get(k, 0) + 1`.",
    ],
  },
  {
    slug: "nested-dictionaries",
    moduleId: 10,
    moduleTitle: "Dictionaries (Key-Value Data)",
    lessonNumber: "10.4",
    title: "Nested Dictionaries & Lists",
    difficulty: "Beginner",
    durationMinutes: 18,
    objectives: [
      "Store structured records using dictionaries inside dictionaries or lists",
      "Read nested values with chained brackets like `users['riya']['role']`",
      "Safely initialize nested containers with `.setdefault()`",
    ],
    explanation: {
      whatItMeans:
        "A nested dictionary stores dictionaries (or lists) as values inside an outer dictionary—perfect for representing structured data like JSON API responses or student profiles.",
      whyItIsNeeded:
        "Real apps store multiple fields per entity (each student has name, marks dict, and skills list). Nesting keeps related data organized under one root object.",
      howItWorks:
        "Chain square brackets from outer to inner: `students['riya']['math']`. When adding nested data dynamically, `d.setdefault(outer_key, {})[inner_key] = val` avoids `KeyError`.",
      realLifeExampleTitle: "Filing Cabinet with Folders",
      realLifeExample:
        "Think of a filing cabinet (`students`) where each drawer (`'riya'`) holds labeled folders (`'math'`, `'science'`). You open the drawer first, then pick the folder.",
      keyRule:
        "Use `.get(k, {})` when reading potentially missing nested dictionaries so chained `.get()` calls stay crash-free.",
    },
    visualizer: {
      type: "concept",
      title: "Nested Dictionary Access Trace",
      hinglishHint: "Trace how outer keys point to inner dictionaries.",
    },
    codeExample: {
      filename: "nested_dicts.py",
      code: `users = {"riya": {"xp": 150, "level": 3}}
xp = users["riya"]["xp"]
users["riya"]["xp"] += 25
print(xp, users["riya"]["xp"])`,
      caption: "Reading and updating a value inside a nested dictionary.",
    },
    executionTrace: {
      traceType: "curated",
      codeLines: [
        'users = {"riya": {"xp": 150, "level": 3}}',
        'xp = users["riya"]["xp"]',
        'users["riya"]["xp"] += 25',
        'print(xp, users["riya"]["xp"])',
      ],
      steps: [
        {
          line: 1,
          code: 'users = {"riya": {"xp": 150, "level": 3}}',
          variables: { users: { type: "dict", value: "{'riya': {'xp': 150, 'level': 3}}" } },
          output: "",
          explanation: "Created nested dictionary users.",
          status: "running",
        },
        {
          line: 2,
          code: 'xp = users["riya"]["xp"]',
          variables: { xp: { type: "int", value: 150 } },
          output: "",
          explanation: "Read inner 'xp' value 150.",
          status: "running",
        },
        {
          line: 3,
          code: 'users["riya"]["xp"] += 25',
          variables: { users: { type: "dict", value: "{'riya': {'xp': 175, 'level': 3}}" } },
          output: "",
          explanation: "Updated nested 'xp' to 175.",
          status: "running",
        },
        {
          line: 4,
          code: 'print(xp, users["riya"]["xp"])',
          variables: { xp: { type: "int", value: 150 } },
          output: "150 175",
          explanation: "Printed old snapshot 150 and updated value 175.",
          status: "finished",
        },
      ],
    },
    tryItYourself: {
      prompt: "Group items dynamically using `setdefault` into nested lists.",
      starterCode: `groups = {}
groups.setdefault("python", []).append("loops")
groups.setdefault("python", []).append("dicts")
print(groups)`,
    },
    quiz: [
      {
        id: "q1-10-4",
        question: "In `data = {'user': {'name': 'Dev'}}`, how do you get `'Dev'`?",
        options: ["data['name']", "data['user']['name']", "data.user.name", "data[0][0]"],
        correctIndex: 1,
        explanation: "Access the outer key `'user'` first, then the inner key `'name'`.",
      },
      {
        id: "q2-10-4",
        question: "Why use `d.get('user', {}).get('age', 0)`?",
        options: [
          "To sort keys",
          "To prevent KeyError if `'user'` or `'age'` is missing",
          "To convert dict to tuple",
          "To delete `'user'`",
        ],
        correctIndex: 1,
        explanation: "Returning `{}` on a missing outer key lets the second `.get()` run safely.",
      },
    ],
    practiceExercises: [
      {
        id: "ex-10-4-1",
        title: "Read Nested Score",
        difficulty: "Easy",
        prompt: "Print `'math'` score from `s = {'aarav': {'math': 94}}`.",
        starterCode: "s = {'aarav': {'math': 94}}\n",
        hint: "Use `print(s['aarav']['math'])`.",
        expectedOutputExample: "94",
        sampleSolution: "s = {'aarav': {'math': 94}}\nprint(s['aarav']['math'])",
      },
      {
        id: "ex-10-4-2",
        title: "Safe Nested .get()",
        difficulty: "Medium",
        prompt: "Safely read `cfg.get('db', {}).get('port', 5432)` for `cfg = {}` and print it.",
        starterCode: "cfg = {}\n",
        hint: "Chain `.get('db', {})` and `.get('port', 5432)`.",
        expectedOutputExample: "5432",
        sampleSolution: "cfg = {}\nprint(cfg.get('db', {}).get('port', 5432))",
      },
      {
        id: "ex-10-4-3",
        title: "Dynamic Nested Dict",
        difficulty: "Challenge",
        prompt: "Insert `scores.setdefault('riya', {})['py'] = 98` on `scores = {}` and print `scores['riya']['py']`.",
        starterCode: "scores = {}\n",
        hint: "Call `scores.setdefault('riya', {})['py'] = 98`.",
        expectedOutputExample: "98",
        sampleSolution: "scores = {}\nscores.setdefault('riya', {})['py'] = 98\nprint(scores['riya']['py'])",
      },
    ],
    summary: [
      "Nested dicts and lists model real-world records and JSON objects.",
      "Chain `.get(k, {})` for safe nested reads.",
      "Use `.setdefault()` to initialize inner dicts/lists on first write.",
    ],
  },
];
