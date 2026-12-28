import { SectionHeading } from "@/components/site-shell";
import { education, skills } from "@/src/data/site";
import { createPageMetadata } from "@/src/data/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description: "Tejas Parjane is an AI Engineer with 3+ years across analytics, machine learning and applied AI, building intelligent products and AI agents.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About"
        title="AI engineering, grounded in analytics."
        copy="I have 3+ years of experience across data analytics, machine learning and applied AI. I build intelligent applications, AI agents and decision-support products that connect models to practical business workflows."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">
            My foundation is analytics: ambiguity becomes a measurable question, and a measurable question becomes a defensible decision. I have worked across B2B technology accounts, data preparation for machine-learning workflows, and AI product engineering.
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-700 dark:text-slate-200">
            My current focus is applied AI: RAG architectures, agent workflows, predictive systems and backend APIs. I prioritize evaluation, reliable engineering and practical business use over model output alone.
          </p>
        </article>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Education</h2>
          <div className="mt-5 space-y-5">
            {education.map((item) => (
              <div key={item.title} className="border-b border-slate-200 pb-4 last:border-0 dark:border-slate-800">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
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
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">
              {group === "primary" ? "Programming / Data / BI" : group === "ai" ? "AI engineering" : group === "ml" ? "ML & decision science" : "Backend & infra"}
            </h2>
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
