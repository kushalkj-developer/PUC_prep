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
  const isPhysicsModels = branch === "models" && subjectId === "physics";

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
      <div className={isPhysicsModels ? "print-hide" : undefined}>
        <ViewHeader
          eyebrow={`${branchMeta.shortTitle} · ${subject.stream}`}
          title={`${subject.name} — ${branchMeta.title}`}
          subtitle={subject.description}
          accent={subject.accent}
          onBack={onBack}
          backLabel={branchMeta.shortTitle}
          right={
            <span
              className="flex h-16 w-16 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: subject.accentSoft,
                borderColor: `${subject.accent}44`,
                color: subject.accent,
                boxShadow: `0 0 32px ${subject.accent}22`,
              }}
              aria-hidden="true"
            >
              <Icon size={30} strokeWidth={1.8} />
            </span>
          }
        />
      </div>

      {isPhysicsModels ? (
        <PhysicsBankView />
      ) : (
        <StaggerItem index={0}>
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
            <BookOpenText size={24} className="mx-auto mb-3 text-slate-600" aria-hidden="true" />
            <p className="font-medium text-slate-300">Chapter-wise questions with answers</p>
            <p className="mt-1 text-sm text-slate-500">
              {subject.name} chapters ({subject.chapters}) will appear here.
            </p>
          </div>
        </StaggerItem>
      )}
    </section>
  );
}

