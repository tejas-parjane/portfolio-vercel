import { SectionHeading } from "@/components/site-shell";
import { experience } from "@/src/data/site";
import { createPageMetadata } from "@/src/data/metadata";

export const metadata = createPageMetadata({
  title: "Experience",
  description: "Professional experience in AI product engineering, data analytics and machine-learning data preparation.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Experience"
        title="From analytics operations to applied AI systems."
        copy="Experience across freelance AI product engineering, B2B data analytics and machine-learning data preparation."
      />

      <div className="space-y-6">
        {experience.map((role) => (
          <article key={`${role.company}-${role.period}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">{role.company}</div>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{role.role}</h2>
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                {role.period} · {role.location}
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">{role.description}</p>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">What changed because of my work</div>
              <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{role.whatChanged}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {role.stack.map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
