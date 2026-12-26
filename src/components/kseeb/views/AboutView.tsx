"use client";

import {
  Command,
  Gauge,
  Keyboard,
  Layers,
  BarChart3,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { APP_NAME } from "../data";
import { MetaRow, StaggerItem, SurfaceCard, ViewHeader } from "./shared";

const FEATURES = [
  {
    icon: Layers,
    title: "Two question banks",
    desc: "Chapter-wise Model Question Papers and Previous Year Questions organized marks-wise with priority topper and Jeevith answers.",
    accent: "#38BDF8",
  },
  {
    icon: Gauge,
    title: "Focus timer with a guard",
    desc: "Deep-work sessions that pause automatically if you switch tabs or leave the page, counting interruptions honestly.",
    accent: "#34D399",
  },
  {
    icon: BarChart3,
    title: "Local study stats",
    desc: "Daily streaks, subject coverage, weekly focus minutes and an exam countdown computed right in your browser.",
    accent: "#818CF8",
  },
  {
    icon: Smartphone,
    title: "Installable web app",
    desc: "Add NOVA·12 to your home screen from your browser menu to launch it cleanly like a standalone app.",
    accent: "#F59E0B",
  },
  {
    icon: Command,
    title: "Quick Jump palette",
    desc: "Press Ctrl K (or ⌘ K) anywhere to jump immediately to any subject, question bank, timer, or stats screen.",
    accent: "#38BDF8",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    desc: "No accounts, tracking, or external servers for your personal progress. Everything stays in your browser storage.",
    accent: "#FB7185",
  },
] as const;

const SHORTCUTS = [
  { keys: ["Ctrl", "K"], action: "Open Quick Jump command palette" },
  { keys: ["Esc"], action: "Close dialogs, lightbox, or palette" },
  { keys: ["Browser Back"], action: "Return to the previous view" },
  { keys: ["Tab"], action: "Move focus across navigation and controls" },
];

export function AboutView() {
  return (
    <section aria-label="About" className="mx-auto max-w-4xl">
      <ViewHeader
        eyebrow="Overview"
        title={`About ${APP_NAME}`}
        subtitle="A clean, distraction-free study hub built for Karnataka State Board (KSEEB) Class 12 students — combining board-pattern question banks, a disciplined focus timer, and honest local progress tracking."
        accent="#38BDF8"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map((f, i) => (
          <StaggerItem key={f.title} index={i}>
            <SurfaceCard className="h-full p-5 transition-colors hover:border-white/20">
              <div className="flex items-start gap-3.5">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: `${f.accent}18`,
                    borderColor: `${f.accent}35`,
                    color: f.accent,
                  }}
                  aria-hidden="true"
                >
                  <f.icon size={18} />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-white">{f.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.desc}</p>
                </div>
              </div>
            </SurfaceCard>
          </StaggerItem>
        ))}
      </div>

      <StaggerItem index={FEATURES.length}>
        <SurfaceCard className="mt-6 p-6">
          <h2 className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            <Keyboard size={14} className="text-sky-300" aria-hidden="true" /> Keyboard shortcuts
          </h2>
          <ul className="mt-4 divide-y divide-white/[0.06]">
            {SHORTCUTS.map((s) => (
              <li
                key={s.action}
                className="flex items-center justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0"
              >
                <span className="text-slate-300">{s.action}</span>
                <span className="flex shrink-0 gap-1">
                  {s.keys.map((k) => (
                    <kbd
                      key={k}
                      className="rounded border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-slate-200"
                    >
                      {k}
                    </kbd>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </SurfaceCard>
      </StaggerItem>

      <StaggerItem index={FEATURES.length + 1}>
        <MetaRow
          className="mt-6 border-t border-white/8 pt-5"
          items={[
            "Installable via browser menu",
            "Practice material aligned to KSEEB PUC-II pattern",
          ]}
        />
      </StaggerItem>
    </section>
  );
}
