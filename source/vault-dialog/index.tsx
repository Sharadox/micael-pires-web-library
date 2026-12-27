"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { ButtonGroup } from "@sharadox/interface-web-library/button-group";
import { Checkbox } from "@sharadox/interface-web-library/checkbox";
import { CopyButton } from "@sharadox/interface-web-library/copy-button";
import { Dialog } from "@sharadox/interface-web-library/dialog";
import { TextArea } from "@sharadox/interface-web-library/text-area";
import { TextField } from "@sharadox/interface-web-library/text-field";
import {
  checkRecoveryPhrase,
  createRecoveryPhrase,
  normalizeRecoveryPhrase,
} from "@sharadox/end-to-end-encryption-web-library/recovery-phrase";
import { downloadFile } from "@sharadox/micael-pires-web-library/file-download";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type {
  SetUpDialogProperties,
  UnlockDialogProperties,
} from "@sharadox/micael-pires-web-library/vault-dialog/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.vault;

/** Three different places among the 24 words, in order. */
const randomWords = (): readonly [number, number, number] => {
  const places = new Set<number>();
  const random = new Uint8Array(1);
  while (places.size < 3) {
    crypto.getRandomValues(random);
    places.add(random[0]! % 24);
  }
  const [first, second, third] = [...places].sort((left, right) => left - right);
  return [first!, second!, third!];
};

/**
 * Sets up the encryption of the owner's records, without a step to skip: the 24 recovery words with the warning that
 * nobody can recover them, a text file of them to keep (and a copy button), "I Understand That Sharadox Can't Recover
 * My Data", three of the words typed back, and "Keep This Device Unlocked". Closing it before the end creates nothing.
 *
 * @example
 * <SetUpDialog locale="en" open={open} onClose={close} onSetUp={setUp} />
 */
export function SetUpDialog({
  locale,
  open,
  onClose,
  onSetUp,
  replacing = false,
  createPhrase = createRecoveryPhrase,
  pickWords = randomWords,
}: SetUpDialogProperties) {
  const [phrase, setPhrase] = useState<string | null>(null);
  const [places, setPlaces] = useState<readonly number[]>([]);
  const [step, setStep] = useState<"words" | "confirm">("words");
  const [understood, setUnderstood] = useState(false);
  const [typed, setTyped] = useState<Record<number, string>>({});
  const [errors, setErrors] = useState<Record<number, string>>({});
  const [keepDevice, setKeepDevice] = useState(true);
  const [pending, setPending] = useState(false);
  if (open && phrase === null) {
    setPhrase(createPhrase());
    setPlaces(pickWords());
  }
  if (!open && phrase !== null) {
    setPhrase(null);
    setStep("words");
    setUnderstood(false);
    setTyped({});
    setErrors({});
    setPending(false);
  }
  const list = phrase?.split(" ") ?? [];

  const finish = async (event: FormEvent) => {
    event.preventDefault();
    const wrong: Record<number, string> = {};
    for (const place of places) {
      if ((typed[place] ?? "").trim().toLowerCase() !== list[place]) {
        wrong[place] = fillWords(words.wordWrong[locale], { number: place + 1 });
      }
    }
    setErrors(wrong);
    if (Object.keys(wrong).length > 0) return;
    setPending(true);
    const done = await onSetUp(phrase!, keepDevice);
    setPending(false);
    if (done) onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={replacing ? HEALTH_WORDS.data.newPhrase[locale] : words.setUpTitle[locale]}
      closeLabel={HEALTH_WORDS.site.close[locale]}
      wide
    >
      {step === "words" ? (
        <div className={styles.body}>
          <p className={styles.warning}>{words.setUpWarning[locale]}</p>
          <ol className={styles.words} aria-label={words.phrase[locale]}>
            {list.map((word, index) => (
              <li key={index}>{word}</li>
            ))}
          </ol>
          <ButtonGroup wrap>
            <Button
              look="secondary"
              icon="download"
              onClick={() =>
                downloadFile(
                  words.fileName[locale],
                  fillWords(words.fileText[locale], { words: phrase! }),
                  "text/plain",
                )
              }
            >
              {words.download[locale]}
            </Button>
            <CopyButton value={phrase ?? ""} label={words.copy[locale]} copiedLabel={words.copied[locale]} />
          </ButtonGroup>
          <Checkbox
            label={words.understand[locale]}
            checked={understood}
            onChange={(event) => setUnderstood(event.target.checked)}
          />
          <div className={styles.actions}>
            <Button look="plain" onClick={onClose}>
              {words.cancel[locale]}
            </Button>
            <Button look="primary" disabled={!understood} onClick={() => setStep("confirm")}>
              {words.next[locale]}
            </Button>
          </div>
        </div>
      ) : (
        <form className={styles.body} onSubmit={finish} noValidate>
          <p>{words.confirmDescription[locale]}</p>
          {places.map((place) => (
            <TextField
              key={place}
              label={fillWords(words.wordNumber[locale], { number: place + 1 })}
              autoComplete="off"
              spellCheck={false}
              value={typed[place] ?? ""}
              error={errors[place] ?? null}
              onChange={(event) => setTyped({ ...typed, [place]: event.target.value })}
            />
          ))}
          {!replacing && (
            <>
              <Checkbox
                label={words.keepDevice[locale]}
                checked={keepDevice}
                onChange={(event) => setKeepDevice(event.target.checked)}
              />
              <p>{words.keepDeviceHint[locale]}</p>
            </>
          )}
          <div className={styles.actions}>
            <Button look="plain" type="button" onClick={() => setStep("words")}>
              {HEALTH_WORDS.site.back[locale]}
            </Button>
            <Button look="primary" type="submit" pending={pending} pendingLabel={words.finishing[locale]}>
              {(replacing ? words.replaceFinish : words.finish)[locale]}
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  );
}

/**
 * Opens the owner's records with the 24-word recovery phrase, and keeps this device unlocked when asked.
 *
 * @example
 * <UnlockDialog locale="en" open={open} onClose={close} onUnlock={unlock} />
 */
export function UnlockDialog({ locale, open, onClose, onUnlock }: UnlockDialogProperties) {
  const [phrase, setPhrase] = useState("");
  const [keepDevice, setKeepDevice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const unlock = async (event: FormEvent) => {
    event.preventDefault();
    const normalized = normalizeRecoveryPhrase(phrase);
    if (!checkRecoveryPhrase(normalized)) return setError(words.phraseInvalid[locale]);
    setError(null);
    setPending(true);
    const answer = await onUnlock(normalized, keepDevice);
    setPending(false);
    if (answer === "wrong") return setError(words.phraseWrong[locale]);
    if (answer === "done") {
      setPhrase("");
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={words.unlockTitle[locale]}
      closeLabel={HEALTH_WORDS.site.close[locale]}
    >
      <form className={styles.body} onSubmit={unlock} noValidate>
        <TextArea
          label={words.phrase[locale]}
          hint={words.phraseHint[locale]}
          error={error}
          rows={4}
          autoComplete="off"
          spellCheck={false}
          value={phrase}
          onChange={(event) => setPhrase(event.target.value)}
        />
        <Checkbox
          label={words.keepDevice[locale]}
          checked={keepDevice}
          onChange={(event) => setKeepDevice(event.target.checked)}
        />
        <div className={styles.actions}>
          <Button look="plain" type="button" onClick={onClose}>
            {words.cancel[locale]}
          </Button>
          <Button
            look="primary"
            type="submit"
            icon="lock-open"
            pending={pending}
            pendingLabel={words.unlocking[locale]}
          >
            {words.unlock[locale]}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
