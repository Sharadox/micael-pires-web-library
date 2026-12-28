import type { HealthText } from "@sharadox/micael-pires-web-library/health-locale/type";

/** The application's main areas, across the top. */
export type HealthAreaKey = "today" | "training" | "nutrition" | "progress" | "finance" | "data";

/** One section of an area's page, for its side menu. */
export type HealthSection = { id: string; title: HealthText };

/** One main area: where it is, its words and its sections. */
export type HealthArea = {
  key: HealthAreaKey;
  /** The path after the locale ("" for Today, "/training"…). */
  path: string;
  title: HealthText;
  description: HealthText;
  sections: readonly HealthSection[];
};
