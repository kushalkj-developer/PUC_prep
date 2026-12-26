"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BRANCHES, SUBJECTS, type BranchId, type Subject } from "../data";
import { getSubjectIcon } from "../subjectIcons";
import { MetaRow, StaggerItem, ViewHeader } from "./shared";

interface BranchViewProps {
  branch: BranchId;
  onBack: () => void;
  navigateSubject: (subjectId: string) => void;
}

export function BranchView({ branch, onBack, navigateSubject }: BranchViewProps) {
  const meta = BRANCHES[branch];
  const accent = branch === "models" ? "#38BDF8" : "#F59E0B";

  return (
    <section aria-label={`${meta.title} branch`}>
      <ViewHeader
        eyebrow={`Track · ${meta.shortTitle}`}
        title={meta.title}
        subtitle={meta.description}
        accent={accent}
        onBack={onBack}
        backLabel="Home"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SUBJECTS.map((subject: Subject, i: number) => {
          const Icon = getSubjectIcon(subject.id);
          const isPhysics = subject.id === "physics";
          const liveNote = isPhysics
            ? branch === "pyqs"
              ? "459 Qs live"
              : "585 Qs live"
            : `${subject.chapters} chapters`;

          return (
            <StaggerItem key={subject.id} index={i}>
              <motion.button
                type="button"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                onClick={() => navigateSubject(subject.id)}
                aria-label={`Open ${subject.name} — ${meta.title}`}
                className="nova-surface-interactive group flex h-full w-full flex-col rounded-2xl p-6 text-left"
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
                    <Icon size={21} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                    {subject.stream}
                  </span>
                </div>

                <h2 className="font-display mt-5 text-xl font-bold text-white">
                  {subject.name}
                </h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {subject.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/8 pt-4">
                  <MetaRow
                    items={[
                      <span key="ch" className="tabular-nums">
                        {subject.chapters} ch
                      </span>,
                      <span
                        key="live"
                        className="tabular-nums"
                        style={isPhysics ? { color: accent } : undefined}
                      >
                        {liveNote}
                      </span>,
                    ]}
                  />
                  <span
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold transition-all group-hover:gap-2"
                    style={{ color: subject.accent }}
                  >
                    Open
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            </StaggerItem>
          );
        })}
      </div>
    </section>
  );
}
