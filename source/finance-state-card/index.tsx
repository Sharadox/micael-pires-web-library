import { Card } from "@sharadox/interface-web-library/card";
import { FINANCE_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import type { FinanceStateCardProperties } from "@sharadox/micael-pires-web-library/finance-state-card/type";

const words = FINANCE_WORDS.state;

/**
 * Why the Finance area shows no figures, plainly: locked (with the site's unlock action), nothing imported yet (and
 * what the import does), or the figures can't be read. Nothing pretends to be empty.
 *
 * @example
 * <FinanceStateCard locale="en" state="locked" unlock={<UnlockButton />} />
 */
export function FinanceStateCard({ locale, state, unlock }: FinanceStateCardProperties) {
  if (state === "locked")
    return <Card title={words.lockedTitle[locale]} description={words.lockedDescription[locale]} action={unlock} />;
  if (state === "empty") return <Card title={words.emptyTitle[locale]} description={words.emptyDescription[locale]} />;
  return <Card title={words.errorTitle[locale]} description={words.errorDescription[locale]} tone="danger" />;
}
