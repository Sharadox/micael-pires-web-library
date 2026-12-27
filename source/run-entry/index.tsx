"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { NumberField } from "@sharadox/interface-web-library/number-field";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { addRun, removeRun } from "@sharadox/micael-pires-web-library/health-day-change";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { durationText, paceText } from "@sharadox/micael-pires-web-library/pace-text";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { RunEntryProperties } from "@sharadox/micael-pires-web-library/run-entry/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.today;
const REGION = { en: "en-US", pt: "pt-PT" } as const;

/**
 * Writes down a day's runs as they went: distance and time give the pace (shown as it is typed), Add Run keeps it,
 * and the day's runs are listed with their pace and a Delete button.
 *
 * @example
 * <RunEntry locale="en" date="2026-12-29" />
 */
export function RunEntry({ locale, date }: RunEntryProperties) {
  const { days, changeDay } = useHealthData();
  const [kilometers, setKilometers] = useState<number | null>(null);
  const [minutes, setMinutes] = useState<number | null>(null);
  const [seconds, setSeconds] = useState<number | null>(null);
  // A new run starts with empty fields: drawn again from scratch.
  const [entry, setEntry] = useState(0);
  const runs = days.get(date)?.training.runs ?? [];
  const meters = Math.round((kilometers ?? 0) * 1000);
  const total = (minutes ?? 0) * 60 + (seconds ?? 0);
  const ready = meters > 0 && total > 0;
  const numberWords = { decrease: words.numberWords.decrease[locale], increase: words.numberWords.increase[locale] };
  const distance = (value: number) =>
    `${new Intl.NumberFormat(REGION[locale], { maximumFractionDigits: 2 }).format(value / 1000)} km`;

  const add = async (event: FormEvent) => {
    event.preventDefault();
    const added = await changeDay(
      date,
      `${date}:run`,
      (day) => addRun(day, { meters, seconds: total }),
      words.runAdded[locale],
    );
    if (added) {
      setKilometers(null);
      setMinutes(null);
      setSeconds(null);
      setEntry(entry + 1);
    }
  };

  return (
    <Card title={words.runTitle[locale]} description={words.runDescription[locale]}>
      <form className={styles.form} onSubmit={add} noValidate>
        <div key={entry} className={styles.fields}>
          <NumberField
            label={words.distance[locale]}
            suffix="km"
            words={numberWords}
            locale={locale}
            min={0}
            max={100}
            step={0.01}
            value={kilometers}
            onChange={setKilometers}
          />
          <NumberField
            label={words.minutes[locale]}
            words={numberWords}
            locale={locale}
            min={0}
            max={600}
            value={minutes}
            onChange={setMinutes}
          />
          <NumberField
            label={words.seconds[locale]}
            words={numberWords}
            locale={locale}
            min={0}
            max={59}
            value={seconds}
            onChange={setSeconds}
          />
        </div>
        <p className={styles.pace} aria-live="polite">
          {words.pace[locale]}: {fillWords(words.paceValue[locale], { pace: paceText(meters, total) })}
        </p>
        <Button look="primary" type="submit" icon="plus" disabled={!ready}>
          {words.addRun[locale]}
        </Button>
      </form>
      {runs.length > 0 && (
        <ul className={styles.runs} aria-label={words.runList[locale]}>
          {runs.map((run, index) => (
            <li key={index}>
              <span>
                {distance(run.meters)} · {durationText(run.seconds)} ·{" "}
                {fillWords(words.paceValue[locale], { pace: paceText(run.meters, run.seconds) })}
              </span>
              <Button
                look="plain"
                icon="trash"
                onClick={() => void changeDay(date, `${date}:run:${index}`, (day) => removeRun(day, index))}
              >
                {words.deleteRun[locale]}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
