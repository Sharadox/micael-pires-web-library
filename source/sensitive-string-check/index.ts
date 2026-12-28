/** A key whose value is a decimal number (a quantity, an amount in euros): it must be one, and nothing else. */
const DECIMAL_KEY = /^quantity$|Eur$/;
const DECIMAL = /^-?\d+(\.\d+)?$/;
/** A key whose value is a record's own hashed id, which may be a long hexadecimal hash. */
const HASH_KEY = "id";
const HEXADECIMAL = /^[0-9a-f]{32,}$/i;
const BASE_58 = /^[1-9A-HJ-NP-Za-km-z]{25,}$/;
const IBAN = /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b/;

/** Shapes of what never belongs in a summary: an address, an extended key, an account number, a transaction id. */
const SHAPES: readonly RegExp[] = [
  /^0x[0-9a-f]{8,}$/i, // an Ethereum-style address or transaction hash
  /^(bc|tb|ltc)1[02-9ac-hj-np-z]{8,87}$/i, // a bech32 address
  /^\d{9,}$/, // an account number or a numeric order id
  /^[A-Z0-9]{6}-[A-Z0-9]{5}-[A-Z0-9]{6}$/, // a Kraken-style transaction id
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, // an exchange's UUID
];

/** A base58 run of 25 characters or more mixing at least two of digits, capitals and small letters. */
const isBase58Key = (token: string) =>
  BASE_58.test(token) && [/\d/, /[A-Z]/, /[a-z]/].filter((kind) => kind.test(token)).length >= 2;

const looksSensitive = (text: string, hashAllowed: boolean): boolean => {
  if (IBAN.test(text)) return true;
  return text
    .split(/[\s,;()"'<>[\]{}|]+/)
    .map((token) => token.replace(/^[.:!?]+|[.:!?]+$/g, ""))
    .some(
      (token) =>
        SHAPES.some((shape) => shape.test(token)) ||
        (hashAllowed && HEXADECIMAL.test(token) ? false : isBase58Key(token) || HEXADECIMAL.test(token)),
    );
};

/**
 * Where, in a JSON value, the first string that looks like a credential is: a wallet address (Bitcoin, Ethereum,
 * Solana, Tron…), an extended public or private key (xpub, zpub…), an IBAN or account number, or an exchange's
 * transaction id, alone or inside a sentence. It answers only the path (`$.openQuestions[1].detail`), never the value,
 * so the caller can refuse it without ever showing what it was; a key that looks like one is named by its parent
 * (`$.wallets (a key)`). A decimal field (`quantity`, `…Eur`) must hold a plain decimal, and a long hexadecimal hash
 * is allowed only as a record's own `id`. Answers `undefined` when nothing looks sensitive.
 *
 * @example
 * findSensitiveString({ openQuestions: [{ detail: "Sent to 0x…" }] }); // "$.openQuestions[0].detail"
 */
export function findSensitiveString(value: unknown, path = "$", key = ""): string | undefined {
  if (typeof value === "string") {
    if (DECIMAL_KEY.test(key)) return DECIMAL.test(value) ? undefined : path;
    return looksSensitive(value, key === HASH_KEY) ? path : undefined;
  }
  if (Array.isArray(value)) {
    for (const [index, item] of value.entries()) {
      const found = findSensitiveString(item, `${path}[${index}]`);
      if (found) return found;
    }
    return undefined;
  }
  if (value !== null && typeof value === "object") {
    for (const [name, item] of Object.entries(value)) {
      if (looksSensitive(name, false)) return `${path} (a key)`;
      const found = findSensitiveString(item, `${path}.${name}`, name);
      if (found) return found;
    }
  }
  return undefined;
}
