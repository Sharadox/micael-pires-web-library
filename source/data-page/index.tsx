import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { EncryptionPanel } from "@sharadox/micael-pires-web-library/encryption-panel";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { ProfilePanel } from "@sharadox/micael-pires-web-library/profile-panel";
import { SourceList } from "@sharadox/micael-pires-web-library/source-list";
import type { DataPageProperties } from "@sharadox/micael-pires-web-library/data-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.data;

/**
 * The Data area: the owner's profile (Edit, Save, Cancel), the encryption controls (export, import, a new recovery
 * phrase, this device, lock), What We Store (field by field, how each is kept), About This Plan and every source.
 *
 * @example
 * <DataPage locale="en" plan={HEALTH_PLAN} />
 */
export function DataPage({ locale, plan }: DataPageProperties) {
  const badgeWords = ENCRYPTION_BADGE_WORDS[locale];
  return (
    <AreaShell locale={locale} area="data">
      <Section id="profile" title={words.profileTitle[locale]} description={words.profileDescription[locale]}>
        <ProfilePanel locale={locale} />
      </Section>
      <Section id="encryption" title={words.encryptionTitle[locale]} description={words.encryptionDescription[locale]}>
        <EncryptionPanel locale={locale} />
      </Section>
      <Section id="what-we-store" title={words.storeTitle[locale]} description={words.storeDescription[locale]}>
        <div className={styles.stack}>
          <Card
            title={words.storeRecords[locale]}
            description={words.storeRecordsDescription[locale]}
            action={<EncryptionBadge kind="end-to-end" words={badgeWords} />}
          />
          <Card
            title={words.storeShape[locale]}
            description={words.storeShapeDescription[locale]}
            action={<EncryptionBadge kind="none" reason={words.storeShapeReason[locale]} words={badgeWords} />}
          />
          <Card
            title={words.storePlan[locale]}
            description={words.storePlanDescription[locale]}
            action={<EncryptionBadge kind="none" reason={words.storePlanReason[locale]} words={badgeWords} />}
          />
        </div>
      </Section>
      <Section id="about" title={words.aboutTitle[locale]} description={words.aboutDescription[locale]}>
        <Card>
          <div className={styles.text}>
            {words.about.map((paragraph, index) => (
              <p key={index}>{paragraph[locale]}</p>
            ))}
          </div>
        </Card>
      </Section>
      <Section id="sources" title={words.sourcesTitle[locale]} description={words.sourcesDescription[locale]}>
        <Card>
          <SourceList
            locale={locale}
            sources={[...plan.trainingSources, ...plan.nutritionSources]}
            label={words.sourcesTitle[locale]}
          />
        </Card>
      </Section>
    </AreaShell>
  );
}
