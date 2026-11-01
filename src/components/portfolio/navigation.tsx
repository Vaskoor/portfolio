"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { navLinks, profile } from "@/lib/portfolio/data";
import { useActiveSection, useScrolled, useScrollProgress } from "@/lib/portfolio/hooks";
import { ThemeToggle } from "./theme-toggle";

export function Navigation() {
  const scrolled = useScrolled(40);
  const progress = useScrollProgress();
  const active = useActiveSection(navLinks.map((l) => l.href.replace("#", "")));
  const [open, setOpen] = useState(false);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border/40 bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <button
            onClick={() => handleNav("#home")}
            className="group flex items-center gap-2.5"
            aria-label="Back to top"
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 text-sm font-bold text-background shadow-lg shadow-emerald-500/20">
              <span className="relative z-10 font-[family-name:var(--font-display)]">
                {profile.initials}
              </span>
              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 group-hover:translate-x-full" />
            </span>
            <span className="hidden flex-col items-start leading-none sm:flex">
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight">
                {profile.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {profile.title.split("&")[0].trim()}
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-emerald-500/10 ring-1 ring-emerald-500/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative ${isActive ? "text-emerald-500" : ""}`}>
                    {link.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-border/60 bg-card/40 px-3.5 py-2 text-sm font-medium text-foreground/90 backdrop-blur transition-all hover:border-emerald-500/40 hover:text-emerald-500 sm:inline-flex"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <ThemeToggle />
            {/* Mobile menu trigger */}
            <button
              onClick={() => setOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card/40 backdrop-blur md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-transparent">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-500"
            style={{ scaleX: progress }}
          />
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col gap-2 border-l border-border bg-card p-6 pt-20"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-lg font-medium text-foreground transition-colors hover:bg-emerald-500/5 hover:text-emerald-500"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-40" />
                </motion.button>
              ))}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center gap-2 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 px-4 py-3 text-sm font-semibold text-background"
              >
                <Github className="h-4 w-4" />
                Visit GitHub Profile
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
