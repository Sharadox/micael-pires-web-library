import type { TrainingText } from "@sharadox/micael-pires-web-library/exercise/type";

/** A study or guideline the training plan leans on. */
export type TrainingSource = {
  /** Kebab case: the first author or organization and the year (`nielsen-2014`). */
  identifier: string;
  /** The title as published (in its own language, not translated). */
  title: string;
  /** The authors or the organization, as cited. */
  authors: string;
  /** The journal or publisher. */
  publication: string;
  year: number;
  /** The Digital Object Identifier, without its address. */
  doi: string;
  /** Where to read it: `https://doi.org/<doi>`. */
  address: string;
  /** What the plan takes from it, in plain words, in both languages. */
  finding: TrainingText;
};
