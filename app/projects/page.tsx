import { ProjectsPageContent } from "@/components/projects-page-content";
import { createPageMetadata } from "@/src/data/metadata";

export const metadata = createPageMetadata({
  title: "Projects",
  description: "Applied AI engineering case studies covering AI agents, RAG, agent evaluation and predictive decision systems.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
