"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { EditablePanel } from "@sharadox/interface-web-library/editable-field";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { SkeletonValue } from "@sharadox/interface-web-library/skeleton-value";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import type { HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { ProfileFields, readProfileForm } from "@sharadox/micael-pires-web-library/profile-form";
import type { ProfileField } from "@sharadox/micael-pires-web-library/profile-form/type";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import type { ProfilePanelProperties } from "@sharadox/micael-pires-web-library/profile-panel/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.data;
const GOAL_WORDS = { maintain: "maintain", "gain-slowly": "gainSlowly", "lose-slowly": "loseSlowly" } as const;

function ProfileView({ locale, profile }: { locale: HealthLocale; profile: HealthProfile }) {
  const { nutrition } = profile;
  const number = (value: number, digits = 0) =>
    new Intl.NumberFormat(locale === "en" ? "en-US" : "pt-PT", { maximumFractionDigits: digits }).format(value);
  const rows: [string, string][] = [
    [words.birthDate[locale], dateText(nutrition.birthDate, locale)],
    [words.sex[locale], words[nutrition.sex][locale]],
    [words.height[locale], `${number(nutrition.heightCentimeters)} cm`],
    [words.weight[locale], `${number(nutrition.weightKilograms, 1)} kg`],
    [words.activityFactor[locale], number(nutrition.activityFactor, 2)],
    [words.trainingKilocalories[locale], `${number(nutrition.trainingKilocalories)} kcal`],
    [words.goal[locale], words[GOAL_WORDS[nutrition.goal]][locale]],
    [words.programStartDate[locale], dateText(profile.programStartDate, locale)],
  ];
  return (
    <dl className={styles.terms}>
      {rows.map(([term, value]) => (
        <div key={term} style={{ display: "contents" }}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The owner's profile (the numbers the targets and the program calendar need), kept end-to-end encrypted. Shown
 * read-only with Edit, then Save and Cancel; the first time, the empty form at once. A saved change shows at once,
 * marked as saving, and goes back if it can't be kept.
 *
 * @example
 * <ProfilePanel locale="en" />
 */
export function ProfilePanel({ locale }: ProfilePanelProperties) {
  const { profile, today, saveProfile } = useHealthData();
  const [firstError, setFirstError] = useState<{ field: ProfileField; error: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const panelWords = {
    edit: words.edit[locale],
    save: words.save[locale],
    cancel: words.cancel[locale],
    saving: HEALTH_WORDS.save.saving[locale],
    saved: words.profileSaved[locale],
  };
  const badge = <EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />;
  // The field each refusal is about, kept from the form read last.
  const [refusedField, setRefusedField] = useState<ProfileField | null>(null);

  const first = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const read = readProfileForm(new FormData(event.currentTarget), locale);
    if (!read.profile) return setFirstError(read);
    setFirstError(null);
    setSaving(true);
    await saveProfile(read.profile);
    setSaving(false);
  };

  const fallback = (
    <Card title={words.profileTitle[locale]} description={words.profileDescription[locale]} action={badge}>
      <SkeletonValue width="100%" />
    </Card>
  );

  return (
    <RecordsGate locale={locale} fallback={fallback}>
      <Card title={words.profileTitle[locale]} description={words.profileDescription[locale]} action={badge}>
        {profile ? (
          <EditablePanel
            words={panelWords}
            label={words.profileTitle[locale]}
            view={<ProfileView locale={locale} profile={profile} />}
            preview={(form) => {
              const read = readProfileForm(form, locale);
              return <ProfileView locale={locale} profile={read.profile ?? profile} />;
            }}
            refusalField={() => refusedField}
            fields={(_saved, errorOn) => (
              <ProfileFields
                locale={locale}
                today={today}
                values={profile}
                errorOn={(field) => errorOn(field)}
              />
            )}
            onSave={async (form) => {
              const read = readProfileForm(form, locale);
              if (!read.profile) {
                setRefusedField(read.field);
                return read.error;
              }
              setRefusedField(null);
              return (await saveProfile(read.profile, { quiet: true })) ? null : HEALTH_WORDS.vault.failed[locale];
            }}
          />
        ) : (
          <form className={styles.form} onSubmit={first} noValidate>
            <ProfileFields
              locale={locale}
              today={today}
              errorOn={(field) => (firstError?.field === field ? firstError.error : null)}
            />
            <div className={styles.actions}>
              <Button type="submit" look="primary" pending={saving} pendingLabel={HEALTH_WORDS.save.saving[locale]}>
                {words.save[locale]}
              </Button>
            </div>
          </form>
        )}
      </Card>
    </RecordsGate>
  );
}
