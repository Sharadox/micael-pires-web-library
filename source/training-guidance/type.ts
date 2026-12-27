import type { TrainingText } from "@sharadox/micael-pires-web-library/exercise/type";

/** A short text the training application shows: a title and a few paragraphs. */
export type TrainingGuidance = {
  /** Kebab case (`pain-rule`). */
  identifier: string;
  title: TrainingText;
  paragraphs: readonly TrainingText[];
  /** Identifiers of `TRAINING_SOURCES` the text leans on. */
  sources?: readonly string[];
};
