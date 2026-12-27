import { expect, test } from "vitest";
import { checkHeadingDescriptions } from "@sharadox/interface-web-library/heading-description-check";

test("every titled card and section of the application says what it is", () => {
  expect(checkHeadingDescriptions("source", { components: ["Card", "Section"] })).toEqual([]);
});
