"use client";
import { Card } from "@sharadox/interface-web-library/card";
import { SkeletonValue } from "@sharadox/interface-web-library/skeleton-value";
import { programPhase } from "@sharadox/training-web-library/program-phase";
import { programWeek } from "@sharadox/training-web-library/program-week";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { ProgramPositionProperties } from "@sharadox/micael-pires-web-library/program-position/type";

const words = HEALTH_WORDS.training;

/**
 * Where the owner is in the program today (its week and phase), from the start date in their encrypted profile.
 *
 * @example
 * <ProgramPosition locale="en" program={plan.program} />
 */
export function ProgramPosition({ locale, program }: ProgramPositionProperties) {
  const { profile, today } = useHealthData();
  const fallback = <Card title={words.youAreHere[locale]} description={<SkeletonValue width="14em" />} />;
  let description: string = words.positionNeedsProfile[locale];
  if (profile && today) {
    const week = programWeek(profile.programStartDate, today);
    description =
      week < 1
        ? fillWords(words.notStarted[locale], { date: dateText(profile.programStartDate, locale) })
        : fillWords(words.position[locale], { week, phase: programPhase(program, week).title[locale] });
  }
  return (
    <RecordsGate locale={locale} fallback={fallback}>
      <Card title={words.youAreHere[locale]} description={description} />
    </RecordsGate>
  );
}
