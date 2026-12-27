import { expect, test } from "vitest";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";

test("puts each value in its place, leaving unknown places as they are", () => {
  expect(fillWords("Week {week} of {total}", { week: 3, total: "12" })).toBe("Week 3 of 12");
  expect(fillWords("Hello {name}", {})).toBe("Hello {name}");
});
