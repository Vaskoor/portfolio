"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Star, GitFork, BookOpen, Users, Sparkles } from "lucide-react";
import { profile } from "@/lib/portfolio/data";
import type { GitHubData } from "@/lib/portfolio/github";
import { SectionHeading } from "./section-heading";
import { AnimatedCounter } from "./animated-counter";
import { useParallax } from "@/lib/portfolio/hooks";

export function About() {
  const [gh, setGh] = useState<GitHubData | null>(null);
  const { ref, offset } = useParallax<HTMLDivElement>(-0.05);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: GitHubData | null) => setGh(d))
      .catch(() => setGh(null));
  }, []);

  const stats = [
    {
      icon: BookOpen,
      label: "Public repos",
      value: gh?.user.publicRepos ?? profile.stats[0].value,
      suffix: "+",
      detail: profile.stats[0].detail,
    },
    {
      icon: Star,
      label: "Total stars",
      value: gh?.totalStars ?? 0,
      suffix: "",
      detail: "Across all repositories",
    },
    {
      icon: GitFork,
      label: "Total forks",
      value: gh?.totalForks ?? 0,
      suffix: "",
      detail: "Community usage",
    },
    {
      icon: Users,
      label: "Followers",
      value: gh?.user.followers ?? 0,
      suffix: "",
      detail: "On GitHub",
    },
  ];

  const languages = gh?.languages ?? [];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-border/40 py-24 sm:py-32"
    >
      {/* Decorative parallax accent */}
      <div
        ref={ref}
        style={{ transform: `translateY(${offset}px)` }}
        className="pointer-events-none absolute -right-32 top-10 h-[36rem] w-[36rem] rounded-full bg-gradient-to-br from-emerald-500/10 to-amber-500/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Engineer, researcher, builder."
          description="A working portfolio at the intersection of applied AI, agentic systems, and modern full-stack engineering — open-sourced from Kathmandu."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="glass relative rounded-3xl p-6 sm:p-8">
              <div className="absolute -left-3 top-8 flex flex-col gap-1">
                <span className="h-12 w-1 rounded-full bg-gradient-to-b from-emerald-500 to-amber-500" />
              </div>
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
                {profile.bio}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border/60 bg-card/40 p-4 backdrop-blur"
                >
                  <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-foreground/80">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.detail}</p>
                </div>
              ))}
            </div>

            {/* Languages bar */}
            {languages.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl border border-border/60 bg-card/40 p-5 backdrop-blur"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Sparkles className="h-4 w-4 text-emerald-500" />
                    Language mix
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {gh?.source === "api" ? "live · github" : "curated"}
                  </span>
                </div>
                {/* Stacked bar */}
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
                  {languages.map((l, i) => {
                    const colors = [
                      "bg-emerald-500",
                      "bg-amber-500",
                      "bg-rose-500",
                      "bg-teal-500",
                      "bg-purple-500",
                      "bg-cyan-500",
                      "bg-pink-500",
                      "bg-orange-500",
                    ];
                    return (
                      <motion.div
                        key={l.language}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className={colors[i % colors.length]}
                        title={`${l.language}: ${l.percentage}%`}
                      />
                    );
                  })}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {languages.slice(0, 6).map((l, i) => {
                    const colors = [
                      "bg-emerald-500",
                      "bg-amber-500",
                      "bg-rose-500",
                      "bg-teal-500",
                      "bg-purple-500",
                      "bg-cyan-500",
                    ];
                    return (
                      <span
                        key={l.language}
                        className="flex items-center gap-1.5 text-xs text-muted-foreground"
                      >
                        <span className={`h-2 w-2 rounded-full ${colors[i % colors.length]}`} />
                        <span className="font-medium text-foreground/80">{l.language}</span>
                        <span className="font-mono">{l.percentage}%</span>
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Animated stat counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              const numericValue =
                typeof stat.value === "number"
                  ? stat.value
                  : parseInt(String(stat.value).replace(/\D/g, ""), 10) || 0;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card-lift group relative flex flex-col gap-3 rounded-3xl border border-border/60 bg-card/40 p-5 backdrop-blur"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 transition-transform group-hover:scale-110">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground">
                      <AnimatedCounter
                        value={numericValue}
                        suffix={stat.suffix}
                      />
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground/80">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{stat.detail}</p>
                  </div>
                </motion.div>
              );
            })}

            {/* GitHub profile card */}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group col-span-2 flex items-center justify-between gap-4 rounded-3xl border border-border/60 bg-gradient-to-br from-emerald-500/10 to-amber-500/5 p-5 transition-all hover:border-emerald-500/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-foreground text-background">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    @{profile.username}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {gh?.repos.length ?? 30}+ public projects
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-emerald-500 transition-transform group-hover:translate-x-1">
                → visit
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
