import Link from "next/link";
import { SectionHeading } from "@/components/site-shell";
import { siteConfig } from "@/src/data/site";
import { createPageMetadata } from "@/src/data/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Contact Tejas Parjane about full-time AI Engineer, Applied AI Engineer and AI product engineering opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let’s build something useful."
        copy="I’m focused on full-time AI engineering opportunities, building products and agents that solve practical business problems."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <a href={`mailto:${siteConfig.email}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Email</div>
          <div className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">{siteConfig.email}</div>
          <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">Quickest way to start a conversation.</div>
        </a>

        <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">Phone</div>
          <div className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">{siteConfig.phone}</div>
          <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">Call or save my contact details.</div>
        </a>

        <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">LinkedIn</div>
          <div className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">linkedin.com/in/tejas-parjane</div>
          <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">Professional updates and project context.</div>
        </a>

        <a href={siteConfig.github} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">GitHub</div>
          <div className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">github.com/tejas-parjane</div>
          <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">Code, evaluation notes, and product artifacts.</div>
        </a>

        <a href={siteConfig.x} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">X</div>
          <div className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">@tejasparjane</div>
          <div className="mt-3 text-sm text-slate-600 dark:text-slate-300">Short-form work and thinking in public.</div>
        </a>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href={`mailto:${siteConfig.email}?subject=Portfolio%20Inquiry`} className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
          Email Tejas
        </a>
        <Link href="/projects" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          Browse project work
        </Link>
      </div>
    </main>
  );
}
