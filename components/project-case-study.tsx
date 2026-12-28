"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/src/data/site";
import { useReadingMode } from "@/components/site-shell";

export function ProjectCaseStudy({ project }: { project: Project }) {
  const { mode } = useReadingMode();
  const problem = mode === "technical" ? project.problemTechnical : project.problemBusiness;
  const results = mode === "technical" ? project.resultsTechnical : project.resultsBusiness;
  const engineering = project.engineering ?? results;
  const limitations = project.limitations ?? [project.scope];

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">{project.year} · {project.domain}</div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-sky-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">{project.status}</span>
          {project.synthetic ? (
            <span className="rounded-full border border-slate-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600 dark:border-slate-700 dark:text-slate-300">Synthetic data</span>
          ) : null}
        </div>
      </div>

      <p className="max-w-3xl text-xl leading-8 text-slate-700 dark:text-slate-200">
        {mode === "technical" ? project.summaryTechnical : project.summaryBusiness}
      </p>

      <div className="mt-8 border-y border-slate-200 py-4 text-sm leading-6 text-slate-700 dark:border-slate-800 dark:text-slate-200">
        <strong className="text-slate-900 dark:text-white">Scope · </strong>{project.scope}
      </div>

      {project.slug === "revenueops-agent" ? (
        <section aria-labelledby="product-preview-heading" className="mt-10 border-t border-slate-200 pt-5 dark:border-slate-800">
          <h2 id="product-preview-heading" className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">
            Product preview
          </h2>
          <figure className="mt-4">
            <a
              href="/projects/revenueops-overview.png"
              target="_blank"
              rel="noreferrer"
              aria-label="Open the RevenueOps Agent overview screenshot at full size"
              className="block overflow-hidden border border-slate-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 dark:border-slate-800 dark:focus-visible:outline-violet-300"
            >
              <Image
                src="/projects/revenueops-overview.png"
                alt="RevenueOps Agent overview dashboard with pipeline metrics, neglected opportunities, and recent activity"
                width={1365}
                height={654}
                unoptimized
                sizes="(max-width: 1023px) 100vw, 960px"
                className="block h-auto w-full"
              />
            </a>
            <figcaption className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Overview from the live demo. The shared workspace uses seeded sample data and mock integrations by default.
            </figcaption>
          </figure>
        </section>
      ) : null}

      <div className="mt-10 space-y-10">
        <section className="border-t border-slate-200 pt-5 dark:border-slate-800">
          <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Problem</h2>
              <p className="mt-4 text-base leading-7 text-slate-700 dark:text-slate-200">{problem}</p>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Architecture</h2>
              <div className="mt-4 border border-slate-200 bg-slate-100 p-6 font-mono text-sm leading-7 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                {project.approach}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 pt-5 dark:border-slate-800">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Engineering</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-slate-700 dark:text-slate-200">
            {engineering.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.8em] h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-10 border-t border-slate-200 pt-5 dark:border-slate-800">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Key decisions</h2>
        <ul className="mt-4 space-y-3 text-base leading-7 text-slate-700 dark:text-slate-200">
          {project.decisions.map((decision) => (
            <li key={decision} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.8em] h-1 w-1 shrink-0 rounded-full bg-slate-500" />
              <span>{decision}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-slate-200 pt-5 dark:border-slate-800">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Evaluation</h2>
        <div className="mt-4 overflow-x-auto border-y border-slate-200 dark:border-slate-800">
          <table className="min-w-full text-left text-sm text-slate-700 dark:text-slate-200">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="pb-3 pr-4 font-semibold">Metric</th>
                <th className="pb-3 pr-4 font-semibold">Method</th>
                <th className="pb-3 font-semibold">Scope</th>
              </tr>
            </thead>
            <tbody>
              {project.evaluation.map((item) => (
                <tr key={item.metric}>
                  <td className="py-3 pr-4 align-top font-medium text-slate-900 dark:text-white">{item.metric}</td>
                  <td className="py-3 pr-4 align-top">{item.method}</td>
                  <td className="py-3 align-top">{item.interpretation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 border-t border-slate-200 pt-5 dark:border-slate-800">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Results</h2>
        <ul className="mt-4 space-y-3 text-base leading-7 text-slate-700 dark:text-slate-200">
          {results.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.8em] h-1 w-1 shrink-0 rounded-full bg-slate-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section className="border-t border-slate-200 pt-5 dark:border-slate-800">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Limitations</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-slate-700 dark:text-slate-200">
            {limitations.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.8em] h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-slate-200 pt-5 dark:border-slate-800">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Stack</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="border border-slate-200 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-600 dark:border-slate-700 dark:text-slate-300">
                {item}
              </span>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        {project.github ? (
          <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">Source repository</a>
        ) : null}
        {project.demo ? (
          <a href={project.demo} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">Live demo</a>
        ) : null}
        <Link href="/projects" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">Back to projects</Link>
      </div>
    </main>
  );
}
