"use client";

import { BookOpenText } from "lucide-react";
import { BRANCHES, SUBJECT_MAP, type BranchId } from "../data";
import { SUBJECT_ICONS } from "../subjectIcons";
import { StaggerItem, ViewHeader } from "./shared";
import { PhysicsBankView } from "../physics/PhysicsBankView";

interface SubjectViewProps {
  branch: BranchId;
  subjectId: string;
  onBack: () => void;
}

export function SubjectView({ branch, subjectId, onBack }: SubjectViewProps) {
  const subject = SUBJECT_MAP[subjectId];
  const branchMeta = BRANCHES[branch];
  const Icon = SUBJECT_ICONS[subjectId] ?? BookOpenText;
  const isPhysicsBank = subjectId === "physics" && (branch === "models" || branch === "pyqs");

  if (!subject) {
    return (
      <section aria-label="Subject not found">
        <ViewHeader
          eyebrow="404"
          title="Subject not found"
          subtitle="That subject does not exist in this branch."
          onBack={onBack}
          backLabel="Back"
        />
      </section>
    );
  }

  return (
    <section aria-label={`${subject.name} — ${branchMeta.title}`}>
      <div className={isPhysicsBank ? "print-hide" : undefined}>
        <ViewHeader
          eyebrow={`${branchMeta.shortTitle} · ${subject.stream}`}
          title={`${subject.name} — ${branchMeta.title}`}
          subtitle={subject.description}
          accent={subject.accent}
          onBack={onBack}
          backLabel={branchMeta.shortTitle}
          right={
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: subject.accentSoft,
                borderColor: `${subject.accent}44`,
                color: subject.accent,
              }}
              aria-hidden="true"
            >
              <Icon size={26} strokeWidth={1.9} />
            </span>
          }
        />
      </div>

      {isPhysicsBank ? (
        <PhysicsBankView mode={branch as "models" | "pyqs"} />
      ) : (
        <StaggerItem index={0}>
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#0D1424]/50 p-12 text-center">
            <BookOpenText size={24} className="mx-auto mb-3 text-slate-500" aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-slate-200">
              Chapter-wise questions coming soon
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              {subject.name} ({subject.chapters} chapters) is queued for this track. Physics is fully live in both Model QPs and PYQs.
            </p>
          </div>
        </StaggerItem>
      )}
    </section>
  );
}
