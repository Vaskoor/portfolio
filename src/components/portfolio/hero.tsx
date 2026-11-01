"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Github, Mail, MapPin, Sparkles, Star } from "lucide-react";
import { profile } from "@/lib/portfolio/data";
import { useMousePosition } from "@/lib/portfolio/hooks";

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mouse = useMousePosition();

  // Parallax transforms for each mountain layer
  const yFar = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const yNear = useTransform(scrollYProgress, [0, 1], [0, 340]);
  const yBase = useTransform(scrollYProgress, [0, 1], [0, 480]);
  const ySun = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* === Parallax background layers === */}

      {/* Aurora blobs — mouse-reactive */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ x: mouse.x * 18, y: mouse.y * 12 }}
      >
        <div className="aurora-blob animate-float-slow left-[8%] top-[18%] h-[28rem] w-[28rem] bg-emerald-500/30" />
        <div className="aurora-blob animate-float-slower right-[10%] top-[8%] h-[22rem] w-[22rem] bg-amber-500/25" />
        <div className="aurora-blob animate-pulse-glow left-[40%] top-[40%] h-[20rem] w-[20rem] bg-rose-500/15" />
      </motion.div>

      {/* Grid + noise overlays */}
      <div className="grid-overlay absolute inset-0" />
      <div className="noise-overlay absolute inset-0" />

      {/* Sun / moon glow */}
      <motion.div
        style={{ y: ySun }}
        className="pointer-events-none absolute left-1/2 top-[12%] -translate-x-1/2"
      >
        <div className="relative">
          <div className="h-32 w-32 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-rose-400 opacity-80 blur-sm shadow-[0_0_120px_60px_rgba(245,158,11,0.35)]" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-200/40 to-transparent blur-2xl" />
        </div>
      </motion.div>

      {/* Mountain layers (SVG) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        {/* Far range */}
        <motion.svg
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[60vh] w-full"
          style={{ y: yFar, opacity }}
        >
          <path
            d="M0,400 L0,260 L160,150 L320,230 L460,120 L620,210 L780,100 L940,200 L1100,140 L1280,220 L1440,160 L1440,400 Z"
            className="mountain-far"
          />
        </motion.svg>

        {/* Mid range */}
        <motion.svg
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[50vh] w-full"
          style={{ y: yMid, opacity }}
        >
          <path
            d="M0,400 L0,280 L120,200 L260,260 L400,170 L560,250 L720,160 L880,240 L1040,180 L1200,250 L1360,190 L1440,230 L1440,400 Z"
            className="mountain-mid"
          />
        </motion.svg>

        {/* Near range with snow caps */}
        <motion.svg
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[42vh] w-full"
          style={{ y: yNear, opacity }}
        >
          <defs>
            <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--paper)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--paper)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,400 L0,320 L140,240 L300,300 L460,200 L640,290 L820,210 L1000,280 L1180,220 L1340,290 L1440,250 L1440,400 Z"
            className="mountain-near"
          />
          {/* Snow caps */}
          <path
            d="M140,240 L160,260 L180,250 L200,270 L220,255 L240,275 L260,260 L300,300 L280,280 Z M460,200 L490,225 L520,210 L560,250 L580,230 L620,270 L640,290 Z M820,210 L860,235 L900,220 L940,255 L960,235 L1000,280 Z"
            fill="url(#snow)"
            opacity="0.6"
          />
        </motion.svg>

        {/* Foreground base */}
        <motion.svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[28vh] w-full"
          style={{ y: yBase }}
        >
          <path
            d="M0,300 L0,220 L200,180 L420,210 L660,170 L900,200 L1140,180 L1360,210 L1440,200 L1440,300 Z"
            className="mountain-base"
          />
        </motion.svg>
      </div>

      {/* === Hero content === */}
      <motion.div
        style={{ y: yContent, scale, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          {/* Left — headline */}
          <div className="flex flex-col items-start gap-6">
            {/* Availability pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-500 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </motion.div>

            {/* Name + title */}
            <div className="flex flex-col gap-3">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-mono text-sm text-muted-foreground"
              >
                <span className="text-emerald-500">~</span>/portfolio/
                <span className="text-amber-500">bhaskar-kaphle</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
              >
                <span className="block text-foreground">Bhaskar</span>
                <span className="gradient-text block">Kaphle</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-muted-foreground sm:text-lg"
              >
                <span className="font-medium text-foreground">ML/AI Engineer</span>
                <span className="text-emerald-500">·</span>
                <span>Full-Stack</span>
                <span className="text-amber-500">·</span>
                <span>Researcher</span>
              </motion.div>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              {profile.longTagline}
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <MapPin className="h-4 w-4 text-emerald-500" />
              <span>{profile.location}</span>
              <span className="text-border">·</span>
              <span className="font-mono text-xs">{profile.timezone}</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.02]"
              >
                <span className="relative z-10">View Selected Work</span>
                <ArrowDown className="relative z-10 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-emerald-500/40 hover:text-emerald-500"
              >
                <Mail className="h-4 w-4" />
                Get in touch
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-card/40 text-foreground backdrop-blur transition-all hover:border-emerald-500/40 hover:text-emerald-500"
                aria-label="GitHub profile"
              >
                <Github className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right — floating signature card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: mouse.x * -12, y: mouse.y * -8 }}
            className="relative hidden lg:block"
          >
            <div className="glass-strong relative rounded-3xl p-6 shadow-2xl">
              {/* Orbiting accent */}
              <div className="absolute -right-3 -top-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-rose-500 text-background shadow-lg">
                <Sparkles className="h-5 w-5" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="font-mono text-xs text-muted-foreground">~/now</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">v2.4.0</span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight">
                    Building intelligent products.
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Open-sourced along the way.
                  </p>
                </div>

                <div className="space-y-2 border-t border-border/50 pt-4">
                  {[
                    { k: "focus", v: "ML / AI · Agents · Next.js" },
                    { k: "shipping", v: "30+ public repositories" },
                    { k: "based", v: "Kathmandu, Nepal 🇳🇵" },
                    { k: "domain", v: "bhaskarkaphle.com.np" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {row.k}
                      </span>
                      <span className="text-right font-medium text-foreground">
                        {row.v}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
                  <Star className="h-3.5 w-3.5 text-amber-500" />
                  <span className="text-xs text-muted-foreground">
                    Available for senior eng & research collaborations
                  </span>
                </div>
              </div>
            </div>

            {/* Floating mini badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-8 rounded-2xl border border-border/60 bg-card/80 px-3 py-2 text-xs font-medium backdrop-blur shadow-lg"
            >
              <span className="text-emerald-500">●</span> Neuro-symbolic
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-4 bottom-12 rounded-2xl border border-border/60 bg-card/80 px-3 py-2 text-xs font-medium backdrop-blur shadow-lg"
            >
              <span className="text-amber-500">●</span> LLM Agents
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        }
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-muted-foreground hover:text-emerald-500"
        aria-label="Scroll to about"
      >
        <span className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
            Scroll
          </span>
          <span className="relative flex h-9 w-5 justify-center rounded-full border border-border/60">
            <span className="mt-1.5 h-1.5 w-1 animate-scroll-down rounded-full bg-emerald-500" />
          </span>
        </span>
      </motion.button>
    </section>
  );
}
