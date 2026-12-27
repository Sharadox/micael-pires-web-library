"use client";
import Link from "next/link";
import { Card } from "@sharadox/interface-web-library/card";
import { Checkbox } from "@sharadox/interface-web-library/checkbox";
import { NumberField } from "@sharadox/interface-web-library/number-field";
import { PendingMark } from "@sharadox/interface-web-library/pending-mark";
import { ProgressBar } from "@sharadox/interface-web-library/progress-bar";
import { doseFor } from "@sharadox/training-web-library/dose-for";
import { MovementFigure } from "@sharadox/training-web-library/movement-figure";
import { isSessionDone, sessionProgress } from "@sharadox/training-web-library/session-progress";
import { sessionSets } from "@sharadox/training-web-library/session-set";
import { doseText } from "@sharadox/micael-pires-web-library/dose-text";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import {
  setSessionDone,
  setSessionRating,
  setSetAmount,
  setSetDone,
} from "@sharadox/micael-pires-web-library/health-day-change";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { SessionChecklistProperties } from "@sharadox/micael-pires-web-library/session-checklist/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.today;
/** From this pain on, the stop guidance shows. */
const STOP_PAIN = 4;

/**
 * One training session of a day as a checklist: each block in order, each exercise with its small moving drawing, its
 * dose for this phase and one checkbox per set (what was done typed beside it, if it differs), then the session's
 * progress, Session Done, pain 0–10 and effort 1–10. From pain 4 the stop guidance shows. Every change shows at once
 * with a pending mark and goes back, with a notification, if it can't be saved. Exercises the phase doesn't use (no
 * sets) are left out.
 *
 * @example
 * <SessionChecklist locale="en" date="2026-12-28" session={session} phase={phase} exercises={byIdentifier} />
 */
export function SessionChecklist({ locale, date, session, phase, exercises }: SessionChecklistProperties) {
  const { days, pending, changeDay } = useHealthData();
  const record = days.get(date)?.training.sessions[session.identifier];
  const sets = sessionSets(session, record, phase);
  const progress = sessionProgress(session, record, phase);
  const done = isSessionDone(session, record, phase);
  const key = (...parts: (string | number)[]) => [date, session.identifier, ...parts].join(":");
  const pain = record?.pain;

  return (
    <Card title={session.title[locale]} description={session.description[locale]}>
      <div className={styles.blocks}>
        {session.blocks.map((block) => {
          const items = block.items.filter((item) => doseFor(item, phase).sets > 0);
          if (items.length === 0) return null;
          return (
            <div key={block.identifier} className={styles.block}>
              <h4>
                {block.title[locale]}
                {block.format === "circuit" ? ` · ${HEALTH_WORDS.training.circuit[locale]}` : ""}
              </h4>
              <p>{block.description[locale]}</p>
              {items.map((item) => {
                const exercise = exercises.get(item.exercise);
                const dose = doseFor(item, phase);
                const own = sets.filter((set) => set.block === block.identifier && set.exercise === item.exercise);
                const title = exercise?.title[locale] ?? item.exercise;
                return (
                  <div key={item.exercise} className={styles.exercise}>
                    {exercise ? (
                      <MovementFigure figure={exercise.figure} title={title} className={styles.figure} />
                    ) : (
                      <span />
                    )}
                    <div className={styles.detail}>
                      <Link href={`/${locale}/training/${item.exercise}`}>{title}</Link>
                      <p className={styles.dose}>
                        {doseText(dose, exercise?.measure ?? "repetitions", exercise?.perSide ?? false, locale)}
                      </p>
                      {item.note && <p className={styles.note}>{item.note[locale]}</p>}
                      <ul className={styles.sets}>
                        {own.map((set, place) => {
                          const setKey = key(set.exercise, set.index);
                          const number = place + 1;
                          return (
                            <li key={set.index} className={styles.set}>
                              <Checkbox
                                label={fillWords(words.setLabel[locale], { number })}
                                checked={set.record?.done ?? false}
                                onChange={(event) =>
                                  void changeDay(date, setKey, (day) =>
                                    setSetDone(day, session.identifier, set.exercise, set.index, event.target.checked),
                                  )
                                }
                              />
                              <NumberField
                                className={styles.amount}
                                label={fillWords(words.amountLabel[locale], { number })}
                                words={{
                                  decrease: words.numberWords.decrease[locale],
                                  increase: words.numberWords.increase[locale],
                                }}
                                locale={locale}
                                stepper={false}
                                min={0}
                                max={100_000}
                                value={set.record?.amount ?? null}
                                placeholder={String(typeof dose.amount === "number" ? dose.amount : dose.amount[0])}
                                onChange={(amount) =>
                                  void changeDay(date, `${setKey}:amount`, (day) =>
                                    setSetAmount(day, session.identifier, set.exercise, set.index, amount),
                                  )
                                }
                              />
                              {(pending.has(setKey) || pending.has(`${setKey}:amount`)) && (
                                <PendingMark label={HEALTH_WORDS.save.saving[locale]} />
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
        <div className={styles.footer}>
          <ProgressBar
            label={words.setsDone[locale]}
            value={progress.done}
            max={Math.max(progress.total, 1)}
            valueText={`${progress.done} / ${progress.total}`}
            tone={done ? "success" : "accent"}
          />
          <div className={styles.set}>
            <Checkbox
              label={words.sessionDone[locale]}
              checked={done}
              onChange={(event) =>
                void changeDay(date, key("done"), (day) =>
                  setSessionDone(day, session.identifier, event.target.checked),
                )
              }
            />
            {pending.has(key("done")) && <PendingMark label={HEALTH_WORDS.save.saving[locale]} />}
          </div>
          <div className={styles.ratings}>
            <NumberField
              label={words.pain[locale]}
              hint={words.painHint[locale]}
              words={{ decrease: words.numberWords.decrease[locale], increase: words.numberWords.increase[locale] }}
              locale={locale}
              min={0}
              max={10}
              value={pain ?? null}
              onChange={(value) =>
                void changeDay(date, key("pain"), (day) => setSessionRating(day, session.identifier, "pain", value))
              }
            />
            <NumberField
              label={words.effort[locale]}
              hint={words.effortHint[locale]}
              words={{ decrease: words.numberWords.decrease[locale], increase: words.numberWords.increase[locale] }}
              locale={locale}
              min={1}
              max={10}
              value={record?.effort ?? null}
              onChange={(value) =>
                void changeDay(date, key("effort"), (day) => setSessionRating(day, session.identifier, "effort", value))
              }
            />
          </div>
          {pain !== undefined && pain >= STOP_PAIN && (
            <p className={styles.stop} role="alert">
              <strong>{words.stopTitle[locale]}</strong>
              {words.stopGuidance[locale]}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
