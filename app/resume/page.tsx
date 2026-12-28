import { createPageMetadata } from "@/src/data/metadata";

export const metadata = createPageMetadata({
  title: "Resume",
  description: "View or download Tejas Parjane's resume for AI Engineer and Applied AI opportunities.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <section className="flex flex-col gap-6 border-b border-slate-200 pb-8 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Resume</h1>
          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            A shareable overview of my experience, projects, and technical skills.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/resume.pdf"
            download="Tejas_Parjane_CV_AI_Engineer.pdf"
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700 dark:bg-white dark:text-slate-900 dark:hover:bg-violet-100"
          >
            Download PDF
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-500 dark:border-slate-700 dark:text-slate-200"
          >
            Open PDF
          </a>
        </div>
      </section>

      <section aria-label="Resume PDF preview" className="mt-8 overflow-hidden border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <iframe
          src="/resume.pdf#view=FitH"
          title="Tejas Parjane resume PDF preview"
          className="h-[80vh] min-h-[32rem] w-full border-0"
        />
      </section>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
        If the preview does not load, <a href="/resume.pdf" target="_blank" rel="noreferrer" className="font-semibold text-violet-700 underline underline-offset-4 dark:text-violet-300">open the PDF directly</a>.
      </p>
    </main>
  );
}
