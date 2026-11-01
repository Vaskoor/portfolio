"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Brain,
  FlaskConical,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "@/lib/portfolio/data";
import { SectionHeading } from "./section-heading";

const ICONS: Record<string, LucideIcon> = {
  code: Code2,
  layout: Layout,
  server: Server,
  brain: Brain,
  flask: FlaskConical,
  wrench: Wrench,
};

const MARQUEE_ITEMS = [
  "Next.js 16", "React 19", "TypeScript", "Python", "PyTorch", "scikit-learn",
  "LLM Agents", "RAG", "Multi-armed Bandits", "Graph ML", "Tailwind CSS 4",
  "shadcn/ui", "Framer Motion", "TanStack Query", "Zustand", "Prisma",
  "PostgreSQL", "SQLite", "Redis", "Socket.io", "Docker", "GitHub Actions",
  "Bun", "Caddy", "Vercel", "Linux", "Formal Verification", "Knowledge Graphs",
  "SHACL", "OWL", "Datalog", "GNN", "Neuro-symbolic",
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-border/40 py-24 sm:py-32"
    >
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-emerald-500/5 via-transparent to-amber-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="A full-stack ML/AI toolkit."
          description="Six interlocking domains — from proof-carrying research code to polished, shipped products."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const Icon = ICONS[group.icon] ?? Code2;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: gi * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="card-lift group relative flex flex-col gap-5 rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/15 to-amber-500/10 text-emerald-500 ring-1 ring-emerald-500/20 transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-foreground">
                        {group.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{group.blurb}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground/60">
                    0{gi + 1}
                  </span>
                </div>

                {/* Skills with progress bars */}
                <div className="flex flex-col gap-3">
                  {group.skills.map((skill, si) => (
                    <div key={skill.name} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground/90">
                          {skill.name}
                        </span>
                        <div className="flex items-center gap-2">
                          {skill.note && (
                            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                              {skill.note}
                            </span>
                          )}
                          <span className="font-mono text-xs text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                      </div>
                      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{
                            duration: 0.9,
                            delay: gi * 0.08 + si * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-500"
                        >
                          <span className="absolute inset-0 shimmer rounded-full" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Marquee ticker */}
        <div className="relative mt-14 overflow-hidden border-y border-border/40 py-5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
          <div className="flex w-max animate-marquee gap-3">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-border/60 bg-card/40 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/60" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
