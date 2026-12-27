"use client";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { programPhase } from "@sharadox/training-web-library/program-phase";
import { programWeek } from "@sharadox/training-web-library/program-week";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { PhaseMarkProperties } from "@sharadox/micael-pires-web-library/phase-mark/type";

/**
 * "You Are Here" on the phase the owner is in today (from the start date in their encrypted profile); nothing on the
 * other phases, or before the records are open.
 *
 * @example
 * <PhaseMark locale="en" program={plan.program} phase="foundation" />
 */
export function PhaseMark({ locale, program, phase }: PhaseMarkProperties) {
  const { profile, today } = useHealthData();
  if (!profile || !today) return null;
  const week = programWeek(profile.programStartDate, today);
  if (week < 1 || programPhase(program, week).identifier !== phase) return null;
  return (
    <StatusBadge tone="accent" icon="check">
      {HEALTH_WORDS.training.youAreHere[locale]}
    </StatusBadge>
  );
}
