import { SectionHeading } from "@/components/site-shell";
import { education, skills } from "@/src/data/site";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About"
        title="Applied AI engineering, grounded in analytics."
        copy="I build end-to-end intelligent products: workflows that connect models to evidence, APIs, decisions, and people."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">
            My foundation is analytics: ambiguity becomes a measurable question, and a measurable question becomes a defensible decision. That mindset shaped my move from reporting and validation work into applied ML and AI projects where the objective is not just a dashboard, but a decision-support system that can be explained and evaluated.
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-700 dark:text-slate-200">
            I like building systems that live inside the operating reality of a team: governed SQL, evidence-backed recommendations, and models that are judged on how well they hold up against time, leakage risk, and actual business constraints.
          </p>
        </article>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Education</div>
          <div className="mt-5 space-y-5">
            {education.map((item) => (
              <div key={item.title} className="border-b border-slate-200 pb-4 last:border-0 dark:border-slate-800">
                <div className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.school}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{item.period}</div>
                <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-6">
        {Object.entries(skills).map(([group, values]) => (
          <div key={group} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">
              {group === "primary" ? "Programming / Data / BI" : group === "ai" ? "AI engineering" : group === "ml" ? "ML & decision science" : "Backend & infra"}
            </div>
            <div className="flex flex-wrap gap-2">
              {values.map((skill) => (
                <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
