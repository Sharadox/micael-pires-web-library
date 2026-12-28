import { expect, test } from "vitest";
import { findSensitiveString } from "@sharadox/micael-pires-web-library/sensitive-string-check";

// Every address-shaped value here is made up by the test from repeated characters: none is anyone's.
const base58 = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ123456789";
const SHAPES: Record<string, string> = {
  "an Ethereum address": `0x${"ab".repeat(20)}`,
  "an Ethereum transaction hash": `0x${"cd".repeat(32)}`,
  "a legacy Bitcoin address": `1${base58.slice(0, 33)}`,
  "a script Bitcoin address": `3${base58.slice(10, 43)}`,
  "a native segwit address": `bc1q${"x".repeat(38)}`,
  "a taproot address": `bc1p${"y".repeat(58)}`,
  "an extended public key": `xpub${base58.repeat(2).slice(0, 107)}`,
  "a zpub": `zpub${base58.repeat(2).slice(3, 110)}`,
  "an extended private key": `xprv${base58.repeat(2).slice(5, 112)}`,
  "a Solana address": base58.slice(2, 46),
  "a Tron address": `T${base58.slice(20, 53)}`,
  "a bare transaction hash": "e3".repeat(32),
  "a long hexadecimal key": "9f".repeat(16),
  "an account number": "1234567890",
  "an IBAN": "PT50 0002 0123 1234 5678 9015 4",
  "a Kraken transaction id": "TQ7ZKJ-4XF2B-ABCDEF",
  "an identifier in the form of a UUID": "123e4567-e89b-12d3-a456-426614174000",
};

test("finds every shape of address, key, account number or transaction id, alone or inside a sentence", () => {
  for (const [name, shape] of Object.entries(SHAPES)) {
    expect(findSensitiveString({ note: shape }), name).toBe("$.note");
    expect(findSensitiveString({ list: [{ detail: `Sent to ${shape}.` }] }), name).toBe("$.list[0].detail");
  }
});

test("names only the path, never the value; a key that looks like one is named by its parent", () => {
  const key = SHAPES["an Ethereum address"]!;
  const found = findSensitiveString({ wallets: { [key]: "1" } });
  expect(found).toBe("$.wallets (a key)");
  expect(found).not.toContain(key);
});

test("lets through what a summary holds: words, tickers, dates, decimals, hashed record ids", () => {
  const summary = {
    version: 1,
    generatedAt: "2026-12-28T20:00:00.000Z",
    recordUntil: "2026-12-27",
    holdings: [{ asset: "BTC", place: "hardware-wallet", network: "bitcoin", quantity: "1000000000.12345678" }],
    transactions: [{ id: "e3".repeat(32), quantity: "12000000", valueEur: "1234567890.12" }],
    openQuestions: [
      { title: "An Unknown USDT Flow", detail: "About 420 USDT left Binance in March 2022; where did it go?" },
    ],
    flags: [true, null, 3.5],
  };
  expect(findSensitiveString(summary)).toBeUndefined();
  expect(findSensitiveString("BTC/EUR, 2026-12-28: bought 0.5 at 85,000.00 € (fee 0.1%).")).toBeUndefined();
});

test("a decimal field must hold a decimal; a hash is only allowed as a record's id", () => {
  expect(findSensitiveString({ quantity: `bc1q${"x".repeat(38)}` })).toBe("$.quantity");
  expect(findSensitiveString({ costEur: "12 EUR" })).toBe("$.costEur");
  expect(findSensitiveString({ reference: "e3".repeat(32) })).toBe("$.reference");
  expect(findSensitiveString({ id: `0x${"ab".repeat(20)}` })).toBe("$.id");
});
