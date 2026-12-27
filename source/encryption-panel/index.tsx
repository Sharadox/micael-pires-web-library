"use client";
import { useState } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { ButtonGroup } from "@sharadox/interface-web-library/button-group";
import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { Switch } from "@sharadox/interface-web-library/switch";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { ImportCard } from "@sharadox/micael-pires-web-library/import-card";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import { SetUpDialog } from "@sharadox/micael-pires-web-library/vault-dialog";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { EncryptionPanelProperties } from "@sharadox/micael-pires-web-library/encryption-panel/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.data;
const WEEK = 7 * 86_400_000;

/**
 * Everything about how the owner's records are kept: the warning that they live in this browser, the last export
 * (with a reminder once a week has passed, or when there has been none), Export, Keep This Device Unlocked, a New
 * Recovery Phrase (the same careful steps as the first) and Lock This Device; below, Import, which works locked too.
 *
 * @example
 * <EncryptionPanel locale="en" />
 */
export function EncryptionPanel({ locale }: EncryptionPanelProperties) {
  const { lastExportedAt, today, deviceUnlocked, exportData, setDeviceUnlocked, replacePhrase, lock } = useHealthData();
  const [replacing, setReplacing] = useState(false);
  const [exporting, setExporting] = useState(false);
  const late = !lastExportedAt || Date.parse(`${today}T00:00:00Z`) - Date.parse(lastExportedAt.slice(0, 10)) >= WEEK;
  const badge = <EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />;
  return (
    <div className={styles.stack}>
      <RecordsGate locale={locale}>
        <Card title={words.encryptionTitle[locale]} description={words.encryptionDescription[locale]} action={badge}>
          <div className={styles.body}>
            <p className={styles.warning}>{words.browserWarning[locale]}</p>
            <p>
              {lastExportedAt
                ? fillWords(words.lastExport[locale], { date: dateText(lastExportedAt.slice(0, 10), locale) })
                : words.neverExported[locale]}
            </p>
            {late && (
              <p>
                <StatusBadge tone="warning">
                  {(lastExportedAt ? words.exportReminder : words.exportFirstReminder)[locale]}
                </StatusBadge>
              </p>
            )}
            <Switch
              label={HEALTH_WORDS.vault.keepDevice[locale]}
              checked={deviceUnlocked}
              onChange={(on) => setDeviceUnlocked(on)}
            />
            <p className={styles.soft}>
              {(deviceUnlocked ? words.keepDeviceOn : words.keepDeviceOff)[locale]}{" "}
              {HEALTH_WORDS.vault.keepDeviceHint[locale]}
            </p>
            <ButtonGroup wrap>
              <Button
                look="primary"
                icon="download"
                pending={exporting}
                pendingLabel={HEALTH_WORDS.save.saving[locale]}
                onClick={async () => {
                  setExporting(true);
                  await exportData();
                  setExporting(false);
                }}
              >
                {words.export[locale]}
              </Button>
              <Button look="secondary" icon="key" onClick={() => setReplacing(true)}>
                {words.newPhrase[locale]}
              </Button>
              <Button look="secondary" icon="lock" onClick={lock}>
                {HEALTH_WORDS.vault.lock[locale]}
              </Button>
            </ButtonGroup>
          </div>
        </Card>
      </RecordsGate>
      <ImportCard locale={locale} />
      <SetUpDialog
        locale={locale}
        open={replacing}
        replacing
        onClose={() => setReplacing(false)}
        onSetUp={(phrase) => replacePhrase(phrase)}
      />
    </div>
  );
}
