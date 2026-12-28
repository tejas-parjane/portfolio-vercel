"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useSyncExternalStore } from "react";
import type { ReadingMode, Project } from "@/src/data/site";
import { homeBullets, projectCategories, siteConfig, stats } from "@/src/data/site";

const ReadingContext = createContext<{ mode: ReadingMode; setMode: (value: ReadingMode | ((previous: ReadingMode) => ReadingMode)) => void }>({
  mode: "technical",
  setMode: () => undefined,
});

const readingModeEvent = "portfolio-reading-mode-change";

function getReadingMode(): ReadingMode {
  const saved = window.localStorage.getItem("reading-mode");
  return saved === "business" ? "business" : "technical";
}

function subscribeReadingMode(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(readingModeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(readingModeEvent, onChange);
  };
}

export function ReadingProvider({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(subscribeReadingMode, getReadingMode, (): ReadingMode => "technical");
  const setMode = (value: ReadingMode | ((previous: ReadingMode) => ReadingMode)) => {
    const next = typeof value === "function" ? value(getReadingMode()) : value;
    window.localStorage.setItem("reading-mode", next);
    window.dispatchEvent(new Event(readingModeEvent));
  };

  return <ReadingContext.Provider value={{ mode, setMode }}>{children}</ReadingContext.Provider>;
}

export function useReadingMode() {
  return useContext(ReadingContext);
}

const navItems = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="relative z-30 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111113]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Tejas.
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={item.href === "/contact"
                ? "rounded-full bg-slate-900 px-4 py-2 text-white transition-colors hover:bg-violet-700 dark:bg-white dark:text-slate-900 dark:hover:bg-violet-100"
                : pathname === item.href
                  ? "text-slate-900 dark:text-white"
                  : "transition-colors hover:text-slate-900 dark:hover:text-white"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <ReadingToggle />
          <ThemeToggle />
        </div>
      </div>
      <details className="mobile-menu group border-t border-slate-200 px-4 py-2 md:hidden dark:border-slate-800">
        <summary className="mx-auto flex min-h-11 max-w-6xl cursor-pointer list-none items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Menu</span>
          <span aria-hidden="true" className="menu-indicator text-lg leading-none group-open:rotate-45">+</span>
        </summary>
        <div className="mobile-menu-panel">
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-6xl gap-1 overflow-hidden pb-2 pt-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="rounded-lg px-3 py-3 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </details>
    </header>
  );
}

export function ReadingToggle() {
  const { mode, setMode } = useReadingMode();

  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-700 transition hover:border-slate-400 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-500"
      aria-pressed={mode === "business"}
      aria-label="Business-friendly project copy"
      onClick={() => setMode((current) => (current === "technical" ? "business" : "technical"))}
    >
      <span>{mode === "technical" ? "Technical" : "Business"}</span>
    </button>
  );
}

export function ThemeToggle() {
  const transitionTimer = useRef<number | null>(null);
  const theme = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      window.addEventListener("storage", onChange);
      window.addEventListener("portfolio-theme-change", onChange);
      media.addEventListener("change", onChange);
      return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener("portfolio-theme-change", onChange);
        media.removeEventListener("change", onChange);
      };
    },
    () => {
      const saved = window.localStorage.getItem("theme-preference");
      return saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    },
    () => "light",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const setTheme = (next: "light" | "dark") => {
    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
    }
    document.documentElement.classList.add("theme-transition");
    window.localStorage.setItem("theme-preference", next);
    window.dispatchEvent(new Event("portfolio-theme-change"));
    transitionTimer.current = window.setTimeout(() => {
      document.documentElement.classList.remove("theme-transition");
      transitionTimer.current = null;
    }, 220);
  };

  return (
    <button
      type="button"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 1.75v2M10 16.25v2M18.25 10h-2M3.75 10h-2m14.08-5.83-1.42 1.42M5.59 14.41l-1.42 1.42m11.66 0-1.42-1.42M5.59 5.59 4.17 4.17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <path d="M16.8 12.35A7.15 7.15 0 0 1 7.65 3.2a7.25 7.25 0 1 0 9.15 9.15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

export function HomeHeroSubline() {
  const { mode } = useReadingMode();
  return (
    <p key={mode} className="reading-copy mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
      {mode === "technical"
        ? "I engineer intelligent applications, AI agents, and decision systems that connect models with real business workflows."
        : "I build AI products that connect useful recommendations to business workflows, with people in control of important actions."}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="mb-8 space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{eyebrow}</p>
      <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h1>
      {copy ? <p className="max-w-2xl text-base text-slate-600 dark:text-slate-300">{copy}</p> : null}
    </div>
  );
}

export function StatTile({ value, label, scope }: { value: string; label: string; scope: string }) {
  return (
    <div className="border-l border-slate-200 py-2 pl-4 first:border-0 first:pl-0 dark:border-slate-700">
      <div className="font-mono text-2xl font-medium tabular-nums text-slate-900 dark:text-white">{value}</div>
      <div className="mt-2 text-sm leading-5 text-slate-700 dark:text-slate-200">{label}</div>
      <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">{scope}</div>
    </div>
  );
}

function ProjectCover({ project }: { project: Project }) {
  if (project.slug === "revenueops-agent") {
    return (
      <div className="relative h-36 overflow-hidden border-b border-slate-200 bg-[#1b1712] dark:border-slate-800">
        <Image
          src="/projects/revenueops-overview.png"
          alt="RevenueOps Agent overview dashboard with pipeline metrics and recent activity"
          width={1365}
          height={654}
          unoptimized
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  const stages = project.slug === "attention-os"
    ? ["Features", "Model", "Decision"]
    : project.slug === "forecasting-engine"
      ? ["History", "Forecast", "Action"]
      : project.slug === "revenueops-agent"
        ? ["Investigate", "Approve", "Verify"]
        : project.slug === "jaheeratech"
          ? ["Campaigns", "Compare", "Decide"]
          : ["Question", "Evidence", "Answer"];

  return (
    <div role="img" aria-label={`${project.title} workflow diagram: ${stages.join(" to ")}`} className="relative flex h-36 items-center justify-center overflow-hidden border-b border-slate-200 bg-[#ece8e1] px-5 dark:border-slate-800 dark:bg-[#222226]">
      <svg aria-hidden="true" viewBox="0 0 340 112" className="h-full w-full max-w-[340px]">
        <path d="M58 56h78m68 0h78" stroke="currentColor" className="text-slate-400 dark:text-slate-600" strokeWidth="1.5" strokeDasharray="4 5" />
        {[58, 170, 282].map((x, index) => (
          <g key={stages[index]}>
            <rect x={x - 37} y="35" width="74" height="42" rx="8" fill="var(--background)" stroke="currentColor" className="text-slate-300 dark:text-slate-600" />
            <circle cx={x - 24} cy="48" r="3" fill="var(--accent)" />
            <text x={x} y="62" textAnchor="middle" fill="currentColor" className="text-slate-700 dark:text-slate-200" fontSize="10" fontFamily="sans-serif">{stages[index]}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ProjectCard({ project, reading }: { project: Project; reading?: ReadingMode }) {
  const { mode } = useReadingMode();
  const resolvedReading = reading ?? mode;
  const summary = resolvedReading === "technical" ? project.summaryTechnical : project.summaryBusiness;
  const statusClass =
    project.status === "Live"
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
      : project.status === "Completed"
        ? "bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300"
        : project.status === "Early alpha"
          ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
          : "bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300";

  return (
    <article className="project-card group flex h-full flex-col border-t-2 border-slate-900 bg-white dark:border-slate-200 dark:bg-[#18181b]">
      <ProjectCover project={project} />
      <div className="flex flex-1 flex-col px-5 py-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${statusClass}`}>
            {project.status}
          </span>
          {project.synthetic ? (
            <span className="rounded-full border border-slate-300 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600 dark:border-slate-700 dark:text-slate-300">
              Synthetic data
            </span>
          ) : null}
        </div>
        <div className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
          {project.year} · {project.domain}
        </div>
        <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
        <p key={resolvedReading} className="reading-copy mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-sm bg-slate-100 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-4 border-t border-slate-200 pt-3 text-xs leading-5 text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <span className="font-semibold text-slate-800 dark:text-slate-100">Scope · </span>{project.scope}
        </div>
        <div className="mt-5 flex items-center gap-4 pt-1 text-sm font-semibold">
          <Link href={`/projects/${project.slug}`} className="text-violet-700 underline decoration-violet-300 underline-offset-4 hover:text-violet-600 dark:text-violet-300 dark:decoration-violet-700">
            Read case study
          </Link>
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-slate-900 dark:text-slate-300 dark:decoration-slate-600 dark:hover:text-white">
              Source
            </a>
          ) : null}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-slate-900 dark:text-slate-200 dark:decoration-slate-600 dark:hover:text-white">
              Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function HomePageStats() {
  return (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-0">
      {stats.map((stat) => (
        <StatTile key={stat.label} value={stat.value} label={stat.label} scope={stat.scope} />
      ))}
    </div>
  );
}

export function WhatIHaveBuiltList() {
  return (
    <ul className="space-y-3 text-slate-700 dark:text-slate-300">
      {homeBullets.build.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-1 h-2.5 w-2.5 rounded-full bg-violet-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function OpenToList() {
  return (
    <ul className="space-y-3 text-slate-700 dark:text-slate-300">
      {homeBullets.openTo.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-1 h-2.5 w-2.5 rounded-full bg-violet-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectFilter({ onChange, active }: { onChange: (filter: string) => void; active: string }) {
  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
      {projectCategories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          aria-pressed={category === active}
          className={category === active ? "rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900" : "rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:text-slate-200"}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export function BusinessFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 dark:text-slate-300">
        <div>
          <div className="font-semibold text-slate-900 dark:text-white">Tejas Parjane</div>
          <div className="mt-1 max-w-xl text-slate-600 dark:text-slate-300">
            Project status is labelled explicitly. Synthetic-data results are never presented as production performance.
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">LinkedIn</a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">GitHub</a>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-slate-900 dark:hover:text-white">Email</a>
        </div>
      </div>
    </footer>
  );
}
