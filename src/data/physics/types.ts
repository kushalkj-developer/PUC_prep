export type PaperCode =
  | "26-M1"
  | "26-M2"
  | "26-M3"
  | "26-M4"
  | "26-M5"
  | "M1-25"
  | "E1-25"
  | "25-M1"
  | "25-M2"
  | "25-M3"
  | "24-M1"
  | "24-M2"
  | "24-M3";

export type MarkCategory =
  | "1m-mcq"
  | "1m-fib"
  | "2m-sa"
  | "3m-sa"
  | "5m-derivation"
  | "5m-numerical";

export type AnswerSourceType =
  | "topper"
  | "jeevith"
  | "topper-plus-kseeb"
  | "jeevith-plus-kseeb"
  | "kseeb-expert";

export interface MatchTable {
  col1Title: string;
  col2Title: string;
  rows: [string, string, string, string][];
}

export interface PhysicsQuestion {
  id: string;
  chapter: number;
  category: MarkCategory;
  marks: number;
  sourceTag: string;
  paperCode: PaperCode;
  qNumber: number;
  stem: string;
  markSplit?: string;
  options?: string[];
  matchTable?: MatchTable;
  questionDiagramKey?: string;
  repeatGroupId?: string;
  repeatIndex?: number;
  repeatTotal?: number;
  twistNote?: string;
}

export interface CroppedAnswerImage {
  src: string;
  caption: string;
  marksCovered: string;
}

export interface PhysicsAnswer {
  sourceType: AnswerSourceType;
  sourceRef: string;
  finalAnswer?: string;
  steps: string[];
  additionalPoints?: string[];
  additionalLabel?: string;
  croppedImages?: CroppedAnswerImage[];
  answerDiagramKey?: string;
}

export interface PaperInventoryEntry {
  code: PaperCode;
  title: string;
  session: string;
  kind: "MQP" | "PYQ";
  language: "English";
  expectedCount: number;
}

export const PAPER_INVENTORY: PaperInventoryEntry[] = [
  { code: "26-M1", title: "2026–27 Model Question Paper 1", session: "2026–27", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "26-M2", title: "2026–27 Model Question Paper 2", session: "2026–27", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "26-M3", title: "2026–27 Model Question Paper 3", session: "2026–27", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "26-M4", title: "2026–27 Model Question Paper 4", session: "2026–27", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "26-M5", title: "2026–27 Model Question Paper 5", session: "2026–27", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "M1-25", title: "2025 Annual Examination (Exam-1)", session: "Mar 2025", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "E1-25", title: "2025 Examination (Supplementary / Exam-2)", session: "2025", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "25-M1", title: "2025–26 Model Question Paper 1", session: "2025–26", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "25-M2", title: "2025–26 Model Question Paper 2", session: "2025–26", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "25-M3", title: "2025–26 Model Question Paper 3", session: "2025–26", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "24-M1", title: "2024–25 Model Question Paper 1", session: "2024–25", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "24-M2", title: "2024–25 Model Question Paper 2", session: "2024–25", kind: "MQP", language: "English", expectedCount: 45 },
  { code: "24-M3", title: "2024–25 Model Question Paper 3", session: "2024–25", kind: "MQP", language: "English", expectedCount: 45 },
];

export interface ChapterMeta {
  number: number;
  title: string;
  shortTitle: string;
  part: "Part I" | "Part II";
}

export const CHAPTER_META: ChapterMeta[] = [
  { number: 1, title: "Electric Charges and Fields", shortTitle: "Electric Charges", part: "Part I" },
  { number: 2, title: "Electrostatic Potential and Capacitance", shortTitle: "Potential & Capacitance", part: "Part I" },
  { number: 3, title: "Current Electricity", shortTitle: "Current Electricity", part: "Part I" },
  { number: 4, title: "Moving Charges and Magnetism", shortTitle: "Moving Charges", part: "Part I" },
  { number: 5, title: "Magnetism and Matter", shortTitle: "Magnetism & Matter", part: "Part I" },
  { number: 6, title: "Electromagnetic Induction", shortTitle: "EMI", part: "Part I" },
  { number: 7, title: "Alternating Current", shortTitle: "Alternating Current", part: "Part I" },
  { number: 8, title: "Electromagnetic Waves", shortTitle: "EM Waves", part: "Part I" },
  { number: 9, title: "Ray Optics and Optical Instruments", shortTitle: "Ray Optics", part: "Part II" },
  { number: 10, title: "Wave Optics", shortTitle: "Wave Optics", part: "Part II" },
  { number: 11, title: "Dual Nature of Radiation and Matter", shortTitle: "Dual Nature", part: "Part II" },
  { number: 12, title: "Atoms", shortTitle: "Atoms", part: "Part II" },
  { number: 13, title: "Nuclei", shortTitle: "Nuclei", part: "Part II" },
  { number: 14, title: "Semiconductor Electronics", shortTitle: "Semiconductors", part: "Part II" },
];

export const MARK_CATEGORIES: { id: MarkCategory; label: string; shortLabel: string; marks: number; expectedPerPaper: number }[] = [
  { id: "1m-mcq", label: "1 Mark — Multiple Choice", shortLabel: "1M MCQ", marks: 1, expectedPerPaper: 15 },
  { id: "1m-fib", label: "1 Mark — Fill in the Blanks", shortLabel: "1M FIB", marks: 1, expectedPerPaper: 5 },
  { id: "2m-sa", label: "2 Marks — Short Answer", shortLabel: "2M SA", marks: 2, expectedPerPaper: 8 },
  { id: "3m-sa", label: "3 Marks — Short Answer", shortLabel: "3M SA", marks: 3, expectedPerPaper: 8 },
  { id: "5m-derivation", label: "5 Marks — Derivations", shortLabel: "5M Der", marks: 5, expectedPerPaper: 5 },
  { id: "5m-numerical", label: "5 Marks — Numericals", shortLabel: "5M Num", marks: 5, expectedPerPaper: 4 },
];

export const SOURCE_PDF_HEADING_TYPOS = [
  { chapter: "Ch 6 — Electromagnetic Induction", section: "1M MCQ", printedHeading: 17, actualListed: 16 },
  { chapter: "Ch 9 — Ray Optics & Optical Instruments", section: "1M MCQ", printedHeading: 16, actualListed: 15 },
  { chapter: "Ch 9 — Ray Optics & Optical Instruments", section: "3M SA", printedHeading: 12, actualListed: 11 },
  { chapter: "Ch 13 — Nuclei", section: "3M SA", printedHeading: 12, actualListed: 13 },
];

export const ANSWER_SOURCE_LABELS: Record<AnswerSourceType, { label: string; tone: string }> = {
  topper: { label: "Topper Script (70/70)", tone: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10" },
  "topper-plus-kseeb": { label: "Topper + KSEEB Addition", tone: "text-emerald-200 border-emerald-400/30 bg-emerald-400/10" },
  jeevith: { label: "Jeevith Guide", tone: "text-amber-300 border-amber-400/30 bg-amber-400/10" },
  "jeevith-plus-kseeb": { label: "Jeevith + KSEEB Addition", tone: "text-amber-200 border-amber-400/30 bg-amber-400/10" },
  "kseeb-expert": { label: "KSEEB Scheme of Evaluation", tone: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10" },
};
