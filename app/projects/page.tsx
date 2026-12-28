"use client";

import { useMemo, useState } from "react";
import { ProjectCard, ProjectFilter, SectionHeading, useReadingMode } from "@/components/site-shell";
import { projects } from "@/src/data/site";

const orderedProjects = [...projects].sort((a, b) => {
  const order = ["revenueops-agent", "bi-rag-agent", "agentci", "attention-os", "jaheeratech"];
  const aIndex = order.indexOf(a.slug);
  const bIndex = order.indexOf(b.slug);
  return (aIndex === -1 ? order.length : aIndex) - (bIndex === -1 ? order.length : bIndex);
});

export default function ProjectsPage() {
  const { mode } = useReadingMode();
  const [filter, setFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    if (filter === "All") return orderedProjects;
    if (filter === "AI agents") {
      return orderedProjects.filter((project) => project.tags.some((tag) => /agent|langgraph/i.test(tag)));
    }
    if (filter === "ML") {
      return orderedProjects.filter((project) => project.tags.some((tag) => tag.toLowerCase().includes("ml") || tag.toLowerCase().includes("prediction") || tag.toLowerCase().includes("random") || tag.toLowerCase().includes("churn")));
    }
    if (filter === "Forecasting") {
      return orderedProjects.filter((project) => project.domain.toLowerCase().includes("forecast") || project.tags.some((tag) => tag.toLowerCase().includes("forecast")));
    }
    if (filter === "LLM/RAG") {
      return orderedProjects.filter((project) => project.domain.toLowerCase().includes("llm") || project.tags.some((tag) => tag.toLowerCase().includes("llm") || tag.toLowerCase().includes("rag")));
    }
    if (filter === "Ads & analytics") {
      return orderedProjects.filter((project) => project.domain.toLowerCase().includes("advertising") || project.tags.some((tag) => /ads|analytics/i.test(tag)));
    }
    return orderedProjects.filter((project) => project.domain.toLowerCase().includes("tool") || project.tags.some((tag) => tag.toLowerCase().includes("cli") || tag.toLowerCase().includes("testing")));
  }, [filter]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Projects"
        title="Intelligent products, engineered end to end."
        copy="Explore the problem, architecture, implementation, verification, limitations, and source for each project. No demo is presented as proof of production readiness."
      />

      <div className="mb-8">
        <ProjectFilter onChange={setFilter} active={filter} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} reading={mode} />
        ))}
      </div>
    </main>
  );
}
