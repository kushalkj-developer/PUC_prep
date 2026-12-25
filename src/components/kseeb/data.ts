export const APP_NAME = "NOVA·12";
export const APP_TAGLINE = "Your orbit around the Karnataka State Board — engineered for top scores.";
export const FOOTER_TEXT = `© 2025 ${APP_NAME}. All Rights Reserved.`;
export const DEFAULT_EXAM_DATE = "2026-03-02"; // KSEEB PUC-II board exams, March 2026

export type BranchId = "models" | "pyqs";

export interface Branch {
  id: BranchId;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  hash: string;
}

export const BRANCHES: Record<BranchId, Branch> = {
  models: {
    id: "models",
    title: "Model Question Papers",
    shortTitle: "Model QPs",
    tagline: "Chapter-wise model questions with answers",
    description:
      "Board-pattern model questions organized chapter by chapter with answers against the latest KSEEB blueprint.",
    hash: "#/models",
  },
  pyqs: {
    id: "pyqs",
    title: "Previous Year Questions",
    shortTitle: "PYQs",
    tagline: "Chapter-wise board questions with answers",
    description:
      "Previous year KSEEB board questions organized chapter by chapter with answers so you can revise what actually matters.",
    hash: "#/pyqs",
  },
};

export interface Subject {
  id: string;
  name: string;
  stream: string;
  accent: string; // hex accent color
  accentSoft: string; // rgba soft variant
  description: string;
  chapters: number;
}

export const SUBJECTS: Subject[] = [
  {
    id: "physics",
    name: "Physics",
    stream: "Science",
    accent: "#22d3ee",
    accentSoft: "rgba(34, 211, 238, 0.14)",
    description:
      "Mechanics to modern physics — derivations, numericals and the famous 5-mark long-answer questions.",
    chapters: 14,
  },
  {
    id: "chemistry",
    name: "Chemistry",
    stream: "Science",
    accent: "#fbbf24",
    accentSoft: "rgba(251, 191, 36, 0.14)",
    description:
      "Physical, organic and inorganic — named reactions, numericals and structural questions with board weightage.",
    chapters: 16,
  },
  {
    id: "mathematics",
    name: "Mathematics",
    stream: "Science",
    accent: "#fb7185",
    accentSoft: "rgba(251, 113, 133, 0.14)",
    description:
      "Calculus, algebra, vectors and probability — the 80-mark paper where every step earns you marks.",
    chapters: 13,
  },
  {
    id: "computerscience",
    name: "Computer Science",
    stream: "Science",
    accent: "#34d399",
    accentSoft: "rgba(52, 211, 153, 0.14)",
    description:
      "C++ / Java, data structures, SQL and logic building — theory plus programs with expected outputs.",
    chapters: 14,
  },
  {
    id: "kannada",
    name: "Kannada",
    stream: "Language",
    accent: "#fb923c",
    accentSoft: "rgba(251, 146, 60, 0.14)",
    description:
      "Prose, poetry and grammar — summarised lessons, poetic extracts and the decisive essay section.",
    chapters: 12,
  },
  {
    id: "english",
    name: "English",
    stream: "Language",
    accent: "#a78bfa",
    accentSoft: "rgba(167, 139, 250, 0.14)",
    description:
      "Prose, poetry, comprehension and composition — passage-based questions and precise-writing practice.",
    chapters: 12,
  },
];

export const SUBJECT_MAP: Record<string, Subject> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
);

export const FOCUS_PRESETS = [5, 15, 25, 45, 60];

export function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function formatDurationLong(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function daysUntil(dateStr: string): number {
  const target = new Date(`${dateStr}T00:00:00`);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}
