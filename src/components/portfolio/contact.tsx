"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Loader2,
  Github,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { profile } from "@/lib/portfolio/data";
import { SectionHeading } from "./section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Intent = "general" | "hire" | "collaborate" | "research";

export function Contact() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    intent: "general" as Intent,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (form.name.length < 2 || form.email.length < 5 || form.message.length < 10) {
      toast.error("Please fill in your name, a valid email, and a message of at least 10 characters.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "api-unavailable");
      }
      toast.success("Message received — I'll get back to you soon.");
      setDone(true);
      setForm({ name: "", email: "", subject: "", message: "", intent: "general" });
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      // Graceful fallback for static deployments (no /api/contact) — open mailto.
      if (message === "api-unavailable" || message.includes("Failed to fetch")) {
        const subject = form.subject || `Portfolio enquiry — ${form.intent}`;
        const body = `${form.message}\n\n— ${form.name} (${form.email})`;
        const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        toast.info("Opening your email client…", {
          description: "The contact API isn't available on this static host.",
        });
        window.location.href = mailto;
      } else {
        toast.error(message || "Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border/40 py-24 sm:py-32"
    >
      {/* Background flourish */}
      <div className="pointer-events-none absolute inset-0 mesh-bg opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Let's build"
          title="Start a conversation."
          description="Open to senior engineering roles, research collaborations, and ambitious product work. Drop a message — I read everything."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="glass-strong relative rounded-3xl p-6 sm:p-8"
          >
            {done ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-background shadow-lg shadow-emerald-500/30"
                >
                  <CheckCircle2 className="h-8 w-8" />
                </motion.div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                    Message received.
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Thanks for reaching out. I'll reply to{" "}
                    <span className="font-medium text-foreground">your inbox</span> shortly.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setDone(false)}
                  className="mt-2 rounded-full"
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="name" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Name <span className="text-emerald-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      required
                      minLength={2}
                      className="rounded-xl bg-background/60 backdrop-blur"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="email" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Email <span className="text-emerald-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@example.com"
                      required
                      className="rounded-xl bg-background/60 backdrop-blur"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="subject" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                      placeholder="What's this about?"
                      className="rounded-xl bg-background/60 backdrop-blur"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="intent" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Intent
                    </Label>
                    <Select
                      value={form.intent}
                      onValueChange={(v) => setForm((f) => ({ ...f, intent: v as Intent }))}
                    >
                      <SelectTrigger id="intent" className="rounded-xl bg-background/60 backdrop-blur">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General enquiry</SelectItem>
                        <SelectItem value="hire">Hiring / role</SelectItem>
                        <SelectItem value="collaborate">Collaboration</SelectItem>
                        <SelectItem value="research">Research project</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="message" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Message <span className="text-emerald-500">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about the project, role, or idea…"
                    required
                    minLength={10}
                    rows={6}
                    className="resize-none rounded-xl bg-background/60 backdrop-blur"
                  />
                  <span className="text-right font-mono text-xs text-muted-foreground">
                    {form.message.length} / 4000
                  </span>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="group relative mt-2 h-12 overflow-hidden rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-sm font-semibold text-background shadow-lg shadow-emerald-500/25"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      Send message
                    </>
                  )}
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  By submitting, you agree to be contacted at the email provided. No spam.
                </p>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <div className="glass rounded-3xl p-6">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                Direct channels
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Prefer email or GitHub? Reach out directly.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-card/40 p-3 transition-all hover:border-emerald-500/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground">{profile.email}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-card/40 p-3 transition-all hover:border-emerald-500/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground/10 text-foreground">
                    <Github className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">GitHub</p>
                    <p className="text-sm font-medium text-foreground">@{profile.username}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                </a>

                <a
                  href={`https://${profile.domain}`}
                  className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-card/40 p-3 transition-all hover:border-emerald-500/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Website</p>
                    <p className="text-sm font-medium text-foreground">{profile.domain}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                </a>
              </div>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="flex flex-col gap-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-emerald-500" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 text-amber-500" />
                  <span>{profile.timezone} · UTC+05:45</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-muted-foreground">
                    Currently <strong className="text-emerald-500">available</strong> · {profile.availability.toLowerCase()}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
