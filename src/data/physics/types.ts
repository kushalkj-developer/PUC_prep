export type ModelPaperCode =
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

export type PyqPaperCode =
  | "A1-2024"
  | "A2-2024"
  | "A3-2024"
  | "LX-2025"
  | "H2-2025"
  | "X1-2025"
  | "M1-25"
  | "E1-25"
  | "V1-2026"
  | "26E204";

export type PaperCode = ModelPaperCode | PyqPaperCode;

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
  secondary?: PhysicsAnswer;
}

export interface PaperInventoryEntry {
  code: PaperCode;
  title: string;
  session: string;
  kind: "MQP" | "PYQ";
  language: "English";
  expectedCount: number;
}

export interface PartEAppendixEntry {
  paperCode: PyqPaperCode;
  qLabel: string;
  chapter: number;
  category: MarkCategory;
  stem: string;
  options?: string[];
  answerSummary: string;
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

export const PYQ_PAPER_INVENTORY: PaperInventoryEntry[] = [
  { code: "V1-2026", title: "2026 Annual Examination – 1 (V1 – 2026)", session: "Mar 2026", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "26E204", title: "2026 Examination – 2 (26E204)", session: "2026", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "M1-25", title: "2025 Annual Examination – 1 (M1-25)", session: "Mar 2025", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "E1-25", title: "2025 Examination – 2 (E1-25)", session: "2025", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "H2-2025", title: "2025 Exam – April (H2 – 2025)", session: "Apr 2025", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "LX-2025", title: "2025 Exam – 3 (LX – 2025)", session: "2025", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "X1-2025", title: "2025 New Syllabus Exam (X1 – 2025)", session: "2025", kind: "PYQ", language: "English", expectedCount: 45 },
  { code: "A1-2024", title: "2024 Annual Examination – 1 (A1 – 2024)", session: "Mar 2024", kind: "PYQ", language: "English", expectedCount: 48 },
  { code: "A2-2024", title: "2024 Examination – 2 (A2 – 2024)", session: "2024", kind: "PYQ", language: "English", expectedCount: 48 },
  { code: "A3-2024", title: "2024 Examination – 3 (A3 – 2024)", session: "2024", kind: "PYQ", language: "English", expectedCount: 48 },
];

export const PART_E_PYQ_APPENDIX: PartEAppendixEntry[] = [
  {
    paperCode: "A1-2024",
    qLabel: "Part-E Q46 (VC Alt)",
    chapter: 3,
    category: "5m-numerical",
    stem: "In a Wheatstone's network ABCD, resistances AB = 10 Ω, BC = 20 Ω, CD = 15 Ω and DA = 5 Ω are connected in cyclic order. A cell of emf 10 V is connected between A and C. A galvanometer of resistance 10 Ω is connected between B and D. Calculate the electric current flowing through the galvanometer.",
    answerSummary: "I_g = 2/49 A ≈ 0.0408 A (40.8 mA) flowing from D to B (I₁ = 15/49 A, I₂ = 26/49 A by KVL)",
  },
  {
    paperCode: "X1-2025",
    qLabel: "Part-E Q7 (VC Alt)",
    chapter: 7,
    category: "1m-mcq",
    stem: "When a.c. is passed through an a.c. circuit, it is observed that the voltage and the current are in phase. Along with the a.c. source, the circuit :",
    options: [
      "a) has a series combination of resistance and capacitance.",
      "b) has only inductance.",
      "c) has only capacitance.",
      "d) may have only resistance or may have a suitable series combination of inductance (L), capacitance (C) and resistance (R).",
    ],
    answerSummary: "(d) may have only resistance or may have a suitable series combination of L, C and R (at resonance X_L = X_C)",
  },
  {
    paperCode: "H2-2025",
    qLabel: "Part-E Q6 (VC Alt)",
    chapter: 6,
    category: "1m-mcq",
    stem: "A long straight wire having increasing current at steady rate is placed along the axis of a circular conducting ring with plane of the ring perpendicular to the plane of paper. When viewed from above towards the ring, the wire",
    options: [
      "a) induces clockwise current in the ring",
      "b) induces anti-clockwise current in the ring",
      "c) does not induce current in the ring",
      "d) induces current in the ring, which changes its direction with respect to time.",
    ],
    answerSummary: "(c) does not induce current in the ring (magnetic field lines lie in the plane of the ring, φ_B = 0)",
  },
  {
    paperCode: "H2-2025",
    qLabel: "Part-E Q42 (VC Alt)",
    chapter: 2,
    category: "5m-numerical",
    stem: "Four 9 μF capacitors are connected at each side of a square. A 300V supply is connected across adjacent corners of the square. Determine a) Equivalent capacitance across adjacent corners of square and b) the charge on each capacitor.",
    answerSummary: "C_eq = 12 μF; Q on directly connected capacitor = 2.7 mC, Q on each of the 3 series capacitors = 0.9 mC",
  },
  {
    paperCode: "LX-2025",
    qLabel: "Part-E Q7 (VC Alt)",
    chapter: 6,
    category: "1m-mcq",
    stem: "A rectangular loop is moving out of a uniform magnetic field region to a field – free region with constant velocity V⃗. Here the magnetic field direction is perpendicular to the plane of the loop. Then, in the coil",
    options: [
      "a) No emf is induced",
      "b) No current is induced",
      "c) Constant emf is induced",
      "d) Varying emf is induced",
    ],
    answerSummary: "(c) Constant emf is induced (ε = Bℓv is constant while exiting at uniform velocity)",
  },
  {
    paperCode: "26E204",
    qLabel: "Part-E VII.9 (VC Alt)",
    chapter: 9,
    category: "1m-mcq",
    stem: "When the angle of incidence of a ray of light in a triangular prism is increased, how does the angle of deviation change?",
    options: [
      "a) Increases",
      "b) Decreases",
      "c) Remains same",
      "d) First decreases then increases.",
    ],
    answerSummary: "(d) First decreases then increases",
  },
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
