import { expect, test } from "vitest";
import { durationText, paceText } from "@sharadox/micael-pires-web-library/pace-text";

test("minutes and seconds per kilometer, and durations", () => {
  expect(paceText(3000, 1200)).toBe("6:40");
  expect(paceText(1000, 359.6)).toBe("6:00");
  expect(paceText(0, 100)).toBe("–");
  expect(durationText(3725)).toBe("1:02:05");
  expect(durationText(605)).toBe("10:05");
});
