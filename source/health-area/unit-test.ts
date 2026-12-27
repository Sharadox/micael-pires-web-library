import { expect, test } from "vitest";
import { HEALTH_AREAS, healthArea } from "@sharadox/micael-pires-web-library/health-area";

test("five areas in order, each with unique sections", () => {
  expect(HEALTH_AREAS.map((area) => area.key)).toEqual(["today", "training", "nutrition", "progress", "data"]);
  expect(healthArea("data").title.pt).toBe("Dados");
  for (const area of HEALTH_AREAS) {
    const ids = area.sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
  }
});
