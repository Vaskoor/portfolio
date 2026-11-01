"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { experience } from "@/lib/portfolio/data";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-border/40 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-amber-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Trajectory"
          title="Experience, framed by the work."
          description="A working portfolio of practice — research, ML engineering, agent systems, and product engineering for Nepal. Roles below describe the kinds of work evidenced across the public GitHub lab."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2fr]">
          {/* Side note */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <div className="glass rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-amber-500/10 text-emerald-500 ring-1 ring-emerald-500/20">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-sm font-semibold">
                    Practice areas
                  </p>
                  <p className="text-xs text-muted-foreground">4 interlocking domains</p>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span><strong className="text-foreground">Applied AI</strong> — agents, RAG, recommenders.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <span><strong className="text-foreground">Full-stack</strong> — Next.js products end-to-end.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
                  <span><strong className="text-foreground">Research</strong> — rigorous, reproducible, open.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500" />
                  <span><strong className="text-foreground">Nepal-market</strong> — localized, sector-focused.</span>
                </li>
              </ul>

              <div className="mt-5 rounded-2xl border border-border/60 bg-background/40 p-4">
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                  Kathmandu, Nepal · Asia/Kathmandu
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <GraduationCap className="h-3.5 w-3.5 text-amber-500" />
                  Continuously learning in the open
                </p>
              </div>
            </div>
          </motion.aside>

          {/* Timeline */}
          <ol className="relative flex flex-col gap-8 border-l border-border/60 pl-6 sm:pl-10">
            {experience.map((entry, i) => (
              <motion.li
                key={`${entry.role}-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Node */}
                <span className="absolute -left-[1.6rem] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/30 bg-background ring-4 ring-background sm:-left-[2.7rem]">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-emerald-500 to-amber-500" />
                </span>

                {/* Card */}
                <div className="card-lift group rounded-3xl border border-border/60 bg-card/40 p-5 backdrop-blur sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-emerald-500">
                        {entry.period}
                      </span>
                      <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-foreground sm:text-xl">
                        {entry.role}
                      </h3>
                      <p className="text-sm text-muted-foreground">{entry.context}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-muted-foreground">{entry.summary}</p>

                  <ul className="mt-4 space-y-1.5">
                    {entry.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-foreground/80"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500/60" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border/60 bg-background/40 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
