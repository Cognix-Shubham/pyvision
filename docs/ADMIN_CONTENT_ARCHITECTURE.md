# Admin-Ready Content Management Architecture

PyVision is structured so **curriculum authoring** (`/content`) and **database visibility/publishing** (`Supabase + RLS`) cleanly support a future Admin CMS (`/admin`) without rewriting student routes or database security rules.

---

## 1. Dual-Layer Content Model

1. **Typed Source-of-Truth (`/content`):**
   - `content/curriculum/python.ts` defines all 17 modules, 78 planned lesson entries, difficulty tags, estimated hours, and `status` (`'available' | 'coming-soon'`).
   - `content/lessons/module1.ts`–`module6.ts` hold full structured lesson objects (objectives, explanation, visual config, execution traces, quiz, exercises, summary).
   - `content/questions/*.ts` hold practice problems with sample & hidden test cases and 4 progressive hint levels.
   - `content/projects/projects.ts` holds guided beginner projects with steps, starter code, expected outputs, and part-by-part rationale.

2. **Database Metadata Layer (`supabase/migrations/001_initial_schema.sql`):**
   - Mirrors `courses`, `modules`, `lessons`, `questions`, and `achievements`.
   - Synced cleanly via `scripts/seed-supabase.mjs` (`npm run seed:supabase`).
   - Every content table has a `status` (`'available' | 'coming-soon'`) and/or **`is_published boolean not null default true`** flag.

---

## 2. How Publishing & Unpublishing Works

- **Public & Student Read Policy (`002_rls_and_functions.sql`):**
  ```sql
  create policy "Public can view published courses"
    on public.courses for select
    using (is_published = true or public.is_admin());
  ```
  The same `is_published = true or public.is_admin()` pattern applies to `modules`, `lessons`, and `questions`.
  - Regular learners and guests ONLY see rows where `is_published = true`.
  - Authenticated admins (`profiles.role = 'admin'`) can read **unpublished drafts** (`is_published = false`) alongside published items.

- **Admin-Only Mutation Policy (`002_rls_and_functions.sql`):**
  ```sql
  create policy "Admins manage lessons"
    on public.lessons for all
    using (public.is_admin())
    with check (public.is_admin());
  ```
  Only users whose `profiles.role = 'admin'` can `INSERT`, `UPDATE`, or `DELETE` courses, modules, lessons, questions, and achievements.

- **Privilege Escalation Protection:**
  - Trigger `trg_prevent_profile_role_escalation` raises an exception if a non-admin attempts `UPDATE profiles SET role = 'admin'`.
  - Granting admin access happens out-of-band via the Supabase Dashboard / SQL Editor with service privileges, never via signup or client mutations.

---

## 3. Adding a Future Admin UI (`/admin/*`)

When adding an Admin CMS later:

1. **Route Guard:** Protect `/admin/*` using a server guard checking `profile?.role === 'admin'`.
2. **Draft / Publish Toggle:** Update `is_published` (`true`/`false`) or `status` (`'available'`/`'coming-soon'`) directly via the authenticated admin Supabase client—RLS automatically validates `public.is_admin()`.
3. **Full Lesson Body Storage (Optional Extension):** Add a `content_json jsonb` column on `public.lessons` / `public.questions` when migrating from static `/content` TypeScript files to full DB-driven editing, while keeping `/learn/python/[slug]` and `/practice/[slug]` rendering through the exact same `LessonTemplate` and `PracticeProblemClient` UI components.
