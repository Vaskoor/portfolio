"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Layout,
  FlaskConical,
  Mountain,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/portfolio/data";
import { SectionHeading } from "./section-heading";

const ICONS: Record<string, LucideIcon> = {
  brain: Brain,
  layout: Layout,
  flask: FlaskConical,
  mountain: Mountain,
};

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-border/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="What I do"
          title="How I can help."
          description="Four ways I engage — from research collaborations to shipped products."
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Brain;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="card-lift group relative flex flex-col gap-4 rounded-3xl border border-border/60 bg-card/40 p-6 backdrop-blur"
              >
                {/* Index watermark */}
                <span className="pointer-events-none absolute right-4 top-3 font-[family-name:var(--font-display)] text-5xl font-bold text-foreground/[0.03] transition-colors group-hover:text-emerald-500/10">
                  0{i + 1}
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/15 to-amber-500/10 text-emerald-500 ring-1 ring-emerald-500/20 transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-auto flex flex-col gap-1.5 pt-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs font-medium text-foreground/80"
                    >
                      <ArrowRight className="h-3 w-3 text-emerald-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
