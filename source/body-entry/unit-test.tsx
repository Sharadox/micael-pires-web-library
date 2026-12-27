import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { BodyEntry } from "@sharadox/micael-pires-web-library/body-entry";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

function Shown() {
  const { days } = useHealthData();
  return <output>{JSON.stringify([...days.values()].map((day) => [day.date, day.body]))}</output>;
}

const type = (label: string, value: string) => {
  const field = screen.getByRole("spinbutton", { name: label }) as HTMLInputElement;
  fireEvent.change(field, { target: { value } });
  fireEvent.blur(field);
};

test("a measurement is kept in the day's record, and the form empties", async () => {
  let fail = false;
  await renderWithRecords(
    <>
      <BodyEntry locale="en" />
      <Shown />
    </>,
    { failSaving: () => fail },
  );
  const add = screen.getByRole("button", { name: "Add Measurement" }) as HTMLButtonElement;
  expect(add.disabled).toBe(true);
  type("Weight", "70.4");
  type("Waist", "80");
  type("Resting Heart Rate", "58");
  fireEvent.click(add);
  await waitFor(() => expect(screen.getByText("Measurement added.")).toBeTruthy());
  expect(document.querySelector("output")!.textContent).toBe(
    JSON.stringify([["2026-12-28", { weightKilograms: 70.4, waistCentimeters: 80, restingHeartRate: 58 }]]),
  );
  expect((screen.getByRole("spinbutton", { name: "Weight" }) as HTMLInputElement).value).toBe("");
  fail = true;
  type("Weight", "71");
  fireEvent.click(add);
  await waitFor(() => expect(document.querySelector("output")!.textContent).toContain("70.4"));
  expect((screen.getByRole("spinbutton", { name: "Weight" }) as HTMLInputElement).value).not.toBe("");
  fireEvent.submit(screen.getByRole("button", { name: "Add Measurement" }).closest("form")!);
});

test("nothing typed: nothing added", async () => {
  await renderWithRecords(
    <>
      <BodyEntry locale="pt" />
      <Shown />
    </>,
    { locale: "pt" },
  );
  fireEvent.submit(screen.getByRole("button", { name: "Adicionar Medida" }).closest("form")!);
  expect(document.querySelector("output")!.textContent).toBe("[]");
});
