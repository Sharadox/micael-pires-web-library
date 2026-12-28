import { expect, test } from "vitest";
import * as words from "@sharadox/micael-pires-web-library/finance-words";

type Node = { readonly [key: string]: Node } | string;
const leaves = (node: Node, path: string): [string, Record<string, string>][] => {
  if (typeof node === "string") return [];
  if ("en" in node && typeof node.en === "string") return [[path, node as unknown as Record<string, string>]];
  return Object.entries(node).flatMap(([key, value]) => leaves(value, `${path}.${key}`));
};
const all = Object.entries(words).flatMap(([name, value]) => leaves(value as unknown as Node, name));

test("every word is in both languages, with the same places to fill", () => {
  expect(all.length).toBeGreaterThan(120);
  for (const [path, text] of all) {
    expect(Object.keys(text).sort(), path).toEqual(["en", "pt"]);
    expect(text.en!.trim(), path).not.toBe("");
    expect(text.pt!.trim(), path).not.toBe("");
    const places = (value: string) => (value.match(/\{\w+\}/g) ?? []).sort();
    expect(places(text.pt!), path).toEqual(places(text.en!));
  }
});

test("Portuguese is European: no Brazilian spellings", () => {
  const portuguese = all.map(([, text]) => text.pt!).join(" ");
  for (const brazilian of ["você", "registro", "equipe", "usuário", "arquivo", "tela"]) {
    expect(portuguese).not.toContain(brazilian);
  }
});
