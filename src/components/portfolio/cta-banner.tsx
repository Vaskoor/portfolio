"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { profile } from "@/lib/portfolio/data";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden border-t border-border/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-background to-amber-500/5 p-8 sm:p-12 lg:p-16"
        >
          {/* Animated mesh */}
          <div className="pointer-events-none absolute inset-0 mesh-bg opacity-40" />
          <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />

          {/* Floating orbs */}
          <motion.div
            animate={{ y: [0, -16, 0], x: [0, 8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="pointer-events-none absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-amber-500/15 blur-3xl"
          />

          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-emerald-500">
                <Sparkles className="h-3 w-3" />
                Open to opportunities
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Let&apos;s build something{" "}
                <span className="gradient-text">that ships.</span>
              </h2>
              <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
                Research collaborations, senior engineering roles, or ambitious product work —
                if it&apos;s at the intersection of ML/AI and real users, I&apos;m interested.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 px-6 py-3.5 text-sm font-semibold text-background shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.02]"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-emerald-500/40 hover:text-emerald-500"
              >
                Explore the lab
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
