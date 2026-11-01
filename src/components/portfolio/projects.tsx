"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { ArrowUpRight, Star, GitFork, Sparkles, Clock } from "lucide-react";
import { projects, categoryLabels, type ProjectCategory } from "@/lib/portfolio/data";
import { SectionHeading } from "./section-heading";

type Filter = "all" | ProjectCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "ml-ai", label: categoryLabels["ml-ai"] },
  { id: "agent", label: categoryLabels["agent"] },
  { id: "research", label: categoryLabels["research"] },
  { id: "fullstack", label: categoryLabels["fullstack"] },
  { id: "nepal", label: categoryLabels["nepal"] },
];

const ACCENT_STYLES: Record<Project["accent"], { ring: string; bg: string; text: string; dot: string }> = {
  emerald: {
    ring: "hover:border-emerald-500/40",
    bg: "from-emerald-500/15 to-emerald-500/0",
    text: "text-emerald-500",
    dot: "bg-emerald-500",
  },
  amber: {
    ring: "hover:border-amber-500/40",
    bg: "from-amber-500/15 to-amber-500/0",
    text: "text-amber-500",
    dot: "bg-amber-500",
  },
  rose: {
    ring: "hover:border-rose-500/40",
    bg: "from-rose-500/15 to-rose-500/0",
    text: "text-rose-500",
    dot: "bg-rose-500",
  },
  teal: {
    ring: "hover:border-teal-500/40",
    bg: "from-teal-500/15 to-teal-500/0",
    text: "text-teal-500",
    dot: "bg-teal-500",
  },
};

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const featured = useMemo(
    () => projects.filter((p) => p.featured),
    [],
  );
  const all = useMemo(
    () =>
      filter === "all"
        ? projects.filter((p) => !p.featured)
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-border/40 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-[32rem] w-[32rem] rounded-full bg-emerald-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[32rem] w-[32rem] rounded-full bg-amber-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Projects from the open lab."
          description="A curated cross-section of the 30+ public repositories on GitHub — spanning ML/AI, agent frameworks, research, and Nepal-market products."
        />

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/25"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
          <span className="ml-auto font-mono text-xs text-muted-foreground">
            {filter === "all"
              ? `${projects.length} projects`
              : `${projects.filter((p) => p.category === filter).length} in ${categoryLabels[filter as ProjectCategory]}`}
          </span>
        </div>

        {/* Featured projects (only when filter = all) */}
        <AnimatePresence mode="wait">
          {filter === "all" && (
            <motion.div
              key="featured"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-10 grid gap-5 lg:grid-cols-2"
            >
              {featured.map((project, i) => (
                <ProjectCard key={project.slug} project={project} featured index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* All projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {all.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-emerald-500" />
            <p className="text-sm text-muted-foreground">
              Every project above is open-source on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/Vaskoor"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
          >
            See all 30+ repositories
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  featured = false,
  index = 0,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
  index?: number;
}) {
  const accent = ACCENT_STYLES[project.accent];
  return (
    <motion.a
      href={project.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.4), ease: [0.16, 1, 0.3, 1] }}
      className={`card-lift group relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur ${accent.ring}`}
    >
      {/* Accent gradient backdrop */}
      <div
        className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${accent.bg} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {categoryLabels[project.category]}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {project.featured && (
            <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-500 ring-1 ring-amber-500/20">
              Featured
            </span>
          )}
          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
        </div>
      </div>

      {/* Title + tagline */}
      <div className="flex flex-col gap-2">
        <h3
          className={`font-[family-name:var(--font-display)] font-semibold tracking-tight text-foreground ${
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          {project.name}
        </h3>
        <p className={`font-medium ${accent.text}`}>{project.tagline}</p>
        {featured && (
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        )}
      </div>

      {/* Highlights (featured only) */}
      {featured && (
        <ul className="flex flex-col gap-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className={`mt-1.5 h-1 w-1 rounded-full ${accent.dot}`} />
              {h}
            </li>
          ))}
        </ul>
      )}

      {/* Tags */}
      <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
        {project.tags.slice(0, featured ? 6 : 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border/60 bg-background/40 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
          >
            {tag}
          </span>
        ))}
        {project.tags.length > (featured ? 6 : 4) && (
          <span className="rounded-full px-2.5 py-0.5 text-[11px] text-muted-foreground">
            +{project.tags.length - (featured ? 6 : 4)}
          </span>
        )}
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between gap-3 border-t border-border/40 pt-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3" />
            <span className="font-mono">Live on GitHub</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span className="font-mono">{project.year}</span>
          </span>
        </div>
        <span className={`font-mono ${accent.text}`}>
          {project.slug}
        </span>
      </div>
    </motion.a>
  );
}
