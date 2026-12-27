"use client";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { RecordsGateProperties } from "@sharadox/micael-pires-web-library/records-gate/type";

const words = HEALTH_WORDS.vault;

/**
 * Shows a section of the owner's records only once they are open, and says plainly why not otherwise: still opening
 * (the section's fallback, its cards without their values), locked ("Your Data Is Locked", with "Use Your Recovery
 * Phrase"), never set up (Set Up Encryption) or impossible in this browser. Nothing pretends to be empty.
 *
 * @example
 * <RecordsGate locale="en" fallback={<Skeleton label="…" shape="cards" />}><Streaks … /></RecordsGate>
 */
export function RecordsGate({ locale, fallback, children }: RecordsGateProperties) {
  const { status, requestSetUp, requestUnlock } = useHealthData();
  if (status === "unlocked") return children;
  if (status === "loading") return fallback ?? <Skeleton label={words.loading[locale]} shape="card" />;
  if (status === "locked") {
    return (
      <Card
        title={words.lockedTitle[locale]}
        description={words.lockedDescription[locale]}
        action={
          <Button look="primary" icon="key" onClick={requestUnlock}>
            {words.unlockAction[locale]}
          </Button>
        }
      />
    );
  }
  if (status === "empty") {
    return (
      <Card
        title={words.emptyTitle[locale]}
        description={words.emptyDescription[locale]}
        action={
          <Button look="primary" icon="shield-lock" onClick={requestSetUp}>
            {words.setUpAction[locale]}
          </Button>
        }
      />
    );
  }
  return (
    <Card title={words.unavailableTitle[locale]} description={words.unavailableDescription[locale]} tone="danger" />
  );
}
