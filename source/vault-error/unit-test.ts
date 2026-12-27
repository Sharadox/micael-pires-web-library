import { expect, test } from "vitest";
import { VaultImportError, VaultLockedError, VaultReadError } from "@sharadox/micael-pires-web-library/vault-error";

test("each error says what went wrong, by name and in words", () => {
  const locked = new VaultLockedError();
  expect(locked).toBeInstanceOf(Error);
  expect(locked.name).toBe("VaultLockedError");
  expect(locked.message).toBe("The recovery phrase doesn't open these records.");
  expect(new VaultLockedError("Locked.").message).toBe("Locked.");
  const read = new VaultReadError("0190");
  expect(read.name).toBe("VaultReadError");
  expect(read.itemId).toBe("0190");
  expect(read.message).toBe('The record "0190" can\'t be read: it was changed or damaged.');
  const imported = new VaultImportError("Not an export.");
  expect(imported.name).toBe("VaultImportError");
  expect(imported.message).toBe("Not an export.");
});
