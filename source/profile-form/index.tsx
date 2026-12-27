"use client";
import { DateField } from "@sharadox/interface-web-library/date-field";
import { NumberField } from "@sharadox/interface-web-library/number-field";
import { Select } from "@sharadox/interface-web-library/select";
import type { HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type {
  ProfileField,
  ProfileFieldsProperties,
  ProfileRead,
} from "@sharadox/micael-pires-web-library/profile-form/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.data;
const NUMBERS = {
  heightCentimeters: [100, 250, 1],
  weightKilograms: [30, 300, 0.1],
  activityFactor: [1, 2.5, 0.05],
  trainingKilocalories: [0, 2000, 10],
} as const;
const GOALS = { maintain: "maintain", "gain-slowly": "gainSlowly", "lose-slowly": "loseSlowly" } as const;

/**
 * Reads the profile form: every field is required, dates are real `yyyy-mm-dd` days, numbers sit in their range.
 * Gives the profile, or the first wrong field and its error in words.
 *
 * @example
 * readProfileForm(new FormData(form), "en"); // { profile: { version: 1, … } } or { field: "birthDate", error: "Required." }
 */
export function readProfileForm(form: FormData, locale: HealthLocale): ProfileRead {
  const text = (field: ProfileField) => String(form.get(field) ?? "").trim();
  const date = (field: "birthDate" | "programStartDate") => {
    const value = text(field);
    if (value === "") return { field, error: words.required[locale] } as const;
    const parsed = new Date(`${value}T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== value
    )
      return { field, error: words.invalidDate[locale] } as const;
    return value;
  };
  const number = (field: keyof typeof NUMBERS) => {
    const value = text(field).replace(",", ".");
    if (value === "") return { field, error: words.required[locale] } as const;
    const [minimum, maximum] = NUMBERS[field];
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < minimum || parsed > maximum)
      return { field, error: fillWords(words.invalidNumber[locale], { minimum, maximum }) } as const;
    return parsed;
  };
  const birthDate = date("birthDate");
  if (typeof birthDate !== "string") return birthDate;
  const sex = text("sex");
  if (sex !== "male" && sex !== "female") return { field: "sex", error: words.required[locale] };
  const height = number("heightCentimeters");
  if (typeof height !== "number") return height;
  const weight = number("weightKilograms");
  if (typeof weight !== "number") return weight;
  const activity = number("activityFactor");
  if (typeof activity !== "number") return activity;
  const training = number("trainingKilocalories");
  if (typeof training !== "number") return training;
  const goal = text("goal");
  if (!(goal in GOALS)) return { field: "goal", error: words.required[locale] };
  const start = date("programStartDate");
  if (typeof start !== "string") return start;
  return {
    profile: {
      version: 1,
      nutrition: {
        birthDate,
        sex,
        heightCentimeters: height,
        weightKilograms: weight,
        activityFactor: activity,
        trainingKilocalories: training,
        goal: goal as HealthProfile["nutrition"]["goal"],
        diet: "vegan",
      },
      programStartDate: start,
    },
  };
}

/**
 * The profile form's fields, each named for `readProfileForm`, with its hint and its error: birth date, sex, height,
 * weight, activity factor, training energy, goal and the program's start date.
 *
 * @example
 * <ProfileFields locale="en" today="2026-12-28" values={profile} errorOn={() => null} />
 */
export function ProfileFields({ locale, values, today, errorOn }: ProfileFieldsProperties) {
  const nutrition = values?.nutrition;
  const numberWords = {
    decrease: HEALTH_WORDS.today.numberWords.decrease[locale],
    increase: HEALTH_WORDS.today.numberWords.increase[locale],
  };
  const dateWords = {
    chooseDate: HEALTH_WORDS.progress.dateWords.chooseDate[locale],
    previousMonth: HEALTH_WORDS.progress.dateWords.previousMonth[locale],
    nextMonth: HEALTH_WORDS.progress.dateWords.nextMonth[locale],
  };
  const numberField = (field: keyof typeof NUMBERS, label: string, hint: string, suffix?: string) => (
    <NumberField
      name={field}
      label={label}
      hint={hint}
      suffix={suffix}
      words={numberWords}
      locale={locale}
      min={NUMBERS[field][0]}
      max={NUMBERS[field][1]}
      step={NUMBERS[field][2]}
      decimals={field === "activityFactor" ? 2 : field === "weightKilograms" ? 1 : 0}
      defaultValue={nutrition?.[field] ?? null}
      error={errorOn(field)}
    />
  );
  return (
    <div className={styles.fields}>
      <DateField
        name="birthDate"
        label={words.birthDate[locale]}
        hint={words.birthDateHint[locale]}
        words={dateWords}
        locale={locale}
        max={today}
        today={today}
        defaultValue={nutrition?.birthDate}
        error={errorOn("birthDate")}
        required
      />
      <div>
        <Select
          name="sex"
          label={words.sex[locale]}
          placeholder={words.fillIn[locale]}
          defaultValue={nutrition?.sex}
          options={[
            { value: "male", label: words.male[locale] },
            { value: "female", label: words.female[locale] },
          ]}
        />
        {errorOn("sex") && <p role="alert">{errorOn("sex")}</p>}
      </div>
      {numberField("heightCentimeters", words.height[locale], words.heightHint[locale], "cm")}
      {numberField("weightKilograms", words.weight[locale], words.weightHint[locale], "kg")}
      {numberField("activityFactor", words.activityFactor[locale], words.activityFactorHint[locale])}
      {numberField(
        "trainingKilocalories",
        words.trainingKilocalories[locale],
        words.trainingKilocaloriesHint[locale],
        "kcal",
      )}
      <div>
        <Select
          name="goal"
          label={words.goal[locale]}
          defaultValue={nutrition?.goal ?? "maintain"}
          options={Object.entries(GOALS).map(([value, key]) => ({ value, label: words[key][locale] }))}
        />
      </div>
      <DateField
        name="programStartDate"
        label={words.programStartDate[locale]}
        hint={words.programStartDateHint[locale]}
        words={dateWords}
        locale={locale}
        today={today}
        defaultValue={values?.programStartDate}
        error={errorOn("programStartDate")}
        required
      />
    </div>
  );
}
