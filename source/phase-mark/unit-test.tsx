import { cleanup, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { PhaseMark } from "@sharadox/micael-pires-web-library/phase-mark";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const marks = () => (
  <>
    <PhaseMark locale="en" program={PLAN.program} phase="base" />
    <PhaseMark locale="en" program={PLAN.program} phase="deload" />
  </>
);

test("only on the phase of today", async () => {
  await renderWithRecords(marks(), { profile: PROFILE, today: "2027-01-19" });
  expect(screen.getAllByText("You Are Here")).toHaveLength(1);
  cleanup();
  await renderWithRecords(marks(), { profile: PROFILE, today: "2026-12-01" });
  expect(screen.queryByText("You Are Here")).toBeNull();
  cleanup();
  await renderWithRecords(marks());
  expect(screen.queryByText("You Are Here")).toBeNull();
});
