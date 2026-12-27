import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export type SetUpDialogProperties = {
  locale: HealthLocale;
  open: boolean;
  onClose: () => void;
  /** Encrypts the records with the phrase; answers whether it worked. */
  onSetUp: (phrase: string, keepDevice: boolean) => Promise<boolean>;
  /** A new phrase for records already set up: titled for it, and without the device choice (kept as it is). */
  replacing?: boolean;
  /** Makes the phrase: 24 new words by default. */
  createPhrase?: () => string;
  /** Picks the three words to type back (their places, from 0): three random ones by default. */
  pickWords?: () => readonly [number, number, number];
};

export type UnlockDialogProperties = {
  locale: HealthLocale;
  open: boolean;
  onClose: () => void;
  /** Opens the records; `wrong` when the phrase doesn't. */
  onUnlock: (phrase: string, keepDevice: boolean) => Promise<"done" | "wrong" | "failed">;
};
