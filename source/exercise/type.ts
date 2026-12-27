import type { Translated } from "@sharadox/internationalization-web-library/locale/type";
import type { Exercise } from "@sharadox/training-web-library/exercise/type";

/** The languages of the owner's plan: American English and European Portuguese. */
export type TrainingLocale = "en" | "pt";

/** Text in both languages of the plan. */
export type TrainingText = Translated<TrainingLocale>;

/**
 * An exercise of the owner's plan: the training library's `Exercise`, plus the studies it leans on (identifiers of
 * `TRAINING_SOURCES`, from `@sharadox/micael-pires-web-library/training-source`).
 */
export type TrainingExercise = Exercise<TrainingLocale> & { sources?: readonly string[] };
