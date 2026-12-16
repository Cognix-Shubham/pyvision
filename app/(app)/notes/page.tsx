import { NotesWorkspaceClient } from "@/components/notes/NotesWorkspaceClient";

export const metadata = {
  title: "My Notes — Python Study Notebook",
  description:
    "Personal markdown and Python snippet notebook saved automatically in your learning workspace.",
};

export default function NotesPage() {
  return <NotesWorkspaceClient />;
}
