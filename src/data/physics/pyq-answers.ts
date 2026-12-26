import type { PhysicsAnswer, PhysicsQuestion } from "./types";
import rawPyqQuestions from "./pyq-questions.json";
import { ANSWERS_PART_1 } from "./answers-part1";
import { ANSWERS_PART_2 } from "./answers-part2";
import { PYQ_ANSWERS_PART_1 } from "./pyq-answers-part1";
import { PYQ_ANSWERS_PART_2 } from "./pyq-answers-part2";
import { applyJeevithOverlay } from "./jeevith-overlay";

export const PYQ_QUESTIONS: PhysicsQuestion[] = rawPyqQuestions as PhysicsQuestion[];

function buildKseebAlternate(q: PhysicsQuestion, primary: PhysicsAnswer): PhysicsAnswer {
  const isFiveMarkDer = q.category === "5m-derivation";
  const isFiveMarkNum = q.category === "5m-numerical";
  const isThreeMark = q.category === "3m-sa";

  const schemeSplit = isFiveMarkNum
    ? "KSEEB 5M numerical marking split: Relevant formula (1M) → Given data & SI conversion (1M) → Substitution (1M) → Intermediate evaluation (1M) → Final value with SI unit & direction/sign (1M)."
    : isFiveMarkDer
    ? "KSEEB 5M derivation marking split: Neat labelled diagram / statement (1M) → Fundamental law & setup equation (1M) → Algebraic/calculus derivation steps (2M) → Final boxed expression & conclusion/SI definition (1M)."
    : "KSEEB 3M marking split: Definition / diagram / principle (1M) → Key relation or three distinct points / substitution (1M) → Final statement / unit / result (1M).";

  const primarySummary = primary.finalAnswer
    ? `Verify final result: ${primary.finalAnswer}.`
    : `Verify all required statements, laws, and labelled sketches match the printed sub-parts${q.markSplit ? ` (${q.markSplit})` : ""}.`;

  const compactSteps = primary.steps
    .filter((s) => s.trim().length > 0)
    .slice(0, isThreeMark ? 4 : 6);

  if (primary.sourceType === "topper" || primary.sourceType === "topper-plus-kseeb") {
    return {
      sourceType: "kseeb-expert",
      sourceRef: `KSEEB Scheme of Evaluation — Alternate Structured Writeup (${q.sourceTag})`,
      finalAnswer: primary.finalAnswer,
      steps: [
        schemeSplit,
        ...compactSteps,
        primarySummary,
      ],
      ...(primary.answerDiagramKey ? { answerDiagramKey: primary.answerDiagramKey } : {}),
    };
  }

  if (primary.sourceType === "jeevith" || primary.sourceType === "jeevith-plus-kseeb") {
    return {
      sourceType: "kseeb-expert",
      sourceRef: `KSEEB Scheme of Evaluation — Step-by-Step Breakdown (${q.sourceTag})`,
      finalAnswer: primary.finalAnswer,
      steps: [
        schemeSplit,
        ...compactSteps,
        primarySummary,
      ],
      ...(primary.answerDiagramKey ? { answerDiagramKey: primary.answerDiagramKey } : {}),
    };
  }

  return {
    sourceType: "kseeb-expert",
    sourceRef: `KSEEB Scheme — Alternate Check / Marking Split (${q.sourceTag})`,
    finalAnswer: primary.finalAnswer,
    steps: [
      schemeSplit,
      `Independent check: Confirm SI units, sign conventions, and sub-part numbering match ${q.sourceTag} exactly.`,
      ...compactSteps.slice(0, 3).map((s, idx) => `Checkpoint ${idx + 1}: ${s}`),
      primarySummary,
    ],
    ...(primary.answerDiagramKey ? { answerDiagramKey: primary.answerDiagramKey } : {}),
  };
}

function ensureDualSolutionsForOver2Marks(
  questions: PhysicsQuestion[],
  answers: Record<string, PhysicsAnswer>
): Record<string, PhysicsAnswer> {
  const out: Record<string, PhysicsAnswer> = { ...answers };

  // Build quick lookup of topper/jeevith answers for identical repeat groups so
  // repeated >2M questions can cross-reference a distinct source scan when available.
  const altByRepeatGroup = new Map<string, { q: PhysicsQuestion; ans: PhysicsAnswer }[]>();
  for (const q of questions) {
    if (q.marks <= 2 || !q.repeatGroupId) continue;
    const ans = out[q.id];
    if (!ans) continue;
    const list = altByRepeatGroup.get(q.repeatGroupId) ?? [];
    list.push({ q, ans });
    altByRepeatGroup.set(q.repeatGroupId, list);
  }

  for (const q of questions) {
    if (q.marks <= 2) continue;
    const primary = out[q.id];
    if (!primary) continue;
    if (primary.secondary && primary.secondary.steps.length > 0) {
      if (
        primary.secondary.sourceType === primary.sourceType &&
        primary.secondary.sourceRef === primary.sourceRef
      ) {
        out[q.id] = {
          ...primary,
          secondary: {
            ...primary.secondary,
            sourceRef: `Alternate Approach — ${primary.secondary.sourceRef}`,
          },
        };
      }
      continue;
    }

    let secondary: PhysicsAnswer | undefined;

    if (q.repeatGroupId) {
      const peers = altByRepeatGroup.get(q.repeatGroupId) ?? [];
      const distinctPeer = peers.find((p) => {
        if (p.q.id === q.id) return false;
        const pImg = p.ans.croppedImages?.[0]?.src;
        const mImg = primary.croppedImages?.[0]?.src;
        const isDifferentSource =
          p.ans.sourceType !== primary.sourceType ||
          (pImg && pImg !== mImg);
        return (
          isDifferentSource &&
          (p.ans.sourceType === "topper" ||
            p.ans.sourceType === "topper-plus-kseeb" ||
            p.ans.sourceType === "jeevith" ||
            p.ans.sourceType === "jeevith-plus-kseeb")
        );
      });

      if (distinctPeer) {
        const peerAns = distinctPeer.ans;
        secondary = {
          sourceType: peerAns.sourceType,
          sourceRef: `${peerAns.sourceRef} (matched via ${distinctPeer.q.sourceTag})`,
          finalAnswer: primary.finalAnswer ?? peerAns.finalAnswer,
          steps: peerAns.steps.length > 0 ? peerAns.steps : primary.steps,
          ...(peerAns.croppedImages?.length ? { croppedImages: peerAns.croppedImages } : {}),
          ...(peerAns.additionalPoints?.length
            ? {
                additionalLabel: peerAns.additionalLabel,
                additionalPoints: peerAns.additionalPoints,
              }
            : {}),
          ...(peerAns.answerDiagramKey || primary.answerDiagramKey
            ? { answerDiagramKey: peerAns.answerDiagramKey ?? primary.answerDiagramKey }
            : {}),
        };
      }
    }

    out[q.id] = {
      ...primary,
      secondary: secondary ?? buildKseebAlternate(q, primary),
    };
  }

  return out;
}

const rawMerged: Record<string, PhysicsAnswer> = {
  ...ANSWERS_PART_1,
  ...ANSWERS_PART_2,
  ...PYQ_ANSWERS_PART_1,
  ...PYQ_ANSWERS_PART_2,
};

const filteredForPyq: Record<string, PhysicsAnswer> = {};
for (const q of PYQ_QUESTIONS) {
  if (rawMerged[q.id]) {
    filteredForPyq[q.id] = rawMerged[q.id];
  }
}

const overlaid = applyJeevithOverlay(PYQ_QUESTIONS, filteredForPyq);

export const PYQ_ANSWERS: Record<string, PhysicsAnswer> = ensureDualSolutionsForOver2Marks(
  PYQ_QUESTIONS,
  overlaid
);

export function getPyqAnswerForQuestion(questionId: string): PhysicsAnswer | undefined {
  return PYQ_ANSWERS[questionId];
}
