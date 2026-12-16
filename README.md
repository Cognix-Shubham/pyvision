<div align="center">

# PyVision

### See Code. Understand Logic. Build Skills.

An interactive, visual Python learning platform built for learners starting from zero — featuring step-by-step execution visualizers, an in-browser Pyodide Python runtime, progressive practice challenges, guided mini-projects, and Supabase cloud progress tracking.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Pyodide](https://img.shields.io/badge/Pyodide-In--Browser_Python-3776AB?logo=python&logoColor=white)](https://pyodide.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_&_Postgres-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)

<!-- Replace with your deployed Vercel URL once live -->
**[Live Demo on Vercel](https://your-pyvision-app.vercel.app)** · **[Curriculum Roadmap](#-curriculum-coverage)** · **[Setup Guide](#-getting-started-locally)**

</div>

---

## Key Highlights

- **17 Unlocked Modules (`78` Interactive Lessons):** Structured learning path from Python basics and variables to recursion, call-stack frames, error handling, file I/O, OOP, and problem-solving patterns.
- **Step-by-Step Visual Execution Traces:** Line-by-line state inspection showing variables, outputs, and execution flow alongside Hinglish-friendly explanations.
- **467 Practice & Debug Challenges:** Real in-browser Pyodide test-case grading across Easy, Medium, and Hard levels (including sample & hidden tests, progressive 4-level hints, and per-module `#01`–`#N` numbering).
- **In-Browser Python Playground (`Pyodide` Web Worker):** Safe client-side Python execution with `stdin` support, timeouts, and zero server compute cost for user code.
- **9 Guided Projects:** Step-by-step hands-on mini apps inside the workspace.
- **Cloud Progress, XP, Streaks & Achievements:** Powered by Supabase Auth, PostgreSQL, Row Level Security (RLS), and atomic RPC progress tracking (with graceful Demo Mode fallback when env vars are omitted).
- **Optional AI Study Assistant:** Server-side route (`/api/ai-assistant`) supporting Gemini or OpenAI keys without ever exposing secrets to the browser.

---

## Curriculum Coverage

| Phase | Modules | Focus Areas |
| :--- | :--- | :--- |
| **Phase 01** | Modules 1–4 | Programming Basics, Variables & Types, Input/Output, Operators |
| **Phase 02** | Modules 5–8 | Conditionals, Loops & Patterns, Strings, Lists |
| **Phase 03** | Modules 9–13 | Tuples & Sets, Dictionaries, Functions, Scope & Modules, Recursion & Call Stack |
| **Phase 04** | Modules 14–17 | Error Handling & Debugging, File Handling, OOP, Problem Solving & Logic Patterns |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router) + React 19 + TypeScript |
| **Styling & UI** | Tailwind CSS v4 + Lucide Icons |
| **Code Editor** | Monaco Editor (`@monaco-editor/react`) |
| **Python Runtime** | Pyodide (WebAssembly Python inside a dedicated Web Worker) |
| **Auth & Database** | Supabase (Auth, PostgreSQL, Row Level Security, RPCs) |
| **Deployment** | Vercel |

---

## Screenshots

> Tip: Add screenshots from your running app into a `public/screenshots/` folder and link them below!

```md
![PyVision Landing](public/screenshots/home.png)
![Visual Lesson Trace](public/screenshots/lesson-visualizer.png)
![Practice IDE](public/screenshots/practice.png)
```

---

## Getting Started Locally

### 1. Clone & Install

```bash
git clone https://github.com/Cognix-Shubham/pyvision.git
cd pyvision
npm install
```

### 2. Run in Demo Mode (No Supabase Required)

Without environment variables, PyVision runs in **Demo Mode** — all lessons, visualizers, `/playground`, and `/practice` Pyodide test grading work immediately in the browser:

```bash
npm run dev
```

Open `http://localhost:3000`.

---

## Connecting Supabase (Auth, Database & RLS)

1. Create a project at [supabase.com](https://supabase.com).
2. Run all SQL migrations in `supabase/migrations/` in numeric order inside the Supabase SQL Editor:
   - `001_initial_schema.sql`
   - `002_rls_and_functions.sql`
   - `003_seed_achievements.sql`
   - `004_phase7_progress_rpc.sql`
   - `005_extended_achievements.sql`
   - `005_theme_preference.sql`
   - `006_data_api_grants.sql`
3. In **Authentication -> URL Configuration**, configure:
   - **Site URL:** `http://localhost:3000` (and update to your Vercel URL in production)
   - **Redirect URLs:** `http://localhost:3000/auth/callback` and `https://<your-app>.vercel.app/auth/callback`
4. Copy `.env.example` to `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

> **Security note:** Never commit `.env.local` and never prefix `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, or `OPENAI_API_KEY` with `NEXT_PUBLIC_`.

5. Seed courses, modules, lessons, and practice metadata to Supabase:

```bash
npm run seed:supabase
```

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com) -> **Add New Project**.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (and optional `GEMINI_API_KEY` / `OPENAI_API_KEY`) under **Environment Variables**.
4. Deploy and add `https://<your-vercel-domain>.vercel.app/auth/callback` to Supabase **Redirect URLs**.

---

## Verification Scripts

```bash
npm run verify:traces    # Verifies all 78 curated lesson traces against Pyodide output
npm run verify:practice  # Runs all 467 practice questions + negative tests in Pyodide
npm run lint             # ESLint checks
npm run build            # Production Next.js build
```
