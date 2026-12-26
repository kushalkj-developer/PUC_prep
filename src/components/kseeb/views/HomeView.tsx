"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarClock,
  FileStack,
  Flame,
  History,
  Timer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  APP_TAGLINE,
  BRANCHES,
  SUBJECTS,
  daysUntil,
  formatDurationLong,
  type BranchId,
} from "../data";
import type { NovaStats } from "../stats";
import { getSubjectIcon } from "../subjectIcons";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import type { Route } from "../useHashRouter";

interface HomeViewProps {
  stats: NovaStats;
  navigate: (route: Route) => void;
}

interface BranchCardDef {
  branch: BranchId;
  icon: LucideIcon;
  accent: string;
  eyebrow: string;
  highlight: string;
}

const TOTAL_CHAPTERS = SUBJECTS.reduce((sum, s) => sum + s.chapters, 0);

const BRANCH_CARDS: BranchCardDef[] = [
  {
    branch: "models",
    icon: FileStack,
    accent: "#38BDF8",
    eyebrow: "Branch 01 · 585 Physics Qs Live",
    highlight: "13 papers · 11 MQPs + 2 PYQs · Topper → Jeevith → Scheme",
  },
  {
    branch: "pyqs",
    icon: History,
    accent: "#F59E0B",
    eyebrow: "Branch 02 · 459 Physics Qs Live",
    highlight: "10 papers (2024–2026) · Dual solutions for all >2M questions",
  },
];

export function HomeView({ stats, navigate }: HomeViewProps) {
  const rootRef = useRef<HTMLElement>(null);

  const examDays = daysUntil(stats.examDate);
  const examHeadline = examDays > 0 ? `${examDays}d` : examDays === 0 ? "Today" : "Live";
  const examCaption =
    examDays > 1
      ? "Until board exams"
      : examDays === 1
        ? "Boards start tomorrow"
        : examDays === 0
          ? "Exam day is here"
          : "Board window active";

  // Choreographed GSAP entrance + ScrollTrigger reveals with full cleanup
  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-item]", {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-section]").forEach((section) => {
        gsap.from(section, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.from("[data-subject-card]", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-subject-grid]",
          start: "top 84%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} aria-label="Home" className="space-y-16 sm:space-y-20">
      {/* Section 1: Clean Editorial Hero */}
      <div className="space-y-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Hero Copy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p
              data-hero-item
              className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-sky-300"
            >
              KSEEB Class 12 · PUC II Year
            </p>

            <h1
              data-hero-item
              className="font-display mt-4 text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              Master every board paper with{" "}
              <span className="bg-gradient-to-r from-sky-300 via-sky-400 to-amber-300 bg-clip-text text-transparent">
                precision.
              </span>
            </h1>

            <p
              data-hero-item
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              {APP_TAGLINE} Chapter-wise Model QPs, Previous Year Questions with dual
              topper &amp; Jeevith solutions, and a distraction-guarded Focus Timer.
            </p>

            <div
              data-hero-item
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                onClick={() => navigate({ view: "branch", branch: "models" })}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-sky-400 px-6 text-sm font-bold text-[#070B14] transition-colors hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                Explore Model QPs
                <ArrowRight size={16} aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                onClick={() => navigate({ view: "branch", branch: "pyqs" })}
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-white transition-colors hover:border-amber-300/45 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Open PYQ Bank
              </motion.button>
            </div>
          </div>

          {/* Live Bank Snapshot */}
          <div data-hero-item className="lg:col-span-5">
            <div className="nova-surface rounded-2xl p-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
                Physics Live Bank
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4 border-b border-white/8 pb-5">
                <div>
                  <p className="font-display text-3xl font-extrabold tabular-nums text-sky-300">
                    585
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">Model QP questions</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold tabular-nums text-amber-300">
                    459
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">PYQ board questions</p>
                </div>
              </div>
              <div className="mt-4 space-y-2 text-xs text-slate-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Answer priority</span>
                  <span className="font-mono text-[11px] text-slate-200">
                    Topper → Jeevith → Scheme
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">More than 2 marks</span>
                  <span className="font-mono text-[11px] text-emerald-300">
                    Dual solutions
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Papers indexed</span>
                  <span className="font-mono text-[11px] tabular-nums text-slate-200">
                    13 Models · 10 PYQs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unboxed 4-column KPI strip */}
        <div
          data-hero-item
          className="grid grid-cols-2 gap-6 border-y border-white/10 py-6 md:grid-cols-4"
        >
          <KpiReadout
            icon={<CalendarClock size={15} className="text-amber-300" aria-hidden="true" />}
            value={examHeadline}
            label={examCaption}
          />
          <KpiReadout
            icon={<Flame size={15} className="text-orange-300" aria-hidden="true" />}
            value={stats.streak > 0 ? `${stats.streak}d` : "0d"}
            label={stats.streak > 0 ? "Active study streak" : "Start your streak today"}
          />
          <KpiReadout
            icon={<Timer size={15} className="text-emerald-300" aria-hidden="true" />}
            value={stats.focusSeconds > 0 ? formatDurationLong(stats.focusSeconds) : "0m"}
            label="Focused study time"
          />
          <KpiReadout
            icon={<BookOpen size={15} className="text-sky-300" aria-hidden="true" />}
            value={`${SUBJECTS.length} · ${TOTAL_CHAPTERS}`}
            label="Subjects & chapters"
          />
        </div>
      </div>

      {/* Section 2: Core Study Branches */}
      <div data-scroll-section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">
              Question Banks
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Two focused study tracks
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Organized chapter by chapter and marks-wise so you never hunt through messy PDFs.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {BRANCH_CARDS.map((card) => {
            const meta = BRANCHES[card.branch];
            const Icon = card.icon;
            return (
              <motion.button
                key={card.branch}
                type="button"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                onClick={() => navigate({ view: "branch", branch: card.branch })}
                aria-label={`Open ${meta.title} branch`}
                className="nova-surface-interactive group flex h-full w-full flex-col rounded-2xl p-6 text-left sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: `${card.accent}18`,
                      borderColor: `${card.accent}40`,
                      color: card.accent,
                    }}
                  >
                    <Icon size={22} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.14em]"
                    style={{ color: card.accent }}
                  >
                    {card.eyebrow}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold text-white sm:text-2xl">
                  {meta.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                  {meta.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                  <span className="text-xs text-slate-400">{card.highlight}</span>
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5"
                    style={{ color: card.accent }}
                  >
                    Open track
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Section 3: Subject Explorer Grid */}
      <div data-scroll-section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-300">
              Curriculum
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Jump straight into a subject
            </h2>
          </div>
          <p className="text-xs font-medium text-slate-400">
            Science &amp; Languages · Aligned to KSEEB PUC-II
          </p>
        </div>

        <div
          data-subject-grid
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SUBJECTS.map((subject) => {
            const Icon = getSubjectIcon(subject.id);
            const isPhysics = subject.id === "physics";
            return (
              <div
                key={subject.id}
                data-subject-card
                className="nova-surface-interactive group flex flex-col rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: subject.accentSoft,
                      borderColor: `${subject.accent}40`,
                      color: subject.accent,
                    }}
                  >
                    <Icon size={20} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {subject.stream} · {subject.chapters} ch
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-bold text-white">
                  {subject.name}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {subject.description}
                </p>

                <div className="mt-4 flex items-center gap-4 border-t border-white/8 pt-3.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ view: "subject", branch: "models", subject: subject.id })
                    }
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    style={{ color: subject.accent }}
                  >
                    {isPhysics ? "Models (585)" : "Model QPs"}
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ view: "subject", branch: "pyqs", subject: subject.id })
                    }
                    className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                  >
                    {isPhysics ? "PYQs (459)" : "PYQs"}
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 4: Focus & Progress Deck + Keyboard Tip */}
      <div data-scroll-section className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onClick={() => navigate({ view: "timer" })}
            className="nova-surface-interactive group flex w-full items-start gap-4 rounded-2xl p-6 text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-400/12 text-emerald-300">
              <Timer size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-bold text-white">Focus Timer</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Deep-work Pomodoro sessions that pause automatically if you switch tabs or leave the page.
              </p>
            </div>
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-emerald-300"
              aria-hidden="true"
            />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            onClick={() => navigate({ view: "stats" })}
            className="nova-surface-interactive group flex w-full items-start gap-4 rounded-2xl p-6 text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-400/12 text-indigo-300">
              <BarChart3 size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg font-bold text-white">Study Stats</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Track daily streaks, subject coverage, weekly focus minutes and your exam countdown locally.
              </p>
            </div>
            <ArrowRight
              size={16}
              className="mt-1 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-indigo-300"
              aria-hidden="true"
            />
          </motion.button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-5 text-sm text-slate-400">
          <p>
            Press{" "}
            <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-xs text-slate-200">
              Ctrl K
            </kbd>{" "}
            anytime to jump straight to a chapter bank, timer, or subject.
          </p>
          <button
            type="button"
            onClick={() => navigate({ view: "about" })}
            className="shrink-0 font-semibold text-sky-300 transition-colors hover:text-sky-200"
          >
            About NOVA·12 →
          </button>
        </div>
      </div>
    </section>
  );
}

function KpiReadout({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">{label}</span>
      </div>
      <p className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
        {value}
      </p>
    </div>
  );
}
