import type { Translated } from "@sharadox/internationalization-web-library/locale/type";

/** The application's languages: American English and European Portuguese. */
export type HealthLocale = "en" | "pt";

/** A text in both languages. */
export type HealthText = Translated<HealthLocale>;
