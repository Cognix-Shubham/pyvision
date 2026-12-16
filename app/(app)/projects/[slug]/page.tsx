import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectWorkspaceClient } from "@/components/projects";
import { GUIDED_PROJECTS, getGuidedProjectBySlug } from "@/content/projects";

export function generateStaticParams() {
  return GUIDED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getGuidedProjectBySlug(slug);
  if (project) {
    return {
      title: `${project.title} — Guided Project`,
      description: project.description,
    };
  }
  return { title: "Guided Project" };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getGuidedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectWorkspaceClient project={project} />;
}
