import { AiTutorClient } from "@/components/ai/AiTutorClient";

export const metadata = {
  title: "AI Tutor — Python Code Mentor",
  description:
    "Interactive Python AI Tutor for beginner diagnostics, traceback help, and progressive step-by-step hints.",
};

export default function AiTutorPage() {
  return <AiTutorClient />;
}
