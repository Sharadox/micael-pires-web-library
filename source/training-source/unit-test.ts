import { expect, test } from "vitest";
import { TRAINING_SOURCES } from "@sharadox/micael-pires-web-library/training-source";

test("cites each source once, with a kebab-case identifier, a DOI that is its address, and both languages", () => {
  const identifiers = TRAINING_SOURCES.map((source) => source.identifier);
  expect(new Set(identifiers).size).toBe(identifiers.length);
  expect(TRAINING_SOURCES.length).toBeGreaterThanOrEqual(8);
  for (const source of TRAINING_SOURCES) {
    expect(source.identifier).toMatch(/^[a-z]+(-[a-z0-9]+)*$/);
    expect(source.doi).toMatch(/^10\.\d{4,}\/\S+$/);
    expect(source.address).toBe(`https://doi.org/${source.doi}`);
    expect(source.year).toBeGreaterThan(2000);
    expect(source.title.length).toBeGreaterThan(10);
    expect(source.authors.length).toBeGreaterThan(2);
    expect(source.publication.length).toBeGreaterThan(2);
    for (const text of [source.finding]) {
      expect(text.en.length).toBeGreaterThan(20);
      expect(text.pt.length).toBeGreaterThan(20);
    }
  }
});
