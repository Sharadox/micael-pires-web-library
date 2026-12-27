/**
 * The records stay locked: the recovery phrase doesn't open them, or they were locked and must be opened again.
 *
 * @example
 * try { await unlockVault({ store, phrase }); } catch (error) { if (error instanceof VaultLockedError) showWrongPhrase(); }
 */
export class VaultLockedError extends Error {
  constructor(message = "The recovery phrase doesn't open these records.") {
    super(message);
    this.name = "VaultLockedError";
  }
}

/**
 * One record can't be read: its ciphertext or its signature was changed, or what it holds isn't a record.
 *
 * @example
 * if (error instanceof VaultReadError) console.warn(error.itemId);
 */
export class VaultReadError extends Error {
  readonly itemId: string;
  constructor(itemId: string) {
    super(`The record "${itemId}" can't be read: it was changed or damaged.`);
    this.name = "VaultReadError";
    this.itemId = itemId;
  }
}

/**
 * An export file was refused: not an export of these records, or one of its records was changed. Nothing was replaced.
 *
 * @example
 * if (error instanceof VaultImportError) notify(error.message);
 */
export class VaultImportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "VaultImportError";
  }
}
