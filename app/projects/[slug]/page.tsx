import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { createPageMetadata } from "@/src/data/metadata";
import { projects } from "@/src/data/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return createPageMetadata({
    title: project?.title ?? "Project",
    description: project?.summaryTechnical ?? "Applied AI engineering project case study by Tejas Parjane.",
    path: `/projects/${slug}`,
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudy project={project} />;
}
