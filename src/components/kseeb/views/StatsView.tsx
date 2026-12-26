"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CalendarClock,
  Eye,
  Flame,
  Timer,
  Trash2,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { SUBJECTS, daysUntil, formatDurationLong } from "../data";
import {
  loadStats,
  resetStats,
  setExamDate,
  todayKey,
  type NovaStats,
} from "../stats";
import { getSubjectIcon } from "../subjectIcons";
import { StaggerItem, SurfaceCard, ViewHeader } from "./shared";

interface StatsViewProps {
  stats: NovaStats;
  onStatsChange: (stats: NovaStats) => void;
}

const WEEKDAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function lastNDays(n: number): string[] {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(todayKey(d));
  }
  return days;
}

export function StatsView({ stats, onStatsChange }: StatsViewProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const subjectsVisited = Object.values(stats.subjectVisits).filter((v) => v > 0).length;
  const maxSubjectVisits = Math.max(1, ...Object.values(stats.subjectVisits));

  const focusWeek = useMemo(() => {
    const keys = lastNDays(7);
    return keys.map((key) => {
      const d = new Date(`${key}T00:00:00`);
      return {
        key,
        seconds: stats.focusLog[key] ?? 0,
        weekday: WEEKDAY[d.getDay()],
        isToday: key === todayKey(),
      };
    });
  }, [stats.focusLog]);
  const maxFocusSeconds = Math.max(60, ...focusWeek.map((d) => d.seconds));

  const examDays = daysUntil(stats.examDate);

  const handleDateChange = (value: string) => {
    if (!value) return;
    if (daysUntil(value) < 0) {
      toast.error("That date is in the past", { description: "Pick a future exam date." });
      return;
    }
    setExamDate(value);
    onStatsChange(loadStats());
    toast.success("Exam date saved", { description: `Countdown now targets ${value}.` });
  };

  const handleReset = () => {
    resetStats();
    onStatsChange(loadStats());
    setConfirmOpen(false);
    toast.info("Study stats cleared", { description: "Starting fresh from today." });
  };

  return (
    <section aria-label="Study stats">
      <ViewHeader
        eyebrow="Progress"
        title="Study Stats"
        subtitle="Your local study record — focus time, streaks, subject coverage, and exam countdown stored privately on this device."
        accent="#818CF8"
      />

      {/* Exam countdown */}
      <StaggerItem index={0}>
        <SurfaceCard className="mb-6 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-amber-300">
                <CalendarClock size={14} aria-hidden="true" /> Board exam countdown
              </p>
              <p className="font-display mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {examDays > 0 ? (
                  <>
                    <span className="tabular-nums text-sky-300">{examDays}</span>{" "}
                    <span className="text-xl font-semibold text-slate-400 sm:text-2xl">
                      days to go
                    </span>
                  </>
                ) : (
                  <span className="text-sky-300">
                    The board window is here — all the best!
                  </span>
                )}
              </p>
              <p className="mt-1.5 text-sm text-slate-400">
                KSEEB PUC-II exams · target date{" "}
                <span className="font-mono text-slate-200">{stats.examDate}</span>
              </p>
            </div>
            <div className="shrink-0">
              <label
                htmlFor="exam-date"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
              >
                Target exam date
              </label>
              <input
                id="exam-date"
                type="date"
                value={stats.examDate}
                onChange={(e) => handleDateChange(e.target.value)}
                className="h-11 w-full rounded-lg border border-white/15 bg-[#070B14] px-3 text-sm text-slate-100 outline-none transition-colors [color-scheme:dark] focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 sm:w-52"
              />
            </div>
          </div>
        </SurfaceCard>
      </StaggerItem>

      {/* Unboxed 5-column KPI row */}
      <StaggerItem index={1}>
        <div className="mb-8 grid grid-cols-2 gap-6 border-y border-white/10 py-6 sm:grid-cols-3 lg:grid-cols-5">
          {(
            [
              {
                label: "Focused time",
                value: formatDurationLong(stats.focusSeconds),
                icon: Zap,
                accent: "#34D399",
              },
              {
                label: "Sessions",
                value: String(stats.focusSessions),
                icon: Timer,
                accent: "#38BDF8",
              },
              {
                label: "Focus breaks",
                value: String(stats.focusBreaks),
                icon: AlertTriangle,
                accent: "#F59E0B",
              },
              {
                label: "Streak",
                value: `${stats.streak}d`,
                icon: Flame,
                accent: "#FB923C",
              },
              {
                label: "Subjects visited",
                value: `${subjectsVisited}/6`,
                icon: Eye,
                accent: "#818CF8",
              },
            ] as const
          ).map((kpi) => (
            <div key={kpi.label}>
              <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                <kpi.icon size={13} style={{ color: kpi.accent }} aria-hidden="true" />
                {kpi.label}
              </p>
              <p className="font-display mt-1.5 text-2xl font-bold tabular-nums text-white sm:text-3xl">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>
      </StaggerItem>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Subject visits */}
        <StaggerItem index={2}>
          <SurfaceCard className="h-full p-6">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Subject visits
            </h2>
            <div className="mt-5 space-y-4">
              {SUBJECTS.map((s) => {
                const visits = stats.subjectVisits[s.id] ?? 0;
                const Icon = getSubjectIcon(s.id);
                return (
                  <div key={s.id} className="flex items-center gap-3.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        backgroundColor: s.accentSoft,
                        borderColor: `${s.accent}35`,
                        color: s.accent,
                      }}
                      aria-hidden="true"
                    >
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200">{s.name}</span>
                        <span className="font-mono tabular-nums text-slate-400">{visits}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(visits / maxSubjectVisits) * 100}%` }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: s.accent }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {subjectsVisited === 0 && (
              <p className="mt-4 text-xs text-slate-500">
                Open any subject bank to populate this chart.
              </p>
            )}
          </SurfaceCard>
        </StaggerItem>

        {/* Focus week */}
        <StaggerItem index={3}>
          <SurfaceCard className="flex h-full flex-col p-6">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Focus minutes · last 7 days
            </h2>
            <div className="mt-8 flex flex-1 items-end justify-between gap-2.5 sm:gap-3.5">
              {focusWeek.map((day) => {
                const pct = Math.max(4, (day.seconds / maxFocusSeconds) * 100);
                return (
                  <div key={day.key} className="flex flex-1 flex-col items-center gap-2">
                    <span className="font-mono text-[10px] tabular-nums text-slate-400">
                      {day.seconds > 0 ? formatDurationLong(day.seconds) : ""}
                    </span>
                    <motion.div
                      initial={{ height: 4 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full max-w-[40px] rounded-t-md ${
                        day.isToday
                          ? "bg-gradient-to-t from-sky-500/80 to-emerald-300"
                          : "bg-gradient-to-t from-indigo-500/50 to-sky-400/75"
                      }`}
                      style={{ minHeight: 6 }}
                      role="img"
                      aria-label={`${day.weekday}: ${formatDurationLong(day.seconds)} focused`}
                    />
                    <span
                      className={`font-mono text-[10px] font-medium ${
                        day.isToday ? "text-emerald-300" : "text-slate-500"
                      }`}
                    >
                      {day.isToday ? "Today" : day.weekday}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
              <span className="font-mono text-xs text-slate-400">
                Streak:{" "}
                <span className="text-slate-200">
                  {stats.streak > 0
                    ? `${stats.streak} day${stats.streak > 1 ? "s" : ""}`
                    : "0 days"}
                </span>
              </span>

              <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                <AlertDialogTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-400/20"
                  >
                    <Trash2 size={13} aria-hidden="true" /> Reset stats
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent className="border-white/15 bg-[#0D1424]">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset all study stats?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This clears focus history, streaks and subject visits stored on this device.
                      Your custom exam date stays.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep my data</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleReset}
                      className="bg-rose-500 text-white hover:bg-rose-400"
                    >
                      Yes, reset
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </SurfaceCard>
        </StaggerItem>
      </div>
    </section>
  );
}
