import type { HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

/** The names of the profile form's fields. */
export type ProfileField =
  | "birthDate"
  | "sex"
  | "heightCentimeters"
  | "weightKilograms"
  | "activityFactor"
  | "trainingKilocalories"
  | "goal"
  | "programStartDate";

/** The form's values, any of them missing. */
export type ProfileValues = {
  nutrition?: Partial<HealthProfile["nutrition"]>;
  programStartDate?: string;
};

/** What reading the form gives: the profile, or the first field that is wrong and why (in words). */
export type ProfileRead =
  | { profile: HealthProfile; field?: undefined; error?: undefined }
  | { profile?: undefined; field: ProfileField; error: string };

export interface ProfileFieldsProperties {
  locale: HealthLocale;
  /** The values to start from: the saved profile, or what was typed before a refusal. */
  values?: ProfileValues;
  /** The day the dates may not pass (today). */
  today: string;
  /** The error shown on a field, if any. */
  errorOn: (field: ProfileField) => string | null;
}
