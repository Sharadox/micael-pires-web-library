import { cleanup, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { ProgramPosition } from "@sharadox/micael-pires-web-library/program-position";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const position = () => <ProgramPosition locale="en" program={PLAN.program} />;

test("the week and phase, before the start, without a profile, and locked", async () => {
  await renderWithRecords(position(), { profile: PROFILE, today: "2027-01-19" });
  expect(screen.getByText("Week 4 of the program: Deload.")).toBeTruthy();
  cleanup();
  await renderWithRecords(position(), { profile: PROFILE, today: "2026-12-01" });
  expect(screen.getByText("The program starts on Monday, December 28, 2026.")).toBeTruthy();
  cleanup();
  await renderWithRecords(position());
  expect(screen.getByText("Add your program start date in Data.")).toBeTruthy();
  cleanup();
  await renderWithRecords(position(), { state: "locked" });
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
});
