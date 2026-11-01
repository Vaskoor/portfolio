"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Mail, Globe, Heart } from "lucide-react";
import { profile, navLinks } from "@/lib/portfolio/data";
import { useScrollProgress } from "@/lib/portfolio/hooks";

export function Footer() {
  const progress = useScrollProgress();

  const handleNav = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto border-t border-border/40 bg-background/80 backdrop-blur-xl">
      {/* Top scroll-progress strip */}
      <div className="relative h-1 w-full overflow-hidden bg-muted/40">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-500"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <button
              onClick={() => handleNav("#home")}
              className="group flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 text-sm font-bold text-background shadow-lg shadow-emerald-500/20">
                <span className="font-[family-name:var(--font-display)]">
                  {profile.initials}
                </span>
              </span>
              <span className="flex flex-col items-start leading-none">
                <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight">
                  {profile.name}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {profile.title}
                </span>
              </span>
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {profile.longTagline}
            </p>
            <div className="flex items-center gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card/40 text-muted-foreground transition-all hover:border-emerald-500/40 hover:text-emerald-500"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card/40 text-muted-foreground transition-all hover:border-emerald-500/40 hover:text-emerald-500"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`https://${profile.domain}`}
                aria-label="Website"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card/40 text-muted-foreground transition-all hover:border-emerald-500/40 hover:text-emerald-500"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Navigate
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="link-underline w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Elsewhere */}
          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Elsewhere
            </h4>
            <nav className="flex flex-col gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                GitHub · @{profile.username}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {profile.email}
              </a>
              <a
                href={`https://${profile.domain}`}
                className="link-underline w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {profile.domain}
              </a>
              <span className="text-sm text-muted-foreground">
                {profile.location}
              </span>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-border/40 pt-6 sm:flex-row sm:items-center">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. Crafted with
            <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
            in Kathmandu, Nepal.
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-muted-foreground">
              {Math.round(progress * 100)}% scrolled
            </span>
            <button
              onClick={backToTop}
              className="group inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/40 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-emerald-500/40 hover:text-emerald-500"
            >
              <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
