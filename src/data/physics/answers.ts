import type { PhysicsAnswer, PhysicsQuestion } from "./types";
import rawQuestions from "./questions.json";
import { ANSWERS_PART_1 } from "./answers-part1";
import { ANSWERS_PART_2 } from "./answers-part2";
import { applyJeevithOverlay } from "./jeevith-overlay";

export const PHYSICS_QUESTIONS: PhysicsQuestion[] = rawQuestions as PhysicsQuestion[];

export const PHYSICS_ANSWERS: Record<string, PhysicsAnswer> = applyJeevithOverlay(
  PHYSICS_QUESTIONS,
  {
    ...ANSWERS_PART_1,
    ...ANSWERS_PART_2,
  }
);

export function getAnswerForQuestion(questionId: string): PhysicsAnswer | undefined {
  return PHYSICS_ANSWERS[questionId];
}
