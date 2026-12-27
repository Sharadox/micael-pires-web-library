"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { DateField } from "@sharadox/interface-web-library/date-field";
import { NumberField } from "@sharadox/interface-web-library/number-field";
import type { BodyRecord } from "@sharadox/micael-pires-web-library/health-day/type";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { setBody } from "@sharadox/micael-pires-web-library/health-day-change";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { BodyEntryProperties } from "@sharadox/micael-pires-web-library/body-entry/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.progress;

/**
 * The form that adds a body measurement for a day (today unless another is chosen): weight, waist and resting heart
 * rate, any of them. It is kept in that day's encrypted record and shows at once.
 *
 * @example
 * <BodyEntry locale="en" />
 */
export function BodyEntry({ locale }: BodyEntryProperties) {
  const { today, changeDay } = useHealthData();
  const [date, setDate] = useState<string | null>(null);
  const [weight, setWeight] = useState<number | null>(null);
  const [waist, setWaist] = useState<number | null>(null);
  const [heart, setHeart] = useState<number | null>(null);
  const [entry, setEntry] = useState(0);
  const chosen = date ?? today;
  const numberWords = {
    decrease: HEALTH_WORDS.today.numberWords.decrease[locale],
    increase: HEALTH_WORDS.today.numberWords.increase[locale],
  };
  const dateWords = {
    chooseDate: words.dateWords.chooseDate[locale],
    previousMonth: words.dateWords.previousMonth[locale],
    nextMonth: words.dateWords.nextMonth[locale],
  };
  const body: BodyRecord = {
    ...(weight !== null && { weightKilograms: weight }),
    ...(waist !== null && { waistCentimeters: waist }),
    ...(heart !== null && { restingHeartRate: heart }),
  };
  const ready = Object.keys(body).length > 0 && chosen !== "";

  const add = async (event: FormEvent) => {
    event.preventDefault();
    if (!ready) return;
    const added = await changeDay(
      chosen,
      `${chosen}:body`,
      (day) => setBody(day, body),
      words.measurementAdded[locale],
    );
    if (added) {
      setWeight(null);
      setWaist(null);
      setHeart(null);
      setEntry(entry + 1);
    }
  };

  return (
    <Card title={words.bodyEntryTitle[locale]} description={words.bodyEntryDescription[locale]}>
      <form className={styles.form} onSubmit={add} noValidate>
        <div key={entry} className={styles.fields}>
          <DateField
            label={words.date[locale]}
            words={dateWords}
            locale={locale}
            value={chosen}
            max={today}
            today={today}
            onChange={setDate}
          />
          <NumberField
            label={words.weight[locale]}
            suffix="kg"
            words={numberWords}
            locale={locale}
            min={20}
            max={300}
            step={0.1}
            decimals={1}
            value={weight}
            onChange={setWeight}
          />
          <NumberField
            label={words.waist[locale]}
            suffix="cm"
            words={numberWords}
            locale={locale}
            min={30}
            max={250}
            step={0.5}
            decimals={1}
            value={waist}
            onChange={setWaist}
          />
          <NumberField
            label={words.restingHeartRate[locale]}
            suffix={words.beats[locale]}
            words={numberWords}
            locale={locale}
            min={20}
            max={220}
            value={heart}
            onChange={setHeart}
          />
        </div>
        <div className={styles.actions}>
          <Button type="submit" look="primary" icon="plus" disabled={!ready}>
            {words.addMeasurement[locale]}
          </Button>
        </div>
      </form>
    </Card>
  );
}
