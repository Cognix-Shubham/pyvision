# PyVision — Phase-wise Prompts for Antigravity

**How to use:**
1. Put `PROJECT_CONTEXT.md` in the project root (first message: "Read PROJECT_CONTEXT.md fully and follow it for everything.").
2. Paste ONE phase prompt at a time. Wait for it to finish and test it yourself before moving on.
3. If something breaks, fix it inside the same phase before starting the next one.

---

## PHASE 0 — Setup, Design System, Layout, Routing

Read PROJECT_CONTEXT.md. Do ONLY Phase 0.

Tasks:
1. Initialize Next.js (App Router) + TypeScript + Tailwind.
2. Implement the design tokens from PROJECT_CONTEXT.md as theme/CSS variables. Load Inter or Geist.
3. Build reusable UI components: Button, Card, Badge, Skeleton, Toast system, EmptyState, ErrorState.
4. Build layouts: top navbar (public pages), desktop sidebar + mobile bottom navigation (learning/student pages), footer.
5. Create ALL routes listed in the context file with simple but honest placeholder pages (title + "being built in a later phase" note). Navigation must work between all of them.
6. Create the folder structure and `.env.example` (Supabase URL/anon key placeholders only).
7. Add a "Demo mode" notice component (shown when Supabase env vars are missing).

Done when: app runs with `npm run dev`, builds with `npm run build`, every route opens, layout is responsive on mobile/tablet/desktop, keyboard navigation works.
Then STOP and report.

---

## PHASE 1 — Landing Page and Public Pages

Read PROJECT_CONTEXT.md. Do ONLY Phase 1.

Build `/`, `/about`, `/courses`, `/courses/python` with real content:
- Navbar: logo, Home, Courses, Practice, About, Login, "Start Learning Free".
- Hero: heading "Learn Python Visually, From Zero." + supporting text ("Confused by programming? Start from zero and understand Python through interactive visualizations, simple Hinglish explanations, and hands-on coding."), CTAs "Start Learning Free" and "Explore How It Works".
- Right side of hero: a small interactive illustration showing Python code, variable boxes, execution steps and an output panel (a lightweight, genuinely animated step-through of a tiny example like `x = 5; y = x + 2; print(y)` — values must match the code).
- How It Works: Learn / Visualize / Practice cards.
- Feature cards: Visual Concept Learning, Step-by-Step Code Execution, Interactive Python Playground, Logic Building, Practice Questions, Beginner Projects, Progress Tracking, Gamified Learning.
- Python roadmap section (from the 17 modules in the curriculum data).
- "Why PyVision" section, final CTA "Your Coding Journey Starts Here.", footer (Logo, About, Courses, Practice, Contact, Privacy Policy, Terms of Service, Copyright).
- `/courses/python` should read from the curriculum data file in `/content/curriculum` (create it with all 17 modules and lesson titles from the context; mark which are available vs coming soon).
- No fake statistics or testimonials.

Done when: pages are polished and responsive, all buttons go somewhere real. STOP and report.

---

## PHASE 2 — Python Playground (Monaco + Pyodide)

Read PROJECT_CONTEXT.md. Do ONLY Phase 2.

Build `/playground`:
- Monaco editor with Python syntax highlighting.
- Pyodide loaded asynchronously inside a **Web Worker**; show loading status and handle initialization failure with a clear error + retry.
- Buttons: Run, Stop (terminates and restarts the worker), Clear, Reset. Keyboard shortcut: Ctrl/Cmd+Enter to run.
- Output panel (stdout) and separate Error panel showing real Python tracebacks in a readable way.
- Execution status indicator (loading / ready / running / finished / error / timed out).
- Execution time limit (e.g. 10s default) with a clear timeout message.
- `input()` support: decide a simple approach (e.g. prompt-based or pre-filled input box), and explain the limitation in the UI.
- Sample programs dropdown (hello world, variables, if-else, loop, function).
- Default code: `print("Welcome to PyVision!")`.
- Create a reusable `usePythonRunner()` hook/service in `/lib/pyodide` — it will be reused by lessons and practice later.
- Add a short note in the UI: code runs in your browser; this is not a full security sandbox.

Done when: real Python code runs, errors show properly, infinite loop `while True: pass` is stopped by timeout without freezing the page. STOP and report.

---

## PHASE 3 — Lesson Architecture + Visualizer Engine + Modules 1–2

Read PROJECT_CONTEXT.md. Do ONLY Phase 3.

1. Build the reusable lesson template (sections A–J) driven by data files in `/content/lessons`.
2. Build the `/learn/python` roadmap page (module list, lesson list, locked/available/coming-soon states from data).
3. Build the visualizer engine:
   - Trace format as defined in PROJECT_CONTEXT.md.
   - Registry so new visualizers plug in.
   - Shared step controls: Previous, Next, Replay, current-line highlight, variables panel, output panel, Hinglish step explanation.
   - Visible label of trace type: "Curated trace" vs "Real execution".
4. Implement Variable Visualizer and Data Type Visualizer (editable values update the visualization — traces generated from the actual edited values, not canned frames).
5. Write FULL lesson content in Hinglish for Module 1 (all 7 lessons) and Module 2 (all 8 lessons): explanation, real-life example, code, step-by-step explanation, quiz, 3–5 exercises, summary.
6. "Try It Yourself" section uses the playground runner from Phase 2.
7. Quizzes are interactive with immediate feedback and explanation.

Done when: `/learn/python/[slug]` works for every Module 1–2 lesson, visualizers are accurate, next/previous lesson navigation works. STOP and report. (If this is too large, tell me and we split it: 3A engine + 1 lesson, 3B remaining content.)

---

## PHASE 4 — More Visualizers + Modules 3–6

Read PROJECT_CONTEXT.md. Do ONLY Phase 4.

1. Add visualizers using the existing engine (no engine rewrites): Input/Output, Operator, Conditional (condition → True/False → chosen branch → output), Loop (each iteration, value of `i`, iteration count, output, completion, Previous/Next/Replay).
2. Write full Hinglish lesson content for Modules 3–6 following the universal lesson template.
3. Verify every curated trace by actually running the code in Pyodide and comparing output to the trace's final output (add a small dev-time check/script).

Done when: all Module 3–6 lessons are complete and accurate. STOP and report.

---

## PHASE 5 — Practice Library and Test-Case Runner

Read PROJECT_CONTEXT.md. Do ONLY Phase 5.

1. `/practice`: filters by difficulty (Easy/Medium/Hard) and topic (Variables, Data Types, Operators, Conditions, Loops, Strings, Lists, Functions). Only show topics that actually have questions; empty topics show an honest empty state.
2. `/practice/[slug]`: title, problem statement, input description, expected output, constraints, example test cases, progressive hints (4 levels), solution explanation (hidden until the student asks), editor.
3. Evaluation: run the student's code against hidden + visible test cases in the Pyodide worker, one test at a time with its own timeout. Show Passed/Failed per test, expected vs actual output, helpful hint on failure, allow retry. Must NOT mark wrong code as correct (test with deliberately wrong solutions).
4. Keep the evaluator code separate from UI components (`/lib/evaluator`).
5. Write at least 5 genuine beginner questions for each topic implemented so far (Variables, Data Types, Operators, Conditions, Loops), with proper test cases.

Done when: correct solutions pass, wrong/empty/hardcoded-output solutions fail. STOP and report.

---

## PHASE 6 — Supabase Auth, Database, RLS (with Demo Mode)

Read PROJECT_CONTEXT.md. Do ONLY Phase 6.

1. Supabase Auth: signup (full name, email, password), login, logout, password reset, session management, protected routes with a login/signup prompt for guests. Proper validation and helpful error messages.
2. SQL migrations in `/supabase/migrations` for: profiles, courses, modules, lessons, questions, submissions, lesson_progress, course_progress, achievements, user_achievements, user_settings — with relationships and indexes.
3. Row Level Security:
   - Users read/update only their own profile, progress, submissions, settings.
   - Public course content is readable by everyone.
   - Users can NOT insert/update/delete their own `user_achievements` directly; awarding happens through a `security definer` function.
   - Content management is admin-only (role check).
   - Auto-create profile via trigger on signup.
4. Seed script for courses/modules/lessons metadata from `/content`.
5. Demo mode when env vars are missing: app still runs, clear honest notice, progress NOT persisted and clearly labelled.
6. Document setup steps in README (create project, run migrations, set env vars). Never expose the service-role key to the frontend.

Done when: real signup/login works with a Supabase project, and the app still runs in demo mode without one. STOP and report, including a short RLS test checklist.

---

## PHASE 7 — Dashboard, Progress, XP, Streaks, Badges

Read PROJECT_CONTEXT.md. Do ONLY Phase 7.

1. Persist lesson completion, quiz results, practice submissions for authenticated users.
2. XP, daily streak, module/course progress computed from real activity only.
3. Badges (awarded via the protected Supabase function): First Step, Variable Explorer, Logic Builder, Loop Master, Python Beginner.
4. `/dashboard`: welcome + name, current course, overall progress, lessons completed, practice solved, streak, XP, badges, recent activity, Continue Learning card, roadmap preview, recommendations. New users see a proper empty state — NO fake numbers.
5. `/achievements`: earned and locked badges with what is required.
6. No fake leaderboard.

Done when: completing a lesson/question visibly updates dashboard and awards the right badge exactly once. STOP and report.

---

## PHASE 8 — Projects, Profile, Settings, AI-Ready Architecture

Read PROJECT_CONTEXT.md. Do ONLY Phase 8.

1. `/projects` + `/projects/[slug]`: Calculator, Number Guessing Game, Simple Quiz, To-Do List, Student Grade Calculator — each with difficulty, concepts used, description, objectives, step-by-step tasks, starter code, expected output, final solution, and an explanation of WHY each part is written.
2. `/profile`: name, email, learning level, completed courses, total XP, achievements.
3. `/settings`: language preference (stored, i18n-ready), notification preferences, account settings; theme = dark (light theme marked "coming soon").
4. AI assistant architecture only: a server-side API route + interface that supports progressive hints and error explanation, reading the key from server env vars. If no key is configured, show an honest "AI assistant not configured" state. No fake chatbot.
5. Admin-ready content architecture notes (document how courses/lessons/questions would be managed and published/unpublished later).

Done when: all routes are real, no dead buttons remain, full app builds cleanly. STOP and report with a final checklist of what is complete and what remains (Modules 7–17 content, arbitrary-code tracing, admin UI).

---

## Bonus: Prompt for the final cleanup pass

Audit the whole app against PROJECT_CONTEXT.md. List (1) dead buttons/placeholders, (2) any fake data, (3) accessibility issues (contrast, keyboard, aria), (4) mobile layout bugs, (5) security issues (secrets, unsafe code execution claims). Fix what you find and report anything you couldn't fix.
