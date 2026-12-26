"use client";

/**
 * Focus Timer — Pomodoro-style deep work sessions.
 * Auto-pauses and warns the user when they leave the page
 * (tab switch / window minimise / focus loss).
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Coffee, Play, RotateCcw, Square, Pause, Zap } from "lucide-react";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FOCUS_PRESETS, formatClock, formatDurationLong } from "../data";
import { loadStats, logFocusBreak, logFocusSession, todayKey } from "../stats";
import { StaggerItem, SurfaceCard, ViewHeader } from "./shared";
import type { NovaStats } from "../stats";

interface TimerViewProps {
  stats: NovaStats;
  onStatsChange: (stats: NovaStats) => void;
}

type TimerStatus = "ready" | "focusing" | "paused";

const RING_SIZE = 272;
const RING_RADIUS = 122;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function TimerView({ stats, onStatsChange }: TimerViewProps) {
  const [durationMin, setDurationMin] = useState(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [breaksThisSession, setBreaksThisSession] = useState(0);

  const runningRef = useRef(running);
  const pausedRef = useRef(paused);
  const remainingRef = useRef(remaining);
  const durationRef = useRef(durationMin);

  useEffect(() => {
    runningRef.current = running;
    pausedRef.current = paused;
    remainingRef.current = remaining;
    durationRef.current = durationMin;
  }, [running, paused, remaining, durationMin]);

  const durationSec = durationMin * 60;
  const elapsed = durationSec - remaining;
  const progress = durationSec > 0 ? Math.min(elapsed / durationSec, 1) : 0;

  const status: TimerStatus = !running ? "ready" : paused ? "paused" : "focusing";

  const refresh = useCallback(() => {
    onStatsChange(loadStats());
  }, [onStatsChange]);

  const finishSession = useCallback(
    (completed: boolean) => {
      const seconds = completed
        ? durationRef.current * 60
        : durationRef.current * 60 - remainingRef.current;
      setRunning(false);
      setPaused(false);
      setRemaining(durationRef.current * 60);
      const sessionBreaks = breaksThisSession;
      setBreaksThisSession(0);
      if (seconds >= 30) {
        logFocusSession(seconds);
        refresh();
        toast.success(completed ? "Session complete — well focused!" : "Session logged early", {
          description: `${formatDurationLong(seconds)} added to your study stats${
            sessionBreaks > 0
              ? ` · ${sessionBreaks} focus break${sessionBreaks > 1 ? "s" : ""} recorded`
              : ""
          }.`,
          duration: 5000,
        });
      } else {
        toast.info("Session too short to log", {
          description: "Focus for at least 30 seconds for it to count.",
        });
      }
    },
    [breaksThisSession, refresh]
  );

  useEffect(() => {
    if (!running || paused) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, paused]);

  useEffect(() => {
    if (running && remaining === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- timer completion is a reaction to the external ticker
      finishSession(true);
    }
  }, [running, remaining, finishSession]);

  useEffect(() => {
    const onLeave = () => {
      if (runningRef.current && !pausedRef.current) {
        setPaused(true);
        setBreaksThisSession((b) => b + 1);
        logFocusBreak();
        refresh();
        toast.error("Focus broken — you left the page", {
          description:
            "The timer has paused and this break was logged. Press Resume when you're back.",
          duration: 7000,
        });
      }
    };
    const onVisibility = () => {
      if (document.hidden) onLeave();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onLeave);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onLeave);
    };
  }, [refresh]);

  const pickDuration = (min: number) => {
    if (running) return;
    setDurationMin(min);
    setRemaining(min * 60);
  };

  const start = () => {
    if (remaining === 0) setRemaining(durationSec);
    setBreaksThisSession(0);
    setRunning(true);
    setPaused(false);
    toast.success("Focus session started", {
      description: `${durationMin} minutes. Stay on this page — leaving pauses the timer.`,
    });
  };

  const resume = () => {
    setPaused(false);
    toast.info("Resumed", { description: "Welcome back. Keep the streak alive." });
  };

  const canLogEarly = running && elapsed >= 30;

  const statusLabel =
    status === "focusing"
      ? "Focusing"
      : status === "paused"
        ? "Paused · focus broken"
        : "Ready to start";
  const statusColor =
    status === "focusing" ? "#34D399" : status === "paused" ? "#F59E0B" : "#94A3B8";

  const todaySeconds = stats.focusLog[todayKey()] ?? 0;

  return (
    <section aria-label="Focus timer">
      <ViewHeader
        eyebrow="Deep Work"
        title="Focus Timer"
        subtitle="Pick a duration, start the session and stay on this page. Leaving the tab pauses the timer and logs a break."
        accent="#34D399"
      />

      <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start">
        <StaggerItem index={0} className="mx-auto w-full max-w-sm lg:mx-0">
          <SurfaceCard className="flex flex-col items-center p-7 sm:p-9">
            <div className="relative" style={{ width: RING_SIZE, height: RING_SIZE }}>
              <svg
                width={RING_SIZE}
                height={RING_SIZE}
                viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                className="-rotate-90"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="nova-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="55%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <circle
                  cx={RING_SIZE / 2}
                  cy={RING_SIZE / 2}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="rgba(148,163,184,0.14)"
                  strokeWidth={10}
                />
                <circle
                  cx={RING_SIZE / 2}
                  cy={RING_SIZE / 2}
                  r={RING_RADIUS}
                  fill="none"
                  stroke="url(#nova-ring-gradient)"
                  strokeWidth={10}
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
                  style={{ transition: "stroke-dashoffset 0.9s linear" }}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.p
                  key={remaining}
                  initial={{ opacity: 0.72 }}
                  animate={{ opacity: 1 }}
                  className="font-mono text-5xl font-semibold tabular-nums tracking-tight text-white"
                  aria-live="off"
                >
                  {formatClock(remaining)}
                </motion.p>
                <p
                  className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em]"
                  style={{ color: statusColor }}
                >
                  {statusLabel}
                </p>
                <p className="mt-1 text-xs tabular-nums text-slate-500">
                  {durationMin} min · {Math.round(progress * 100)}%
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {!running ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={start}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-400 px-6 text-sm font-bold text-[#070B14] transition-colors hover:bg-emerald-300"
                >
                  <Play size={15} aria-hidden="true" /> Start focus
                </motion.button>
              ) : (
                <>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => (paused ? resume() : setPaused(true))}
                    className={`inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-bold transition-colors ${
                      paused
                        ? "bg-emerald-400 text-[#070B14] hover:bg-emerald-300"
                        : "border border-amber-400/40 bg-amber-400/12 text-amber-200 hover:bg-amber-400/20"
                    }`}
                  >
                    {paused ? (
                      <Play size={15} aria-hidden="true" />
                    ) : (
                      <Pause size={15} aria-hidden="true" />
                    )}
                    {paused ? "Resume" : "Pause"}
                  </motion.button>
                  {canLogEarly && (
                    <button
                      type="button"
                      onClick={() => finishSession(false)}
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-400/45 hover:text-emerald-200"
                    >
                      <Square size={14} aria-hidden="true" /> Finish &amp; log
                    </button>
                  )}
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setPaused(false);
                  setBreaksThisSession(0);
                  setRemaining(durationSec);
                }}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 text-sm font-medium text-slate-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <RotateCcw size={14} aria-hidden="true" /> Reset
              </button>
            </div>
          </SurfaceCard>
        </StaggerItem>

        <div className="space-y-5">
          <StaggerItem index={1}>
            <SurfaceCard className="p-6">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                Session length
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {FOCUS_PRESETS.map((min) => {
                  const active = durationMin === min;
                  return (
                    <button
                      key={min}
                      type="button"
                      disabled={running}
                      onClick={() => pickDuration(min)}
                      aria-pressed={active}
                      className={`h-10 min-w-[64px] rounded-lg border px-4 text-sm font-semibold tabular-nums transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                        active
                          ? "border-sky-400/60 bg-sky-400/18 text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {min}m
                    </button>
                  );
                })}
                <Select
                  value={String(durationMin)}
                  onValueChange={(v) => pickDuration(Number(v))}
                  disabled={running}
                >
                  <SelectTrigger
                    className="h-10 w-[150px] rounded-lg border-white/10 bg-white/[0.03] text-sm text-slate-200"
                    aria-label="Custom duration (5 to 60 minutes)"
                  >
                    <SelectValue placeholder="Custom" />
                  </SelectTrigger>
                  <SelectContent className="nova-scroll max-h-64 border-white/10 bg-[#0D1424]">
                    {Array.from({ length: 12 }, (_, i) => (i + 1) * 5).map((min) => (
                      <SelectItem key={min} value={String(min)}>
                        {min} minutes
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Choose a preset or any duration from 5 to 60 minutes before starting.
              </p>
            </SurfaceCard>
          </StaggerItem>

          <StaggerItem index={2}>
            <SurfaceCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                  Focus record
                </h2>
                {breaksThisSession > 0 && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                    <AlertTriangle size={12} aria-hidden="true" /> {breaksThisSession} break
                    {breaksThisSession > 1 ? "s" : ""} this session
                  </span>
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/8 pt-5 sm:grid-cols-4 lg:grid-cols-2">
                <StatReadout
                  icon={<Zap size={14} aria-hidden="true" />}
                  label="Focused today"
                  value={formatDurationLong(todaySeconds)}
                  accent="#34D399"
                />
                <StatReadout
                  icon={<Coffee size={14} aria-hidden="true" />}
                  label="Total focused"
                  value={formatDurationLong(stats.focusSeconds)}
                  accent="#38BDF8"
                />
                <StatReadout
                  icon={<Play size={14} aria-hidden="true" />}
                  label="Sessions logged"
                  value={String(stats.focusSessions)}
                  accent="#818CF8"
                />
                <StatReadout
                  icon={<AlertTriangle size={14} aria-hidden="true" />}
                  label="Focus breaks"
                  value={String(stats.focusBreaks)}
                  accent="#F59E0B"
                />
              </div>
            </SurfaceCard>
          </StaggerItem>

          <StaggerItem index={3}>
            <p className="border-t border-white/8 pt-4 text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">Focus guard:</span> switching tabs,
              minimising the window or clicking away while running pauses the timer immediately and
              records the interruption in your local stats.
            </p>
          </StaggerItem>
        </div>
      </div>
    </section>
  );
}

function StatReadout({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
        <span style={{ color: accent }}>{icon}</span>
        {label}
      </p>
      <p className="font-display mt-1.5 text-2xl font-bold tabular-nums text-white">{value}</p>
    </div>
  );
}
