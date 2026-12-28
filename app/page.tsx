import Link from "next/link";
import { HomeHeroSubline, HomePageStats, OpenToList, ProjectCard, WhatIHaveBuiltList } from "@/components/site-shell";
import { featuredProjectOrder, projects, siteConfig } from "@/src/data/site";

export default function Home() {
  const featured = featuredProjectOrder
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <section className="py-10 lg:py-16">
        <div className="max-w-4xl">
          <div className="mb-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              {siteConfig.location}
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-slate-900 dark:text-white sm:text-5xl lg:text-[4rem]">
            I build AI systems that do more than generate answers.
          </h1>

          <p className="mt-5 text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-200">
            AI Engineer <span aria-hidden="true">·</span> Applied AI <span aria-hidden="true">·</span> AI Product Engineering
          </p>

          <HomeHeroSubline />

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
            <Link href="/projects/revenueops-agent" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700 dark:bg-white dark:text-slate-900 dark:hover:bg-violet-100">
              Explore RevenueOps Agent
            </Link>
            <Link href="/contact" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-500 dark:border-slate-700 dark:text-slate-200">
              Get in touch
            </Link>
            <Link href="/resume" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-500 dark:border-slate-700 dark:text-slate-200">
              View resume
            </Link>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="px-1 py-3 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-violet-700 dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-violet-300">GitHub</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="px-1 py-3 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-violet-700 dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-violet-300">LinkedIn</a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {["Python", "LangGraph", "RAG", "FastAPI", "LLM Evaluation"].map((chip) => (
              <span key={chip} className="rounded-sm border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Selected outcomes" className="border-y border-slate-200 py-6 dark:border-slate-800">
        <HomePageStats />
      </section>

      <section className="py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">Selected work</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Engineering case studies: architecture, verification, and honest limits.</p>
          </div>
          <Link href="/projects" className="shrink-0 text-sm font-semibold text-violet-700 underline decoration-violet-300 underline-offset-4 hover:text-violet-600 dark:text-violet-300 dark:decoration-violet-700">
            All projects →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 py-14 dark:border-slate-800">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">How I work</h2>
        <div className="mt-7 grid gap-7 md:grid-cols-3">
          <p className="text-sm leading-7 text-slate-700 dark:text-slate-300"><strong className="text-slate-900 dark:text-white">Evidence first.</strong> Answers cite sources; recommendations begin with data, not guesswork.</p>
          <p className="text-sm leading-7 text-slate-700 dark:text-slate-300"><strong className="text-slate-900 dark:text-white">No leakage.</strong> Features are computed before the prediction point, with chronological splits.</p>
          <p className="text-sm leading-7 text-slate-700 dark:text-slate-300"><strong className="text-slate-900 dark:text-white">Guardrails over magic.</strong> Governed SQL, deterministic decision rules, and release gates.</p>
        </div>
      </section>

      <section className="grid gap-10 border-y border-slate-200 py-12 dark:border-slate-800 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Currently</h2>
          <div className="mt-5 space-y-4">
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">JaheeraTech</div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">Advertising intelligence for Meta Ads · In development</div>
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">MBA Data Science</div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">Amity University Online · MBA Data Science · CGPA 7.88/10</div>
            </div>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">What I build</h2>
            <div className="mt-4"><WhatIHaveBuiltList /></div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Open to</h2>
            <div className="mt-4"><OpenToList /></div>
          </div>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-5 py-12 sm:flex-row sm:items-center">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Have a problem that needs an intelligent system?</h2>
        <Link href="/contact" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700 dark:bg-white dark:text-slate-900 dark:hover:bg-violet-100">
          Get in touch
        </Link>
      </section>
    </main>
  );
}
