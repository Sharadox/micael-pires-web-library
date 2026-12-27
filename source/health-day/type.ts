import type { NutritionProfile } from "@sharadox/nutrition-web-library/nutrition-target/type";
import type { NutritionDay } from "@sharadox/nutrition-web-library/nutrition-record/type";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/** Body measurements taken on a day, each optional. */
export type BodyRecord = {
  weightKilograms?: number;
  waistCentimeters?: number;
  /** Beats a minute, taken lying down right after waking. */
  restingHeartRate?: number;
};

/** Everything the owner recorded on one day (`yyyy-mm-dd`, local): one end-to-end encrypted item. */
export type HealthDay = {
  version: 1;
  date: string;
  training: TrainingDay;
  nutrition: NutritionDay;
  body?: BodyRecord;
};

/** The owner's own numbers: one end-to-end encrypted item. */
export type HealthProfile = {
  version: 1;
  nutrition: NutritionProfile;
  /** The program's first day (`yyyy-mm-dd`): week 1 holds it. */
  programStartDate: string;
};

/** A picture the owner took of a recipe they made: one end-to-end encrypted item each. */
export type HealthPhoto = {
  version: 1;
  /** The recipe's identifier. */
  recipe: string;
  /** The image type, read from the file's own bytes. */
  type: "image/jpeg" | "image/png" | "image/webp";
  /** The image's bytes, base64url. */
  data: string;
  /** When it was added (ISO time). */
  createdAt: string;
};
