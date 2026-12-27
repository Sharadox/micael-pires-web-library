"use client";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { TextArea } from "@sharadox/interface-web-library/text-area";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { ImportCardProperties } from "@sharadox/micael-pires-web-library/import-card/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.data;

/**
 * Brings back an export (on a new device, or after the browser's data was cleared): the file and its recovery phrase.
 * It replaces this device's records, and only a file that phrase opens, unchanged, is taken. Works whether the
 * records here are set up, locked or open.
 *
 * @example
 * <ImportCard locale="en" />
 */
export function ImportCard({ locale }: ImportCardProperties) {
  const { status, importData } = useHealthData();
  const fileId = useId();
  const [file, setFile] = useState<File | null>(null);
  const [phrase, setPhrase] = useState("");
  const [pending, setPending] = useState(false);
  const [entry, setEntry] = useState(0);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!file) return;
    setPending(true);
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(await file.text());
    } catch {
      parsed = null;
    }
    const done = await importData(parsed, phrase.trim().toLowerCase().split(/\s+/).join(" "));
    setPending(false);
    if (done) {
      setFile(null);
      setPhrase("");
      setEntry(entry + 1);
    }
  };

  return (
    <Card title={words.importTitle[locale]} description={words.importDescription[locale]}>
      <form key={entry} className={styles.form} onSubmit={send} noValidate>
        <label className={styles.file} htmlFor={fileId}>
          {words.importFile[locale]}
          <input
            id={fileId}
            type="file"
            accept="application/json,.json"
            disabled={status === "loading" || status === "unavailable"}
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
        </label>
        <TextArea
          label={HEALTH_WORDS.vault.phrase[locale]}
          hint={HEALTH_WORDS.vault.phraseHint[locale]}
          rows={3}
          autoComplete="off"
          spellCheck={false}
          value={phrase}
          onChange={(event) => setPhrase(event.target.value)}
        />
        <div className={styles.actions}>
          <Button
            type="submit"
            look="secondary"
            icon="upload"
            disabled={!file || phrase.trim() === ""}
            pending={pending}
            pendingLabel={HEALTH_WORDS.save.saving[locale]}
          >
            {words.import[locale]}
          </Button>
        </div>
      </form>
    </Card>
  );
}
