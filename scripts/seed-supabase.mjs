import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { createClient } from "@supabase/supabase-js";
import ts from "typescript";

const ROOT = process.cwd();
const IS_DRY_RUN = process.argv.includes("--dry-run");

function loadDotEnvLocal() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    const val = line.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function loadContentMetadata() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pyvision-seed-"));
  try {
    const tsconfigPath = path.join(ROOT, "tsconfig.json");
    const rawConfig = ts.readConfigFile(tsconfigPath, ts.sys.readFile);
    if (rawConfig.error) {
      throw new Error(
        ts.flattenDiagnosticMessageText(rawConfig.error.messageText, "\n")
      );
    }

    const parsed = ts.parseJsonConfigFileContent(
      {
        ...rawConfig.config,
        compilerOptions: {
          ...rawConfig.config.compilerOptions,
          noEmit: false,
          incremental: false,
          module: "commonjs",
          moduleResolution: "node",
          baseUrl: ROOT,
          outDir: tmpDir,
        },
        include: [
          path.join(ROOT, "content/curriculum/index.ts"),
          path.join(ROOT, "content/questions/index.ts"),
        ],
      },
      ts.sys,
      ROOT
    );

    const program = ts.createProgram(parsed.fileNames, parsed.options);
    const emitResult = program.emit();
    const diagnostics = ts
      .getPreEmitDiagnostics(program)
      .concat(emitResult.diagnostics);

    if (diagnostics.length > 0) {
      const msg = diagnostics
        .map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"))
        .join("\n");
      throw new Error(`TypeScript compilation failed:\n${msg}`);
    }

    const require = createRequire(import.meta.url);
    const Module = require("node:module");
    const originalResolve = Module._resolveFilename;
    Module._resolveFilename = function (request, parent, isMain, options) {
      if (request.startsWith("@/")) {
        const mapped = path.join(tmpDir, request.slice(2));
        return originalResolve.call(this, mapped, parent, isMain, options);
      }
      return originalResolve.call(this, request, parent, isMain, options);
    };

    const { COURSES_CATALOG, PYTHON_CURRICULUM_MODULES } = require(
      path.join(tmpDir, "content/curriculum/index.js")
    );
    const { ALL_PRACTICE_QUESTIONS } = require(
      path.join(tmpDir, "content/questions/index.js")
    );

    return { COURSES_CATALOG, PYTHON_CURRICULUM_MODULES, ALL_PRACTICE_QUESTIONS };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function main() {
  loadDotEnvLocal();
  const { COURSES_CATALOG, PYTHON_CURRICULUM_MODULES, ALL_PRACTICE_QUESTIONS } =
    loadContentMetadata();

  const totalLessons = PYTHON_CURRICULUM_MODULES.reduce(
    (sum, mod) => sum + mod.lessons.length,
    0
  );

  if (IS_DRY_RUN) {
    console.log(
      `[DRY RUN] Ready to seed ${COURSES_CATALOG.length} course(s), ${PYTHON_CURRICULUM_MODULES.length} module(s), ${totalLessons} lesson(s), and ${ALL_PRACTICE_QUESTIONS.length} practice question(s).`
    );
    return;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (
    !supabaseUrl ||
    !serviceRoleKey ||
    supabaseUrl.includes("your-project-id") ||
    serviceRoleKey.includes("your-service-role-key")
  ) {
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.\n" +
        "Set both in .env.local (never prefix SUPABASE_SERVICE_ROLE_KEY with NEXT_PUBLIC_)."
    );
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // 1. Upsert courses
  const courseRows = COURSES_CATALOG.map((course, idx) => ({
    slug: course.slug,
    title: course.title,
    subtitle: course.subtitle,
    description: course.description,
    language: course.language,
    level: course.level,
    status: course.status,
    is_published: true,
    sort_order: idx + 1,
  }));

  const { data: insertedCourses, error: courseErr } = await supabase
    .from("courses")
    .upsert(courseRows, { onConflict: "slug" })
    .select("id, slug");

  if (courseErr) throw courseErr;

  const pythonCourse = insertedCourses.find((c) => c.slug === "python");
  if (!pythonCourse) {
    throw new Error("Python course row was not returned after upsert.");
  }

  // 2. Upsert modules
  const moduleRows = PYTHON_CURRICULUM_MODULES.map((mod) => ({
    course_id: pythonCourse.id,
    module_number: mod.id,
    slug: mod.slug,
    title: mod.title,
    hinglish_tagline: mod.hinglishTagline,
    description: mod.description,
    difficulty: mod.difficulty,
    estimated_hours: mod.estimatedHours,
    status: mod.status,
    is_published: true,
  }));

  const { data: insertedModules, error: modErr } = await supabase
    .from("modules")
    .upsert(moduleRows, { onConflict: "slug" })
    .select("id, slug, module_number");

  if (modErr) throw modErr;

  const moduleIdBySlug = new Map(insertedModules.map((m) => [m.slug, m.id]));

  // 3. Upsert lessons
  const lessonRows = PYTHON_CURRICULUM_MODULES.flatMap((mod) => {
    const moduleId = moduleIdBySlug.get(mod.slug);
    return mod.lessons.map((lesson, index) => ({
      module_id: moduleId,
      slug: lesson.slug,
      lesson_number: `${mod.id}.${index + 1}`,
      title: lesson.title,
      hinglish_summary: lesson.hinglishSummary,
      duration_minutes: lesson.durationMinutes,
      visualizer_type: lesson.visualizerType,
      sort_order: index + 1,
      is_published: true,
    }));
  });

  const { error: lessonErr } = await supabase
    .from("lessons")
    .upsert(lessonRows, { onConflict: "slug" });

  if (lessonErr) throw lessonErr;

  // 4. Upsert practice questions metadata
  const questionRows = ALL_PRACTICE_QUESTIONS.map((q) => ({
    slug: q.slug,
    title: q.title,
    topic: q.topic,
    difficulty: q.difficulty,
    short_description: q.shortDescription,
    is_published: true,
  }));

  const { error: questionErr } = await supabase
    .from("questions")
    .upsert(questionRows, { onConflict: "slug" });

  if (questionErr) throw questionErr;

  console.log(
    `Seeded ${courseRows.length} course(s), ${moduleRows.length} module(s), ${lessonRows.length} lesson(s), and ${questionRows.length} practice question(s).`
  );
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
