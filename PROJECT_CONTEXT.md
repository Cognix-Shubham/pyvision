# PyVision — Project Context (read this before every phase)

## 1. Product
- **Name:** PyVision
- **Tagline:** "See Code. Understand Logic. Build Skills." / "Python Learning, Made Visual."
- **What it is:** An interactive visual Python learning platform for people with ZERO programming knowledge. Not a static tutorial site or landing page — a real educational product.
- **Audience:** absolute beginners, school students, college students, people who struggle with programming logic.
- **Teaching language:** simple conversational **Hinglish** (Hindi + English). Keep Python syntax, keywords and technical terms in English.
  - Example: "Variable ek container ki tarah hota hai jisme hum data store karte hain."
- Build with an i18n-ready architecture (content keyed by language) so English/Hindi switching can be added later.

## 2. Teaching philosophy
Never just show what code to write. Always teach:
1. What the code means  2. Why it is needed  3. How it works internally
4. What happens on each line  5. How to build logic independently  6. How to solve problems without memorizing.

## 3. Tech stack (fixed — do not change without asking)
- Next.js (App Router) + TypeScript
- Tailwind CSS (design tokens below as CSS variables / Tailwind theme)
- Monaco Editor (`@monaco-editor/react`)
- Pyodide running inside a **Web Worker** (never block the UI thread)
- Supabase (Auth + PostgreSQL + RLS) — added in Phase 6
- Framer Motion only for light, purposeful animations
- Lesson/question/project content lives in structured data files (TypeScript/JSON) under `/content`

## 4. Design system
Dark theme by default. Premium SaaS / developer-tool feel, rounded cards, subtle borders, minimal glassmorphism, clear hierarchy.

| Token | Value |
|---|---|
| background | #080B16 |
| background-secondary | #101629 |
| card | #151C30 |
| accent-primary | #8B5CF6 |
| accent-secondary | #3B82F6 |
| success | #22C55E |
| warning | #F59E0B |
| error | #EF4444 |
| text-primary | #F8FAFC |
| text-secondary | #94A3B8 |

- Font: Inter or Geist.
- Required UI states: loading skeletons, empty states, error states, toasts.
- Accessible contrast, keyboard navigation, responsive (desktop sidebar, mobile bottom nav).
- **Avoid:** excessive gradients, too many colors, unnecessary animation, template-looking pages, oversized text everywhere, fake dashboard stats, buttons that do nothing.

## 5. Routes
Public: `/`, `/about`, `/courses`, `/courses/python`, `/login`, `/signup`, `/forgot-password`
Learning: `/learn/python`, `/learn/python/[slug]`, `/playground`, `/practice`, `/practice/[slug]`, `/projects`, `/projects/[slug]`
Student (protected): `/dashboard`, `/profile`, `/achievements`, `/settings`
Guests who open protected pages see a clear login/signup prompt.

## 6. Universal lesson structure
Every lesson page uses ONE reusable template with these sections:
A. Intro (title, module, difficulty, duration, objectives)
B. Simple Hinglish explanation with real-life examples
C. Visual explanation (diagram / animation / interactive element)
D. Code example with syntax highlighting
E. Step-by-step execution (current line, variable values, changes, output, status)
F. Try It Yourself (editor)
G. Quick quiz (MCQ)
H. Practice (3–5 exercises, increasing difficulty)
I. Summary
J. Next lesson navigation

## 7. Visualization engine (core feature)
- Reusable visualizers; each one consumes an **execution trace**:
```json
{
  "steps": [
    {
      "line": 1,
      "code": "age = 18",
      "variables": { "age": { "type": "int", "value": 18 } },
      "output": "",
      "explanation": "Hinglish explanation of this step",
      "status": "running"
    }
  ]
}
```
- Visualizers planned: Variable, Data Type, Input/Output, Operator, Conditional, Loop, List, Function, Recursion (call stack).
- Adding a new visualizer must NOT require rewriting the app (registry/plugin pattern).
- **Honesty rule:** distinguish clearly in the UI between (1) real Python output from Pyodide, (2) supported execution tracing, (3) visualizations available only for curated examples. Never pretend arbitrary user code is accurately traced when it isn't.
- Curated examples use hand-verified traces. Arbitrary-code tracing (e.g. via `sys.settrace`) is a later phase and must be labelled "experimental" / limited to supported constructs.

## 8. Honesty & security rules
- No fake stats, fake progress, fake leaderboards, fake achievements, fake AI chatbot.
- If Supabase env vars are missing → run in clear **demo mode** with an honest setup notice. Do not pretend auth/persistence works.
- If no AI API configured → show an honest "unavailable" state; the rest of the app works.
- Never put secrets / service-role keys in frontend code. Use `.env.example`; never commit real credentials.
- Never run user code on the trusted app server. Pyodide in a Web Worker is browser-side isolation, NOT a complete security sandbox — do not claim otherwise. Set execution timeouts; terminate the worker on timeout/stop.
- Browser-side answer evaluation can be tampered with. Be honest about this in docs; XP/badges must be awarded through a protected Supabase function/RPC (Phase 6–7), never by directly writing to achievement tables from the client.
- Do not collect unnecessary personal data.

## 9. v1 content scope
- Full lesson content: Modules 1–6 (Intro, Variables & Data Types, Input/Output, Operators, Conditionals, Loops).
- Modules 7–17 exist in the curriculum data with metadata and "coming soon" status, using the same reusable lesson architecture. **Do not generate empty/fake lesson pages.**
- Practice: at least 5 genuine beginner questions per implemented topic.
- Projects (v1): Calculator, Number Guessing Game, Simple Quiz, To-Do List, Student Grade Calculator.

## 10. AI assistant (future-ready only)
Architecture only. Progressive hints: Hint 1 conceptual clue → Hint 2 logical direction → Hint 3 specific guidance → Hint 4 solution explanation. Don't dump full answers immediately.

## 11. Working rules for the agent
1. Work on ONE phase at a time (given in the phase prompt). Do not build ahead.
2. Keep code modular, typed, commented where non-obvious.
3. After each phase: run the app/build, fix errors, then STOP.
4. End every phase with a short report: what was built, how to run/test it, what is intentionally not done, any known limitations.
5. Ask before changing the tech stack, design tokens or folder structure.

## 12. Suggested folder structure
```
/app                 routes (App Router)
/components
  /ui                buttons, cards, toasts, skeletons
  /layout            navbar, sidebar, mobile nav, footer
  /visualizers       registry + individual visualizers
  /lesson            lesson template sections
  /playground        editor, output panel, runner
/content
  /curriculum        modules + lesson metadata
  /lessons           lesson content (data files)
  /questions         practice questions + test cases
  /projects          project content
/lib
  /pyodide           worker + runner client
  /supabase          client, server helpers
  /progress          progress/XP logic
/supabase/migrations SQL migrations
.env.example
```
